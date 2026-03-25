import React, { useState } from 'react';
import { useModuleStore } from '@/store/module-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Plus, Trash2, TestTubes, ChevronDown, ChevronRight } from 'lucide-react';
import type { TestScenario } from '@/types/module-definition';

const TEST_TYPES: { value: string; label: string; color: string }[] = [
  { value: 'happyPath', label: 'Happy Path', color: 'bg-green-500/20 text-green-400' },
  { value: 'validation', label: 'Validation', color: 'bg-orange-500/20 text-orange-400' },
  { value: 'notFound', label: 'Not Found', color: 'bg-yellow-500/20 text-yellow-400' },
  { value: 'unauthorized', label: 'Unauthorized', color: 'bg-red-500/20 text-red-400' },
  { value: 'conflict', label: 'Conflict', color: 'bg-purple-500/20 text-purple-400' },
  { value: 'error', label: 'Error', color: 'bg-red-500/20 text-red-400' },
  { value: 'edgeCase', label: 'Edge Case', color: 'bg-blue-500/20 text-blue-400' },
];

const ASSERTION_TYPES = [
  { value: 'equals', label: 'Equals' }, { value: 'notNull', label: 'Not Null' }, { value: 'isNull', label: 'Is Null' },
  { value: 'isTrue', label: 'Is True' }, { value: 'isFalse', label: 'Is False' }, { value: 'hasSize', label: 'Has Size' },
  { value: 'contains', label: 'Contains' }, { value: 'instanceOf', label: 'Instance Of' },
];

