import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';
import type { MetricsConfig, MetricCounter } from '@/types/module-definition';

interface Props { config: MetricsConfig; onChange: (c: MetricsConfig) => void; }

export function MetricsEditor({ config, onChange }: Props) {
  const addCounter = () => onChange({ ...config, counters: [...config.counters, { name: '', description: '', tags: {}, incrementOn: 'success' }] });
  const addTimer = () => onChange({ ...config, timers: [...config.timers, { name: '', description: '', tags: {} }] });

  return (
    <div className="space-y-4">
      <Checkbox id="metrics-enabled" label="Enable metrics" checked={config.enabled} onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })} />
      {config.enabled && (
        <>
          {/* Counters */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold">Counters</label>
              <Button size="sm" variant="outline" onClick={addCounter}><Plus className="h-3 w-3 mr-1" />Counter</Button>
            </div>
            {config.counters.map((c, i) => (
              <Card key={i} className="mb-2">
                <CardContent className="p-3 grid grid-cols-[1fr_1fr_120px_40px] gap-2 items-center">
                  <Input value={c.name} onChange={(e) => { const counters = [...config.counters]; counters[i] = { ...c, name: e.target.value }; onChange({ ...config, counters }); }} placeholder="metric.name" className="h-8 text-sm" />
                  <Input value={c.description} onChange={(e) => { const counters = [...config.counters]; counters[i] = { ...c, description: e.target.value }; onChange({ ...config, counters }); }} placeholder="Description" className="h-8 text-sm" />
                  <Select value={c.incrementOn} onChange={(e) => { const counters = [...config.counters]; counters[i] = { ...c, incrementOn: e.target.value as MetricCounter['incrementOn'] }; onChange({ ...config, counters }); }} options={[
                    { value: 'entry', label: 'On Entry' }, { value: 'success', label: 'On Success' }, { value: 'failure', label: 'On Failure' },
                  ]} className="h-8 text-sm" />
                  <Button variant="ghost" size="icon" onClick={() => onChange({ ...config, counters: config.counters.filter((_, j) => j !== i) })}><Trash2 className="h-4 w-4 text-[var(--destructive)]" /></Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Timers */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold">Timers</label>
              <Button size="sm" variant="outline" onClick={addTimer}><Plus className="h-3 w-3 mr-1" />Timer</Button>
            </div>
            {config.timers.map((t, i) => (
              <Card key={i} className="mb-2">
                <CardContent className="p-3 grid grid-cols-[1fr_1fr_40px] gap-2 items-center">
                  <Input value={t.name} onChange={(e) => { const timers = [...config.timers]; timers[i] = { ...t, name: e.target.value }; onChange({ ...config, timers }); }} placeholder="timer.name" className="h-8 text-sm" />
                  <Input value={t.description} onChange={(e) => { const timers = [...config.timers]; timers[i] = { ...t, description: e.target.value }; onChange({ ...config, timers }); }} placeholder="Description" className="h-8 text-sm" />
                  <Button variant="ghost" size="icon" onClick={() => onChange({ ...config, timers: config.timers.filter((_, j) => j !== i) })}><Trash2 className="h-4 w-4 text-[var(--destructive)]" /></Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
