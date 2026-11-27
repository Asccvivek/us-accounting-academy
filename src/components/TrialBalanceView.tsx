import React from 'react';
import { TrialBalance } from '../engine/types.ts';
import { Scale, CheckCircle2, AlertTriangle } from 'lucide-react';

interface TrialBalanceViewProps {
  trialBalance: TrialBalance;
}

export const TrialBalanceView: React.FC<TrialBalanceViewProps> = ({ trialBalance }) => {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <Scale className="w-5 h-5 text-indigo-400" />
            <span>Trial Balance Worksheet</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Verification schedule listing every active account’s net debit or credit balance to ensure arithmetic equality.
          </p>
        </div>

        <div>
          {trialBalance.isBalanced ? (
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Trial Balance In Balance (Debits ≡ Credits)</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-rose-950/60 border border-rose-800 text-rose-300 text-xs font-bold">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>Out of Balance Discrepancy!</span>
            </div>
          )}
        </div>
      </div>

      {/* Trial Balance Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider border-b border-slate-800 font-semibold">
              <tr>
                <th className="py-3 px-4 w-24 font-mono">Code</th>
                <th className="py-3 px-4">Account Title</th>
                <th className="py-3 px-4 w-32">Classification</th>
                <th className="py-3 px-6 w-40 text-right">Debit Balance ($)</th>
                <th className="py-3 px-6 w-40 text-right">Credit Balance ($)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {trialBalance.rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500 font-sans">
                    No balances to display. Post transactions to generate the Trial Balance.
                  </td>
                </tr>
              ) : (
                trialBalance.rows.map((row) => (
                  <tr key={row.code} className="hover:bg-slate-950/40 transition">
                    <td className="py-2.5 px-4 font-bold text-indigo-400">{row.code}</td>
                    <td className="py-2.5 px-4 font-sans font-semibold text-slate-200">{row.name}</td>
                    <td className="py-2.5 px-4 font-sans text-slate-400 text-[11px] capitalize">
                      {row.type.toLowerCase().replace('_', ' ')}
                    </td>
                    <td className="py-2.5 px-6 text-right font-bold text-slate-100">
                      {row.debit > 0
                        ? `$${row.debit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        : '—'}
                    </td>
                    <td className="py-2.5 px-6 text-right font-bold text-slate-100">
                      {row.credit > 0
                        ? `$${row.credit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        : '—'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {/* Total Row */}
            <tfoot className="bg-slate-950 border-t-2 border-slate-700 font-mono font-black text-sm">
              <tr>
                <td colSpan={3} className="py-3.5 px-4 uppercase text-slate-300 font-sans tracking-wider">
                  Total Trial Balance
                </td>
                <td className="py-3.5 px-6 text-right text-indigo-300">
                  ${trialBalance.totalDebit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="py-3.5 px-6 text-right text-indigo-300">
                  ${trialBalance.totalCredit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};
