import React from 'react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import type { TimeoutConfig, IdempotencyConfig } from '@/types/module-definition';

interface TimeoutProps { config: TimeoutConfig; onChange: (c: TimeoutConfig) => void; }
export function TimeoutEditor({ config, onChange }: TimeoutProps) {
  return (
    <div className="space-y-4">
      <Checkbox id="timeout-enabled" label="Enable timeout" checked={config.enabled} onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })} />
      {config.enabled && (
        <div><label className="text-sm font-medium mb-1 block">Duration (ms)</label><Input type="number" value={config.durationMs} onChange={(e) => onChange({ ...config, durationMs: parseInt(e.target.value) || 30000 })} className="w-48" /></div>
      )}
    </div>
  );
}

interface IdempotencyProps { config: IdempotencyConfig; onChange: (c: IdempotencyConfig) => void; }
export function IdempotencyEditor({ config, onChange }: IdempotencyProps) {
  return (
    <div className="space-y-4">
      <Checkbox id="idemp-enabled" label="Enable idempotency" checked={config.enabled} onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })} />
      {config.enabled && (
        <div className="grid grid-cols-2 gap-4">
          <div><label className="text-sm font-medium mb-1 block">Key Expression</label><Input value={config.keyExpression} onChange={(e) => onChange({ ...config, keyExpression: e.target.value })} placeholder="command.getId()" /></div>
          <div><label className="text-sm font-medium mb-1 block">TTL (seconds)</label><Input type="number" value={config.ttlSeconds} onChange={(e) => onChange({ ...config, ttlSeconds: parseInt(e.target.value) || 3600 })} /></div>
        </div>
      )}
    </div>
  );
}
