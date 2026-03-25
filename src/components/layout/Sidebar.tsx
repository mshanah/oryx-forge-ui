import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  Box, Database, GitBranch, Zap, Globe, TestTubes, Settings,
  AlertTriangle, Radio, Clock, FileText, Heart, LayoutDashboard,
  List, ChevronLeft, Code2
} from 'lucide-react';
import { useModuleStore } from '@/store/module-store';

const navItems = [
  { to: '', icon: LayoutDashboard, label: 'Overview', end: true },
  { to: 'entities', icon: Database, label: 'Entities' },
  { to: 'enums', icon: List, label: 'Enums' },
  { to: 'repositories', icon: Box, label: 'Repositories' },
  { to: 'use-cases', icon: GitBranch, label: 'Use Cases' },
  { to: 'rest', icon: Globe, label: 'REST API' },
  { to: 'events', icon: Zap, label: 'Events' },
  { to: 'exceptions', icon: AlertTriangle, label: 'Exceptions' },
  { to: 'jobs', icon: Clock, label: 'Scheduled Jobs' },
  { to: 'dtos', icon: FileText, label: 'Response DTOs' },
  { to: 'health', icon: Heart, label: 'Health Checks' },
  { to: 'tests', icon: TestTubes, label: 'Tests' },
  { to: 'config', icon: Settings, label: 'Configuration' },
  { to: 'code-preview', icon: Code2, label: 'Code Preview' },
];

export function Sidebar() {
  const { moduleName } = useParams();
  const definition = useModuleStore((s) => s.definition);
  const dirty = useModuleStore((s) => s.dirty);

  return (
    <aside className="w-60 border-r border-[var(--border)] bg-[var(--card)] flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-[var(--border)]">
        <NavLink to="/" className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] text-sm mb-3">
          <ChevronLeft className="h-4 w-4" /> All Modules
        </NavLink>
        <h2 className="font-bold text-lg truncate flex items-center gap-2">
          {definition.module.name || 'New Module'}
          {dirty && <span className="h-2 w-2 rounded-full bg-[var(--warning)]" />}
        </h2>
        <p className="text-xs text-[var(--muted-foreground)]">v{definition.module.version}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={moduleName ? `/module/${moduleName}/${item.to}` : item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-2 text-sm transition-colors',
                isActive
                  ? 'text-[var(--primary)] bg-[var(--primary)]/10 border-r-2 border-[var(--primary)]'
                  : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)]'
              )
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[var(--border)] text-xs text-[var(--muted-foreground)]">
        Oryx Forge v1.0
      </div>
    </aside>
  );
}
