import React, { useState } from 'react';
import { useModuleStore } from '@/store/module-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, List, GripVertical } from 'lucide-react';
import type { EnumValue, EnumExtraField } from '@/types/module-definition';

export function EnumsPage() {
  const { definition, addEnum, updateEnum, deleteEnum } = useModuleStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedEnum = definition.enums.find((e) => e.id === selectedId);

  if (definition.enums.length === 0) {
    return (
      <EmptyState
        icon={<List className="h-12 w-12" />}
        title="No enums yet"
        description="Enums define fixed sets of values like Status, Priority, or Category."
        actionLabel="Add Enum"
        onAction={() => { const id = addEnum(); setSelectedId(id); }}
      />
    );
  }

  const addEnumValue = () => {
    if (!selectedEnum) return;
    const values: EnumValue[] = [...selectedEnum.values, { name: 'NEW_VALUE', label: 'New Value', extraValues: {} }];
    updateEnum(selectedEnum.id, { values });
  };

  const updateEnumValue = (index: number, partial: Partial<EnumValue>) => {
    if (!selectedEnum) return;
    const values = selectedEnum.values.map((v, i) => i === index ? { ...v, ...partial } : v);
    updateEnum(selectedEnum.id, { values });
  };

  const deleteEnumValue = (index: number) => {
    if (!selectedEnum) return;
    updateEnum(selectedEnum.id, { values: selectedEnum.values.filter((_, i) => i !== index) });
  };

  const addExtraField = () => {
    if (!selectedEnum) return;
    const extraFields: EnumExtraField[] = [...selectedEnum.extraFields, { name: 'newField', type: 'String' }];
    updateEnum(selectedEnum.id, { extraFields });
  };

  return (
    <div className="flex gap-4 h-[calc(100vh-8rem)]">
      {/* Enum list */}
      <div className="w-56 flex-shrink-0 flex flex-col border-r border-[var(--border)] pr-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Enums</h2>
          <Button size="sm" variant="ghost" onClick={() => { const id = addEnum(); setSelectedId(id); }}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-1">
          {definition.enums.map((e) => (
            <div
              key={e.id}
              onClick={() => setSelectedId(e.id)}
              className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer group text-sm transition-colors ${
                selectedId === e.id
                  ? 'bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30'
                  : 'hover:bg-[var(--accent)]'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <List className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">{e.name}</span>
              </div>
              <Badge variant="secondary" className="text-xs px-1.5 py-0">{e.values.length}</Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Detail */}
      <div className="flex-1 overflow-y-auto">
        {!selectedEnum ? (
          <div className="text-[var(--muted-foreground)] text-center py-12">Select an enum from the list</div>
        ) : (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
              <Input
                className="text-xl font-bold bg-transparent border-none p-0 h-auto focus-visible:ring-0 max-w-xs"
                value={selectedEnum.name}
                onChange={(e) => updateEnum(selectedEnum.id, { name: e.target.value })}
                placeholder="EnumName"
              />
              <Input
                className="text-sm text-[var(--muted-foreground)] bg-transparent border-none p-0 h-auto focus-visible:ring-0 flex-1"
                value={selectedEnum.description}
                onChange={(e) => updateEnum(selectedEnum.id, { description: e.target.value })}
                placeholder="Enum description..."
              />
              <Button variant="destructive" size="sm" onClick={() => { deleteEnum(selectedEnum.id); setSelectedId(null); }}>
                <Trash2 className="h-4 w-4 mr-1" /> Delete
              </Button>
            </div>

            {/* Extra Fields */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold">Extra Fields</h3>
                  <Button size="sm" variant="outline" onClick={addExtraField}>
                    <Plus className="h-3 w-3 mr-1" /> Field
                  </Button>
                </div>
                {selectedEnum.extraFields.length > 0 && (
                  <div className="flex gap-2 flex-wrap">
                    {selectedEnum.extraFields.map((ef, i) => (
                      <div key={i} className="flex items-center gap-1 bg-[var(--secondary)] rounded px-2 py-1">
                        <Input
                          value={ef.name}
                          onChange={(e) => {
                            const extraFields = selectedEnum.extraFields.map((x, j) => j === i ? { ...x, name: e.target.value } : x);
                            updateEnum(selectedEnum.id, { extraFields });
                          }}
                          className="h-6 text-xs w-24 bg-transparent border-none p-0"
                        />
                        <span className="text-xs text-[var(--muted-foreground)]">:</span>
                        <Input
                          value={ef.type}
                          onChange={(e) => {
                            const extraFields = selectedEnum.extraFields.map((x, j) => j === i ? { ...x, type: e.target.value } : x);
                            updateEnum(selectedEnum.id, { extraFields });
                          }}
                          className="h-6 text-xs w-20 bg-transparent border-none p-0"
                        />
                        <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => {
                          updateEnum(selectedEnum.id, { extraFields: selectedEnum.extraFields.filter((_, j) => j !== i) });
                        }}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Enum Values */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold">Values</h3>
                  <Button size="sm" onClick={addEnumValue}>
                    <Plus className="h-4 w-4 mr-1" /> Add Value
                  </Button>
                </div>
                {/* Header */}
                <div className="grid grid-cols-[32px_1fr_1fr_auto_40px] gap-2 text-xs text-[var(--muted-foreground)] font-medium px-1 py-1 border-b border-[var(--border)]">
                  <div></div>
                  <div>Name (UPPER_CASE)</div>
                  <div>Label</div>
                  <div>{selectedEnum.extraFields.map((ef) => ef.name).join(' / ') || ''}</div>
                  <div></div>
                </div>
                {/* Value rows */}
                {selectedEnum.values.map((val, i) => (
                  <div key={i} className="grid grid-cols-[32px_1fr_1fr_auto_40px] gap-2 items-center py-1 group">
                    <GripVertical className="h-4 w-4 text-[var(--muted-foreground)] cursor-grab" />
                    <Input
                      value={val.name}
                      onChange={(e) => updateEnumValue(i, { name: e.target.value })}
                      className="h-8 text-sm font-mono"
                      placeholder="VALUE_NAME"
                    />
                    <Input
                      value={val.label}
                      onChange={(e) => updateEnumValue(i, { label: e.target.value })}
                      className="h-8 text-sm"
                      placeholder="Display label"
                    />
                    <div className="flex gap-1">
                      {selectedEnum.extraFields.map((ef) => (
                        <Input
                          key={ef.name}
                          value={val.extraValues[ef.name] || ''}
                          onChange={(e) => {
                            const extraValues = { ...val.extraValues, [ef.name]: e.target.value };
                            updateEnumValue(i, { extraValues });
                          }}
                          className="h-8 text-sm w-24"
                          placeholder={ef.name}
                        />
                      ))}
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100" onClick={() => deleteEnumValue(i)}>
                      <Trash2 className="h-4 w-4 text-[var(--destructive)]" />
                    </Button>
                  </div>
                ))}
                {selectedEnum.values.length === 0 && (
                  <div className="text-center py-6 text-sm text-[var(--muted-foreground)]">Add values to this enum</div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
