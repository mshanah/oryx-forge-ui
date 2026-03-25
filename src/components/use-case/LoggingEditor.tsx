import React from 'react';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import type { LoggingConfig } from '@/types/module-definition';

interface Props { config: LoggingConfig; onChange: (c: LoggingConfig) => void; }

export function LoggingEditor({ config, onChange }: Props) {
  return (
    <div className="space-y-4">
      <Checkbox id="log-enabled" label="Enable logging" checked={config.enabled} onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })} />
      {config.enabled && (
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium mb-1 block">Level</label>
            <Select value={config.level} onChange={(e) => onChange({ ...config, level: e.target.value as LoggingConfig['level'] })} options={[
              { value: 'TRACE', label: 'TRACE' }, { value: 'DEBUG', label: 'DEBUG' }, { value: 'INFO', label: 'INFO' },
              { value: 'WARN', label: 'WARN' }, { value: 'ERROR', label: 'ERROR' },
            ]} className="w-40" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Entry Message</label>
            <Input value={config.entryMessage} onChange={(e) => onChange({ ...config, entryMessage: e.target.value })} placeholder="Starting use case..." />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Exit Message</label>
            <Input value={config.exitMessage} onChange={(e) => onChange({ ...config, exitMessage: e.target.value })} placeholder="Completed use case" />
          </div>
          <div className="flex gap-4">
            <Checkbox id="log-args" label="Include arguments" checked={config.includeArgs} onChange={(e) => onChange({ ...config, includeArgs: (e.target as HTMLInputElement).checked })} />
            <Checkbox id="log-result" label="Include result" checked={config.includeResult} onChange={(e) => onChange({ ...config, includeResult: (e.target as HTMLInputElement).checked })} />
          </div>
        </div>
      )}
    </div>
  );
}
