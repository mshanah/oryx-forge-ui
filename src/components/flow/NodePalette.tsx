import React from 'react';
import {
  Play, ShieldCheck, GitBranch, Variable, Database,
  Cable, CornerDownRight, AlertTriangle, Repeat, ShieldAlert,
} from 'lucide-react';
import type { FlowNodeType } from '@/types/module-definition';

interface PaletteItem {
  type: FlowNodeType;
  label: string;
  icon: React.ReactNode;
  color: string;
  description: string;
}

const paletteItems: PaletteItem[] = [
  { type: 'start', label: 'Start', icon: <Play className="h-4 w-4" />, color: 'text-emerald-400 border-emerald-400/30', description: 'Entry point' },
  { type: 'validation', label: 'Validate', icon: <ShieldCheck className="h-4 w-4" />, color: 'text-orange-400 border-orange-400/30', description: 'Validate input' },
  { type: 'condition', label: 'Condition', icon: <GitBranch className="h-4 w-4" />, color: 'text-yellow-400 border-yellow-400/30', description: 'If/else branch' },
  { type: 'assignment', label: 'Assign', icon: <Variable className="h-4 w-4" />, color: 'text-blue-400 border-blue-400/30', description: 'Set variable' },
  { type: 'repositoryCall', label: 'Repository', icon: <Database className="h-4 w-4" />, color: 'text-purple-400 border-purple-400/30', description: 'Call repository' },
  { type: 'portCall', label: 'Port Call', icon: <Cable className="h-4 w-4" />, color: 'text-teal-400 border-teal-400/30', description: 'Call a port' },
  { type: 'return', label: 'Return', icon: <CornerDownRight className="h-4 w-4" />, color: 'text-emerald-400 border-emerald-400/30', description: 'Return result' },
  { type: 'throwException', label: 'Throw', icon: <AlertTriangle className="h-4 w-4" />, color: 'text-red-400 border-red-400/30', description: 'Throw exception' },
  { type: 'loop', label: 'Loop', icon: <Repeat className="h-4 w-4" />, color: 'text-indigo-400 border-indigo-400/30', description: 'For-each loop' },
  { type: 'tryCatch', label: 'Try/Catch', icon: <ShieldAlert className="h-4 w-4" />, color: 'text-amber-400 border-amber-400/30', description: 'Error handling' },
];

interface Props {
  onAddNode: (type: FlowNodeType) => void;
}

export function NodePalette({ onAddNode }: Props) {
  const onDragStart = (event: React.DragEvent, nodeType: FlowNodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="w-48 border-r border-[var(--border)] bg-[var(--card)] p-3 space-y-1 overflow-y-auto">
      <h3 className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-2">Node Palette</h3>
      {paletteItems.map((item) => (
        <div
          key={item.type}
          draggable
          onDragStart={(e) => onDragStart(e, item.type)}
          onClick={() => onAddNode(item.type)}
          className={`flex items-center gap-2 px-2 py-1.5 rounded border cursor-grab active:cursor-grabbing hover:bg-[var(--accent)] transition-colors ${item.color}`}
        >
          {item.icon}
          <div>
            <div className="text-xs font-medium">{item.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
