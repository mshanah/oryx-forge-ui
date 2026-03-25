import React from 'react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, X } from 'lucide-react';
import type { SecurityConfig } from '@/types/module-definition';

interface Props {
  config: SecurityConfig;
  onChange: (config: SecurityConfig) => void;
}

export function SecurityEditor({ config, onChange }: Props) {
  const addRole = () => onChange({ ...config, roles: [...config.roles, ''] });
  const addPermission = () => onChange({ ...config, permissions: [...config.permissions, ''] });

  return (
    <div className="space-y-4">
      <Checkbox
        id="sec-enabled"
        label="Enable security checks"
        checked={config.enabled}
        onChange={(e) => onChange({ ...config, enabled: (e.target as HTMLInputElement).checked })}
      />
      {config.enabled && (
        <>
          {/* Roles */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">Required Roles</label>
              <Button size="sm" variant="outline" onClick={addRole}><Plus className="h-3 w-3 mr-1" />Role</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {config.roles.map((role, i) => (
                <div key={i} className="flex items-center gap-1 bg-[var(--secondary)] rounded px-2 py-1">
                  <Input
                    value={role}
                    onChange={(e) => { const roles = [...config.roles]; roles[i] = e.target.value; onChange({ ...config, roles }); }}
                    className="h-6 text-xs w-28 bg-transparent border-none p-0"
                    placeholder="ROLE_NAME"
                  />
                  <button onClick={() => onChange({ ...config, roles: config.roles.filter((_, j) => j !== i) })}>
                    <X className="h-3 w-3 text-[var(--muted-foreground)]" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Permissions */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">Required Permissions</label>
              <Button size="sm" variant="outline" onClick={addPermission}><Plus className="h-3 w-3 mr-1" />Permission</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {config.permissions.map((perm, i) => (
                <div key={i} className="flex items-center gap-1 bg-[var(--secondary)] rounded px-2 py-1">
                  <Input
                    value={perm}
                    onChange={(e) => { const permissions = [...config.permissions]; permissions[i] = e.target.value; onChange({ ...config, permissions }); }}
                    className="h-6 text-xs w-36 bg-transparent border-none p-0"
                    placeholder="permission:action"
                  />
                  <button onClick={() => onChange({ ...config, permissions: config.permissions.filter((_, j) => j !== i) })}>
                    <X className="h-3 w-3 text-[var(--muted-foreground)]" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Owner-only */}
          <div className="space-y-2">
            <Checkbox
              id="sec-owner"
              label="Owner-only access"
              checked={config.ownerOnly}
              onChange={(e) => onChange({ ...config, ownerOnly: (e.target as HTMLInputElement).checked })}
            />
            {config.ownerOnly && (
              <Input
                value={config.ownerField || ''}
                onChange={(e) => onChange({ ...config, ownerField: e.target.value })}
                placeholder="createdBy"
                className="w-48"
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}
