import React from 'react';
import { useModuleStore } from '@/store/module-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Box, Braces, Database, Globe, AlertTriangle, TestTubes,
  Layers, Activity,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  count: number;
  color: string;
  href: string;
}

function StatCard({ icon, label, count, color, href }: StatCardProps) {
  const { moduleName } = useParams();
  return (
    <Link to={`/module/${moduleName}/${href}`}>
      <Card className="hover:border-[var(--primary)]/50 transition-colors cursor-pointer">
        <CardContent className="p-4 flex items-center gap-3">
          <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
          <div>
            <div className="text-2xl font-bold">{count}</div>
            <div className="text-xs text-[var(--muted-foreground)]">{label}</div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export function OverviewPage() {
  const { definition, updateModule } = useModuleStore();
  const m = definition.module;

  const totalTests = definition.useCases.reduce((sum, uc) => sum + uc.tests.length, 0);
  const totalEndpoints = definition.restResources.reduce((sum, r) => sum + r.endpoints.length, 0);
  const totalFlowNodes = definition.useCases.reduce((sum, uc) => sum + uc.flow.nodes.length, 0);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Module metadata */}
      <Card>
        <CardHeader><CardTitle>Module Details</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Module Name</label>
            <Input value={m.name} onChange={(e) => updateModule({ name: e.target.value })} className="font-mono" />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Version</label>
            <Input value={m.version} onChange={(e) => updateModule({ version: e.target.value })} />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Base Package</label>
            <Input value={m.basePackage} onChange={(e) => updateModule({ basePackage: e.target.value })} className="font-mono" />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Description</label>
            <Input value={m.description} onChange={(e) => updateModule({ description: e.target.value })} />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">HTTP Port</label>
            <Input type="number" value={m.httpPort} onChange={(e) => updateModule({ httpPort: parseInt(e.target.value) || 8080 })} />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--muted-foreground)] mb-1 block">Dependencies</label>
            <Input value={m.dependencies.join(', ')} onChange={(e) => updateModule({ dependencies: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} placeholder="hr, finance" className="font-mono" />
          </div>
        </CardContent>
      </Card>

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-3">
        <StatCard icon={<Box className="h-5 w-5" />} label="Entities" count={definition.entities.length} color="bg-blue-500/10 text-blue-400" href="entities" />
        <StatCard icon={<Braces className="h-5 w-5" />} label="Enums" count={definition.enums.length} color="bg-purple-500/10 text-purple-400" href="enums" />
        <StatCard icon={<Database className="h-5 w-5" />} label="Repositories" count={definition.repositories.length} color="bg-indigo-500/10 text-indigo-400" href="repositories" />
        <StatCard icon={<Layers className="h-5 w-5" />} label="Use Cases" count={definition.useCases.length} color="bg-emerald-500/10 text-emerald-400" href="use-cases" />
        <StatCard icon={<Globe className="h-5 w-5" />} label="REST Endpoints" count={totalEndpoints} color="bg-teal-500/10 text-teal-400" href="rest" />
        <StatCard icon={<AlertTriangle className="h-5 w-5" />} label="Exceptions" count={definition.exceptions.length} color="bg-red-500/10 text-red-400" href="exceptions" />
        <StatCard icon={<TestTubes className="h-5 w-5" />} label="Tests" count={totalTests} color="bg-orange-500/10 text-orange-400" href="tests" />
        <StatCard icon={<Activity className="h-5 w-5" />} label="Flow Nodes" count={totalFlowNodes} color="bg-amber-500/10 text-amber-400" href="use-cases" />
      </div>

      {/* Quick status */}
      <Card>
        <CardHeader><CardTitle className="text-base">Generation Readiness</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              {definition.entities.length > 0 ? <Badge className="bg-emerald-500/20 text-emerald-400">✓</Badge> : <Badge variant="destructive">✗</Badge>}
              <span>At least 1 entity defined</span>
            </div>
            <div className="flex items-center gap-2">
              {definition.repositories.length > 0 ? <Badge className="bg-emerald-500/20 text-emerald-400">✓</Badge> : <Badge variant="destructive">✗</Badge>}
              <span>At least 1 repository defined</span>
            </div>
            <div className="flex items-center gap-2">
              {definition.useCases.length > 0 ? <Badge className="bg-emerald-500/20 text-emerald-400">✓</Badge> : <Badge variant="destructive">✗</Badge>}
              <span>At least 1 use case defined</span>
            </div>
            <div className="flex items-center gap-2">
              {definition.restResources.length > 0 ? <Badge className="bg-emerald-500/20 text-emerald-400">✓</Badge> : <Badge variant="destructive">✗</Badge>}
              <span>At least 1 REST resource defined</span>
            </div>
            <div className="flex items-center gap-2">
              {totalTests > 0 ? <Badge className="bg-emerald-500/20 text-emerald-400">✓</Badge> : <Badge className="bg-yellow-500/20 text-yellow-400">⚠</Badge>}
              <span>Test scenarios defined ({totalTests})</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
