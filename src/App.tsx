import React, { useState, useMemo, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { AccountingEngine } from './engine/accountingEngine.ts';
import { SPRINT_MODULES } from './data/sprintModules.ts';
import { JournalEntry, SprintTask, SourceDocument } from './engine/types.ts';

import { Header } from './components/Header.tsx';
import { SopGuideView } from './components/SopGuideView.tsx';
import { SprintViewer } from './components/SprintViewer.tsx';
import { JournalEntryForm } from './components/JournalEntryForm.tsx';
import { GeneralLedgerView } from './components/GeneralLedgerView.tsx';
import { TrialBalanceView } from './components/TrialBalanceView.tsx';
import { FinancialStatementsView } from './components/FinancialStatementsView.tsx';
import { CapstoneView } from './components/CapstoneView.tsx';
import { JobsBoardView } from './components/JobsBoardView.tsx';
import { SourceDocumentModal } from './components/SourceDocumentModal.tsx';

const STORAGE_ENTRIES_KEY = 'ledgercraft_us_entries_v1';
const STORAGE_TASKS_KEY = 'ledgercraft_us_completed_v1';
const STORAGE_APPLIED_JOBS_KEY = 'ledgercraft_us_applied_jobs_v1';

export const App: React.FC = () => {
  const engine = useMemo(() => {
    const eng = new AccountingEngine();
    try {
      const saved = localStorage.getItem(STORAGE_ENTRIES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          eng.loadEntries(parsed);
        }
      }
    } catch {
      // Recover gracefully if localStorage contains corrupted JSON
    }
    return eng;
  }, []);

  const [entriesVersion, setEntriesVersion] = useState(0);

  const [completedTaskIds, setCompletedTaskIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TASKS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return new Set(parsed);
        }
      }
    } catch {
      // Recover gracefully
    }
    return new Set();
  });

  const [activeTab, setActiveTab] = useState<string>(() =>
    completedTaskIds.size === 0 ? 'sop' : 'sprints'
  );
  const [appliedJobIds, setAppliedJobIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_APPLIED_JOBS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch {
      // Recover gracefully
    }
    return new Set();
  });
  const [activeSprintNumber, setActiveSprintNumber] = useState<number>(1);
  const [activeTask, setActiveTask] = useState<SprintTask | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<SourceDocument | null>(null);

  // Persist entries & completed tasks
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ENTRIES_KEY, JSON.stringify(engine.getEntries()));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [engine, entriesVersion]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TASKS_KEY, JSON.stringify(Array.from(completedTaskIds)));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [completedTaskIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_APPLIED_JOBS_KEY, JSON.stringify(Array.from(appliedJobIds)));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [appliedJobIds]);

  const handleToggleAppliedJob = (jobId: string) => {
    setAppliedJobIds((prev) => {
      const next = new Set(prev);
      if (next.has(jobId)) next.delete(jobId);
      else next.add(jobId);
      return next;
    });
  };

  const handleMarkAppliedJob = (jobId: string) => {
    setAppliedJobIds((prev) => {
      const next = new Set(prev);
      next.add(jobId);
      return next;
    });
  };

  const accounts = useMemo(() => engine.getAccounts(), [engine]);
  const entries = useMemo(() => engine.getEntries(), [engine, entriesVersion]);
  const balances = useMemo(() => engine.calculateBalances(), [engine, entriesVersion]);
  const trialBalance = useMemo(() => engine.generateTrialBalance(), [engine, entriesVersion]);
  const incomeStatement = useMemo(() => engine.generateIncomeStatement(), [engine, entriesVersion]);
  const balanceSheet = useMemo(() => engine.generateBalanceSheet(), [engine, entriesVersion]);
  const cashFlowStatement = useMemo(() => engine.generateCashFlowStatement(), [engine, entriesVersion]);

  const cashBalance = balances.get('1010')?.netBalance || 0;
  const netIncome = incomeStatement.netIncome;

  const allTasks = useMemo(() => SPRINT_MODULES.flatMap((s) => s.tasks), []);

  const handlePostEntry = (entry: JournalEntry) => {
    const res = engine.postEntry(entry);
    if (res.success) {
      setEntriesVersion((v) => v + 1);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    }
    return res;
  };

  const handleRemoveEntry = (entryId: string) => {
    if (engine.removeEntry(entryId)) {
      setEntriesVersion((v) => v + 1);
    }
  };

  const handleGradeTask = (entry: JournalEntry, task: SprintTask) => {
    return engine.gradeTaskEntry(entry, task.expectedLines);
  };

  const handleTaskCompleted = (taskId: string) => {
    setCompletedTaskIds((prev) => {
      const next = new Set(prev);
      next.add(taskId);
      return next;
    });
  };

  const handleSelectTaskForWorkbench = (task: SprintTask) => {
    setActiveTask(task);
    setActiveTab('workbench');
  };

  const activeTaskIndex = activeTask
    ? allTasks.findIndex((t) => t.id === activeTask.id)
    : -1;
  const hasNextTask = activeTaskIndex >= 0 && activeTaskIndex < allTasks.length - 1;

  const handleGoToNextTask = () => {
    if (!hasNextTask) return;
    const nextTask = allTasks[activeTaskIndex + 1];
    setActiveSprintNumber(nextTask.sprintNumber);
    setActiveTask(nextTask);
    if (nextTask.expectedLines.length === 0) {
      setActiveTab('sprints');
    }
  };

  const handleAutoSimulateAll = () => {
    engine.resetEntries();
    const newCompleted = new Set<string>();

    for (const sprint of SPRINT_MODULES) {
      for (const task of sprint.tasks) {
        if (task.expectedLines && task.expectedLines.length >= 2) {
          const entry: JournalEntry = {
            id: `auto-${task.id}`,
            date: task.sourceDocument?.date || '2026-01-31',
            reference: `AUTO-${task.id.toUpperCase()}`,
            description: task.title,
            lines: task.expectedLines.map((exp, idx) => ({
              id: `line-${idx + 1}`,
              accountCode: exp.accountCode,
              debit: exp.debit || 0,
              credit: exp.credit || 0,
              memo: task.title
            })),
            posted: true,
            createdSprintId: task.sprintNumber
          };
          engine.postEntry(entry);
        }
        newCompleted.add(task.id);
      }
    }

    setCompletedTaskIds(newCompleted);
    setEntriesVersion((v) => v + 1);

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 }
    });
  };

  const handleResetAll = () => {
    engine.resetEntries();
    setCompletedTaskIds(new Set());
    setActiveTask(null);
    setEntriesVersion((v) => v + 1);
  };

  return (
    <div className="min-h-[100dvh] bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        completedTasksCount={completedTaskIds.size}
        totalTasksCount={allTasks.length}
        cashBalance={cashBalance}
        netIncome={netIncome}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'sop' && (
          <SopGuideView
            onStartSprintOne={() => {
              setActiveSprintNumber(1);
              setActiveTab('sprints');
            }}
            onGoToCapstone={() => setActiveTab('capstone')}
          />
        )}

        {activeTab === 'sprints' && (
          <SprintViewer
            sprints={SPRINT_MODULES}
            activeSprintNumber={activeSprintNumber}
            setActiveSprintNumber={setActiveSprintNumber}
            completedTaskIds={completedTaskIds}
            onSelectTaskForWorkbench={handleSelectTaskForWorkbench}
            onViewSourceDoc={(doc) => setSelectedDoc(doc)}
          />
        )}

        {activeTab === 'workbench' && (
          <JournalEntryForm
            accounts={accounts}
            entries={entries}
            onPostEntry={handlePostEntry}
            onRemoveEntry={handleRemoveEntry}
            onGradeTask={handleGradeTask}
            activeTask={activeTask}
            onClearActiveTask={() => setActiveTask(null)}
            onTaskCompleted={handleTaskCompleted}
            onViewSourceDoc={(doc) => setSelectedDoc(doc)}
            onGoToNextTask={handleGoToNextTask}
            hasNextTask={hasNextTask}
          />
        )}

        {activeTab === 'ledger' && (
          <GeneralLedgerView
            balances={balances}
            entries={entries}
          />
        )}

        {activeTab === 'trial-balance' && (
          <TrialBalanceView
            trialBalance={trialBalance}
          />
        )}

        {activeTab === 'financials' && (
          <FinancialStatementsView
            incomeStatement={incomeStatement}
            balanceSheet={balanceSheet}
            cashFlowStatement={cashFlowStatement}
          />
        )}

        {activeTab === 'capstone' && (
          <CapstoneView
            sprints={SPRINT_MODULES}
            completedTaskIds={completedTaskIds}
            onAutoSimulateAll={handleAutoSimulateAll}
            onResetAll={handleResetAll}
            onNavigateToTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'jobs' && (
          <JobsBoardView
            appliedJobIds={appliedJobIds}
            onToggleApplied={handleToggleAppliedJob}
            onMarkApplied={handleMarkAppliedJob}
          />
        )}
      </main>

      <SourceDocumentModal
        document={selectedDoc}
        onClose={() => setSelectedDoc(null)}
      />

      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500 print:hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center gap-4">
          <div>
            <strong>LedgerCraft US</strong> — Enterprise US Accounting & GAAP Simulation System
          </div>
          <div className="flex items-center space-x-4 text-[11px]">
            <span>US GAAP (FASB ASC)</span>
            <span>•</span>
            <span>IRC Tax Standards</span>
            <span>•</span>
            <span>SOX 404 Controls</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default App;
