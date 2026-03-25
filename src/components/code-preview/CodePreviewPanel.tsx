import React, { useState, useMemo } from 'react';
import Editor from '@monaco-editor/react';
import { useModuleStore } from '@/store/module-store';
import { Button } from '@/components/ui/button';
import { ChevronRight, ChevronDown, FileCode2, FolderClosed, FolderOpen, Copy, Check } from 'lucide-react';

interface FileTreeItem {
  name: string;
  path: string;
  type: 'file' | 'folder';
  children?: FileTreeItem[];
  language?: string;
}

function buildFileTree(definition: ReturnType<typeof useModuleStore.getState>['definition']): FileTreeItem[] {
  const mod = definition.module.name;
  const pkg = definition.module.basePackage.replace(/\./g, '/');

  const tree: FileTreeItem[] = [
    {
      name: `erp-contract-${mod}`, path: `erp-contract-${mod}`, type: 'folder', children: [
        { name: 'pom.xml', path: `erp-contract-${mod}/pom.xml`, type: 'file', language: 'xml' },
        ...definition.useCases.map((uc) => ({
          name: `${uc.name}.java`, path: `erp-contract-${mod}/src/main/java/${pkg}/application/port/in/${uc.name}.java`, type: 'file' as const, language: 'java',
        })),
        ...definition.useCases.filter((uc) => uc.input.fields.length > 0).map((uc) => ({
          name: `${uc.name}Command.java`, path: `erp-contract-${mod}/src/main/java/${pkg}/application/port/in/${uc.name}Command.java`, type: 'file' as const, language: 'java',
        })),
        ...definition.exceptions.map((ex) => ({
          name: `${ex.name}.java`, path: `erp-contract-${mod}/src/main/java/${pkg}/domain/exception/${ex.name}.java`, type: 'file' as const, language: 'java',
        })),
      ],
    },
    {
      name: `erp-module-${mod}`, path: `erp-module-${mod}`, type: 'folder', children: [
        { name: 'pom.xml', path: `erp-module-${mod}/pom.xml`, type: 'file', language: 'xml' },
        ...definition.entities.map((e) => ({
          name: `${e.name}.java`, path: `erp-module-${mod}/src/main/java/${pkg}/domain/model/${e.name}.java`, type: 'file' as const, language: 'java',
        })),
        ...definition.repositories.map((r) => ({
          name: `${r.entityName}Repository.java`, path: `erp-module-${mod}/src/main/java/${pkg}/application/port/out/${r.entityName}Repository.java`, type: 'file' as const, language: 'java',
        })),
        ...definition.useCases.map((uc) => ({
          name: `${uc.name}Service.java`, path: `erp-module-${mod}/src/main/java/${pkg}/domain/service/${uc.name}Service.java`, type: 'file' as const, language: 'java',
        })),
        ...definition.useCases.map((uc) => ({
          name: `${uc.name}ServiceTest.java`, path: `erp-module-${mod}/src/test/java/${pkg}/domain/service/${uc.name}ServiceTest.java`, type: 'file' as const, language: 'java',
        })),
      ],
    },
    {
      name: `erp-bootstrap-${mod}`, path: `erp-bootstrap-${mod}`, type: 'folder', children: [
        { name: 'pom.xml', path: `erp-bootstrap-${mod}/pom.xml`, type: 'file', language: 'xml' },
        ...definition.restResources.map((r) => ({
          name: `${r.entityName}Resource.java`, path: `erp-bootstrap-${mod}/src/main/java/${pkg}/bootstrap/adapter/in/rest/${r.entityName}Resource.java`, type: 'file' as const, language: 'java',
        })),
        ...definition.entities.map((e) => ({
          name: `${e.name}Entity.java`, path: `erp-bootstrap-${mod}/src/main/java/${pkg}/bootstrap/adapter/out/persistence/${e.name}Entity.java`, type: 'file' as const, language: 'java',
        })),
        ...definition.repositories.map((r) => ({
          name: `Jpa${r.entityName}Repository.java`, path: `erp-bootstrap-${mod}/src/main/java/${pkg}/bootstrap/adapter/out/persistence/Jpa${r.entityName}Repository.java`, type: 'file' as const, language: 'java',
        })),
        { name: 'application.properties', path: `erp-bootstrap-${mod}/src/main/resources/application.properties`, type: 'file', language: 'properties' },
        { name: 'V1__init.sql', path: `erp-bootstrap-${mod}/src/main/resources/db/migration/V1__init.sql`, type: 'file', language: 'sql' },
      ],
    },
  ];
  return tree;
}

