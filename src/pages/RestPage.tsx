import React, { useState } from 'react';
import { useModuleStore } from '@/store/module-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Plus, Trash2, Globe, ChevronDown, ChevronRight } from 'lucide-react';
import type { RestEndpoint } from '@/types/module-definition';

const HTTP_METHODS = [
  { value: 'GET', label: 'GET' }, { value: 'POST', label: 'POST' }, { value: 'PUT', label: 'PUT' },
  { value: 'PATCH', label: 'PATCH' }, { value: 'DELETE', label: 'DELETE' },
];

const methodColors: Record<string, string> = {
  GET: 'bg-green-500/20 text-green-400 border-green-500/30',
  POST: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  PUT: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  PATCH: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  DELETE: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export function RestPage() {
  const {
    definition, addRestResource, updateRestResource, deleteRestResource,
    selectResource, selectedResourceId, addEndpoint, deleteEndpoint,
  } = useModuleStore();
  const [expandedEndpoints, setExpandedEndpoints] = useState<Record<string, boolean>>({});

  const selected = definition.restResources.find((r) => r.id === selectedResourceId);

  const toggleEndpoint = (id: string) => setExpandedEndpoints((prev) => ({ ...prev, [id]: !prev[id] }));

  if (definition.restResources.length === 0) {
    return (
      <EmptyState
        icon={<Globe className="h-12 w-12" />}
        title="No REST resources"
        description="REST resources expose your use cases as HTTP endpoints."
        actionLabel="Add Resource"
        onAction={() => addRestResource()}
      />
    );
  }

  const updateEndpoint = (resourceId: string, endpointId: string, partial: Partial<RestEndpoint>) => {
    const resource = definition.restResources.find((r) => r.id === resourceId);
    if (!resource) return;
    const endpoints = resource.endpoints.map((ep) => ep.id === endpointId ? { ...ep, ...partial } : ep);
    updateRestResource(resourceId, { endpoints });
  };

  return (
    <div className="flex gap-4 h-[calc(100vh-8rem)]">
      {/* Resource list */}
      <div className="w-64 flex-shrink-0 flex flex-col border-r border-[var(--border)] pr-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">REST Resources</h2>
          <Button size="sm" variant="ghost" onClick={() => addRestResource()}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-1">
          {definition.restResources.map((r) => (
            <div
              key={r.id}
              onClick={() => selectResource(r.id)}
              className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer group text-sm transition-colors ${
                selectedResourceId === r.id
                  ? 'bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30'
                  : 'hover:bg-[var(--accent)]'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <Globe className="h-4 w-4 flex-shrink-0" />
                <span className="truncate font-mono text-xs">{r.path || '/api/v1/...'}</span>
              </div>
              <Badge variant="secondary" className="text-xs px-1.5 py-0">{r.endpoints.length}</Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Detail */}
      <div className="flex-1 overflow-y-auto">
        {!selected ? (
          <div className="text-[var(--muted-foreground)] text-center py-12">Select a resource</div>
        ) : (
          <div className="space-y-6">
            {/* Resource header */}
            <div className="flex items-center gap-4">
              <Input
                value={selected.path}
                onChange={(e) => updateRestResource(selected.id, { path: e.target.value })}
                placeholder="/api/v1/products"
                className="font-mono text-lg max-w-md"
              />
              <Select
                value={selected.entityName}
                onChange={(e) => updateRestResource(selected.id, { entityName: e.target.value })}
                options={[{ value: '', label: 'Entity...' }, ...definition.entities.map((e) => ({ value: e.name, label: e.name }))]}
                className="w-48"
              />
              <Button variant="destructive" size="sm" onClick={() => deleteRestResource(selected.id)}>
                <Trash2 className="h-4 w-4 mr-1" /> Delete
              </Button>
            </div>
            <Input
              value={selected.description}
              onChange={(e) => updateRestResource(selected.id, { description: e.target.value })}
              placeholder="Resource description"
            />

            {/* Endpoints */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">Endpoints</h3>
                <Button size="sm" onClick={() => addEndpoint(selected.id)}><Plus className="h-4 w-4 mr-1" /> Add Endpoint</Button>
              </div>

              <div className="space-y-2">
                {selected.endpoints.map((ep) => (
                  <Card key={ep.id}>
                    <CardContent className="p-0">
                      {/* Endpoint header row */}
                      <div
                        className="flex items-center gap-3 p-3 cursor-pointer hover:bg-[var(--accent)]"
                        onClick={() => toggleEndpoint(ep.id)}
                      >
                        {expandedEndpoints[ep.id] ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        <Badge className={`font-mono text-xs px-2 py-0.5 border ${methodColors[ep.method] || ''}`}>
                          {ep.method}
                        </Badge>
                        <span className="font-mono text-sm flex-1">{selected.path}{ep.path}</span>
                        <span className="text-sm text-[var(--muted-foreground)]">{ep.summary || ep.operationId}</span>
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={(e) => { e.stopPropagation(); deleteEndpoint(selected.id, ep.id); }}>
                          <Trash2 className="h-3 w-3 text-[var(--destructive)]" />
                        </Button>
                      </div>

                      {/* Expanded detail */}
                      {expandedEndpoints[ep.id] && (
                        <div className="px-4 pb-4 pt-2 border-t border-[var(--border)] space-y-3">
                          <div className="grid grid-cols-3 gap-3">
                            <div>
                              <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Method</label>
                              <Select value={ep.method} onChange={(e) => updateEndpoint(selected.id, ep.id, { method: e.target.value as RestEndpoint['method'] })} options={HTTP_METHODS} className="h-8 text-sm" />
                            </div>
                            <div>
                              <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Path</label>
                              <Input value={ep.path} onChange={(e) => updateEndpoint(selected.id, ep.id, { path: e.target.value })} placeholder="/{id}" className="h-8 text-sm font-mono" />
                            </div>
                            <div>
                              <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Operation ID</label>
                              <Input value={ep.operationId} onChange={(e) => updateEndpoint(selected.id, ep.id, { operationId: e.target.value })} placeholder="getProduct" className="h-8 text-sm" />
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-3">
                            <div>
                              <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Use Case</label>
                              <Select value={ep.useCaseRef} onChange={(e) => updateEndpoint(selected.id, ep.id, { useCaseRef: e.target.value })} options={[
                                { value: '', label: 'Select...' },
                                ...definition.useCases.map((uc) => ({ value: uc.name, label: uc.name })),
                              ]} className="h-8 text-sm" />
                            </div>
                            <div>
                              <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Response Status</label>
                              <Select value={String(ep.responseStatus)} onChange={(e) => updateEndpoint(selected.id, ep.id, { responseStatus: parseInt(e.target.value) })} options={[
                                { value: '200', label: '200 OK' }, { value: '201', label: '201 Created' }, { value: '204', label: '204 No Content' },
                              ]} className="h-8 text-sm" />
                            </div>
                            <div>
                              <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Summary</label>
                              <Input value={ep.summary} onChange={(e) => updateEndpoint(selected.id, ep.id, { summary: e.target.value })} placeholder="Short description" className="h-8 text-sm" />
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-4">
                            <Checkbox id={`${ep.id}-paginated`} label="Paginated" checked={ep.paginated} onChange={(e) => updateEndpoint(selected.id, ep.id, { paginated: (e.target as HTMLInputElement).checked })} />
                            <Checkbox id={`${ep.id}-sorted`} label="Sorted" checked={ep.sorted} onChange={(e) => updateEndpoint(selected.id, ep.id, { sorted: (e.target as HTMLInputElement).checked })} />
                            <Checkbox id={`${ep.id}-filtered`} label="Filtered" checked={ep.filtered} onChange={(e) => updateEndpoint(selected.id, ep.id, { filtered: (e.target as HTMLInputElement).checked })} />
                            <Checkbox id={`${ep.id}-upload`} label="File Upload" checked={ep.fileUpload} onChange={(e) => updateEndpoint(selected.id, ep.id, { fileUpload: (e.target as HTMLInputElement).checked })} />
                            <Checkbox id={`${ep.id}-auth`} label="Authenticated" checked={ep.security.authenticated} onChange={(e) => updateEndpoint(selected.id, ep.id, { security: { ...ep.security, authenticated: (e.target as HTMLInputElement).checked } })} />
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
                {selected.endpoints.length === 0 && <p className="text-center text-sm text-[var(--muted-foreground)] py-8">No endpoints yet</p>}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
