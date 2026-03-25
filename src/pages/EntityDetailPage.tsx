import React, { useState } from 'react';
import { useModuleStore } from '@/store/module-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Tabs } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Plus, Trash2, GripVertical, Table2, Link2, Code, ListTree, Settings,
} from 'lucide-react';
import type { FieldType, RelationshipType } from '@/types/module-definition';

const FIELD_TYPES: { value: FieldType; label: string }[] = [
  { value: 'String', label: 'String' },
  { value: 'Long', label: 'Long' },
  { value: 'Integer', label: 'Integer' },
  { value: 'Double', label: 'Double' },
  { value: 'BigDecimal', label: 'BigDecimal' },
  { value: 'Boolean', label: 'Boolean' },
  { value: 'LocalDate', label: 'LocalDate' },
  { value: 'LocalDateTime', label: 'LocalDateTime' },
  { value: 'Instant', label: 'Instant' },
  { value: 'UUID', label: 'UUID' },
  { value: 'byte[]', label: 'byte[]' },
  { value: 'enum', label: 'Enum' },
  { value: 'valueObject', label: 'Value Object' },
];

const REL_TYPES: { value: RelationshipType; label: string }[] = [
  { value: 'ONE_TO_ONE', label: 'One to One' },
  { value: 'ONE_TO_MANY', label: 'One to Many' },
  { value: 'MANY_TO_ONE', label: 'Many to One' },
  { value: 'MANY_TO_MANY', label: 'Many to Many' },
];

