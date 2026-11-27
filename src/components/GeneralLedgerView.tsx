import React, { useState } from 'react';
import { AccountBalance, JournalEntry } from '../engine/types.ts';
import { ChevronDown, ChevronRight, FileSpreadsheet } from 'lucide-react';

interface GeneralLedgerViewProps {
  balances: Map<string, AccountBalance>;
  entries: JournalEntry[];
}

export const GeneralLedgerView: React.FC<GeneralLedgerViewProps> = ({ balances, entries }) => {
  const [expandedAccount, setExpandedAccount] = useState<string | null>(null);

  const balanceList = Array.from(balances.values()).sort((a, b) => 
    a.account.code.localeCompare(b.account.code)
  );

  const activeAccounts = balanceList.filter(
    (b) => b.debitTotal > 0 || b.creditTotal > 0
  );

  const toggleAccount = (code: string) => {
    setExpandedAccount(expandedAccount === code ? null : code);
  };

  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
              <FileSpreadsheet className="w-5 h-5 text-indigo-400" />
              <span>General Ledger & T-Accounts Explorer</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Inspect live balances, debits, credits, and historical audit lines for every Chart of Accounts code.
            </p>
          </div>
          <div className="text-xs bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300 font-mono">
            Active Accounts with Activity: <strong className="text-indigo-400">{activeAccounts.length}</strong>
          </div>
        </div>
      </div>

      {/* Grid of T-Accounts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeAccounts.length === 0 ? (
          <div className="col-span-full p-12 text-center text-slate-500 bg-slate-900/40 rounded-2xl border border-slate-800/80">
            No transactions posted yet. Post journal entries in the workbench or sprints to populate the General Ledger.
          </div>
        ) : (
          activeAccounts.map((b) => {
            const isExpanded = expandedAccount === b.account.code;
            const relevantEntries = entries.filter((e) => 
              e.lines.some((l) => l.accountCode === b.account.code)
            );

            return (
              <div
                key={b.account.code}
                className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg transition-all"
              >
                {/* Account Header */}
                <div 
                  onClick={() => toggleAccount(b.account.code)}
                  className="p-4 bg-slate-950/80 border-b border-slate-800 cursor-pointer hover:bg-slate-800/50 transition flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold text-indigo-400">
                        {b.account.code}
                      </span>
                      <span className="font-bold text-sm text-slate-200">
                        {b.account.name}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 flex items-center space-x-2 mt-0.5">
                      <span className="capitalize">{b.account.type.toLowerCase()}</span>
                      <span>•</span>
                      <span className={b.account.normalBalance === 'DEBIT' ? 'text-indigo-400' : 'text-emerald-400'}>
                        Normal: {b.account.normalBalance}
                      </span>
                      {b.account.isContra && <span className="text-amber-400">[Contra]</span>}
                    </div>
                  </div>
                  <div>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </div>

                {/* Classic T-Account Visual Representation */}
                <div className="p-4 bg-slate-900">
                  <div className="border border-slate-700/80 rounded-lg overflow-hidden bg-slate-950">
                    {/* T-Bar Header */}
                    <div className="grid grid-cols-2 text-center text-xs font-bold border-b border-slate-700/80 bg-slate-900/80 py-1.5 text-slate-300">
                      <div className="border-r border-slate-700/80">Debit ($)</div>
                      <div>Credit ($)</div>
                    </div>

                    {/* T-Account Totals */}
                    <div className="grid grid-cols-2 text-right text-xs font-mono py-2 px-3">
                      <div className="border-r border-slate-700/80 pr-3 font-semibold text-slate-200">
                        ${b.debitTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                      <div className="pl-3 font-semibold text-slate-200">
                        ${b.creditTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                    </div>

                    {/* Ending Normal Balance Footer */}
                    <div className="bg-slate-900/90 border-t border-slate-700/80 p-2 flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider">
                        Net Ending Balance:
                      </span>
                      <span className="font-mono font-black text-emerald-400 text-sm">
                        ${b.netBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Transaction Drill-down */}
                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-slate-800 space-y-1.5 animate-in fade-in">
                      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Audit Trail / Journal Lines ({relevantEntries.length})
                      </div>
                      <div className="max-h-48 overflow-y-auto space-y-1.5 text-xs font-mono">
                        {relevantEntries.map((e) => {
                          const matchingLines = e.lines.filter((l) => l.accountCode === b.account.code);
                          return (
                            <div key={e.id} className="p-2 rounded bg-slate-950 border border-slate-800 text-[11px] space-y-1">
                              <div className="flex justify-between text-slate-400 font-sans">
                                <span>{e.date} • {e.reference}</span>
                                <span className="line-clamp-1 text-slate-300">{e.description}</span>
                              </div>
                              {matchingLines.map((ml, mIdx) => (
                                <div key={mIdx} className="flex justify-between font-bold">
                                  <span className="text-slate-400">{ml.memo || 'General posting'}</span>
                                  <span className={ml.debit > 0 ? 'text-indigo-400' : 'text-emerald-400'}>
                                    {ml.debit > 0 ? `Dr $${ml.debit.toFixed(2)}` : `Cr $${ml.credit.toFixed(2)}`}
                                  </span>
                                </div>
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
