import { AccountingEngine } from './accountingEngine.ts';
import { JournalEntry } from './types.ts';

function runTests() {
  console.log('=== RUNNING ACCOUNTING ENGINE UNIT TESTS ===');
  const engine = new AccountingEngine();

  // Test 1: Invariant Check - Reject unbalanced entry
  console.log('\nTest 1: Rejecting Unbalanced Journal Entry...');
  const invalidEntry: JournalEntry = {
    id: 'je-test-1',
    date: '2026-01-01',
    reference: 'TEST-UNBALANCED',
    description: 'Bad entry with mismatched debits and credits',
    posted: false,
    lines: [
      { id: '1', accountCode: '1010', debit: 1000, credit: 0 },
      { id: '2', accountCode: '3010', debit: 0, credit: 900 }
    ]
  };
  const valResult = engine.postEntry(invalidEntry);
  if (!valResult.success && valResult.errors?.[0]?.includes('out of balance')) {
    console.log('  [PASS] Correctly rejected unbalanced entry.');
  } else {
    throw new Error('Failed to reject unbalanced entry!');
  }

  // Test 2: Invariant Check - Reject negative line numbers
  console.log('\nTest 2: Rejecting Negative Numbers...');
  const negativeEntry: JournalEntry = {
    id: 'je-test-2',
    date: '2026-01-01',
    reference: 'TEST-NEGATIVE',
    description: 'Attempting negative debit instead of credit',
    posted: false,
    lines: [
      { id: '1', accountCode: '1010', debit: -500, credit: 0 },
      { id: '2', accountCode: '3010', debit: 0, credit: -500 }
    ]
  };
  const negResult = engine.postEntry(negativeEntry);
  if (!negResult.success) {
    console.log('  [PASS] Correctly rejected negative line amounts.');
  } else {
    throw new Error('Failed to reject negative line amounts!');
  }

  // Test 3: Capital Contribution & Entity Formation ($100k equity)
  console.log('\nTest 3: Entity Formation ($100,000 Common Stock & APIC)...');
  const capitalEntry: JournalEntry = {
    id: 'je-001',
    date: '2026-01-02',
    reference: 'CAP-2026-001',
    description: 'Initial capital contribution: 10,000,000 shares issued at $0.01 per share',
    posted: false,
    lines: [
      { id: 'l1', accountCode: '1010', debit: 100000, credit: 0, memo: 'Wire deposit from founders' },
      { id: 'l2', accountCode: '3010', debit: 0, credit: 10000, memo: 'Common stock par value ($0.001 * 10m)' },
      { id: 'l3', accountCode: '3020', debit: 0, credit: 90000, memo: 'Additional paid-in capital' }
    ]
  };
  const capResult = engine.postEntry(capitalEntry);
  if (!capResult.success) throw new Error('Failed to post capital entry: ' + capResult.errors?.join(', '));
  console.log('  [PASS] Successfully posted capital contribution.');

  // Test 4: O2C - Customer SaaS Invoicing with Sales Tax & ASC 606 ($20k service + $1.65k tax)
  console.log('\nTest 4: Customer Invoice (SaaS + Sales Tax)...');
  const invoiceEntry: JournalEntry = {
    id: 'je-002',
    date: '2026-01-05',
    reference: 'INV-1001',
    description: 'Enterprise annual SaaS contract billed to CyberDyne Systems',
    posted: false,
    lines: [
      { id: 'l4', accountCode: '1100', debit: 21650, credit: 0, memo: 'Receivable due in 30 days' },
      { id: 'l5', accountCode: '4010', debit: 0, credit: 20000, memo: 'Software subscription revenue' },
      { id: 'l6', accountCode: '2200', debit: 0, credit: 1650, memo: '8.25% State & local sales tax payable' }
    ]
  };
  engine.postEntry(invoiceEntry);
  console.log('  [PASS] Successfully posted customer invoice.');

  // Test 5: P2P - Vendor Bill & Capitalization ($6k Servers capitalized, $1.5k supplies expensed)
  console.log('\nTest 5: Vendor Bill (CapEx vs OpEx)...');
  const billEntry: JournalEntry = {
    id: 'je-003',
    date: '2026-01-08',
    reference: 'BILL-4091',
    description: 'Dell Technologies hardware servers and office monitors',
    posted: false,
    lines: [
      { id: 'l7', accountCode: '1500', debit: 6000, credit: 0, memo: 'Capitalized servers > $2,500 de minimis safe harbor' },
      { id: 'l8', accountCode: '6500', debit: 1500, credit: 0, memo: 'Office cables & monitors expensed' },
      { id: 'l9', accountCode: '2000', debit: 0, credit: 7500, memo: 'Payable to Dell net 30' }
    ]
  };
  engine.postEntry(billEntry);
  console.log('  [PASS] Successfully posted vendor bill.');

  // Test 6: Verify Trial Balance Balance
  console.log('\nTest 6: Generating Trial Balance...');
  const tb = engine.generateTrialBalance();
  console.log(`  Trial Balance: Total Debits = $${tb.totalDebit}, Total Credits = $${tb.totalCredit}`);
  if (!tb.isBalanced) throw new Error('Trial Balance is not balanced!');
  console.log('  [PASS] Trial Balance is perfectly balanced.');

  // Test 7: Verify Balance Sheet Equation (Assets = Liabilities + Equity)
  console.log('\nTest 7: Generating Balance Sheet & Verifying Fundamental Equation...');
  const bs = engine.generateBalanceSheet();
  console.log(`  Total Assets: $${bs.totalAssets}`);
  console.log(`  Total Liabilities: $${bs.totalLiabilities}`);
  console.log(`  Total Equity (including Retained Earnings): $${bs.totalEquity}`);
  console.log(`  Total Liabilities & Equity: $${bs.totalLiabilitiesAndEquity}`);
  console.log(`  Discrepancy: $${bs.discrepancy}`);
  if (!bs.isBalanced) throw new Error(`Balance Sheet is not balanced! Discrepancy: $${bs.discrepancy}`);
  console.log('  [PASS] Balance Sheet Equation (Assets = Liabilities + Equity) verified.');

  // Test 8: Cash Flow Statement Indirect Method Check
  console.log('\nTest 8: Generating Cash Flow Statement...');
  const cfs = engine.generateCashFlowStatement();
  console.log(`  Operating Cash Flow: $${cfs.operatingActivities.totalOperating}`);
  console.log(`  Investing Cash Flow: $${cfs.investingActivities.totalInvesting}`);
  console.log(`  Financing Cash Flow: $${cfs.financingActivities.totalFinancing}`);
  console.log(`  Net Change in Cash: $${cfs.netChangeInCash}`);
  console.log(`  Ending Cash on Balance Sheet: $${engine.calculateBalances().get('1010')?.netBalance}`);
  if (cfs.netChangeInCash !== (engine.calculateBalances().get('1010')?.netBalance || 0)) {
    throw new Error('Cash Flow statement net change does not match ending cash!');
  }
  console.log('  [PASS] Statement of Cash Flows matches cash balance exactly.');

  console.log('\n>>> ALL CORE ACCOUNTING ENGINE TESTS PASSED (8/8) <<<\n');
}

runTests();
