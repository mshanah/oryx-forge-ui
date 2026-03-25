import React, { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import {
  Play, ShieldCheck, GitBranch, Variable, Database,
  Cable, CornerDownRight, AlertTriangle, Repeat, ShieldAlert,
} from 'lucide-react';

const baseStyle = 'px-3 py-2 rounded-lg border-2 shadow-md min-w-[160px] text-sm';
const handleStyle = { width: 10, height: 10 };

// --- Start Node ---
export const StartNode = memo(({ data }: NodeProps) => (
  <div className={`${baseStyle} bg-emerald-900/50 border-emerald-500 text-emerald-100`}>
    <div className="flex items-center gap-2">
      <Play className="h-4 w-4" />
      <span className="font-medium">{(data as any).label || 'Start'}</span>
    </div>
    <Handle type="source" position={Position.Bottom} style={handleStyle} className="!bg-emerald-400" />
  </div>
));

// --- Validation Node ---
export const ValidationNode = memo(({ data }: NodeProps) => (
  <div className={`${baseStyle} bg-orange-900/50 border-orange-500 text-orange-100`}>
    <Handle type="target" position={Position.Top} style={handleStyle} className="!bg-orange-400" />
    <div className="flex items-center gap-2">
      <ShieldCheck className="h-4 w-4" />
      <span className="font-medium">{(data as any).label || 'Validate'}</span>
    </div>
    {(data as any).expression && <div className="text-xs mt-1 opacity-70 font-mono">{(data as any).expression}</div>}
    <Handle type="source" position={Position.Bottom} style={handleStyle} className="!bg-orange-400" />
  </div>
));

// --- Condition Node ---
export const ConditionNode = memo(({ data }: NodeProps) => (
  <div className={`${baseStyle} bg-yellow-900/50 border-yellow-500 text-yellow-100 transform rotate-0`}>
    <Handle type="target" position={Position.Top} style={handleStyle} className="!bg-yellow-400" />
    <div className="flex items-center gap-2">
      <GitBranch className="h-4 w-4" />
      <span className="font-medium">{(data as any).label || 'Condition'}</span>
    </div>
    {(data as any).expression && <div className="text-xs mt-1 opacity-70 font-mono">{(data as any).expression}</div>}
    <Handle type="source" position={Position.Bottom} id="true" style={{ ...handleStyle, left: '30%' }} className="!bg-green-400" />
    <Handle type="source" position={Position.Bottom} id="false" style={{ ...handleStyle, left: '70%' }} className="!bg-red-400" />
  </div>
));

// --- Assignment Node ---
export const AssignmentNode = memo(({ data }: NodeProps) => (
  <div className={`${baseStyle} bg-blue-900/50 border-blue-500 text-blue-100`}>
    <Handle type="target" position={Position.Top} style={handleStyle} className="!bg-blue-400" />
    <div className="flex items-center gap-2">
      <Variable className="h-4 w-4" />
      <span className="font-medium">{(data as any).label || 'Assign'}</span>
    </div>
    {(data as any).variable && (
      <div className="text-xs mt-1 opacity-70 font-mono">{(data as any).variable} = {(data as any).expression}</div>
    )}
    <Handle type="source" position={Position.Bottom} style={handleStyle} className="!bg-blue-400" />
  </div>
));

// --- Repository Call Node ---
export const RepositoryCallNode = memo(({ data }: NodeProps) => (
  <div className={`${baseStyle} bg-purple-900/50 border-purple-500 text-purple-100`}>
    <Handle type="target" position={Position.Top} style={handleStyle} className="!bg-purple-400" />
    <div className="flex items-center gap-2">
      <Database className="h-4 w-4" />
      <span className="font-medium">{(data as any).label || 'Repository Call'}</span>
    </div>
    {(data as any).repository && (
      <div className="text-xs mt-1 opacity-70 font-mono">{(data as any).repository}.{(data as any).method}()</div>
    )}
    <Handle type="source" position={Position.Bottom} style={handleStyle} className="!bg-purple-400" />
  </div>
));

// --- Port Call Node ---
export const PortCallNode = memo(({ data }: NodeProps) => (
  <div className={`${baseStyle} bg-teal-900/50 border-teal-500 text-teal-100`}>
    <Handle type="target" position={Position.Top} style={handleStyle} className="!bg-teal-400" />
    <div className="flex items-center gap-2">
      <Cable className="h-4 w-4" />
      <span className="font-medium">{(data as any).label || 'Port Call'}</span>
    </div>
    {(data as any).port && (
      <div className="text-xs mt-1 opacity-70 font-mono">{(data as any).port}.{(data as any).method}()</div>
    )}
    <Handle type="source" position={Position.Bottom} style={handleStyle} className="!bg-teal-400" />
  </div>
));

// --- Return Node ---
export const ReturnNode = memo(({ data }: NodeProps) => (
  <div className={`${baseStyle} bg-emerald-900/50 border-emerald-400 text-emerald-100 rounded-full`}>
    <Handle type="target" position={Position.Top} style={handleStyle} className="!bg-emerald-400" />
    <div className="flex items-center gap-2 justify-center">
      <CornerDownRight className="h-4 w-4" />
      <span className="font-medium">{(data as any).label || 'Return'}</span>
    </div>
    {(data as any).expression && <div className="text-xs mt-1 opacity-70 font-mono text-center">{(data as any).expression}</div>}
  </div>
));

// --- Throw Exception Node ---
export const ThrowExceptionNode = memo(({ data }: NodeProps) => (
  <div className={`${baseStyle} bg-red-900/50 border-red-500 text-red-100`}>
    <Handle type="target" position={Position.Top} style={handleStyle} className="!bg-red-400" />
    <div className="flex items-center gap-2">
      <AlertTriangle className="h-4 w-4" />
      <span className="font-medium">{(data as any).label || 'Throw'}</span>
    </div>
    {(data as any).exceptionType && <div className="text-xs mt-1 opacity-70 font-mono">{(data as any).exceptionType}</div>}
  </div>
));

// --- Loop Node ---
export const LoopNode = memo(({ data }: NodeProps) => (
  <div className={`${baseStyle} bg-indigo-900/50 border-indigo-500 text-indigo-100 rounded-xl`}>
    <Handle type="target" position={Position.Top} style={handleStyle} className="!bg-indigo-400" />
    <div className="flex items-center gap-2">
      <Repeat className="h-4 w-4" />
      <span className="font-medium">{(data as any).label || 'Loop'}</span>
    </div>
    {(data as any).collection && <div className="text-xs mt-1 opacity-70 font-mono">for ({(data as any).variable} : {(data as any).collection})</div>}
    <Handle type="source" position={Position.Bottom} id="body" style={{ ...handleStyle, left: '30%' }} className="!bg-indigo-300" />
    <Handle type="source" position={Position.Bottom} id="next" style={{ ...handleStyle, left: '70%' }} className="!bg-indigo-400" />
  </div>
));

// --- Try/Catch Node ---
export const TryCatchNode = memo(({ data }: NodeProps) => (
  <div className={`${baseStyle} bg-amber-900/50 border-amber-500 text-amber-100 rounded-xl`}>
    <Handle type="target" position={Position.Top} style={handleStyle} className="!bg-amber-400" />
    <div className="flex items-center gap-2">
      <ShieldAlert className="h-4 w-4" />
      <span className="font-medium">{(data as any).label || 'Try/Catch'}</span>
    </div>
    {(data as any).exceptionType && <div className="text-xs mt-1 opacity-70 font-mono">catch ({(data as any).exceptionType})</div>}
    <Handle type="source" position={Position.Bottom} id="try" style={{ ...handleStyle, left: '30%' }} className="!bg-green-400" />
    <Handle type="source" position={Position.Bottom} id="catch" style={{ ...handleStyle, left: '70%' }} className="!bg-red-400" />
  </div>
));

// Export the nodeTypes map for React Flow
export const nodeTypes = {
  start: StartNode,
  validation: ValidationNode,
  condition: ConditionNode,
  assignment: AssignmentNode,
  repositoryCall: RepositoryCallNode,
  portCall: PortCallNode,
  return: ReturnNode,
  throwException: ThrowExceptionNode,
  loop: LoopNode,
  tryCatch: TryCatchNode,
};
