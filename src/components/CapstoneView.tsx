import React from 'react';
import { 
  Award, 
  CheckCircle2, 
  Circle, 
  Sparkles, 
  RefreshCw, 
  ShieldCheck, 
  FileCheck 
} from 'lucide-react';
import { SprintModule } from '../engine/types.ts';

interface CapstoneViewProps {
  sprints: SprintModule[];
  completedTaskIds: Set<string>;
  onAutoSimulateAll: () => void;
  onResetAll: () => void;
  onNavigateToTab: (tab: string) => void;
}

export const CapstoneView: React.FC<CapstoneViewProps> = ({
  sprints,
  completedTaskIds,
  onAutoSimulateAll,
  onResetAll,
  onNavigateToTab
}) => {
  const allTasks = sprints.flatMap((s) => s.tasks);
  const completedCount = allTasks.filter((t) => completedTaskIds.has(t.id)).length;
  const isAllComplete = completedCount === allTasks.length && allTasks.length > 0;
  const progressPercent = Math.round((completedCount / Math.max(1, allTasks.length)) * 100);

  const checklistItems = [
    {
      title: 'Entity Formation & Capital Structure',
      description: 'Capitalize Common Stock ($10k par) + APIC ($90k) and Promissory Note ($50k).',
      sprint: 1
    },
    {
      title: 'Order-to-Cash & Sales Tax Compliance',
      description: 'Invoice customer ($20k) with 8.25% Texas sales tax, collect payment with 2% discount, and book CECL reserve.',
      sprint: 2
    },
    {
      title: 'Procure-to-Pay & Fixed Asset Safe Harbor',
      description: '3-way match Dell servers ($6k capitalized under $2,500 rule) and 1099 contractor bill.',
      sprint: 3
    },
    {
      title: 'Accrual Accounting & Adjusting Entries',
      description: 'Amortize D&O prepaid insurance, recognize ASC 606 deferred revenue, accrue unbilled AWS, and book depreciation.',
      sprint: 4
    },
    {
      title: 'Cash Internal Controls & Bank Reconciliation',
      description: 'Reconcile SVB commercial statement, recording bank wire charges and interest earned.',
      sprint: 5
    },
    {
      title: 'US Statutory Payroll & Trust Fund Taxes',
      description: 'Disburse gross payroll, withhold employee FITW/FICA, and accrue employer statutory tax match.',
      sprint: 6
    },
    {
      title: 'Perpetual Inventory & FIFO Cost of Goods Sold',
      description: 'Relieve edge hardware hub inventory and match direct product costs against hardware sales.',
      sprint: 7
    },
    {
      title: 'Period Close & Audited Financial Statements',
      description: 'Generate Multi-Step Income Statement, Classified Balance Sheet, and Statement of Cash Flows.',
      sprint: 8
    }
  ];

  return (
    <div className="space-y-6">
      {/* Capstone Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase tracking-wider flex items-center space-x-1.5">
              <Award className="w-3.5 h-3.5" />
              <span>Sprint 9: Real-World Capstone Certification</span>
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Day in the Life of a US Corporate Staff Accountant
          </h2>

          <p className="text-sm text-slate-300 leading-relaxed">
            Welcome to the final capstone for <strong>Apex Cloud Technologies Inc.</strong> You are closing Month 1 of operations. By stepping through the Master Month-End Close Checklist, you reconcile raw source documents, execute accruals, balance cash, and deliver the final audited financial statement package to the Board of Directors.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onAutoSimulateAll}
              className="flex items-center space-x-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/30 transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Auto-Simulate & Close Month 1 Transactions</span>
            </button>

            <button
              onClick={onResetAll}
              className="flex items-center space-x-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold border border-slate-700 transition cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset Sandbox Ledgers</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress & Certification Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Close Checklist Progress</div>
          <div className="text-3xl font-black text-indigo-400 mt-2 font-mono">
            {completedCount} / {allTasks.length}
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 mt-3 overflow-hidden">
            <div 
              className="bg-indigo-500 h-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            {progressPercent}% of Month-End Close tasks completed
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">CPA Audit Opinion Status</div>
          <div className="mt-2 flex items-center space-x-2">
            {isAllComplete ? (
              <span className="text-emerald-400 text-xl font-black flex items-center space-x-1.5">
                <CheckCircle2 className="w-5 h-5" />
                <span>Unqualified Clean Opinion</span>
              </span>
            ) : (
              <span className="text-amber-400 text-lg font-bold flex items-center space-x-1.5">
                <Circle className="w-5 h-5 text-amber-400" />
                <span>Fieldwork in Progress</span>
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Audit standard: PCAOB / AICPA US GAAP Compliance
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Audit Documentation</div>
            <div className="text-sm font-bold text-slate-200 mt-1">Exportable Financial Binder</div>
            <p className="text-[11px] text-slate-400 mt-1">
              Includes GL T-Accounts, Trial Balance, IS, BS, and Statement of Cash Flows.
            </p>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={() => onNavigateToTab('financials')}
              className="flex items-center justify-center space-x-2 w-full py-2 bg-slate-800 hover:bg-slate-700 text-indigo-300 rounded-lg text-xs font-semibold border border-slate-700 transition cursor-pointer"
            >
              <FileCheck className="w-4 h-4" />
              <span>Inspect Audited Statements</span>
            </button>
            <button
              onClick={() => onNavigateToTab('jobs')}
              className="flex items-center justify-center space-x-2 w-full py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 rounded-lg text-xs font-bold border border-emerald-500/40 transition cursor-pointer"
            >
              <span>Apply for Live Remote Roles →</span>
            </button>
          </div>
        </div>
      </div>

      {/* Month-End Close Master Checklist */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-indigo-400" />
          <span>Month-End Close Master Milestone Checklist</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {checklistItems.map((item, idx) => {
            const sprint = sprints.find((s) => s.number === item.sprint);
            const isSprintDone = sprint && sprint.tasks.length > 0 && 
              sprint.tasks.every((t) => completedTaskIds.has(t.id));

            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all ${
                  isSprintDone
                    ? 'bg-emerald-950/20 border-emerald-800/40 text-slate-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start space-x-2.5">
                    <div className="mt-0.5">
                      {isSprintDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-600" />
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-xs text-slate-100">{item.title}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{item.description}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-indigo-400 px-2 py-0.5 rounded bg-indigo-950/80 border border-indigo-800/40 shrink-0">
                    Sprint {item.sprint}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
