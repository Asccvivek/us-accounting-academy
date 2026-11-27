import React from 'react';
import {
  Compass,
  BookOpen,
  FileText,
  Edit3,
  Scale,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Printer,
  Lightbulb,
  ShieldCheck,
  Layers
} from 'lucide-react';

interface SopGuideViewProps {
  onStartSprintOne: () => void;
  onGoToCapstone: () => void;
}

export const SopGuideView: React.FC<SopGuideViewProps> = ({
  onStartSprintOne,
  onGoToCapstone
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Hero SOP Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Standard Operating Procedure (SOP-001)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              How to Learn Practical US Accounting Step by Step
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Welcome to <strong>LedgerCraft US</strong>. Instead of memorizing textbook definitions, you will act as the{' '}
              <strong>Lead Staff Accountant</strong> for <em>Apex Cloud Technologies Inc.</em> (a Delaware C-Corp) and process real-world business documents under <strong>US GAAP</strong>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 print:hidden">
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700 transition cursor-pointer"
            >
              <Printer className="w-4 h-4 text-slate-400" />
              <span>Print / Save SOP</span>
            </button>
            <button
              onClick={onStartSprintOne}
              className="flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/30 transition cursor-pointer"
            >
              <span>Start Step 1: Sprint 1</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Step-by-Step Workflow SOP */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="border-b border-slate-800 pb-4">
          <h2 className="text-lg font-extrabold text-slate-100 flex items-center space-x-2">
            <Layers className="w-5 h-5 text-indigo-400" />
            <span>The 5-Step Real-World Accounting Workflow</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Follow this exact sequence for every task in Sprints 1 through 9. This is the exact daily workflow used in US corporate accounting teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            {
              step: '01',
              title: 'Read Scenario',
              icon: BookOpen,
              desc: 'Open Scrum Sprints, read the business event and US GAAP ASC standard.'
            },
            {
              step: '02',
              title: 'Inspect Source Doc',
              icon: FileText,
              desc: 'Click "Inspect Source Doc" to read the real Invoice, Bill, Bank Statement, or Payroll Register.'
            },
            {
              step: '03',
              title: 'Post Journal Entry',
              icon: Edit3,
              desc: 'Open the Workbench, pick the 4-digit accounts, and balance Debits = Credits.'
            },
            {
              step: '04',
              title: 'Audit Ledger & TB',
              icon: Scale,
              desc: 'Verify T-Account movements in General Ledger and check the Trial Balance.'
            },
            {
              step: '05',
              title: 'Review Statements',
              icon: BarChart3,
              desc: 'Watch Income Statement, Balance Sheet, and Cash Flows update live.'
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-col space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-black text-indigo-400">STEP {item.step}</span>
                  <Icon className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="font-bold text-sm text-slate-100">{item.title}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Golden Rule Cheat Sheet: DEAD CLIC */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center space-x-2">
            <Lightbulb className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-extrabold text-slate-100">
              The Golden Cheat Sheet: <span className="text-indigo-400">DEAD</span> <span className="text-emerald-400">CLIC</span>
            </h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Never guess whether an account is a Debit or a Credit. Use <strong>DEAD CLIC</strong> to know which side <em>increases</em> each account type:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/30 space-y-2">
              <div className="font-black text-indigo-300 uppercase tracking-wider">
                DEBIT Increases (DEAD)
              </div>
              <ul className="space-y-1 text-slate-300">
                <li><strong>D</strong>ividends / Draws</li>
                <li><strong>E</strong>xpenses (6000s, COGS 5000s)</li>
                <li><strong>A</strong>ssets (1000s: Cash, AR, Equipment)</li>
                <li><strong>D</strong>iscounts / Contra-Revenue (4100)</li>
              </ul>
              <div className="text-[11px] text-indigo-400 pt-1 border-t border-indigo-500/20">
                To decrease these, <strong>Credit</strong> them.
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-2">
              <div className="font-black text-emerald-300 uppercase tracking-wider">
                CREDIT Increases (CLIC)
              </div>
              <ul className="space-y-1 text-slate-300">
                <li><strong>C</strong>ontra-Assets (1110, 1510)</li>
                <li><strong>L</strong>iabilities (2000s: AP, Taxes, Debt)</li>
                <li><strong>I</strong>ncome / Revenue (4000s)</li>
                <li><strong>C</strong>apital / Equity (3000s: Stock, APIC)</li>
              </ul>
              <div className="text-[11px] text-emerald-400 pt-1 border-t border-emerald-500/20">
                To decrease these, <strong>Debit</strong> them.
              </div>
            </div>
          </div>
        </div>

        {/* 4-Digit US Chart of Accounts Map */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-extrabold text-slate-100">
              US Standard 4-Digit Chart of Accounts (COA)
            </h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            US ERPs (NetSuite, QuickBooks, SAP) organize accounts by number ranges so financial statements build automatically:
          </p>

          <div className="space-y-2 text-xs font-mono">
            {[
              { range: '1000 – 1999', label: 'Assets', desc: 'Cash (1010), A/R (1100), Inventory (1200), Prepaids (1300), Equipment (1500)', color: 'text-indigo-400' },
              { range: '2000 – 2999', label: 'Liabilities', desc: 'A/P (2000), Accrued (2100), Payroll Taxes (2120-2140), Deferred Rev (2300)', color: 'text-amber-400' },
              { range: '3000 – 3999', label: 'Equity', desc: 'Common Stock (3010), APIC (3020), Retained Earnings (3100)', color: 'text-emerald-400' },
              { range: '4000 – 4999', label: 'Revenue', desc: 'SaaS Revenue (4010), Hardware Sales (4020), Sales Discounts (4100)', color: 'text-emerald-300' },
              { range: '5000 – 5999', label: 'COGS', desc: 'Hardware COGS (5010), Cloud Hosting AWS/GCP (5020)', color: 'text-rose-300' },
              { range: '6000 – 8999', label: 'OPEX & Other', desc: 'Salaries (6010), Legal (6400), Depreciation (6600), Interest (8010)', color: 'text-rose-400' }
            ].map((row) => (
              <div key={row.range} className="flex items-start justify-between gap-3 p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <span className={`font-bold shrink-0 ${row.color}`}>{row.range}</span>
                <span className="font-sans font-bold text-slate-200 w-24 shrink-0">{row.label}</span>
                <span className="font-sans text-slate-400 text-right">{row.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Month-End Close SOP & Quick Start CTAs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1 max-w-2xl">
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>Ready to Begin?</span>
          </div>
          <h3 className="text-base font-bold text-slate-100">
            Start with Sprint 1, Task 1 — or preview the full Month-End Close in Capstone
          </h3>
          <p className="text-xs text-slate-400">
            Your progress is automatically saved in your browser. Every task validates both your double-entry balance and US GAAP account accuracy.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 print:hidden">
          <button
            onClick={onGoToCapstone}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700 transition cursor-pointer"
          >
            Preview Full Month-End Close
          </button>
          <button
            onClick={onStartSprintOne}
            className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white rounded-xl text-xs font-bold shadow-lg transition cursor-pointer"
          >
            <span>Begin Sprint 1: Task 1</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
