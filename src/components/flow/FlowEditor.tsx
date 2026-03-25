import React, { useCallback, useRef, useState } from 'react';
import {
  ReactFlow, Background, Controls, MiniMap,
  useNodesState, useEdgesState, addEdge,
  type Connection, type Edge, type Node,
  BackgroundVariant,
  type ReactFlowInstance,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { nodeTypes } from './FlowNodeTypes';
import { NodePalette } from './NodePalette';
import { NodePropertiesPanel } from './NodePropertiesPanel';
import { useModuleStore } from '@/store/module-store';
import type { FlowNodeType, FlowNode, FlowEdge } from '@/types/module-definition';
import { nanoid } from 'nanoid';

interface Props {
  useCaseId: string;
}

export function FlowEditor({ useCaseId }: Props) {
  const { definition, updateUseCase } = useModuleStore();
  const uc = definition.useCases.find((u) => u.id === useCaseId);

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Convert store nodes/edges to React Flow format
  const initialNodes: Node[] = (uc?.flow.nodes || []).map((n) => ({
    id: n.id,
    type: n.type,
    position: n.position,
    data: { ...n.data, label: n.label },
  }));

  const initialEdges: Edge[] = (uc?.flow.edges || []).map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    sourceHandle: e.label === 'true' || e.label === 'false' || e.label === 'try' || e.label === 'catch' || e.label === 'body' || e.label === 'next' ? e.label : undefined,
    label: e.label || '',
    animated: true,
    style: { stroke: 'var(--muted-foreground)' },
    labelStyle: { fill: 'var(--foreground)', fontSize: 12 },
  }));

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Sync back to store on changes
  const syncToStore = useCallback(() => {
    if (!uc) return;
    const flowNodes: FlowNode[] = nodes.map((n) => ({
      id: n.id,
      type: n.type as FlowNodeType,
      label: (n.data as any).label || '',
      position: n.position,
      data: n.data as Record<string, any>,
    }));
    const flowEdges: FlowEdge[] = edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      label: (e.label as string) || undefined,
    }));
    updateUseCase(uc.id, { flow: { nodes: flowNodes, edges: flowEdges } });
  }, [nodes, edges, uc, updateUseCase]);

  // Debounced sync
  const syncTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const debouncedSync = useCallback(() => {
    clearTimeout(syncTimeout.current);
    syncTimeout.current = setTimeout(syncToStore, 500);
  }, [syncToStore]);

  const onConnect = useCallback((params: Connection) => {
    setEdges((eds) => addEdge({ ...params, id: nanoid(), animated: true, style: { stroke: 'var(--muted-foreground)' } }, eds));
    debouncedSync();
  }, [setEdges, debouncedSync]);

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  // Drag & drop from palette
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    const type = event.dataTransfer.getData('application/reactflow') as FlowNodeType;
    if (!type || !reactFlowInstance || !reactFlowWrapper.current) return;
    const bounds = reactFlowWrapper.current.getBoundingClientRect();
    const position = reactFlowInstance.screenToFlowPosition({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });
    const newNode: Node = {
      id: nanoid(),
      type,
      position,
      data: { label: type.charAt(0).toUpperCase() + type.slice(1) },
    };
    setNodes((nds) => nds.concat(newNode));
    debouncedSync();
  }, [reactFlowInstance, setNodes, debouncedSync]);

  const handleAddNode = useCallback((type: FlowNodeType) => {
    const newNode: Node = {
      id: nanoid(),
      type,
      position: { x: 250, y: (nodes.length + 1) * 100 },
      data: { label: type.charAt(0).toUpperCase() + type.slice(1) },
    };
    setNodes((nds) => nds.concat(newNode));
    debouncedSync();
  }, [nodes, setNodes, debouncedSync]);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);
  const selectedFlowNode: FlowNode | undefined = selectedNode ? {
    id: selectedNode.id,
    type: selectedNode.type as FlowNodeType,
    label: (selectedNode.data as any).label || '',
    position: selectedNode.position,
    data: selectedNode.data as Record<string, any>,
  } : undefined;

  const handleNodeDataChange = useCallback((data: Record<string, any>) => {
    if (!selectedNodeId) return;
    setNodes((nds) => nds.map((n) => n.id === selectedNodeId ? { ...n, data } : n));
    debouncedSync();
  }, [selectedNodeId, setNodes, debouncedSync]);

  const handleNodeDelete = useCallback(() => {
    if (!selectedNodeId) return;
    setNodes((nds) => nds.filter((n) => n.id !== selectedNodeId));
    setEdges((eds) => eds.filter((e) => e.source !== selectedNodeId && e.target !== selectedNodeId));
    setSelectedNodeId(null);
    debouncedSync();
  }, [selectedNodeId, setNodes, setEdges, debouncedSync]);

  if (!uc) return null;

  const repositories = definition.repositories.map((r) => r.entityName + 'Repository');
  const ports = ['eventPort', 'cachePort', 'securityPort', 'auditPort', 'notificationPort', 'rateLimitPort', 'loggingPort', 'tracingPort', 'metricsPort'];
  const exceptions = definition.exceptions.map((e) => e.name);

  return (
    <div className="flex h-full border border-[var(--border)] rounded-lg overflow-hidden">
      <NodePalette onAddNode={handleAddNode} />
      <div className="flex-1" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={(changes) => { onNodesChange(changes); debouncedSync(); }}
          onEdgesChange={(changes) => { onEdgesChange(changes); debouncedSync(); }}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
          className="bg-[var(--background)]"
          defaultEdgeOptions={{ animated: true, style: { stroke: 'var(--muted-foreground)' } }}
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="var(--muted)" />
          <Controls className="!bg-[var(--card)] !border-[var(--border)] !shadow-lg [&_button]:!bg-[var(--card)] [&_button]:!border-[var(--border)] [&_button]:!text-[var(--foreground)] [&_button:hover]:!bg-[var(--accent)]" />
          <MiniMap
            nodeColor={(node) => {
              const colors: Record<string, string> = {
                start: '#10b981', validation: '#f97316', condition: '#eab308', assignment: '#3b82f6',
                repositoryCall: '#a855f7', portCall: '#14b8a6', return: '#10b981', throwException: '#ef4444',
                loop: '#6366f1', tryCatch: '#f59e0b',
              };
              return colors[node.type || ''] || '#6b7280';
            }}
            className="!bg-[var(--card)]"
          />
        </ReactFlow>
      </div>
      {selectedFlowNode && (
        <NodePropertiesPanel
          node={selectedFlowNode}
          onChange={handleNodeDataChange}
          onDelete={handleNodeDelete}
          onClose={() => setSelectedNodeId(null)}
          repositories={repositories}
          ports={ports}
          exceptions={exceptions}
        />
      )}
    </div>
  );
}
