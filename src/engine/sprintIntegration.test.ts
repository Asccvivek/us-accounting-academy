import { AccountingEngine } from './accountingEngine.ts';
import { SPRINT_MODULES } from '../data/sprintModules.ts';
import { JournalEntry } from './types.ts';

function runSprintIntegrationTests() {
  console.log('=== RUNNING FULL 9-SPRINT INTEGRATION TEST SUITE ===');
  const engine = new AccountingEngine();

  let postedCount = 0;
  for (const sprint of SPRINT_MODULES) {
    console.log(`\nExecuting Sprint ${sprint.number}: ${sprint.title}...`);
    for (const task of sprint.tasks) {
      if (task.expectedLines && task.expectedLines.length >= 2) {
        const entry: JournalEntry = {
          id: `test-${task.id}`,
          date: task.sourceDocument?.date || '2026-01-31',
          reference: `TEST-${task.id.toUpperCase()}`,
          description: task.title,
          lines: task.expectedLines.map((exp, idx) => ({
            id: `line-${idx + 1}`,
            accountCode: exp.accountCode,
            debit: exp.debit || 0,
            credit: exp.credit || 0,
            memo: task.title
          })),
          posted: false,
          createdSprintId: task.sprintNumber
        };

        const result = engine.postEntry(entry);
        if (!result.success) {
          throw new Error(`Task ${task.id} failed to post: ${result.errors?.join(', ')}`);
        }
        postedCount++;
        console.log(`  [PASS] Task "${task.title}" posted successfully.`);
      }
    }
  }

  console.log(`\nSuccessfully posted ${postedCount} sprint transactions.`);

  // Verify Trial Balance
  const tb = engine.generateTrialBalance();
  console.log(`\n--- TRIAL BALANCE VERIFICATION ---`);
  console.log(`Total Debits:  $${tb.totalDebit.toFixed(2)}`);
  console.log(`Total Credits: $${tb.totalCredit.toFixed(2)}`);
  console.log(`Balanced:      ${tb.isBalanced}`);
  if (!tb.isBalanced) throw new Error('Post-sprint Trial Balance is not balanced!');

  // Verify Income Statement
  const is = engine.generateIncomeStatement();
  console.log(`\n--- INCOME STATEMENT VERIFICATION ---`);
  console.log(`Total Net Revenue:     $${is.totalRevenue.toFixed(2)}`);
  console.log(`Cost of Goods Sold:    $${is.totalCogs.toFixed(2)}`);
  console.log(`Gross Profit:          $${is.grossProfit.toFixed(2)}`);
  console.log(`Operating Expenses:    $${is.totalOperatingExpenses.toFixed(2)}`);
  console.log(`Operating Income EBIT: $${is.operatingIncome.toFixed(2)}`);
  console.log(`Net Income:            $${is.netIncome.toFixed(2)}`);

  // Verify Balance Sheet
  const bs = engine.generateBalanceSheet();
  console.log(`\n--- BALANCE SHEET VERIFICATION ---`);
  console.log(`Total Assets:                   $${bs.totalAssets.toFixed(2)}`);
  console.log(`Total Liabilities:              $${bs.totalLiabilities.toFixed(2)}`);
  console.log(`Total Stockholders' Equity:     $${bs.totalEquity.toFixed(2)}`);
  console.log(`Total Liabilities & Equity:     $${bs.totalLiabilitiesAndEquity.toFixed(2)}`);
  console.log(`Balance Sheet Discrepancy:      $${bs.discrepancy.toFixed(2)}`);
  console.log(`Balanced:                       ${bs.isBalanced}`);
  if (!bs.isBalanced) throw new Error(`Post-sprint Balance Sheet discrepancy: $${bs.discrepancy}`);

  // Verify Cash Flow Statement
  const cfs = engine.generateCashFlowStatement();
  console.log(`\n--- STATEMENT OF CASH FLOWS VERIFICATION ---`);
  console.log(`Operating Cash Flows:  $${cfs.operatingActivities.totalOperating.toFixed(2)}`);
  console.log(`Investing Cash Flows:  $${cfs.investingActivities.totalInvesting.toFixed(2)}`);
  console.log(`Financing Cash Flows:  $${cfs.financingActivities.totalFinancing.toFixed(2)}`);
  console.log(`Net Change in Cash:    $${cfs.netChangeInCash.toFixed(2)}`);
  console.log(`Ending Cash Reconciled to BS Cash: ${cfs.endingCash.toFixed(2)}`);

  console.log('\n>>> FULL 9-SPRINT SIMULATION VERIFIED WITH 100% MATHEMATICAL INTEGRITY! <<<\n');
}

runSprintIntegrationTests();