export function EntityDetailPage() {
  const {
    definition, selectedEntityId, updateEntity, addField, updateField, deleteField,
    addRelationship, deleteRelationship, addDomainMethod, deleteDomainMethod,
  } = useModuleStore();

  const entity = definition.entities.find((e) => e.id === selectedEntityId);
  const [activeTab, setActiveTab] = useState('fields');

  if (!entity) {
    return <div className="text-[var(--muted-foreground)] p-8 text-center">Select an entity from the list</div>;
  }

  const entityNames = definition.entities.filter((e) => e.id !== entity.id).map((e) => e.name);
  const enumNames = definition.enums.map((e) => e.name);

  const tabs = [
    { id: 'fields', label: 'Fields', icon: <Table2 className="h-4 w-4" />, count: entity.fields.length },
    { id: 'relationships', label: 'Relationships', icon: <Link2 className="h-4 w-4" />, count: entity.relationships.length },
    { id: 'methods', label: 'Methods', icon: <Code className="h-4 w-4" />, count: entity.methods.length },
    { id: 'indexes', label: 'Indexes', icon: <ListTree className="h-4 w-4" />, count: entity.indexes.length },
    { id: 'settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Entity header */}
      <div className="mb-4 flex items-center gap-4">
        <Input
          className="text-xl font-bold bg-transparent border-none p-0 h-auto focus-visible:ring-0 max-w-xs"
          value={entity.name}
          onChange={(e) => updateEntity(entity.id, { name: e.target.value })}
          placeholder="EntityName"
        />
        <Input
          className="text-sm text-[var(--muted-foreground)] bg-transparent border-none p-0 h-auto focus-visible:ring-0 flex-1"
          value={entity.description}
          onChange={(e) => updateEntity(entity.id, { description: e.target.value })}
          placeholder="Entity description..."
        />
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === 'fields' && (
          <div className="pt-4 space-y-2">
            <div className="flex justify-end">
              <Button size="sm" onClick={() => addField(entity.id)}>
                <Plus className="h-4 w-4 mr-1" /> Add Field
              </Button>
            </div>
            {/* Field table header */}
            <div className="grid grid-cols-[40px_1fr_1fr_80px_80px_80px_80px_40px] gap-2 px-3 py-2 text-xs font-medium text-[var(--muted-foreground)] border-b border-[var(--border)]">
              <div></div>
              <div>Name</div>
              <div>Type</div>
              <div>PK</div>
              <div>Nullable</div>
              <div>Unique</div>
              <div>Generated</div>
              <div></div>
            </div>
            {/* Field rows */}
            {entity.fields.map((field) => (
              <div
                key={field.id}
                className="grid grid-cols-[40px_1fr_1fr_80px_80px_80px_80px_40px] gap-2 px-3 py-2 items-center rounded hover:bg-[var(--accent)] group"
              >
                <GripVertical className="h-4 w-4 text-[var(--muted-foreground)] cursor-grab" />
                <Input
                  value={field.name}
                  onChange={(e) => updateField(entity.id, field.id, { name: e.target.value })}
                  placeholder="fieldName"
                  className="h-8 text-sm"
                />
                <div className="flex gap-1">
                  <Select
                    value={field.type}
                    onChange={(e) => updateField(entity.id, field.id, { type: e.target.value as FieldType })}
                    options={FIELD_TYPES}
                    className="h-8 text-sm"
                  />
                  {field.type === 'enum' && (
                    <Select
                      value={field.enumType || ''}
                      onChange={(e) => updateField(entity.id, field.id, { enumType: e.target.value })}
                      options={[{ value: '', label: 'Select...' }, ...enumNames.map((n) => ({ value: n, label: n }))]}
                      className="h-8 text-sm"
                    />
                  )}
                </div>
                <Checkbox
                  checked={field.primaryKey}
                  onChange={(e) => updateField(entity.id, field.id, { primaryKey: (e.target as HTMLInputElement).checked })}
                />
                <Checkbox
                  checked={field.nullable}
                  onChange={(e) => updateField(entity.id, field.id, { nullable: (e.target as HTMLInputElement).checked })}
                />
                <Checkbox
                  checked={field.unique}
                  onChange={(e) => updateField(entity.id, field.id, { unique: (e.target as HTMLInputElement).checked })}
                />
                <Checkbox
                  checked={field.generated}
                  onChange={(e) => updateField(entity.id, field.id, { generated: (e.target as HTMLInputElement).checked })}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100"
                  onClick={() => deleteField(entity.id, field.id)}
                >
                  <Trash2 className="h-4 w-4 text-[var(--destructive)]" />
                </Button>
              </div>
            ))}
            {entity.fields.length === 0 && (
              <div className="text-center py-8 text-sm text-[var(--muted-foreground)]">No fields yet. Add your first field above.</div>
            )}
          </div>
        )}

        {activeTab === 'relationships' && (
          <div className="pt-4 space-y-3">
            <div className="flex justify-end">
              <Button size="sm" onClick={() => addRelationship(entity.id)}>
                <Plus className="h-4 w-4 mr-1" /> Add Relationship
              </Button>
            </div>
            {entity.relationships.map((rel) => (
              <Card key={rel.id}>
                <CardContent className="p-4 grid grid-cols-4 gap-3 items-center">
                  <div>
                    <label className="text-xs text-[var(--muted-foreground)] mb-1 block">Name</label>
                    <Input value={rel.name} onChange={(e) => {
                      const rels = entity.relationships.map((r) => r.id === rel.id ? { ...r, name: e.target.value } : r);
                      updateEntity(entity.id, { relationships: rels });
                    }} className="h-8 text-sm" placeholder="relationship name" />
                  </div>
                  <div>
                    <label className="text-xs text-[var(--muted-foreground)] mb-1 block">Type</label>
                    <Select
                      value={rel.type}
                      onChange={(e) => {
                        const rels = entity.relationships.map((r) => r.id === rel.id ? { ...r, type: e.target.value as RelationshipType } : r);
                        updateEntity(entity.id, { relationships: rels });
                      }}
                      options={REL_TYPES}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-[var(--muted-foreground)] mb-1 block">Target Entity</label>
                    <Select
                      value={rel.targetEntity}
                      onChange={(e) => {
                        const rels = entity.relationships.map((r) => r.id === rel.id ? { ...r, targetEntity: e.target.value } : r);
                        updateEntity(entity.id, { relationships: rels });
                      }}
                      options={[{ value: '', label: 'Select...' }, ...entityNames.map((n) => ({ value: n, label: n }))]}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div className="flex items-end justify-end">
                    <Button variant="ghost" size="icon" onClick={() => deleteRelationship(entity.id, rel.id)}>
                      <Trash2 className="h-4 w-4 text-[var(--destructive)]" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {entity.relationships.length === 0 && (
              <div className="text-center py-8 text-sm text-[var(--muted-foreground)]">No relationships defined.</div>
            )}
          </div>
        )}

        {activeTab === 'methods' && (
          <div className="pt-4 space-y-3">
            <div className="flex justify-end">
              <Button size="sm" onClick={() => addDomainMethod(entity.id)}>
                <Plus className="h-4 w-4 mr-1" /> Add Method
              </Button>
            </div>
            {entity.methods.map((m) => (
              <Card key={m.id}>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-3 flex-1">
                      <Input
                        value={m.returnType}
                        onChange={(e) => {
                          const methods = entity.methods.map((x) => x.id === m.id ? { ...x, returnType: e.target.value } : x);
                          updateEntity(entity.id, { methods });
                        }}
                        placeholder="Return type"
                        className="h-8 text-sm w-32"
                      />
                      <Input
                        value={m.name}
                        onChange={(e) => {
                          const methods = entity.methods.map((x) => x.id === m.id ? { ...x, name: e.target.value } : x);
                          updateEntity(entity.id, { methods });
                        }}
                        placeholder="methodName"
                        className="h-8 text-sm flex-1"
                      />
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => deleteDomainMethod(entity.id, m.id)}>
                      <Trash2 className="h-4 w-4 text-[var(--destructive)]" />
                    </Button>
                  </div>
                  <Textarea
                    value={m.body}
                    onChange={(e) => {
                      const methods = entity.methods.map((x) => x.id === m.id ? { ...x, body: e.target.value } : x);
                      updateEntity(entity.id, { methods });
                    }}
                    placeholder="Method body (Java code)"
                    className="font-mono text-sm"
                    rows={4}
                  />
                </CardContent>
              </Card>
            ))}
            {entity.methods.length === 0 && (
              <div className="text-center py-8 text-sm text-[var(--muted-foreground)]">No domain methods. Add business logic methods here.</div>
            )}
          </div>
        )}

        {activeTab === 'indexes' && (
          <div className="pt-4 space-y-3">
            <div className="flex justify-end">
              <Button size="sm" onClick={() => {
                const indexes = [...entity.indexes, { name: `idx_${entity.name.toLowerCase()}_new`, columns: [], unique: false }];
                updateEntity(entity.id, { indexes });
              }}>
                <Plus className="h-4 w-4 mr-1" /> Add Index
              </Button>
            </div>
            {entity.indexes.map((idx, i) => (
              <Card key={i}>
                <CardContent className="p-4 flex items-center gap-4">
                  <Input
                    value={idx.name}
                    onChange={(e) => {
                      const indexes = [...entity.indexes];
                      indexes[i] = { ...idx, name: e.target.value };
                      updateEntity(entity.id, { indexes });
                    }}
                    placeholder="index_name"
                    className="h-8 text-sm w-60"
                  />
                  <Input
                    value={idx.columns.join(', ')}
                    onChange={(e) => {
                      const indexes = [...entity.indexes];
                      indexes[i] = { ...idx, columns: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) };
                      updateEntity(entity.id, { indexes });
                    }}
                    placeholder="col1, col2"
                    className="h-8 text-sm flex-1"
                  />
                  <Checkbox
                    label="Unique"
                    checked={idx.unique}
                    onChange={(e) => {
                      const indexes = [...entity.indexes];
                      indexes[i] = { ...idx, unique: (e.target as HTMLInputElement).checked };
                      updateEntity(entity.id, { indexes });
                    }}
                  />
                  <Button variant="ghost" size="icon" onClick={() => {
                    updateEntity(entity.id, { indexes: entity.indexes.filter((_, j) => j !== i) });
                  }}>
                    <Trash2 className="h-4 w-4 text-[var(--destructive)]" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="pt-4 max-w-lg space-y-4">
            <div>
              <label className="text-sm font-medium mb-1 block">Table Name</label>
              <Input
                value={entity.tableName}
                onChange={(e) => updateEntity(entity.id, { tableName: e.target.value })}
                placeholder={entity.name ? entity.name.toLowerCase() + 's' : 'table_name'}
              />
            </div>
            <div className="space-y-3">
              <Checkbox
                id="auditable"
                label="Auditable — adds createdBy, createdAt, updatedBy, updatedAt"
                checked={entity.auditable}
                onChange={(e) => updateEntity(entity.id, { auditable: (e.target as HTMLInputElement).checked })}
              />
              <Checkbox
                id="softDelete"
                label="Soft Delete — adds deleted flag instead of hard delete"
                checked={entity.softDelete}
                onChange={(e) => updateEntity(entity.id, { softDelete: (e.target as HTMLInputElement).checked })}
              />
              <Checkbox
                id="versioned"
                label="Versioned — adds @Version for optimistic locking"
                checked={entity.versioned}
                onChange={(e) => updateEntity(entity.id, { versioned: (e.target as HTMLInputElement).checked })}
              />
            </div>
          </div>
        )}
      </Tabs>
    </div>
  );
}
