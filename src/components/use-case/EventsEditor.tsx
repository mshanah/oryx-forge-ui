import React from 'react';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';
import type { EventsConfig, EventPublish } from '@/types/module-definition';

interface Props { config: EventsConfig; onChange: (c: EventsConfig) => void; }

export function EventsEditor({ config, onChange }: Props) {
  const addPublish = () => onChange({ ...config, publish: [...config.publish, { eventType: '', topic: 'domain-events', payloadExpression: '', condition: 'onSuccess' }] });

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold">Publish Events</label>
          <Button size="sm" variant="outline" onClick={addPublish}><Plus className="h-3 w-3 mr-1" />Add Event</Button>
        </div>
        {config.publish.map((evt, i) => (
          <Card key={i} className="mb-2">
            <CardContent className="p-3 grid grid-cols-[1fr_1fr_1fr_120px_40px] gap-2 items-center">
              <Input value={evt.eventType} onChange={(e) => { const publish = [...config.publish]; publish[i] = { ...evt, eventType: e.target.value }; onChange({ ...config, publish }); }} placeholder="ProductCreated" className="h-8 text-sm" />
              <Input value={evt.topic} onChange={(e) => { const publish = [...config.publish]; publish[i] = { ...evt, topic: e.target.value }; onChange({ ...config, publish }); }} placeholder="domain-events" className="h-8 text-sm" />
              <Input value={evt.payloadExpression} onChange={(e) => { const publish = [...config.publish]; publish[i] = { ...evt, payloadExpression: e.target.value }; onChange({ ...config, publish }); }} placeholder="payload expr" className="h-8 text-sm" />
              <Select value={evt.condition} onChange={(e) => { const publish = [...config.publish]; publish[i] = { ...evt, condition: e.target.value as EventPublish['condition'] }; onChange({ ...config, publish }); }} options={[
                { value: 'onSuccess', label: 'On Success' }, { value: 'onFailure', label: 'On Failure' }, { value: 'always', label: 'Always' },
              ]} className="h-8 text-sm" />
              <Button variant="ghost" size="icon" onClick={() => onChange({ ...config, publish: config.publish.filter((_, j) => j !== i) })}><Trash2 className="h-4 w-4 text-[var(--destructive)]" /></Button>
            </CardContent>
          </Card>
        ))}
        {config.publish.length === 0 && <p className="text-sm text-[var(--muted-foreground)]">No events published</p>}
      </div>
    </div>
  );
}
