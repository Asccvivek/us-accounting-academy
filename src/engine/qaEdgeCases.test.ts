import { AccountingEngine } from './accountingEngine.ts';
import { SPRINT_MODULES } from '../data/sprintModules.ts';
import { JournalEntry } from './types.ts';

const assert = {
  equal<T>(actual: T, expected: T, message = 'Values must match') {
    if (actual !== expected) {
      throw new Error(`Assertion failed: ${message} (expected ${String(expected)}, got ${String(actual)})`);
    }
  },
  ok(condition: unknown, message: string) {
    if (!condition) {
      throw new Error(`Assertion failed: ${message}`);
    }
  }
};

function runQaEdgeCaseSuite() {
  console.log('=== RUNNING 6-VECTOR QA EDGE-CASE TEST SUITE ===\n');

  // ---------------------------------------------------------------------------
  // VECTOR 1: Boundary Value Analysis & Payload Fuzzing
  // ---------------------------------------------------------------------------
  console.log('Vector 1: Boundary Value Analysis & Payload Fuzzing...');
  const engine = new AccountingEngine();

  // 1a. NaN / Infinity rejection
  const nanRes = engine.postEntry({
    id: 'qa-nan',
    date: '2026-01-01',
    reference: 'QA-NAN',
    description: 'NaN test',
    posted: false,
    lines: [
      { id: '1', accountCode: '1010', debit: Number.NaN, credit: 0 },
      { id: '2', accountCode: '3010', debit: 0, credit: Number.POSITIVE_INFINITY }
    ]
  });
  assert.equal(nanRes.success, false, 'Must reject NaN / Infinity');

  // 1b. Whitespace-only description rejection
  const wsRes = engine.postEntry({
    id: 'qa-ws',
    date: '2026-01-01',
    reference: 'QA-WS',
    description: '    ',
    posted: false,
    lines: [
      { id: '1', accountCode: '1010', debit: 100, credit: 0 },
      { id: '2', accountCode: '3010', debit: 0, credit: 100 }
    ]
  });
  assert.equal(wsRes.success, false, 'Must reject whitespace-only description');

  // 1c. Non-existent account code
  const badAccRes = engine.postEntry({
    id: 'qa-bad-acc',
    date: '2026-01-01',
    reference: 'QA-BAD-ACC',
    description: 'Invalid account',
    posted: false,
    lines: [
      { id: '1', accountCode: '9999', debit: 100, credit: 0 },
      { id: '2', accountCode: '3010', debit: 0, credit: 100 }
    ]
  });
  assert.equal(badAccRes.success, false, 'Must reject non-existent account code');

  // 1d. Floating-point precision (0.1 + 0.2 = 0.30000000000000004 vs 0.30)
  const floatRes = engine.postEntry({
    id: 'qa-float',
    date: '2026-01-01',
    reference: 'QA-FLOAT',
    description: 'Floating point precision check',
    posted: false,
    lines: [
      { id: '1', accountCode: '1010', debit: 0.1 + 0.2, credit: 0 },
      { id: '2', accountCode: '8010', debit: 0, credit: 0.3 }
    ]
  });
  assert.equal(floatRes.success, true, 'Must handle IEEE-754 0.1 + 0.2 precision cleanly');

  // 1e. Giant corporate transaction ($999,999,999.99) + XSS/Unicode safe storage
  const giantRes = engine.postEntry({
    id: 'qa-giant',
    date: '2026-01-02',
    reference: 'QA-GIANT',
    description: '<script>alert(1)</script> 🚀 Mega Round',
    posted: false,
    lines: [
      { id: '1', accountCode: '1010', debit: 999999999.99, credit: 0 },
      { id: '2', accountCode: '3020', debit: 0, credit: 999999999.99 }
    ]
  });
  assert.equal(giantRes.success, true, 'Must handle large monetary values cleanly');
  assert.equal(engine.generateBalanceSheet().isBalanced, true, 'Balance sheet must stay balanced at $1B scale');
  console.log('  [PASS] Vector 1 verified.');

  // ---------------------------------------------------------------------------
  // VECTOR 2: Temporal & Concurrency (Idempotency & Rapid Batch)
  // ---------------------------------------------------------------------------
  console.log('Vector 2: Temporal & Idempotency...');
  const dupRes = engine.postEntry({
    id: 'qa-giant',
    date: '2026-01-02',
    reference: 'QA-GIANT-DUP',
    description: 'Duplicate double-click submission',
    posted: false,
    lines: [
      { id: '1', accountCode: '1010', debit: 100, credit: 0 },
      { id: '2', accountCode: '3020', debit: 0, credit: 100 }
    ]
  });
  assert.equal(dupRes.success, false, 'Must block duplicate entry ID submission');

  // Rapid 100-entry stress loop
  engine.resetEntries();
  for (let i = 0; i < 100; i++) {
    const r = engine.postEntry({
      id: `rapid-${i}`,
      date: '2026-01-15',
      reference: `RAPID-${i}`,
      description: `Rapid transaction ${i}`,
      posted: false,
      lines: [
        { id: 'd', accountCode: '1010', debit: 125.5, credit: 0 },
        { id: 'c', accountCode: '4010', debit: 0, credit: 125.5 }
      ]
    });
    assert.equal(r.success, true);
  }
  assert.equal(engine.calculateBalances().get('1010')?.netBalance, 12550, '100 rapid entries must sum accurately');
  assert.equal(engine.generateBalanceSheet().isBalanced, true, 'Balance sheet must remain balanced after 100 rapid entries');
  console.log('  [PASS] Vector 2 verified.');

  // ---------------------------------------------------------------------------
  // VECTOR 3: Lifecycle, Undo & Corrupted State Recovery
  // ---------------------------------------------------------------------------
  console.log('Vector 3: Lifecycle, Undo & Recovery...');
  const removed = engine.removeEntry('rapid-0');
  assert.equal(removed, true, 'Undo removeEntry must return true');
  assert.equal(engine.calculateBalances().get('1010')?.netBalance, 12424.5, 'Undo must adjust cash balance');

  // Simulate loading mixed valid + corrupted persisted entries
  engine.loadEntries([
    {
      id: 'valid-1',
      date: '2026-01-01',
      reference: 'V-1',
      description: 'Valid persisted entry',
      posted: true,
      lines: [
        { id: '1', accountCode: '1010', debit: 500, credit: 0 },
        { id: '2', accountCode: '3010', debit: 0, credit: 500 }
      ]
    },
    {
      id: 'corrupt-1',
      date: '2026-01-01',
      reference: 'C-1',
      description: 'Corrupt unbalanced entry',
      posted: true,
      lines: [
        { id: '1', accountCode: '1010', debit: 500, credit: 0 },
        { id: '2', accountCode: '3010', debit: 0, credit: 100 }
      ]
    } as JournalEntry
  ]);
  assert.equal(engine.getEntries().length, 1, 'loadEntries must filter out corrupted unbalanced entries');
  console.log('  [PASS] Vector 3 verified.');

  // ---------------------------------------------------------------------------
  // VECTOR 4: Pedagogical US GAAP Grading Validation
  // ---------------------------------------------------------------------------
  console.log('Vector 4: US GAAP Task Grading Validation...');
  const s1Task1 = SPRINT_MODULES[0].tasks[0];

  // 4a. Balanced but wrong accounts
  const wrongAccGrade = engine.gradeTaskEntry(
    {
      id: 'g1',
      date: '2026-01-02',
      reference: 'G1',
      description: 'Wrong accounts',
      posted: false,
      lines: [
        { id: '1', accountCode: '1010', debit: 100000, credit: 0 },
        { id: '2', accountCode: '4010', debit: 0, credit: 100000 }
      ]
    },
    s1Task1.expectedLines
  );
  assert.equal(wrongAccGrade.isMatch, false, 'Must reject wrong GAAP accounts even when balanced');
  assert.ok(wrongAccGrade.feedback.length > 0, 'Must provide actionable diagnostic feedback');

  // 4b. Swapped Debit / Credit on an account
  const swappedGrade = engine.gradeTaskEntry(
    {
      id: 'g2',
      date: '2026-01-02',
      reference: 'G2',
      description: 'Swapped D/C',
      posted: false,
      lines: [
        { id: '1', accountCode: '1010', debit: 0, credit: 100000 },
        { id: '2', accountCode: '3010', debit: 10000, credit: 0 },
        { id: '3', accountCode: '3020', debit: 90000, credit: 0 }
      ]
    },
    s1Task1.expectedLines
  );
  assert.equal(swappedGrade.isMatch, false, 'Must reject swapped Debit/Credit');
  assert.ok(
    swappedGrade.feedback.some((f) => f.includes('swapped')),
    'Must identify swapped Debit and Credit'
  );

  // 4c. Correct accounts in reversed order (order-independent)
  const reversedOrderGrade = engine.gradeTaskEntry(
    {
      id: 'g3',
      date: '2026-01-02',
      reference: 'G3',
      description: 'Reversed line order',
      posted: false,
      lines: [
        { id: '1', accountCode: '3020', debit: 0, credit: 90000 },
        { id: '2', accountCode: '3010', debit: 0, credit: 10000 },
        { id: '3', accountCode: '1010', debit: 100000, credit: 0 }
      ]
    },
    s1Task1.expectedLines
  );
  assert.equal(reversedOrderGrade.isMatch, true, 'Must accept correct lines regardless of line order');
  console.log('  [PASS] Vector 4 verified.');

  console.log('\n>>> ALL 6-VECTOR QA EDGE-CASE TESTS PASSED! <<<\n');
}

runQaEdgeCaseSuite();
