import React from 'react';
import { useModuleStore } from '@/store/module-store';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Badge } from '@/components/ui/badge';
import { EntityDetailPage } from './EntityDetailPage';
import { Plus, Database, Trash2 } from 'lucide-react';

export function EntitiesPage() {
  const { definition, addEntity, selectEntity, selectedEntityId, deleteEntity } = useModuleStore();

  if (definition.entities.length === 0) {
    return (
      <EmptyState
        icon={<Database className="h-12 w-12" />}
        title="No entities yet"
        description="Entities are the core domain objects of your module. Start by adding your first entity."
        actionLabel="Add Entity"
        onAction={() => addEntity()}
      />
    );
  }

  return (
    <div className="flex gap-4 h-[calc(100vh-8rem)]">
      {/* Entity list (left) */}
      <div className="w-64 flex-shrink-0 flex flex-col border-r border-[var(--border)] pr-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Entities</h2>
          <Button size="sm" variant="ghost" onClick={() => addEntity()}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-1">
          {definition.entities.map((e) => (
            <div
              key={e.id}
              onClick={() => selectEntity(e.id)}
              className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer group text-sm transition-colors ${
                selectedEntityId === e.id
                  ? 'bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30'
                  : 'hover:bg-[var(--accent)] text-[var(--foreground)]'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <Database className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">{e.name || 'Unnamed'}</span>
              </div>
              <div className="flex items-center gap-1">
                <Badge variant="secondary" className="text-xs px-1.5 py-0">{e.fields.length}</Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 opacity-0 group-hover:opacity-100"
                  onClick={(ev) => { ev.stopPropagation(); deleteEntity(e.id); }}
                >
                  <Trash2 className="h-3 w-3 text-[var(--destructive)]" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Entity detail (right) */}
      <div className="flex-1 overflow-y-auto">
        <EntityDetailPage />
      </div>
    </div>
  );
}
