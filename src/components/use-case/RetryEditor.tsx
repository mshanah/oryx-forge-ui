import React from 'react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import type { RetryConfig } from '@/types/module-definition';

interface Props { config: RetryConfig; onChange: (c: RetryConfig) => void; }

export function RetryEditor({ config, onChange }: Props) {
  return (
    <div className="space-y-4">
      <Checkbox id="retry-enabled" label="Enable retry" checked={config.enabled} onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })} />
      {config.enabled && (
        <div className="grid grid-cols-3 gap-4">
          <div><label className="text-sm font-medium mb-1 block">Max Attempts</label><Input type="number" value={config.maxAttempts} onChange={(e) => onChange({ ...config, maxAttempts: parseInt(e.target.value) || 3 })} /></div>
          <div><label className="text-sm font-medium mb-1 block">Delay (ms)</label><Input type="number" value={config.delayMs} onChange={(e) => onChange({ ...config, delayMs: parseInt(e.target.value) || 1000 })} /></div>
          <div><label className="text-sm font-medium mb-1 block">Multiplier</label><Input type="number" value={config.multiplier} onChange={(e) => onChange({ ...config, multiplier: parseFloat(e.target.value) || 2 })} /></div>
        </div>
      )}
    </div>
  );
}