export function TestsPage() {
  const { definition, addTestScenario, deleteTestScenario, updateUseCase } = useModuleStore();
  const [selectedUcId, setSelectedUcId] = useState<string | null>(null);
  const [expandedTests, setExpandedTests] = useState<Record<string, boolean>>({});

  const selectedUc = definition.useCases.find((uc) => uc.id === selectedUcId);
  const allTests = definition.useCases.flatMap((uc) => uc.tests.map((t) => ({ ...t, useCaseName: uc.name, useCaseId: uc.id })));

  const toggleTest = (id: string) => setExpandedTests((prev) => ({ ...prev, [id]: !prev[id] }));

  const updateTest = (ucId: string, testId: string, partial: Partial<TestScenario>) => {
    const uc = definition.useCases.find((u) => u.id === ucId);
    if (!uc) return;
    const tests = uc.tests.map((t) => t.id === testId ? { ...t, ...partial } : t);
    updateUseCase(ucId, { tests });
  };

  const addMock = (ucId: string, testId: string) => {
    const uc = definition.useCases.find((u) => u.id === ucId);
    if (!uc) return;
    const tests = uc.tests.map((t) => t.id === testId ? { ...t, mocks: [...t.mocks, { port: '', method: '', args: '', returns: '' }] } : t);
    updateUseCase(ucId, { tests });
  };

  const addAssertion = (ucId: string, testId: string) => {
    const uc = definition.useCases.find((u) => u.id === ucId);
    if (!uc) return;
    const tests = uc.tests.map((t) => t.id === testId ? { ...t, assertions: [...t.assertions, { type: 'notNull' as const }] } : t);
    updateUseCase(ucId, { tests });
  };

  const addVerification = (ucId: string, testId: string) => {
    const uc = definition.useCases.find((u) => u.id === ucId);
    if (!uc) return;
    const tests = uc.tests.map((t) => t.id === testId ? { ...t, verifications: [...t.verifications, { port: '', method: '', times: 1 }] } : t);
    updateUseCase(ucId, { tests });
  };

  if (definition.useCases.length === 0) {
    return (
      <EmptyState
        icon={<TestTubes className="h-12 w-12" />}
        title="No use cases to test"
        description="Create use cases first, then add test scenarios to them."
      />
    );
  }

  return (
    <div className="flex gap-4 h-[calc(100vh-8rem)]">
      {/* Use case list sidebar */}
      <div className="w-64 flex-shrink-0 flex flex-col border-r border-[var(--border)] pr-4">
        <h2 className="text-lg font-semibold mb-3">Use Cases</h2>
        <div className="flex-1 overflow-y-auto space-y-1">
          {definition.useCases.map((uc) => (
            <div
              key={uc.id}
              onClick={() => setSelectedUcId(uc.id)}
              className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer text-sm ${
                selectedUcId === uc.id ? 'bg-[var(--primary)]/10 text-[var(--primary)]' : 'hover:bg-[var(--accent)]'
              }`}
            >
              <span className="truncate">{uc.name}</span>
              <Badge variant="secondary" className="text-xs px-1.5 py-0">{uc.tests.length}</Badge>
            </div>
          ))}
        </div>
        {/* Summary */}
        <div className="pt-3 mt-3 border-t border-[var(--border)] text-xs text-[var(--muted-foreground)]">
          Total: {allTests.length} tests across {definition.useCases.length} use cases
        </div>
      </div>

      {/* Detail */}
      <div className="flex-1 overflow-y-auto">
        {!selectedUc ? (
          <div className="text-[var(--muted-foreground)] text-center py-12">Select a use case to manage its tests</div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">{selectedUc.name} — Tests</h2>
              <Button size="sm" onClick={() => addTestScenario(selectedUc.id)}>
                <Plus className="h-4 w-4 mr-1" /> Add Test
              </Button>
            </div>

            {selectedUc.tests.map((test) => {
              const testType = TEST_TYPES.find((t) => t.value === test.type);
              return (
                <Card key={test.id}>
                  <CardContent className="p-0">
                    {/* Test header */}
                    <div className="flex items-center gap-3 p-3 cursor-pointer hover:bg-[var(--accent)]" onClick={() => toggleTest(test.id)}>
                      {expandedTests[test.id] ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                      <Badge className={`text-xs ${testType?.color || ''}`}>{testType?.label || test.type}</Badge>
                      <span className="text-sm font-medium flex-1">{test.name}</span>
                      {test.expectedException && <Badge variant="outline" className="text-xs">throws {test.expectedException}</Badge>}
                      <div className="flex gap-1 text-xs text-[var(--muted-foreground)]">
                        <span>{test.mocks.length}M</span>
                        <span>{test.assertions.length}A</span>
                        <span>{test.verifications.length}V</span>
                      </div>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={(e) => { e.stopPropagation(); deleteTestScenario(selectedUc.id, test.id); }}>
                        <Trash2 className="h-3 w-3 text-[var(--destructive)]" />
                      </Button>
                    </div>

                    {/* Expanded */}
                    {expandedTests[test.id] && (
                      <div className="px-4 pb-4 pt-2 border-t border-[var(--border)] space-y-4">
                        {/* Basic info */}
                        <div className="grid grid-cols-3 gap-3">
                          <Input value={test.name} onChange={(e) => updateTest(selectedUc.id, test.id, { name: e.target.value })} placeholder="Test name" className="h-8 text-sm" />
                          <Select value={test.type} onChange={(e) => updateTest(selectedUc.id, test.id, { type: e.target.value as TestScenario['type'] })} options={TEST_TYPES} className="h-8 text-sm" />
                          <Input value={test.expectedException || ''} onChange={(e) => updateTest(selectedUc.id, test.id, { expectedException: e.target.value || undefined })} placeholder="Expected exception" className="h-8 text-sm" />
                        </div>
                        <Input value={test.description} onChange={(e) => updateTest(selectedUc.id, test.id, { description: e.target.value })} placeholder="Test description" className="h-8 text-sm" />

                        {/* Mocks */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <label className="text-xs font-semibold uppercase text-[var(--muted-foreground)]">Mocks</label>
                            <Button size="sm" variant="outline" onClick={() => addMock(selectedUc.id, test.id)} className="h-6 text-xs">+Mock</Button>
                          </div>
                          {test.mocks.map((mock, mi) => (
                            <div key={mi} className="grid grid-cols-[1fr_1fr_1fr_1fr_32px] gap-1 mb-1">
                              <Input value={mock.port} onChange={(e) => {
                                const mocks = test.mocks.map((m, j) => j === mi ? { ...m, port: e.target.value } : m);
                                updateTest(selectedUc.id, test.id, { mocks });
                              }} placeholder="port" className="h-7 text-xs font-mono" />
                              <Input value={mock.method} onChange={(e) => {
                                const mocks = test.mocks.map((m, j) => j === mi ? { ...m, method: e.target.value } : m);
                                updateTest(selectedUc.id, test.id, { mocks });
                              }} placeholder="method" className="h-7 text-xs font-mono" />
                              <Input value={mock.args} onChange={(e) => {
                                const mocks = test.mocks.map((m, j) => j === mi ? { ...m, args: e.target.value } : m);
                                updateTest(selectedUc.id, test.id, { mocks });
                              }} placeholder="args" className="h-7 text-xs font-mono" />
                              <Input value={mock.returns} onChange={(e) => {
                                const mocks = test.mocks.map((m, j) => j === mi ? { ...m, returns: e.target.value } : m);
                                updateTest(selectedUc.id, test.id, { mocks });
                              }} placeholder="returns" className="h-7 text-xs font-mono" />
                              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => updateTest(selectedUc.id, test.id, { mocks: test.mocks.filter((_, j) => j !== mi) })}>
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>

                        {/* Assertions */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <label className="text-xs font-semibold uppercase text-[var(--muted-foreground)]">Assertions</label>
                            <Button size="sm" variant="outline" onClick={() => addAssertion(selectedUc.id, test.id)} className="h-6 text-xs">+Assert</Button>
                          </div>
                          {test.assertions.map((assertion, ai) => (
                            <div key={ai} className="grid grid-cols-[120px_1fr_1fr_32px] gap-1 mb-1">
                              <Select value={assertion.type} onChange={(e) => {
                                const assertions = test.assertions.map((a, j) => j === ai ? { ...a, type: e.target.value as TestScenario['assertions'][number]['type'] } : a);
                                updateTest(selectedUc.id, test.id, { assertions });
                              }} options={ASSERTION_TYPES} className="h-7 text-xs" />
                              <Input value={assertion.field || ''} onChange={(e) => {
                                const assertions = test.assertions.map((a, j) => j === ai ? { ...a, field: e.target.value } : a);
                                updateTest(selectedUc.id, test.id, { assertions });
                              }} placeholder="field" className="h-7 text-xs font-mono" />
                              <Input value={assertion.expected !== undefined ? String(assertion.expected) : ''} onChange={(e) => {
                                const assertions = test.assertions.map((a, j) => j === ai ? { ...a, expected: e.target.value } : a);
                                updateTest(selectedUc.id, test.id, { assertions });
                              }} placeholder="expected" className="h-7 text-xs font-mono" />
                              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => updateTest(selectedUc.id, test.id, { assertions: test.assertions.filter((_, j) => j !== ai) })}>
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>

                        {/* Verifications */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <label className="text-xs font-semibold uppercase text-[var(--muted-foreground)]">Verifications</label>
                            <Button size="sm" variant="outline" onClick={() => addVerification(selectedUc.id, test.id)} className="h-6 text-xs">+Verify</Button>
                          </div>
                          {test.verifications.map((v, vi) => (
                            <div key={vi} className="grid grid-cols-[1fr_1fr_80px_32px] gap-1 mb-1">
                              <Input value={v.port} onChange={(e) => {
                                const verifications = test.verifications.map((x, j) => j === vi ? { ...x, port: e.target.value } : x);
                                updateTest(selectedUc.id, test.id, { verifications });
                              }} placeholder="port" className="h-7 text-xs font-mono" />
                              <Input value={v.method} onChange={(e) => {
                                const verifications = test.verifications.map((x, j) => j === vi ? { ...x, method: e.target.value } : x);
                                updateTest(selectedUc.id, test.id, { verifications });
                              }} placeholder="method" className="h-7 text-xs font-mono" />
                              <Input type="number" value={v.times} onChange={(e) => {
                                const verifications = test.verifications.map((x, j) => j === vi ? { ...x, times: parseInt(e.target.value) || 1 } : x);
                                updateTest(selectedUc.id, test.id, { verifications });
                              }} className="h-7 text-xs" />
                              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => updateTest(selectedUc.id, test.id, { verifications: test.verifications.filter((_, j) => j !== vi) })}>
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
            {selectedUc.tests.length === 0 && (
              <EmptyState icon={<TestTubes className="h-10 w-10" />} title="No tests" description="Add test scenarios for this use case" actionLabel="Add Test" onAction={() => addTestScenario(selectedUc.id)} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
