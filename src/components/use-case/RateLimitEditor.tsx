import React from 'react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import type { RateLimitConfig } from '@/types/module-definition';

interface Props { config: RateLimitConfig; onChange: (c: RateLimitConfig) => void; }

export function RateLimitEditor({ config, onChange }: Props) {
  return (
    <div className="space-y-4">
      <Checkbox id="rl-enabled" label="Enable rate limiting" checked={config.enabled} onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })} />
      {config.enabled && (
        <div className="grid grid-cols-2 gap-4">
          <div><label className="text-sm font-medium mb-1 block">Limit (requests)</label><Input type="number" value={config.limit} onChange={(e) => onChange({ ...config, limit: parseInt(e.target.value) || 100 })} /></div>
          <div><label className="text-sm font-medium mb-1 block">Window (seconds)</label><Input type="number" value={config.windowSeconds} onChange={(e) => onChange({ ...config, windowSeconds: parseInt(e.target.value) || 60 })} /></div>
          <div><label className="text-sm font-medium mb-1 block">Key Expression</label><Input value={config.keyExpression} onChange={(e) => onChange({ ...config, keyExpression: e.target.value })} placeholder="securityPort.getCurrentUserId()" /></div>
          <div><label className="text-sm font-medium mb-1 block">Exceeded Message</label><Input value={config.exceededMessage} onChange={(e) => onChange({ ...config, exceededMessage: e.target.value })} placeholder="Rate limit exceeded" /></div>
        </div>
      )}
    </div>
  );
}
