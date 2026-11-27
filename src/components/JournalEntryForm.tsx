import React, { useState, useEffect } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Send,
  Sparkles,
  FileText,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  BookOpen
} from 'lucide-react';
import { Account, JournalEntry, JournalLine, SprintTask, SourceDocument } from '../engine/types.ts';

interface JournalEntryFormProps {
  accounts: Account[];
  entries: JournalEntry[];
  onPostEntry: (entry: JournalEntry) => { success: boolean; errors?: string[] };
  onRemoveEntry: (entryId: string) => void;
  onGradeTask?: (entry: JournalEntry, task: SprintTask) => { isMatch: boolean; feedback: string[] };
  activeTask?: SprintTask | null;
  onClearActiveTask?: () => void;
  onTaskCompleted?: (taskId: string) => void;
  onViewSourceDoc?: (doc: SourceDocument) => void;
  onGoToNextTask?: () => void;
  hasNextTask?: boolean;
}

export const JournalEntryForm: React.FC<JournalEntryFormProps> = ({
  accounts,
  entries,
  onPostEntry,
  onRemoveEntry,
  onGradeTask,
  activeTask,
  onClearActiveTask,
  onTaskCompleted,
  onViewSourceDoc,
  onGoToNextTask,
  hasNextTask
}) => {
  const [date, setDate] = useState('2026-01-02');
  const [reference, setReference] = useState('');
  const [description, setDescription] = useState('');
  const [lines, setLines] = useState<JournalLine[]>([
    { id: '1', accountCode: '1010', debit: 0, credit: 0, memo: '' },
    { id: '2', accountCode: '3010', debit: 0, credit: 0, memo: '' }
  ]);
  const [errors, setErrors] = useState<string[]>([]);
  const [gaapFeedback, setGaapFeedback] = useState<string[]>([]);
  const [successBanner, setSuccessBanner] = useState<string | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync with active sprint task if present
  useEffect(() => {
    if (activeTask) {
      setDescription(activeTask.title);
      setReference(`SPRINT-${activeTask.sprintNumber}-${activeTask.id.toUpperCase()}`);
      if (activeTask.sourceDocument) {
        setDate(activeTask.sourceDocument.date);
      }
      setSuccessBanner(null);
      setErrors([]);
      setGaapFeedback([]);
      setShowHints(false);
    }
  }, [activeTask]);

  const addLine = () => {
    setLines([
      ...lines,
      { id: `${Date.now()}-${Math.random()}`, accountCode: '1010', debit: 0, credit: 0, memo: '' }
    ]);
  };

  const removeLine = (index: number) => {
    if (lines.length <= 2) return;
    setLines(lines.filter((_, i) => i !== index));
  };

  const updateLine = (index: number, field: keyof JournalLine, value: any) => {
    const updated = [...lines];
    updated[index] = { ...updated[index], [field]: value };
    setLines(updated);
  };

  const totalDebits = lines.reduce((acc, l) => acc + (Number(l.debit) || 0), 0);
  const totalCredits = lines.reduce((acc, l) => acc + (Number(l.credit) || 0), 0);
  const discrepancy = Math.abs(Math.round((totalDebits - totalCredits) * 100) / 100);
  const isBalanced = discrepancy === 0 && totalDebits > 0;

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setErrors([]);
    setGaapFeedback([]);
    setSuccessBanner(null);

    try {
      const entry: JournalEntry = {
        id: `je-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        date,
        reference: reference || `JE-${Date.now().toString().slice(-4)}`,
        description,
        lines: lines.map((l) => ({
          ...l,
          debit: Number(l.debit) || 0,
          credit: Number(l.credit) || 0
        })),
        posted: false,
        createdSprintId: activeTask?.sprintNumber
      };

      // If practicing a Sprint Task with expected US GAAP lines, grade before posting
      if (activeTask && activeTask.expectedLines.length > 0 && onGradeTask) {
        const grade = onGradeTask(entry, activeTask);
        if (!grade.isMatch) {
          setGaapFeedback(grade.feedback);
          return;
        }
      }

      const result = onPostEntry(entry);
      if (result.success) {
        if (activeTask && onTaskCompleted) {
          onTaskCompleted(activeTask.id);
          setSuccessBanner(
            `Correct US GAAP Entry! ${activeTask.explanationOnComplete}`
          );
        } else {
          setSuccessBanner(
            `Journal Entry ${entry.reference} validated and posted to the General Ledger.`
          );
        }
        setLines([
          { id: '1', accountCode: '1010', debit: 0, credit: 0, memo: '' },
          { id: '2', accountCode: '2000', debit: 0, credit: 0, memo: '' }
        ]);
      } else {
        setErrors(result.errors || ['An unknown error occurred while posting.']);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAutofillExpected = () => {
    if (!activeTask) return;
    const autofilledLines: JournalLine[] = activeTask.expectedLines.map((exp, idx) => ({
      id: `${idx + 1}-${Date.now()}`,
      accountCode: exp.accountCode,
      debit: exp.debit || 0,
      credit: exp.credit || 0,
      memo: activeTask.title
    }));
    setLines(autofilledLines);
    setGaapFeedback([]);
    setErrors([]);
  };

  return (
    <div className="space-y-6">
      {/* Active Sprint Task Guidance Banner */}
      {activeTask && (
        <div className="bg-indigo-950/30 border border-indigo-500/40 rounded-2xl p-5 space-y-3 shadow-lg">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-indigo-600 text-white text-[11px] font-bold uppercase">
                  Sprint {activeTask.sprintNumber} Guided Task
                </span>
                <span className="text-xs font-mono text-indigo-300">{activeTask.gaapStandard}</span>
              </div>
              <h3 className="text-base font-bold text-white mt-1.5">{activeTask.title}</h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeTask.sourceDocument && onViewSourceDoc && (
                <button
                  type="button"
                  onClick={() => onViewSourceDoc(activeTask.sourceDocument!)}
                  className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-lg text-xs font-semibold border border-slate-700 transition cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Inspect Source Doc</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowHints((h) => !h)}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-lg text-xs font-semibold border border-slate-700 transition cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showHints ? 'Hide Hints' : 'Show Hints'}</span>
              </button>
              {onClearActiveTask && (
                <button
                  type="button"
                  onClick={onClearActiveTask}
                  className="px-2.5 py-1.5 text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  Switch to Free Sandbox
                </button>
              )}
            </div>
          </div>

          <p className="text-xs text-slate-200 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <strong className="text-indigo-300">Objective: </strong>
            {activeTask.objective}
          </p>

          {showHints && activeTask.hints.length > 0 && (
            <div className="p-3 bg-slate-950/90 border border-amber-500/30 rounded-xl text-xs space-y-1">
              {activeTask.hints.map((hint, idx) => (
                <div key={idx} className="text-amber-200/90 flex items-start space-x-2">
                  <span className="font-bold text-amber-400">•</span>
                  <span>{hint}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main Journal Entry Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex flex-wrap items-center gap-2">
              <span>General Journal Entry Workbench</span>
              <span className="text-xs px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                Double-Entry: Debit ≡ Credit
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {activeTask
                ? 'Code the accounts and amounts from the Source Document, then post to verify.'
                : 'Sandbox Mode: Create, validate, and post custom double-entry transactions.'}
            </p>
          </div>

          {activeTask && activeTask.expectedLines.length > 0 && (
            <button
              type="button"
              onClick={handleAutofillExpected}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 border border-indigo-500/30 rounded-lg text-xs font-semibold transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Auto-Fill Solution (Study Mode)</span>
            </button>
          )}
        </div>

        {/* Success Notification + Next Task Progression */}
        {successBanner && (
          <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/80 text-emerald-200 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm animate-in fade-in">
            <div className="flex items-start space-x-3 max-w-2xl">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>{successBanner}</div>
            </div>
            {hasNextTask && onGoToNextTask && (
              <button
                type="button"
                onClick={onGoToNextTask}
                className="flex items-center space-x-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow transition cursor-pointer shrink-0"
              >
                <span>Next Task</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* GAAP Pedagogical Feedback (Balanced but wrong accounts/amounts) */}
        {gaapFeedback.length > 0 && (
          <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-700/60 text-amber-200 space-y-1.5 text-sm animate-in fade-in">
            <div className="flex items-center space-x-2 font-bold text-amber-300">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Your entry is balanced, but check your US GAAP coding:</span>
            </div>
            <ul className="list-disc list-inside text-xs space-y-1 text-amber-200/90 pl-1">
              {gaapFeedback.map((fb, i) => (
                <li key={i}>{fb}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Structural Validation Errors */}
        {errors.length > 0 && (
          <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/80 text-rose-300 space-y-1 text-sm animate-in fade-in">
            <div className="flex items-center space-x-2 font-bold text-rose-400">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Validation Errors Detected:</span>
            </div>
            <ul className="list-disc list-inside text-xs space-y-0.5 text-rose-300/90 pl-1">
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        <form onSubmit={handlePost} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Transaction Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Reference / Document ID
              </label>
              <input
                type="text"
                placeholder="e.g. INV-1001, SVB-WIRE-01"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Description / Business Memo
              </label>
              <input
                type="text"
                placeholder="Brief explanation of business rationale"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                required
              />
            </div>
          </div>

          <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/60">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[640px]">
                <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider border-b border-slate-800 font-semibold">
                  <tr>
                    <th className="py-3 px-4 w-5/12">Account (Chart of Accounts)</th>
                    <th className="py-3 px-4 w-3/12">Line Memo</th>
                    <th className="py-3 px-4 w-2/12 text-right">Debit ($)</th>
                    <th className="py-3 px-4 w-2/12 text-right">Credit ($)</th>
                    <th className="py-3 px-3 w-10 text-center"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {lines.map((line, idx) => {
                    const selectedAcc = accounts.find((a) => a.code === line.accountCode);
                    return (
                      <tr key={line.id} className="hover:bg-slate-900/40 transition">
                        <td className="py-2.5 px-4 font-sans">
                          <select
                            value={line.accountCode}
                            onChange={(e) => updateLine(idx, 'accountCode', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                          >
                            {accounts.map((acc) => (
                              <option key={acc.code} value={acc.code}>
                                {acc.code} - {acc.name} ({acc.type})
                              </option>
                            ))}
                          </select>
                          {selectedAcc && (
                            <div className="text-[10px] text-slate-500 mt-1 flex items-center space-x-1.5">
                              <span className="font-semibold text-slate-400">Normal:</span>
                              <span className={selectedAcc.normalBalance === 'DEBIT' ? 'text-indigo-400' : 'text-emerald-400'}>
                                {selectedAcc.normalBalance}
                              </span>
                              {selectedAcc.isContra && (
                                <span className="text-amber-400 font-semibold">[Contra]</span>
                              )}
                            </div>
                          )}
                        </td>

                        <td className="py-2.5 px-4 font-sans">
                          <input
                            type="text"
                            placeholder="Optional memo"
                            value={line.memo || ''}
                            onChange={(e) => updateLine(idx, 'memo', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-2 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                          />
                        </td>

                        <td className="py-2.5 px-4 text-right">
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="0.00"
                            value={line.debit || ''}
                            onChange={(e) => updateLine(idx, 'debit', parseFloat(e.target.value) || 0)}
                            className="w-full text-right bg-slate-900 border border-slate-700/80 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 font-bold focus:outline-none focus:border-indigo-500"
                          />
                        </td>

                        <td className="py-2.5 px-4 text-right">
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="0.00"
                            value={line.credit || ''}
                            onChange={(e) => updateLine(idx, 'credit', parseFloat(e.target.value) || 0)}
                            className="w-full text-right bg-slate-900 border border-slate-700/80 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 font-bold focus:outline-none focus:border-indigo-500"
                          />
                        </td>

                        <td className="py-2.5 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => removeLine(idx)}
                            disabled={lines.length <= 2}
                            className="text-slate-500 hover:text-rose-400 disabled:opacity-30 disabled:cursor-not-allowed transition p-1 cursor-pointer"
                            title="Remove line"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-3 bg-slate-950 border-t border-slate-800 flex flex-wrap justify-between items-center gap-3">
              <button
                type="button"
                onClick={addLine}
                className="flex items-center space-x-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition py-1 px-2.5 rounded-lg hover:bg-slate-900 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Journal Line</span>
              </button>

              <div className="flex items-center space-x-6 text-xs">
                <div className="text-right">
                  <span className="text-slate-400 mr-2">Total Debits:</span>
                  <span className="font-mono font-bold text-slate-200">
                    ${totalDebits.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 mr-2">Total Credits:</span>
                  <span className="font-mono font-bold text-slate-200">
                    ${totalCredits.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="flex items-center space-x-3">
              {isBalanced ? (
                <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Entry is in balance (Debits ≡ Credits)</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-rose-400 text-xs font-bold">
                  <AlertTriangle className="w-4 h-4" />
                  <span>
                    Out of Balance! Difference: ${discrepancy.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={!isBalanced || isSubmitting}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-lg ${
                isBalanced && !isSubmitting
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white shadow-indigo-600/30 cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Posting...' : 'Post to General Ledger'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Posted Journal Entries Audit Log */}
      {entries.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
              Posted General Journal Log ({entries.length})
            </h3>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {[...entries].reverse().map((entry) => {
              const total = entry.lines.reduce((s, l) => s + l.debit, 0);
              return (
                <div
                  key={entry.id}
                  className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-indigo-400">{entry.reference}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-400 font-mono">{entry.date}</span>
                    </div>
                    <div className="text-slate-200 font-semibold mt-0.5">{entry.description}</div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="font-mono font-bold text-emerald-400">
                      ${total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveEntry(entry.id)}
                      className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-rose-950/50 text-slate-400 hover:text-rose-300 border border-slate-800 transition cursor-pointer"
                      title="Reverse / Remove entry"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Undo</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
