import React, { useState } from 'react';
import { useModuleStore } from '@/store/module-store';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2 } from 'lucide-react';
import {
  Shield, Database as DbIcon, Archive, FileText, Radar, BarChart3,
  ClipboardCheck, Gauge, Zap, Bell, RotateCcw, Clock, Fingerprint, GitBranch, TestTubes,
} from 'lucide-react';
import { SecurityEditor } from '@/components/use-case/SecurityEditor';
import { TransactionEditor } from '@/components/use-case/TransactionEditor';
import { CachingEditor } from '@/components/use-case/CachingEditor';
import { LoggingEditor } from '@/components/use-case/LoggingEditor';
import { TracingEditor } from '@/components/use-case/TracingEditor';
import { MetricsEditor } from '@/components/use-case/MetricsEditor';
import { AuditingEditor } from '@/components/use-case/AuditingEditor';
import { RateLimitEditor } from '@/components/use-case/RateLimitEditor';
import { EventsEditor } from '@/components/use-case/EventsEditor';
import { NotificationsEditor } from '@/components/use-case/NotificationsEditor';
import { RetryEditor } from '@/components/use-case/RetryEditor';
import { TimeoutEditor, IdempotencyEditor } from '@/components/use-case/TimeoutIdempotencyEditor';
import type { UseCase, CommandField } from '@/types/module-definition';
import { FlowEditor } from '@/components/flow/FlowEditor';

