import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useModuleStore } from '@/store/module-store';
import { Save, Play, Download, Undo2, Redo2 } from 'lucide-react';
import { forgeApi } from '@/services/api';
import ThemeToggle from './ThemeToggle';

export function TopBar() {
  const definition = useModuleStore((s) => s.definition);
  const dirty = useModuleStore((s) => s.dirty);
  const markSaved = useModuleStore((s) => s.markSaved);
  const undo = useModuleStore((s) => s.undo);
  const redo = useModuleStore((s) => s.redo);
  const history = useModuleStore((s) => s.history);
  const historyIndex = useModuleStore((s) => s.historyIndex);

  const [generating, setGenerating] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await forgeApi.saveModule(definition);
      markSaved();
    } catch (err) {
      console.error('Save failed:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const blob = await forgeApi.generateCode(definition);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${definition.module.name}-generated.zip`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Generate failed:', err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <header className="h-14 border-b border-[var(--border)] bg-[var(--card)] flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-[var(--primary)] flex items-center justify-center text-white font-bold text-sm">O</div>
          <span className="font-bold text-lg">Oryx Forge</span>
        </div>
        {dirty && <Badge variant="secondary">Unsaved</Badge>}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={undo} disabled={historyIndex <= 0} title="Undo (Ctrl+Z)">
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={redo} disabled={historyIndex >= history.length - 1} title="Redo (Ctrl+Shift+Z)">
          <Redo2 className="h-4 w-4" />
        </Button>

        <div className="w-px h-6 bg-[var(--border)] mx-1" />

        <Button variant="outline" size="sm" onClick={handleSave} disabled={!dirty || saving}>
          <Save className="h-4 w-4 mr-2" />
          {saving ? 'Saving...' : 'Save'}
        </Button>

        <Button size="sm" onClick={handleGenerate} disabled={generating}>
          <Play className="h-4 w-4 mr-2" />
          {generating ? 'Generating...' : 'Generate'}
        </Button>
        <ThemeToggle/>
      </div>
    </header>
  );
}
