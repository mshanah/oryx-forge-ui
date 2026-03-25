import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Plus, FolderOpen, Box } from 'lucide-react';
import ThemeToggle from '@/components/layout/ThemeToggle';

const recentModules = [
  { name: 'hr', description: 'Human Resources', version: '1.0.0', entities: 3, useCases: 8 },
];

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-16 w-16 rounded-2xl bg-[var(--primary)] flex items-center justify-center text-white text-2xl font-bold">O</div>
          </div>
          <h1 className="text-4xl font-bold mb-3">Oryx Module Forge</h1>
          <p className="text-[var(--muted-foreground)] text-lg max-w-md mx-auto">
            Design entities, use cases, and REST APIs visually — generate production-ready Quarkus modules.
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-center gap-4 mb-12">
          <Button size="lg" onClick={() => navigate('/module/new')}>
            <Plus className="h-5 w-5 mr-2" /> New Module
          </Button>
          <Button size="lg" variant="outline">
            <FolderOpen className="h-5 w-5 mr-2" /> Open Module
          </Button>
          <ThemeToggle />
        </div>

        {/* Recent Modules */}
        <h2 className="text-xl font-semibold mb-4">Recent Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentModules.map((mod) => (
            <Card key={mod.name} className="cursor-pointer hover:border-[var(--primary)] transition-colors" onClick={() => navigate(`/module/${mod.name}`)}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[var(--secondary)] flex items-center justify-center">
                    <Box className="h-5 w-5 text-[var(--primary)]" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{mod.name}</CardTitle>
                    <CardDescription>{mod.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 text-sm text-[var(--muted-foreground)]">
                  <span>v{mod.version}</span>
                  <span>{mod.entities} entities</span>
                  <span>{mod.useCases} use cases</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