export function UseCaseDetailPage() {
  const { definition, selectedUseCaseId, updateUseCase } = useModuleStore();
  const uc = definition.useCases.find((u) => u.id === selectedUseCaseId);
  const [activeTab, setActiveTab] = useState('general');

  if (!uc) return <div className="text-[var(--muted-foreground)] text-center py-12">Select a use case</div>;

  const update = (partial: Partial<UseCase>) => updateUseCase(uc.id, partial);

  const concernCount = (key: string): number | undefined => {
    const cfg = uc[key as keyof UseCase];
    if (cfg && typeof cfg === 'object' && 'enabled' in cfg) return (cfg as { enabled: boolean }).enabled ? 1 : 0;
    return undefined;
  };

  const tabs = [
    { id: 'general', label: 'General', icon: <GitBranch className="h-4 w-4" /> },
    { id: 'input', label: 'Input', icon: <FileText className="h-4 w-4" />, count: uc.input.fields.length },
    { id: 'flow', label: 'Flow', icon: <GitBranch className="h-4 w-4" />, count: uc.flow.nodes.length },
    { id: 'security', label: 'Security', icon: <Shield className="h-4 w-4" />, count: concernCount('security') },
    { id: 'transaction', label: 'Transaction', icon: <DbIcon className="h-4 w-4" />, count: concernCount('transaction') },
    { id: 'caching', label: 'Caching', icon: <Archive className="h-4 w-4" />, count: concernCount('caching') },
    { id: 'logging', label: 'Logging', icon: <FileText className="h-4 w-4" />, count: concernCount('logging') },
    { id: 'tracing', label: 'Tracing', icon: <Radar className="h-4 w-4" />, count: concernCount('tracing') },
    { id: 'metrics', label: 'Metrics', icon: <BarChart3 className="h-4 w-4" />, count: concernCount('metrics') },
    { id: 'auditing', label: 'Auditing', icon: <ClipboardCheck className="h-4 w-4" />, count: concernCount('auditing') },
    { id: 'rateLimit', label: 'Rate Limit', icon: <Gauge className="h-4 w-4" />, count: concernCount('rateLimit') },
    { id: 'events', label: 'Events', icon: <Zap className="h-4 w-4" />, count: uc.events.publish.length },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="h-4 w-4" />, count: concernCount('notifications') },
    { id: 'retry', label: 'Retry', icon: <RotateCcw className="h-4 w-4" />, count: concernCount('retry') },
    { id: 'timeout', label: 'Timeout', icon: <Clock className="h-4 w-4" />, count: concernCount('timeout') },
    { id: 'idempotency', label: 'Idempotency', icon: <Fingerprint className="h-4 w-4" />, count: concernCount('idempotency') },
    { id: 'tests', label: 'Tests', icon: <TestTubes className="h-4 w-4" />, count: uc.tests.length },
  ];

  const addInputField = () => {
    const fields: CommandField[] = [...uc.input.fields, { id: Date.now().toString(), name: '', type: 'String', required: true, validations: [] }];
    update({ input: { ...uc.input, fields } });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="mb-4 flex items-center gap-4">
        <Input
          className="text-xl font-bold bg-transparent border-none p-0 h-auto focus-visible:ring-0 max-w-sm"
          value={uc.name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder="UseCaseName"
        />
        <Badge variant={uc.type === 'command' ? 'default' : 'secondary'}>
          {uc.type}
        </Badge>
        <Select
          value={uc.type}
          onChange={(e) => update({ type: e.target.value as 'command' | 'query' })}
          options={[{ value: 'command', label: 'Command' }, { value: 'query', label: 'Query' }]}
          className="w-32 h-8"
        />
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
        <div className={`pt-4 ${activeTab === 'flow' ? '' : 'max-w-3xl'}`}>
          {activeTab === 'general' && (
            <div className="space-y-4">
              <div><label className="text-sm font-medium mb-1 block">Description</label><Textarea value={uc.description} onChange={(e) => update({ description: e.target.value })} rows={3} placeholder="What does this use case do?" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Output Type</label>
                  <Select value={uc.output.type} onChange={(e) => update({ output: { ...uc.output, type: e.target.value as UseCase['output']['type'] } })} options={[
                    { value: 'void', label: 'Void' }, { value: 'entity', label: 'Entity' }, { value: 'dto', label: 'DTO' },
                    { value: 'list', label: 'List' }, { value: 'page', label: 'Page' }, { value: 'optional', label: 'Optional' },
                    { value: 'primitiveType', label: 'Primitive' },
                  ]} />
                </div>
                {(uc.output.type === 'entity' || uc.output.type === 'list' || uc.output.type === 'page' || uc.output.type === 'optional') && (
                  <div>
                    <label className="text-sm font-medium mb-1 block">Entity Name</label>
                    <Select value={uc.output.entityName || ''} onChange={(e) => update({ output: { ...uc.output, entityName: e.target.value } })} options={[
                      { value: '', label: 'Select...' }, ...definition.entities.map((ent) => ({ value: ent.name, label: ent.name })),
                    ]} />
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'input' && (
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium mb-1 block">Command/Query Class Name</label>
                <Input value={uc.input.commandName} onChange={(e) => update({ input: { ...uc.input, commandName: e.target.value } })} placeholder="CreateProductCommand" className="max-w-md" />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold">Fields</label>
                <Button size="sm" onClick={addInputField}><Plus className="h-4 w-4 mr-1" />Add Field</Button>
              </div>
              {uc.input.fields.map((f, i) => (
                <Card key={f.id}>
                  <CardContent className="p-3 grid grid-cols-[1fr_1fr_80px_40px] gap-2 items-center">
                    <Input value={f.name} onChange={(e) => { const fields = [...uc.input.fields]; fields[i] = { ...f, name: e.target.value }; update({ input: { ...uc.input, fields } }); }} placeholder="fieldName" className="h-8 text-sm" />
                    <Input value={f.type} onChange={(e) => { const fields = [...uc.input.fields]; fields[i] = { ...f, type: e.target.value }; update({ input: { ...uc.input, fields } }); }} placeholder="String" className="h-8 text-sm" />
                    <label className="flex items-center gap-1 text-sm"><input type="checkbox" checked={f.required} onChange={(e) => { const fields = [...uc.input.fields]; fields[i] = { ...f, required: e.target.checked }; update({ input: { ...uc.input, fields } }); }} />Required</label>
                    <Button variant="ghost" size="icon" onClick={() => update({ input: { ...uc.input, fields: uc.input.fields.filter((_, j) => j !== i) } })}><Trash2 className="h-4 w-4 text-[var(--destructive)]" /></Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'flow' && (
            <div className="h-[600px] -mx-4">
              <FlowEditor useCaseId={uc.id} />
            </div>
          )}

          {activeTab === 'security' && <SecurityEditor config={uc.security} onChange={(security) => update({ security })} />}
          {activeTab === 'transaction' && <TransactionEditor config={uc.transaction} onChange={(transaction) => update({ transaction })} />}
          {activeTab === 'caching' && <CachingEditor config={uc.caching} onChange={(caching) => update({ caching })} />}
          {activeTab === 'logging' && <LoggingEditor config={uc.logging} onChange={(logging) => update({ logging })} />}
          {activeTab === 'tracing' && <TracingEditor config={uc.tracing} onChange={(tracing) => update({ tracing })} />}
          {activeTab === 'metrics' && <MetricsEditor config={uc.metrics} onChange={(metrics) => update({ metrics })} />}
          {activeTab === 'auditing' && <AuditingEditor config={uc.auditing} onChange={(auditing) => update({ auditing })} />}
          {activeTab === 'rateLimit' && <RateLimitEditor config={uc.rateLimit} onChange={(rateLimit) => update({ rateLimit })} />}
          {activeTab === 'events' && <EventsEditor config={uc.events} onChange={(events) => update({ events })} />}
          {activeTab === 'notifications' && <NotificationsEditor config={uc.notifications} onChange={(notifications) => update({ notifications })} />}
          {activeTab === 'retry' && <RetryEditor config={uc.retry} onChange={(retry) => update({ retry })} />}
          {activeTab === 'timeout' && <TimeoutEditor config={uc.timeout} onChange={(timeout) => update({ timeout })} />}
          {activeTab === 'idempotency' && <IdempotencyEditor config={uc.idempotency} onChange={(idempotency) => update({ idempotency })} />}

          {activeTab === 'tests' && (
            <div className="text-sm text-[var(--muted-foreground)]">Test scenario editor coming in Wave 5.</div>
          )}
        </div>
      </Tabs>
    </div>
  );
}
