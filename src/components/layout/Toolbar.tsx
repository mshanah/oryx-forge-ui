import React, { useState, useRef } from 'react';
import { useModuleStore } from '@/store/module-store';
import { forgeApi } from '@/services/api';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Save, Upload, Play, FileJson, Undo2, Redo2, AlertCircle, CheckCircle,
} from 'lucide-react';

export function Toolbar() {
  const definition = useModuleStore((s) => s.definition);
  const undo = useModuleStore((s) => s.undo);
  const redo = useModuleStore((s) => s.redo);
  const setDefinition = useModuleStore((s) => s.setDefinition);
  const isDirty = useModuleStore((s) => s.dirty);
  const canUndo = useModuleStore((s) => s.historyIndex > 0);
  const canRedo = useModuleStore((s) => s.historyIndex < s.history.length - 1);

  const [status, setStatus] = useState<'idle' | 'saving' | 'generating' | 'error' | 'success'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = async () => {
    setStatus('saving');
    try {
      await forgeApi.saveModule(definition);
      setStatus('success');
      setStatusMessage('Saved');
      setTimeout(() => setStatus('idle'), 2000);
    } catch (err) {
      setStatus('error');
      setStatusMessage(err instanceof Error ? err.message : 'Save failed');
    }
  };

  const handleGenerate = async () => {
    setStatus('generating');
    try {
      const blob = await forgeApi.generateCode(definition);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${definition.module.name}-generated.zip`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus('success');
      setStatusMessage('Generated & Downloaded');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      setStatus('error');
      setStatusMessage(err instanceof Error ? err.message : 'Generation failed');
    }
  };

  const handleExportJson = () => {
    const json = JSON.stringify(definition, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${definition.module.name}-definition.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        setDefinition(parsed);
        setStatus('success');
        setStatusMessage('Imported');
        setTimeout(() => setStatus('idle'), 2000);
      } catch {
        setStatus('error');
        setStatusMessage('Invalid JSON');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex items-center gap-2 px-4 py-2 border-b border-[var(--border)] bg-[var(--card)]">
      {/* Undo/Redo */}
      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={undo} disabled={!canUndo} title="Undo (Ctrl+Z)">
        <Undo2 className="h-4 w-4" />
      </Button>
      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={redo} disabled={!canRedo} title="Redo (Ctrl+Shift+Z)">
        <Redo2 className="h-4 w-4" />
      </Button>

      <div className="w-px h-6 bg-[var(--border)] mx-1" />

      {/* Save */}
      <Button variant="ghost" size="sm" className="h-8" onClick={handleSave} disabled={status === 'saving'}>
        <Save className="h-4 w-4 mr-1" />Save
        {isDirty && <span className="ml-1 w-2 h-2 rounded-full bg-yellow-400" />}
      </Button>

      {/* Generate */}
      <Button size="sm" className="h-8 bg-emerald-600 hover:bg-emerald-700" onClick={handleGenerate} disabled={status === 'generating'}>
        <Play className="h-4 w-4 mr-1" />{status === 'generating' ? 'Generating...' : 'Generate Code'}
      </Button>

      <div className="w-px h-6 bg-[var(--border)] mx-1" />

      {/* Import/Export */}
      <Button variant="ghost" size="sm" className="h-8" onClick={handleExportJson}>
        <FileJson className="h-4 w-4 mr-1" />Export JSON
      </Button>
      <Button variant="ghost" size="sm" className="h-8" onClick={() => fileInputRef.current?.click()}>
        <Upload className="h-4 w-4 mr-1" />Import JSON
      </Button>
      <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleImportJson} />

      {/* Status */}
      <div className="flex-1" />
      {status === 'error' && <Badge variant="destructive" className="text-xs"><AlertCircle className="h-3 w-3 mr-1" />{statusMessage}</Badge>}
      {status === 'success' && <Badge className="bg-emerald-500/20 text-emerald-400 text-xs"><CheckCircle className="h-3 w-3 mr-1" />{statusMessage}</Badge>}
      {status === 'saving' && <Badge variant="secondary" className="text-xs">Saving...</Badge>}
      {status === 'generating' && <Badge variant="secondary" className="text-xs">Generating...</Badge>}

      {/* Module info */}
      <Badge variant="outline" className="text-xs">{definition.module.name} v{definition.module.version}</Badge>
    </div>
  );
}
