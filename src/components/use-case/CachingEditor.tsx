import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';
import type { CachingConfig, CacheAction } from '@/types/module-definition';

interface Props { config: CachingConfig; onChange: (c: CachingConfig) => void; }

export function CachingEditor({ config, onChange }: Props) {
  const addAction = () => onChange({ ...config, actions: [...config.actions, { type: 'get', cacheName: '', keyExpression: '', ttlSeconds: 300 }] });
  const updateAction = (i: number, partial: Partial<CacheAction>) => {
    const actions = config.actions.map((a, j) => j === i ? { ...a, ...partial } : a);
    onChange({ ...config, actions });
  };
  const deleteAction = (i: number) => onChange({ ...config, actions: config.actions.filter((_, j) => j !== i) });

  return (
    <div className="space-y-4">
      <Checkbox id="cache-enabled" label="Enable caching" checked={config.enabled} onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })} />
      {config.enabled && (
        <>
          <Button size="sm" variant="outline" onClick={addAction}><Plus className="h-3 w-3 mr-1" />Add Cache Action</Button>
          {config.actions.map((action, i) => (
            <Card key={i}>
              <CardContent className="p-3 grid grid-cols-[120px_1fr_1fr_100px_40px] gap-2 items-center">
                <Select value={action.type} onChange={(e) => updateAction(i, { type: e.target.value as CacheAction['type'] })} options={[
                  { value: 'get', label: 'Get' }, { value: 'put', label: 'Put' }, { value: 'evict', label: 'Evict' }, { value: 'evictAll', label: 'Evict All' },
                ]} className="h-8 text-sm" />
                <Input value={action.cacheName} onChange={(e) => updateAction(i, { cacheName: e.target.value })} placeholder="cacheName" className="h-8 text-sm" />
                <Input value={action.keyExpression} onChange={(e) => updateAction(i, { keyExpression: e.target.value })} placeholder="key expression" className="h-8 text-sm" />
                <Input type="number" value={action.ttlSeconds || ''} onChange={(e) => updateAction(i, { ttlSeconds: parseInt(e.target.value) || undefined })} placeholder="TTL(s)" className="h-8 text-sm" />
                <Button variant="ghost" size="icon" onClick={() => deleteAction(i)}><Trash2 className="h-4 w-4 text-[var(--destructive)]" /></Button>
              </CardContent>
            </Card>
          ))}
        </>
      )}
    </div>
  );
}
