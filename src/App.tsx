import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ModuleLayout } from '@/components/layout/ModuleLayout';
import { HomePage } from '@/pages/HomePage';
import { OverviewPage } from '@/pages/OverviewPage';
import { EntitiesPage } from '@/pages/EntitiesPage';
import { EnumsPage } from '@/pages/EnumsPage';
import { RepositoriesPage } from '@/pages/RepositoriesPage';
import { UseCasesPage } from '@/pages/UseCasesPage';
import { RestPage } from '@/pages/RestPage';
import { ExceptionsPage } from '@/pages/ExceptionsPage';
import { TestsPage } from '@/pages/TestsPage';
import { PlaceholderPage } from '@/pages/PlaceholderPage';
import { CodePreviewPage } from '@/pages/CodePreviewPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/module/:moduleName" element={<ModuleLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="entities" element={<EntitiesPage />} />
          <Route path="enums" element={<EnumsPage />} />
          <Route path="repositories" element={<RepositoriesPage />} />
          <Route path="use-cases" element={<UseCasesPage />} />
          <Route path="rest" element={<RestPage />} />
          <Route path="events" element={<PlaceholderPage title="Event Handlers" description="Configure cross-module event handlers." />} />
          <Route path="exceptions" element={<ExceptionsPage />} />
          <Route path="jobs" element={<PlaceholderPage title="Scheduled Jobs" description="Configure cron-based scheduled tasks." />} />
          <Route path="dtos" element={<PlaceholderPage title="Response DTOs" description="Map entity fields to response objects." />} />
          <Route path="health" element={<PlaceholderPage title="Health Checks" description="Add liveness and readiness health check endpoints." />} />
          <Route path="tests" element={<TestsPage />} />
          <Route path="config" element={<PlaceholderPage title="Configuration" description="Custom properties and profile overrides." />} />
          <Route path="code-preview" element={<CodePreviewPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
