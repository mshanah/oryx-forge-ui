import React from 'react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import type { AuditingConfig } from '@/types/module-definition';

interface Props { config: AuditingConfig; onChange: (c: AuditingConfig) => void; }

export function AuditingEditor({ config, onChange }: Props) {
  return (
    <div className="space-y-4">
      <Checkbox id="audit-enabled" label="Enable auditing" checked={config.enabled} onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })} />
      {config.enabled && (
        <div className="grid grid-cols-2 gap-4">
          <div><label className="text-sm font-medium mb-1 block">Action</label><Input value={config.action} onChange={(e) => onChange({ ...config, action: e.target.value })} placeholder="CREATE_PRODUCT" /></div>
          <div><label className="text-sm font-medium mb-1 block">Entity Type</label><Input value={config.entityType} onChange={(e) => onChange({ ...config, entityType: e.target.value })} placeholder="Product" /></div>
          <div className="col-span-2"><label className="text-sm font-medium mb-1 block">Detail Expression</label><Input value={config.detailExpression} onChange={(e) => onChange({ ...config, detailExpression: e.target.value })} placeholder="Created product: ${result.name}" /></div>
          <Checkbox id="audit-old" label="Capture old value" checked={config.captureOldValue} onChange={(e) => onChange({ ...config, captureOldValue: (e.target as HTMLInputElement).checked })} />
          <Checkbox id="audit-new" label="Capture new value" checked={config.captureNewValue} onChange={(e) => onChange({ ...config, captureNewValue: (e.target as HTMLInputElement).checked })} />
        </div>
      )}
    </div>
  );
}
