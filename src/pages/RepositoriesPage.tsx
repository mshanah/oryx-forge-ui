import React, { useState } from 'react';
import { useModuleStore } from '@/store/module-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, Box } from 'lucide-react';

export function RepositoriesPage() {
  const { definition, addRepository, updateRepository, deleteRepository, addRepoMethod, deleteRepoMethod } = useModuleStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = definition.repositories.find((r) => r.id === selectedId);

  if (definition.repositories.length === 0) {
    return <EmptyState icon={<Box className="h-12 w-12" />} title="No repositories" description="Repositories define data access ports for your entities." actionLabel="Add Repository" onAction={() => { const id = addRepository(); setSelectedId(id); }} />;
  }

  const updateMethod = (repoId: string, methodId: string, field: string, value: string) => {
    const repo = definition.repositories.find((r) => r.id === repoId);
    if (!repo) return;
    const methods = repo.methods.map((m) => m.id === methodId ? { ...m, [field]: value } : m);
    updateRepository(repoId, { methods });
  };

  return (
    <div className="flex gap-4 h-[calc(100vh-8rem)]">
      <div className="w-56 flex-shrink-0 border-r border-[var(--border)] pr-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Repositories</h2>
          <Button size="sm" variant="ghost" onClick={() => { const id = addRepository(); setSelectedId(id); }}><Plus className="h-4 w-4" /></Button>
        </div>
        <div className="space-y-1">
          {definition.repositories.map((r) => (
            <div key={r.id} onClick={() => setSelectedId(r.id)} className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer text-sm ${selectedId === r.id ? 'bg-[var(--primary)]/10 text-[var(--primary)]' : 'hover:bg-[var(--accent)]'}`}>
              <span className="truncate">{r.entityName || 'Unnamed'}Repo</span>
              <Badge variant="secondary" className="text-xs px-1.5 py-0">{r.methods.length}</Badge>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {!selected ? <div className="text-center py-12 text-[var(--muted-foreground)]">Select a repository</div> : (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Select value={selected.entityName} onChange={(e) => updateRepository(selected.id, { entityName: e.target.value })} options={[{ value: '', label: 'Select Entity...' }, ...definition.entities.map((e) => ({ value: e.name, label: e.name }))]} className="w-56" />
              <Button variant="destructive" size="sm" onClick={() => { deleteRepository(selected.id); setSelectedId(null); }}><Trash2 className="h-4 w-4 mr-1" />Delete</Button>
            </div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Custom Methods</h3>
              <Button size="sm" onClick={() => addRepoMethod(selected.id)}><Plus className="h-4 w-4 mr-1" />Add Method</Button>
            </div>
            {selected.methods.map((m) => (
              <Card key={m.id}>
                <CardContent className="p-3 space-y-2">
                  <div className="grid grid-cols-[1fr_1fr_120px_32px] gap-2">
                    <Input value={m.name} onChange={(e) => updateMethod(selected.id, m.id, 'name', e.target.value)} placeholder="findByStatus" className="h-8 text-sm font-mono" />
                    <Input value={m.returnType} onChange={(e) => updateMethod(selected.id, m.id, 'returnType', e.target.value)} placeholder="List<Product>" className="h-8 text-sm font-mono" />
                    <Select value={m.queryType} onChange={(e) => updateMethod(selected.id, m.id, 'queryType', e.target.value)} options={[{ value: 'derived', label: 'Derived' }, { value: 'jpql', label: 'JPQL' }, { value: 'native', label: 'Native' }]} className="h-8 text-sm" />
                    <Button variant="ghost" size="icon" onClick={() => deleteRepoMethod(selected.id, m.id)}><Trash2 className="h-4 w-4 text-[var(--destructive)]" /></Button>
                  </div>
                  {m.queryType !== 'derived' && (
                    <Textarea value={m.query || ''} onChange={(e) => updateMethod(selected.id, m.id, 'query', e.target.value)} placeholder="SELECT e FROM Product e WHERE e.status = :status" className="font-mono text-xs" rows={2} />
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