function FileTreeNode({ item, depth, selectedPath, onSelect }: { item: FileTreeItem; depth: number; selectedPath: string | null; onSelect: (path: string) => void }) {
  const [open, setOpen] = useState(depth < 1);
  const isFolder = item.type === 'folder';
  const isSelected = item.path === selectedPath;

  return (
    <div>
      <div
        onClick={() => isFolder ? setOpen(!open) : onSelect(item.path)}
        className={`flex items-center gap-1 px-2 py-1 cursor-pointer text-xs hover:bg-[var(--accent)] rounded ${isSelected ? 'bg-[var(--primary)]/10 text-[var(--primary)]' : ''}`}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
      >
        {isFolder ? (
          open ? <><ChevronDown className="h-3 w-3" /><FolderOpen className="h-3 w-3 text-yellow-400" /></> : <><ChevronRight className="h-3 w-3" /><FolderClosed className="h-3 w-3 text-yellow-400" /></>
        ) : (
          <FileCode2 className="h-3 w-3 ml-3 text-blue-400" />
        )}
        <span className="ml-1 truncate">{item.name}</span>
      </div>
      {isFolder && open && item.children?.map((c) => (
        <FileTreeNode key={c.path} item={c} depth={depth + 1} selectedPath={selectedPath} onSelect={onSelect} />
      ))}
    </div>
  );
}

export function CodePreviewPanel() {
  const definition = useModuleStore((s) => s.definition);
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [code, setCode] = useState('// Select a file from the tree to preview generated code');
  const [language, setLanguage] = useState('java');
  const [copied, setCopied] = useState(false);

  const fileTree = useMemo(() => buildFileTree(definition), [definition]);

  const handleSelect = async (path: string) => {
    setSelectedPath(path);
    // For now, generate a placeholder that shows the file path
    // When connected to Go backend, this will call forgeApi.previewCode()
    const ext = path.split('.').pop();
    setLanguage(ext === 'xml' ? 'xml' : ext === 'sql' ? 'sql' : ext === 'properties' ? 'ini' : 'java');
    setCode(`// Generated file: ${path}\n// Connect to Go backend for live code preview\n\n// This file will be generated by: forge generate\n// Based on your module definition: ${definition.module.name}\n`);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-full border border-[var(--border)] rounded-lg overflow-hidden">
      {/* File tree */}
      <div className="w-64 border-r border-[var(--border)] bg-[var(--card)] overflow-y-auto py-2">
        {fileTree.map((item) => (
          <FileTreeNode key={item.path} item={item} depth={0} selectedPath={selectedPath} onSelect={handleSelect} />
        ))}
      </div>
      {/* Editor */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-[var(--border)] bg-[var(--card)]">
          <span className="text-xs font-mono text-[var(--muted-foreground)] truncate">{selectedPath || 'No file selected'}</span>
          <Button variant="ghost" size="sm" className="h-6 text-xs" onClick={handleCopy}>
            {copied ? <><Check className="h-3 w-3 mr-1" />Copied</> : <><Copy className="h-3 w-3 mr-1" />Copy</>}
          </Button>
        </div>
        <div className="flex-1">
          <Editor
            height="100%"
            language={language}
            value={code}
            theme="vs-dark"
            options={{
              readOnly: true,
              minimap: { enabled: true },
              fontSize: 13,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              wordWrap: 'off',
              folding: true,
              automaticLayout: true,
            }}
          />
        </div>
      </div>
    </div>
  );
}
