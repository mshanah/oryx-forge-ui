import React from 'react';
import { Select } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import type { TransactionConfig } from '@/types/module-definition';

interface Props {
  config: TransactionConfig;
  onChange: (config: TransactionConfig) => void;
}

export function TransactionEditor({ config, onChange }: Props) {
  return (
    <div className="space-y-4">
      <Checkbox
        id="tx-enabled"
        label="Enable transaction management"
        checked={config.enabled}
        onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })}
      />
      {config.enabled && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Isolation</label>
            <Select value={config.isolation} onChange={(e) => onChange({ ...config, isolation: e.target.value as TransactionConfig['isolation'] })} options={[
              { value: 'DEFAULT', label: 'Default' }, { value: 'READ_UNCOMMITTED', label: 'Read Uncommitted' },
              { value: 'READ_COMMITTED', label: 'Read Committed' }, { value: 'REPEATABLE_READ', label: 'Repeatable Read' },
              { value: 'SERIALIZABLE', label: 'Serializable' },
            ]} />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Propagation</label>
            <Select value={config.propagation} onChange={(e) => onChange({ ...config, propagation: e.target.value as TransactionConfig['propagation'] })} options={[
              { value: 'REQUIRED', label: 'Required' }, { value: 'REQUIRES_NEW', label: 'Requires New' },
              { value: 'NESTED', label: 'Nested' }, { value: 'SUPPORTS', label: 'Supports' }, { value: 'MANDATORY', label: 'Mandatory' },
            ]} />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Timeout (seconds)</label>
            <Input type="number" value={config.timeout} onChange={(e) => onChange({ ...config, timeout: parseInt(e.target.value) || 30 })} />
          </div>
          <div className="flex items-end pb-2">
            <Checkbox id="tx-readonly" label="Read-only transaction" checked={config.readOnly} onChange={(e) => onChange({ ...config, readOnly: (e.target as HTMLInputElement).checked })} />
          </div>
        </div>
      )}
    </div>
  );
}
