import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';
import type { NotificationConfig, NotificationEntry } from '@/types/module-definition';

interface Props { config: NotificationConfig; onChange: (c: NotificationConfig) => void; }

export function NotificationsEditor({ config, onChange }: Props) {
  const add = () => onChange({ ...config, notifications: [...config.notifications, { channel: 'email', templateId: '', recipientExpression: '', condition: '' }] });

  return (
    <div className="space-y-4">
      <Checkbox id="notif-enabled" label="Enable notifications" checked={config.enabled} onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })} />
      {config.enabled && (
        <>
          <Button size="sm" variant="outline" onClick={add}><Plus className="h-3 w-3 mr-1" />Add Notification</Button>
          {config.notifications.map((n, i) => (
            <Card key={i}>
              <CardContent className="p-3 grid grid-cols-[120px_1fr_1fr_1fr_40px] gap-2 items-center">
                <Select value={n.channel} onChange={(e) => { const notifications = [...config.notifications]; notifications[i] = { ...n, channel: e.target.value as NotificationEntry['channel'] }; onChange({ ...config, notifications }); }} options={[
                  { value: 'email', label: 'Email' }, { value: 'sms', label: 'SMS' }, { value: 'push', label: 'Push' }, { value: 'inApp', label: 'In-App' },
                ]} className="h-8 text-sm" />
                <Input value={n.templateId} onChange={(e) => { const notifications = [...config.notifications]; notifications[i] = { ...n, templateId: e.target.value }; onChange({ ...config, notifications }); }} placeholder="Template ID" className="h-8 text-sm" />
                <Input value={n.recipientExpression} onChange={(e) => { const notifications = [...config.notifications]; notifications[i] = { ...n, recipientExpression: e.target.value }; onChange({ ...config, notifications }); }} placeholder="Recipient expr" className="h-8 text-sm" />
                <Input value={n.condition} onChange={(e) => { const notifications = [...config.notifications]; notifications[i] = { ...n, condition: e.target.value }; onChange({ ...config, notifications }); }} placeholder="Condition" className="h-8 text-sm" />
                <Button variant="ghost" size="icon" onClick={() => onChange({ ...config, notifications: config.notifications.filter((_, j) => j !== i) })}><Trash2 className="h-4 w-4 text-[var(--destructive)]" /></Button>
              </CardContent>
            </Card>
          ))}
        </>
      )}
    </div>
  );
}
