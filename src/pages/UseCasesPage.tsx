import React from 'react';
import { useModuleStore } from '@/store/module-store';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Badge } from '@/components/ui/badge';
import { UseCaseDetailPage } from './UseCaseDetailPage';
import { Plus, GitBranch, Trash2 } from 'lucide-react';

export function UseCasesPage() {
  const { definition, addUseCase, selectUseCase, selectedUseCaseId, deleteUseCase } = useModuleStore();

  if (definition.useCases.length === 0) {
    return (
      <EmptyState
        icon={<GitBranch className="h-12 w-12" />}
        title="No use cases yet"
        description="Use cases contain your business logic — commands that modify data and queries that read it."
        actionLabel="Add Use Case"
        onAction={() => addUseCase()}
      />
    );
  }

  return (
    <div className="flex gap-4 h-[calc(100vh-8rem)]">
      {/* Use case list */}
      <div className="w-64 flex-shrink-0 flex flex-col border-r border-[var(--border)] pr-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Use Cases</h2>
          <Button size="sm" variant="ghost" onClick={() => addUseCase()}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-1">
          {definition.useCases.map((uc) => (
            <div
              key={uc.id}
              onClick={() => selectUseCase(uc.id)}
              className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer group text-sm transition-colors ${
                selectedUseCaseId === uc.id
                  ? 'bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30'
                  : 'hover:bg-[var(--accent)]'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <GitBranch className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">{uc.name || 'Unnamed'}</span>
              </div>
              <div className="flex items-center gap-1">
                <Badge variant={uc.type === 'command' ? 'default' : 'secondary'} className="text-xs px-1.5 py-0">
                  {uc.type === 'command' ? 'CMD' : 'QRY'}
                </Badge>
                <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100" onClick={(ev) => { ev.stopPropagation(); deleteUseCase(uc.id); }}>
                  <Trash2 className="h-3 w-3 text-[var(--destructive)]" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail */}
      <div className="flex-1 overflow-y-auto">
        <UseCaseDetailPage />
      </div>
    </div>
  );
}
