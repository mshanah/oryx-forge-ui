import React from 'react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';
import type { TracingConfig } from '@/types/module-definition';

interface Props { config: TracingConfig; onChange: (c: TracingConfig) => void; }

export function TracingEditor({ config, onChange }: Props) {
  const addAttr = () => onChange({ ...config, attributes: { ...config.attributes, '': '' } });
  return (
    <div className="space-y-4">
      <Checkbox id="trace-enabled" label="Enable tracing" checked={config.enabled} onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })} />
      {config.enabled && (
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium mb-1 block">Span Name</label>
            <Input value={config.spanName} onChange={(e) => onChange({ ...config, spanName: e.target.value })} placeholder="use-case-name" />
          </div>
          <Checkbox id="trace-exc" label="Record exceptions" checked={config.recordExceptions} onChange={(e) => onChange({ ...config, recordExceptions: (e.target as HTMLInputElement).checked })} />
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">Span Attributes</label>
              <Button size="sm" variant="outline" onClick={addAttr}><Plus className="h-3 w-3 mr-1" />Attribute</Button>
            </div>
            {Object.entries(config.attributes).map(([key, val], i) => (
              <div key={i} className="flex gap-2 mb-1">
                <Input value={key} onChange={(e) => {
                  const attrs = { ...config.attributes };
                  delete attrs[key];
                  attrs[e.target.value] = val;
                  onChange({ ...config, attributes: attrs });
                }} placeholder="key" className="h-8 text-sm" />
                <Input value={val} onChange={(e) => onChange({ ...config, attributes: { ...config.attributes, [key]: e.target.value } })} placeholder="value expression" className="h-8 text-sm" />
                <button onClick={() => {
                  const attrs = { ...config.attributes };
                  delete attrs[key];
                  onChange({ ...config, attributes: attrs });
                }}><X className="h-4 w-4 text-[var(--muted-foreground)]" /></button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
