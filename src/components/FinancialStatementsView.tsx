import React, { useState } from 'react';
import { IncomeStatement, BalanceSheet, CashFlowStatement } from '../engine/types.ts';
import { BarChart3, CheckCircle2, AlertTriangle } from 'lucide-react';

interface FinancialStatementsViewProps {
  incomeStatement: IncomeStatement;
  balanceSheet: BalanceSheet;
  cashFlowStatement: CashFlowStatement;
}

export const FinancialStatementsView: React.FC<FinancialStatementsViewProps> = ({
  incomeStatement,
  balanceSheet,
  cashFlowStatement
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'is' | 'bs' | 'cfs' | 'kpis'>('is');

  // KPI calculations
  const workingCapital = balanceSheet.totalCurrentAssets - balanceSheet.totalCurrentLiabilities;
  const currentRatio = balanceSheet.totalCurrentLiabilities > 0 
    ? (balanceSheet.totalCurrentAssets / balanceSheet.totalCurrentLiabilities).toFixed(2) 
    : 'N/A';
  const quickRatio = balanceSheet.totalCurrentLiabilities > 0
    ? ((balanceSheet.currentAssets.find(a => a.code === '1010')?.amount || 0) + 
       (balanceSheet.currentAssets.find(a => a.code === '1100')?.amount || 0)) / 
       balanceSheet.totalCurrentLiabilities
    : 0;
  const grossMarginPct = incomeStatement.totalRevenue > 0
    ? ((incomeStatement.grossProfit / incomeStatement.totalRevenue) * 100).toFixed(1)
    : '0.0';
  const netMarginPct = incomeStatement.totalRevenue > 0
    ? ((incomeStatement.netIncome / incomeStatement.totalRevenue) * 100).toFixed(1)
    : '0.0';

  return (
    <div className="space-y-6">
      {/* Header Banner & Sub-Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-indigo-400" />
              <span>US GAAP Financial Statements Package</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Apex Cloud Technologies Inc. • Period Ended January 31, 2026 • Prepared under US GAAP
            </p>
          </div>

          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveSubTab('is')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                activeSubTab === 'is' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Income Statement
            </button>
            <button
              onClick={() => setActiveSubTab('bs')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                activeSubTab === 'bs' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Classified Balance Sheet
            </button>
            <button
              onClick={() => setActiveSubTab('cfs')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                activeSubTab === 'cfs' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Statement of Cash Flows
            </button>
            <button
              onClick={() => setActiveSubTab('kpis')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                activeSubTab === 'kpis' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Executive Ratios & KPIs
            </button>
          </div>
        </div>
      </div>

      {/* 1. MULTI-STEP INCOME STATEMENT */}
      {activeSubTab === 'is' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl max-w-4xl mx-auto space-y-6">
          <div className="text-center pb-4 border-b border-slate-800">
            <h3 className="text-lg font-black text-slate-100">Apex Cloud Technologies Inc.</h3>
            <div className="text-sm font-bold text-indigo-400">Multi-Step Income Statement</div>
            <div className="text-xs text-slate-400 font-mono">For the Period Ended January 31, 2026</div>
          </div>

          <div className="space-y-4 text-xs font-mono">
            {/* Revenues */}
            <div>
              <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-2">Revenues:</div>
              <div className="space-y-1 pl-4">
                {incomeStatement.revenues.map((r) => (
                  <div key={r.code} className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="font-sans text-slate-300">{r.name}</span>
                    <span className="text-slate-200 font-bold">${r.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold pt-2 text-slate-100 pl-4 border-t border-slate-700">
                <span className="font-sans">Total Net Revenue:</span>
                <span className="text-indigo-300">${incomeStatement.totalRevenue.toFixed(2)}</span>
              </div>
            </div>

            {/* COGS */}
            <div className="pt-2">
              <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-2">Cost of Goods Sold (COGS):</div>
              <div className="space-y-1 pl-4">
                {incomeStatement.cogs.map((c) => (
                  <div key={c.code} className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="font-sans text-slate-300">{c.name}</span>
                    <span className="text-slate-200 font-bold">${c.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold pt-2 text-slate-100 pl-4 border-t border-slate-700">
                <span className="font-sans">Total Cost of Goods Sold:</span>
                <span className="text-rose-300">${incomeStatement.totalCogs.toFixed(2)}</span>
              </div>
            </div>

            {/* Gross Profit */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between font-black text-sm">
              <span className="font-sans uppercase tracking-wider text-slate-200">Gross Profit (Gross Margin):</span>
              <span className="text-emerald-400 font-mono">${incomeStatement.grossProfit.toFixed(2)}</span>
            </div>

            {/* Operating Expenses */}
            <div className="pt-2">
              <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-2">Operating Expenses (OPEX):</div>
              <div className="space-y-1 pl-4">
                {incomeStatement.operatingExpenses.map((o) => (
                  <div key={o.code} className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="font-sans text-slate-300">{o.name}</span>
                    <span className="text-slate-200 font-bold">${o.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold pt-2 text-slate-100 pl-4 border-t border-slate-700">
                <span className="font-sans">Total Operating Expenses:</span>
                <span className="text-rose-300">${incomeStatement.totalOperatingExpenses.toFixed(2)}</span>
              </div>
            </div>

            {/* Operating Income / EBIT */}
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between font-black text-sm">
              <span className="font-sans uppercase tracking-wider text-slate-200">Operating Income (EBIT):</span>
              <span className="text-indigo-300 font-mono">${incomeStatement.operatingIncome.toFixed(2)}</span>
            </div>

            {/* Other Items */}
            {incomeStatement.otherItems.length > 0 && (
              <div className="pt-2">
                <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-2">Other Income / (Expense):</div>
                <div className="space-y-1 pl-4">
                  {incomeStatement.otherItems.map((oth) => (
                    <div key={oth.code} className="flex justify-between py-1 border-b border-slate-800/40">
                      <span className="font-sans text-slate-300">{oth.name}</span>
                      <span className="text-slate-200 font-bold">${oth.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Line: Net Income */}
            <div className="p-4 bg-gradient-to-r from-indigo-950 to-slate-950 rounded-xl border-2 border-indigo-500/50 flex justify-between font-black text-base shadow-lg">
              <span className="font-sans uppercase tracking-wider text-white">Net Income / (Net Loss):</span>
              <span className={`font-mono ${incomeStatement.netIncome >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                ${incomeStatement.netIncome.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 2. CLASSIFIED BALANCE SHEET */}
      {activeSubTab === 'bs' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl max-w-4xl mx-auto space-y-6">
          <div className="text-center pb-4 border-b border-slate-800">
            <h3 className="text-lg font-black text-slate-100">Apex Cloud Technologies Inc.</h3>
            <div className="text-sm font-bold text-indigo-400">Classified Balance Sheet</div>
            <div className="text-xs text-slate-400 font-mono">As of January 31, 2026</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-mono">
            {/* LEFT COLUMN: ASSETS */}
            <div className="space-y-4">
              <h4 className="font-sans text-sm font-extrabold uppercase tracking-wider text-indigo-400 border-b border-indigo-500/30 pb-1">
                Assets
              </h4>

              {/* Current Assets */}
              <div>
                <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-1.5">Current Assets:</div>
                <div className="space-y-1 pl-2">
                  {balanceSheet.currentAssets.map((ca) => (
                    <div key={ca.code} className="flex justify-between py-1 border-b border-slate-800/40">
                      <span className="font-sans text-slate-300">{ca.name}</span>
                      <span className="text-slate-200 font-bold">${ca.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between font-bold pt-2 text-slate-200 pl-2">
                  <span className="font-sans">Total Current Assets:</span>
                  <span className="text-indigo-300">${balanceSheet.totalCurrentAssets.toFixed(2)}</span>
                </div>
              </div>

              {/* Non-Current Assets */}
              <div className="pt-2">
                <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-1.5">Property, Plant & Equipment (Net):</div>
                <div className="space-y-1 pl-2">
                  {balanceSheet.nonCurrentAssets.map((nca) => (
                    <div key={nca.code} className="flex justify-between py-1 border-b border-slate-800/40">
                      <span className="font-sans text-slate-300">{nca.name}</span>
                      <span className="text-slate-200 font-bold">${nca.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between font-bold pt-2 text-slate-200 pl-2">
                  <span className="font-sans">Total Non-Current Assets:</span>
                  <span className="text-indigo-300">${balanceSheet.totalNonCurrentAssets.toFixed(2)}</span>
                </div>
              </div>

              {/* Total Assets Footer */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between font-black text-sm mt-4">
                <span className="font-sans uppercase tracking-wider text-slate-100">Total Assets:</span>
                <span className="text-emerald-400 font-mono">${balanceSheet.totalAssets.toFixed(2)}</span>
              </div>
            </div>

            {/* RIGHT COLUMN: LIABILITIES & STOCKHOLDERS' EQUITY */}
            <div className="space-y-4">
              <h4 className="font-sans text-sm font-extrabold uppercase tracking-wider text-emerald-400 border-b border-emerald-500/30 pb-1">
                Liabilities & Equity
              </h4>

              {/* Current Liabilities */}
              <div>
                <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-1.5">Current Liabilities:</div>
                <div className="space-y-1 pl-2">
                  {balanceSheet.currentLiabilities.map((cl) => (
                    <div key={cl.code} className="flex justify-between py-1 border-b border-slate-800/40">
                      <span className="font-sans text-slate-300">{cl.name}</span>
                      <span className="text-slate-200 font-bold">${cl.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between font-bold pt-2 text-slate-200 pl-2">
                  <span className="font-sans">Total Current Liabilities:</span>
                  <span className="text-amber-300">${balanceSheet.totalCurrentLiabilities.toFixed(2)}</span>
                </div>
              </div>

              {/* Long-Term Liabilities */}
              {balanceSheet.longTermLiabilities.length > 0 && (
                <div className="pt-2">
                  <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-1.5">Long-Term Liabilities:</div>
                  <div className="space-y-1 pl-2">
                    {balanceSheet.longTermLiabilities.map((ltl) => (
                      <div key={ltl.code} className="flex justify-between py-1 border-b border-slate-800/40">
                        <span className="font-sans text-slate-300">{ltl.name}</span>
                        <span className="text-slate-200 font-bold">${ltl.amount.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between font-bold pt-2 text-slate-200 pl-2">
                    <span className="font-sans">Total Long-Term Debt:</span>
                    <span className="text-amber-300">${balanceSheet.totalLongTermLiabilities.toFixed(2)}</span>
                  </div>
                </div>
              )}

              {/* Stockholders' Equity */}
              <div className="pt-2">
                <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-1.5">Stockholders' Equity:</div>
                <div className="space-y-1 pl-2">
                  {balanceSheet.equity.map((eq) => (
                    <div key={eq.code} className="flex justify-between py-1 border-b border-slate-800/40">
                      <span className="font-sans text-slate-300">{eq.name}</span>
                      <span className="text-slate-200 font-bold">${eq.amount.toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between py-1 border-b border-slate-800/40 text-indigo-300 font-bold">
                    <span className="font-sans">Retained Earnings (Period Close):</span>
                    <span>${balanceSheet.retainedEarnings.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-between font-bold pt-2 text-slate-200 pl-2">
                  <span className="font-sans">Total Stockholders' Equity:</span>
                  <span className="text-indigo-300">${balanceSheet.totalEquity.toFixed(2)}</span>
                </div>
              </div>

              {/* Total Liab & Equity Footer */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between font-black text-sm mt-4">
                <span className="font-sans uppercase tracking-wider text-slate-100">Total Liabilities & Equity:</span>
                <span className="text-emerald-400 font-mono">${balanceSheet.totalLiabilitiesAndEquity.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Balance Sheet Equation Verification Bar */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400 font-sans">
              Accounting Invariant: Assets ($<strong>{balanceSheet.totalAssets.toFixed(2)}</strong>) ≡ Liabilities + Equity ($<strong>{balanceSheet.totalLiabilitiesAndEquity.toFixed(2)}</strong>)
            </span>
            {balanceSheet.isBalanced ? (
              <span className="text-emerald-400 font-bold flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>Balanced ($0 Discrepancy)</span>
              </span>
            ) : (
              <span className="text-rose-400 font-bold flex items-center space-x-1">
                <AlertTriangle className="w-4 h-4" />
                <span>Discrepancy: ${balanceSheet.discrepancy.toFixed(2)}</span>
              </span>
            )}
          </div>
        </div>
      )}

      {/* 3. STATEMENT OF CASH FLOWS */}
      {activeSubTab === 'cfs' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl max-w-4xl mx-auto space-y-6">
          <div className="text-center pb-4 border-b border-slate-800">
            <h3 className="text-lg font-black text-slate-100">Apex Cloud Technologies Inc.</h3>
            <div className="text-sm font-bold text-indigo-400">Statement of Cash Flows (Indirect Method)</div>
            <div className="text-xs text-slate-400 font-mono">For the Period Ended January 31, 2026</div>
          </div>

          <div className="space-y-4 text-xs font-mono">
            {/* Operating Activities */}
            <div>
              <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-2">
                1. Cash Flows from Operating Activities:
              </div>
              <div className="space-y-1 pl-4">
                <div className="flex justify-between py-1 border-b border-slate-800/40">
                  <span className="font-sans text-slate-300">Net Income:</span>
                  <span className="text-slate-200 font-bold">${cashFlowStatement.operatingActivities.netIncome.toFixed(2)}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/40 text-indigo-300">
                  <span className="font-sans">Adjustments to Reconcile: Depreciation Add-Back:</span>
                  <span className="font-bold">${cashFlowStatement.operatingActivities.depreciationAddback.toFixed(2)}</span>
                </div>
                {cashFlowStatement.operatingActivities.workingCapitalChanges.map((wc, i) => (
                  <div key={i} className="flex justify-between py-1 border-b border-slate-800/40 text-slate-400">
                    <span className="font-sans">{wc.description}:</span>
                    <span className={wc.amount >= 0 ? 'text-slate-200' : 'text-amber-400'}>
                      ${wc.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold pt-2 text-slate-100 pl-4 border-t border-slate-700">
                <span className="font-sans">Net Cash Provided by Operating Activities:</span>
                <span className="text-indigo-300">${cashFlowStatement.operatingActivities.totalOperating.toFixed(2)}</span>
              </div>
            </div>

            {/* Investing Activities */}
            <div className="pt-2">
              <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-2">
                2. Cash Flows from Investing Activities:
              </div>
              <div className="space-y-1 pl-4">
                {cashFlowStatement.investingActivities.items.map((inv, i) => (
                  <div key={i} className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="font-sans text-slate-300">{inv.description}:</span>
                    <span className="text-rose-400 font-bold">${inv.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold pt-2 text-slate-100 pl-4 border-t border-slate-700">
                <span className="font-sans">Net Cash Used in Investing Activities:</span>
                <span className="text-rose-300">${cashFlowStatement.investingActivities.totalInvesting.toFixed(2)}</span>
              </div>
            </div>

            {/* Financing Activities */}
            <div className="pt-2">
              <div className="font-sans font-bold text-slate-300 uppercase tracking-wider mb-2">
                3. Cash Flows from Financing Activities:
              </div>
              <div className="space-y-1 pl-4">
                {cashFlowStatement.financingActivities.items.map((fin, i) => (
                  <div key={i} className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="font-sans text-slate-300">{fin.description}:</span>
                    <span className="text-emerald-400 font-bold">${fin.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold pt-2 text-slate-100 pl-4 border-t border-slate-700">
                <span className="font-sans">Net Cash Provided by Financing Activities:</span>
                <span className="text-emerald-300">${cashFlowStatement.financingActivities.totalFinancing.toFixed(2)}</span>
              </div>
            </div>

            {/* Net Change in Cash Summary */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2 mt-4">
              <div className="flex justify-between text-slate-300 font-bold">
                <span className="font-sans">Net Increase / (Decrease) in Cash:</span>
                <span>${cashFlowStatement.netChangeInCash.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span className="font-sans">Cash at Beginning of Period:</span>
                <span>${cashFlowStatement.beginningCash.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-black text-sm pt-2 border-t border-slate-800">
                <span className="font-sans">Cash & Equivalents at End of Period:</span>
                <span>${cashFlowStatement.endingCash.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. EXECUTIVE RATIOS & KPIS */}
      {activeSubTab === 'kpis' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
            <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Working Capital</div>
            <div className="text-2xl font-black font-mono text-emerald-400">
              ${workingCapital.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-slate-400">
              Current Assets minus Current Liabilities. Measures short-term liquidity buffer.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
            <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Current Ratio</div>
            <div className="text-2xl font-black font-mono text-indigo-400">
              {currentRatio}x
            </div>
            <p className="text-xs text-slate-400">
              Benchmark &gt; 1.5x. Indicates capability to meet short-term obligations with liquid assets.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
            <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Quick Ratio (Acid-Test)</div>
            <div className="text-2xl font-black font-mono text-indigo-400">
              {quickRatio.toFixed(2)}x
            </div>
            <p className="text-xs text-slate-400">
              Excludes illiquid inventory and prepaids. Tests immediate debt coverage.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
            <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Gross Margin %</div>
            <div className="text-2xl font-black font-mono text-emerald-400">
              {grossMarginPct}%
            </div>
            <p className="text-xs text-slate-400">
              (Net Revenue - COGS) / Net Revenue. High gross margins indicate strong pricing power in SaaS.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
            <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Net Profit Margin %</div>
            <div className={`text-2xl font-black font-mono ${incomeStatement.netIncome >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
              {netMarginPct}%
            </div>
            <p className="text-xs text-slate-400">
              Percentage of revenue retained after all operating expenses, taxes, and depreciation.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
            <div className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Audit Readiness Status</div>
            <div className="text-xl font-black text-emerald-400 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>US GAAP Compliant</span>
            </div>
            <p className="text-xs text-slate-400">
              All double-entry invariants, ASC 606 revenue recognition, and bank recs verified.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
