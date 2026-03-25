import React from 'react';
import { useModuleStore } from '@/store/module-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Plus, Trash2, AlertTriangle } from 'lucide-react';

const HTTP_STATUSES = [
  { value: '400', label: '400 Bad Request' }, { value: '401', label: '401 Unauthorized' },
  { value: '403', label: '403 Forbidden' }, { value: '404', label: '404 Not Found' },
  { value: '409', label: '409 Conflict' }, { value: '422', label: '422 Unprocessable' },
  { value: '500', label: '500 Internal Error' },
];

export function ExceptionsPage() {
  const { definition, addException, updateException, deleteException } = useModuleStore();

  return (
    <div className="max-w-3xl space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Exceptions</h1>
        <Button onClick={() => addException()}><Plus className="h-4 w-4 mr-1" />Add Exception</Button>
      </div>
      {definition.exceptions.length === 0 ? (
        <EmptyState icon={<AlertTriangle className="h-12 w-12" />} title="No exceptions" description="Define custom domain exception types" actionLabel="Add Exception" onAction={() => addException()} />
      ) : (
        definition.exceptions.map((ex) => (
          <Card key={ex.id}>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Input value={ex.name} onChange={(e) => updateException(ex.id, { name: e.target.value })} placeholder="ProductNotFoundException" className="flex-1 font-mono" />
                <Select value={String(ex.httpStatus)} onChange={(e) => updateException(ex.id, { httpStatus: parseInt(e.target.value) })} options={HTTP_STATUSES} className="w-56" />
                <Button variant="ghost" size="icon" onClick={() => deleteException(ex.id)}><Trash2 className="h-4 w-4 text-[var(--destructive)]" /></Button>
              </div>
              <Input value={ex.messageTemplate} onChange={(e) => updateException(ex.id, { messageTemplate: e.target.value })} placeholder="Product with id {id} not found" className="text-sm" />
              <div>
                <label className="text-xs text-[var(--muted-foreground)]">Fields (comma-separated)</label>
                <Input value={ex.fields.join(', ')} onChange={(e) => updateException(ex.id, { fields: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} placeholder="id, name" className="text-sm" />
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
