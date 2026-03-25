import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { X, Trash2 } from 'lucide-react';
import type { FlowNode } from '@/types/module-definition';

interface Props {
  node: FlowNode;
  onChange: (data: Record<string, any>) => void;
  onDelete: () => void;
  onClose: () => void;
  repositories: string[];
  ports: string[];
  exceptions: string[];
}

export function NodePropertiesPanel({ node, onChange, onDelete, onClose, repositories, ports, exceptions }: Props) {
  const d = node.data;
  const updateData = (key: string, value: any) => onChange({ ...d, [key]: value });

  return (
    <div className="w-72 border-l border-[var(--border)] bg-[var(--card)] p-4 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">Node Properties</h3>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onDelete}><Trash2 className="h-4 w-4 text-[var(--destructive)]" /></Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onClose}><X className="h-4 w-4" /></Button>
        </div>
      </div>

      <div className="space-y-3">
        {/* Common: label */}
        <div>
          <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Label</label>
          <Input value={d.label || ''} onChange={(e) => updateData('label', e.target.value)} className="h-8 text-sm" />
        </div>

        {/* Type-specific fields */}
        {node.type === 'validation' && (
          <>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Condition</label><Input value={d.expression || ''} onChange={(e) => updateData('expression', e.target.value)} className="h-8 text-sm font-mono" placeholder="command.name != null" /></div>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Error Message</label><Input value={d.errorMessage || ''} onChange={(e) => updateData('errorMessage', e.target.value)} className="h-8 text-sm" placeholder="Name is required" /></div>
          </>
        )}

        {node.type === 'condition' && (
          <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Expression</label><Input value={d.expression || ''} onChange={(e) => updateData('expression', e.target.value)} className="h-8 text-sm font-mono" placeholder="entity != null" /></div>
        )}

        {node.type === 'assignment' && (
          <>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Variable</label><Input value={d.variable || ''} onChange={(e) => updateData('variable', e.target.value)} className="h-8 text-sm font-mono" placeholder="product" /></div>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Expression</label><Textarea value={d.expression || ''} onChange={(e) => updateData('expression', e.target.value)} className="text-sm font-mono" rows={3} placeholder="new Product(command.name)" /></div>
          </>
        )}

        {node.type === 'repositoryCall' && (
          <>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Repository</label>
              <Select value={d.repository || ''} onChange={(e) => updateData('repository', e.target.value)} options={[{ value: '', label: 'Select...' }, ...repositories.map((r) => ({ value: r, label: r }))]} className="h-8 text-sm" />
            </div>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Method</label><Input value={d.method || ''} onChange={(e) => updateData('method', e.target.value)} className="h-8 text-sm font-mono" placeholder="save" /></div>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Arguments</label><Input value={d.args || ''} onChange={(e) => updateData('args', e.target.value)} className="h-8 text-sm font-mono" placeholder="entity" /></div>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Result Variable</label><Input value={d.resultVar || ''} onChange={(e) => updateData('resultVar', e.target.value)} className="h-8 text-sm font-mono" placeholder="saved" /></div>
          </>
        )}

        {node.type === 'portCall' && (
          <>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Port</label>
              <Select value={d.port || ''} onChange={(e) => updateData('port', e.target.value)} options={[{ value: '', label: 'Select...' }, ...ports.map((p) => ({ value: p, label: p }))]} className="h-8 text-sm" />
            </div>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Method</label><Input value={d.method || ''} onChange={(e) => updateData('method', e.target.value)} className="h-8 text-sm font-mono" placeholder="publish" /></div>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Arguments</label><Input value={d.args || ''} onChange={(e) => updateData('args', e.target.value)} className="h-8 text-sm font-mono" /></div>
          </>
        )}

        {node.type === 'return' && (
          <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Return Expression</label><Input value={d.expression || ''} onChange={(e) => updateData('expression', e.target.value)} className="h-8 text-sm font-mono" placeholder="savedEntity" /></div>
        )}

        {node.type === 'throwException' && (
          <>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Exception Type</label>
              <Select value={d.exceptionType || ''} onChange={(e) => updateData('exceptionType', e.target.value)} options={[{ value: '', label: 'Select...' }, ...exceptions.map((ex) => ({ value: ex, label: ex }))]} className="h-8 text-sm" />
            </div>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Message</label><Input value={d.message || ''} onChange={(e) => updateData('message', e.target.value)} className="h-8 text-sm" placeholder="Entity not found" /></div>
          </>
        )}

        {node.type === 'loop' && (
          <>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Collection</label><Input value={d.collection || ''} onChange={(e) => updateData('collection', e.target.value)} className="h-8 text-sm font-mono" placeholder="items" /></div>
            <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Variable</label><Input value={d.variable || ''} onChange={(e) => updateData('variable', e.target.value)} className="h-8 text-sm font-mono" placeholder="item" /></div>
          </>
        )}

        {node.type === 'tryCatch' && (
          <div><label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Exception Type</label><Input value={d.exceptionType || ''} onChange={(e) => updateData('exceptionType', e.target.value)} className="h-8 text-sm font-mono" placeholder="Exception" /></div>
        )}
      </div>
    </div>
  );
}
