import {
  Account,
  JournalEntry,
  AccountBalance,
  TrialBalance,
  IncomeStatement,
  BalanceSheet,
  CashFlowStatement
} from './types.ts';
import { DEFAULT_ACCOUNTS } from './defaultAccounts.ts';

export class AccountingEngine {
  private accounts: Map<string, Account> = new Map();
  private entries: JournalEntry[] = [];

  constructor(customAccounts?: Account[]) {
    const list = customAccounts || DEFAULT_ACCOUNTS;
    for (const acc of list) {
      this.accounts.set(acc.code, acc);
    }
  }

  public getAccounts(): Account[] {
    return Array.from(this.accounts.values()).sort((a, b) => a.code.localeCompare(b.code));
  }

  public getAccount(code: string): Account | undefined {
    return this.accounts.get(code);
  }

  public getEntries(): JournalEntry[] {
    return [...this.entries];
  }

  /**
   * Validates a candidate journal entry against strict US GAAP double-entry rules.
   */
  public validateJournalEntry(entry: Partial<JournalEntry>): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!entry.date) {
      errors.push('Transaction date is required (YYYY-MM-DD).');
    }
    if (!entry.description || entry.description.trim().length === 0) {
      errors.push('Transaction description/memo is required.');
    }
    if (!entry.lines || entry.lines.length < 2) {
      errors.push('A valid double-entry journal entry requires at least 2 lines (debit and credit).');
      return { isValid: false, errors };
    }

    let totalDebit = 0;
    let totalCredit = 0;

    for (let i = 0; i < entry.lines.length; i++) {
      const line = entry.lines[i];
      if (!line.accountCode) {
        errors.push(`Line ${i + 1}: Account code is required.`);
        continue;
      }
      const account = this.accounts.get(line.accountCode);
      if (!account) {
        errors.push(`Line ${i + 1}: Account code "${line.accountCode}" does not exist in Chart of Accounts.`);
      }

      const rawD = Number(line.debit ?? 0);
      const rawC = Number(line.credit ?? 0);

      if (!Number.isFinite(rawD) || !Number.isFinite(rawC)) {
        errors.push(`Line ${i + 1}: Invalid numeric amount (must be a finite number).`);
        continue;
      }

      const d = Math.round(rawD * 100) / 100;
      const c = Math.round(rawC * 100) / 100;

      if (d < 0 || c < 0) {
        errors.push(`Line ${i + 1}: Negative amounts are not permitted in double-entry accounting. Use debit/credit positions.`);
      }
      if (d === 0 && c === 0) {
        errors.push(`Line ${i + 1}: Must contain a positive debit or credit amount.`);
      }
      if (d > 0 && c > 0) {
        errors.push(`Line ${i + 1}: Cannot have both debit and credit on the same account line.`);
      }

      totalDebit += d;
      totalCredit += c;
    }

    // Rounding check up to 2 decimal places (US Cents)
    const diff = Math.abs(Math.round((totalDebit - totalCredit) * 100) / 100);
    if (diff !== 0) {
      errors.push(
        `Entry is out of balance! Total Debits ($${totalDebit.toFixed(2)}) must equal Total Credits ($${totalCredit.toFixed(2)}). Discrepancy: $${diff.toFixed(2)}`
      );
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Grades a balanced journal entry against a Sprint Task's expected US GAAP solution.
   * Order-independent and supports multi-line aggregation per account.
   */
  public gradeTaskEntry(
    entry: JournalEntry,
    expectedLines: { accountCode: string; debit?: number; credit?: number }[]
  ): { isMatch: boolean; feedback: string[] } {
    if (!expectedLines || expectedLines.length === 0) {
      return { isMatch: true, feedback: [] };
    }

    const actualMap = new Map<string, { debit: number; credit: number }>();
    for (const l of entry.lines) {
      const prev = actualMap.get(l.accountCode) || { debit: 0, credit: 0 };
      actualMap.set(l.accountCode, {
        debit: Math.round((prev.debit + (Number(l.debit) || 0)) * 100) / 100,
        credit: Math.round((prev.credit + (Number(l.credit) || 0)) * 100) / 100
      });
    }

    const expectedMap = new Map<string, { debit: number; credit: number }>();
    for (const exp of expectedLines) {
      const prev = expectedMap.get(exp.accountCode) || { debit: 0, credit: 0 };
      expectedMap.set(exp.accountCode, {
        debit: Math.round((prev.debit + (Number(exp.debit) || 0)) * 100) / 100,
        credit: Math.round((prev.credit + (Number(exp.credit) || 0)) * 100) / 100
      });
    }

    const feedback: string[] = [];

    for (const [code, expAmt] of expectedMap.entries()) {
      const accName = this.accounts.get(code)?.name || code;
      const actualAmt = actualMap.get(code);
      if (!actualAmt) {
        feedback.push(`Missing expected account ${code} (${accName}).`);
        continue;
      }
      if (Math.abs(actualAmt.debit - expAmt.debit) >= 0.01 || Math.abs(actualAmt.credit - expAmt.credit) >= 0.01) {
        if (Math.abs(actualAmt.debit - expAmt.credit) < 0.01 && Math.abs(actualAmt.credit - expAmt.debit) < 0.01) {
          feedback.push(`Account ${code} (${accName}) has Debit and Credit swapped. Check DEAD CLIC normal balances.`);
        } else {
          feedback.push(
            `Account ${code} (${accName}) amount mismatch: expected ${
              expAmt.debit > 0 ? `Dr $${expAmt.debit.toFixed(2)}` : `Cr $${expAmt.credit.toFixed(2)}`
            }, got ${
              actualAmt.debit > 0 ? `Dr $${actualAmt.debit.toFixed(2)}` : `Cr $${actualAmt.credit.toFixed(2)}`
            }.`
          );
        }
      }
    }

    for (const code of actualMap.keys()) {
      if (!expectedMap.has(code)) {
        const accName = this.accounts.get(code)?.name || code;
        feedback.push(`Account ${code} (${accName}) does not belong in this US GAAP entry.`);
      }
    }

    return {
      isMatch: feedback.length === 0,
      feedback
    };
  }

  /**
   * Posts an entry into the General Ledger (idempotent by entry.id).
   */
  public postEntry(entry: JournalEntry): { success: boolean; errors?: string[] } {
    if (this.entries.some((e) => e.id === entry.id)) {
      return { success: false, errors: [`Duplicate submission blocked: Journal Entry "${entry.id}" is already posted.`] };
    }

    const val = this.validateJournalEntry(entry);
    if (!val.isValid) {
      return { success: false, errors: val.errors };
    }

    const postedEntry: JournalEntry = {
      ...entry,
      posted: true
    };
    this.entries.push(postedEntry);
    return { success: true };
  }

  /**
   * Restores persisted entries safely.
   */
  public loadEntries(entries: JournalEntry[]): void {
    this.entries = [];
    for (const entry of entries) {
      if (entry && entry.id && this.validateJournalEntry(entry).isValid) {
        this.entries.push({ ...entry, posted: true });
      }
    }
  }

  /**
   * Removes an entry by ID (for sandbox undo).
   */
  public removeEntry(entryId: string): boolean {
    const before = this.entries.length;
    this.entries = this.entries.filter((e) => e.id !== entryId);
    return this.entries.length < before;
  }

  /**
   * Resets all transactions (used when switching sprints or restarting sandbox).
   */
  public resetEntries(): void {
    this.entries = [];
  }

  /**
   * Computes the debit and credit totals and net normal balance for every account.
   */
  public calculateBalances(): Map<string, AccountBalance> {
    const balances = new Map<string, AccountBalance>();

    // Initialize all accounts with 0
    for (const acc of this.accounts.values()) {
      balances.set(acc.code, {
        account: acc,
        debitTotal: 0,
        creditTotal: 0,
        netBalance: 0
      });
    }

    // Accumulate lines from posted entries
    for (const entry of this.entries) {
      if (!entry.posted) continue;
      for (const line of entry.lines) {
        const bal = balances.get(line.accountCode);
        if (bal) {
          bal.debitTotal += Number(line.debit) || 0;
          bal.creditTotal += Number(line.credit) || 0;
        }
      }
    }

    // Calculate net balance according to normal balance:
    // Assets, Expenses, COGS, Contra-Revenue normally Debit.
    // Liabilities, Equity, Revenue, Contra-Assets normally Credit.
    for (const bal of balances.values()) {
      if (bal.account.normalBalance === 'DEBIT') {
        bal.netBalance = bal.debitTotal - bal.creditTotal;
      } else {
        bal.netBalance = bal.creditTotal - bal.debitTotal;
      }
    }

    return balances;
  }

  /**
   * Generates the Trial Balance.
   */
  public generateTrialBalance(): TrialBalance {
    const balances = this.calculateBalances();
    const rows = [];
    let totalDebit = 0;
    let totalCredit = 0;

    for (const bal of balances.values()) {
      // Only include accounts with activity or non-zero balance
      if (bal.debitTotal === 0 && bal.creditTotal === 0) continue;

      let d = 0;
      let c = 0;

      // In trial balance: if net debit > 0, show in debit column; if net credit > 0, show in credit column
      const rawNet = bal.debitTotal - bal.creditTotal;
      if (rawNet > 0) {
        d = rawNet;
        totalDebit += d;
      } else if (rawNet < 0) {
        c = Math.abs(rawNet);
        totalCredit += c;
      }

      rows.push({
        code: bal.account.code,
        name: bal.account.name,
        type: bal.account.type,
        debit: Math.round(d * 100) / 100,
        credit: Math.round(c * 100) / 100
      });
    }

    // Sort rows by account code
    rows.sort((a, b) => a.code.localeCompare(b.code));

    const totalD = Math.round(totalDebit * 100) / 100;
    const totalC = Math.round(totalCredit * 100) / 100;

    return {
      rows,
      totalDebit: totalD,
      totalCredit: totalC,
      isBalanced: Math.abs(totalD - totalC) < 0.01
    };
  }

  /**
   * Generates a US GAAP Multi-Step Income Statement.
   */
  public generateIncomeStatement(): IncomeStatement {
    const balances = this.calculateBalances();

    const revenues: { code: string; name: string; amount: number }[] = [];
    let totalRevenue = 0;

    const cogs: { code: string; name: string; amount: number }[] = [];
    let totalCogs = 0;

    const operatingExpenses: { code: string; name: string; amount: number }[] = [];
    let totalOperatingExpenses = 0;

    const otherItems: { code: string; name: string; amount: number }[] = [];
    let otherNet = 0;

    for (const bal of balances.values()) {
      const net = Math.round(bal.netBalance * 100) / 100;
      if (net === 0) continue;

      if (bal.account.type === 'REVENUE') {
        // Contra revenue has normalBalance DEBIT, so its net is positive debit -> subtracts
        const amt = bal.account.isContra ? -net : net;
        revenues.push({ code: bal.account.code, name: bal.account.name, amount: amt });
        totalRevenue += amt;
      } else if (bal.account.type === 'COGS') {
        cogs.push({ code: bal.account.code, name: bal.account.name, amount: net });
        totalCogs += net;
      } else if (bal.account.type === 'EXPENSE') {
        operatingExpenses.push({ code: bal.account.code, name: bal.account.name, amount: net });
        totalOperatingExpenses += net;
      } else if (bal.account.type === 'OTHER_INCOME') {
        otherItems.push({ code: bal.account.code, name: bal.account.name, amount: net });
        otherNet += net;
      } else if (bal.account.type === 'OTHER_EXPENSE') {
        otherItems.push({ code: bal.account.code, name: bal.account.name, amount: -net });
        otherNet -= net;
      }
    }

    const grossProfit = Math.round((totalRevenue - totalCogs) * 100) / 100;
    const operatingIncome = Math.round((grossProfit - totalOperatingExpenses) * 100) / 100;
    const netIncome = Math.round((operatingIncome + otherNet) * 100) / 100;

    return {
      revenues,
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      cogs,
      totalCogs: Math.round(totalCogs * 100) / 100,
      grossProfit,
      operatingExpenses,
      totalOperatingExpenses: Math.round(totalOperatingExpenses * 100) / 100,
      operatingIncome,
      otherItems,
      netIncome
    };
  }

  /**
   * Generates a Classified US GAAP Balance Sheet.
   * Enforces: Assets = Liabilities + Stockholders' Equity (including current period Net Income).
   */
  public generateBalanceSheet(): BalanceSheet {
    const balances = this.calculateBalances();
    const is = this.generateIncomeStatement();

    const currentAssets: { code: string; name: string; amount: number }[] = [];
    let totalCurrentAssets = 0;

    const nonCurrentAssets: { code: string; name: string; amount: number }[] = [];
    let totalNonCurrentAssets = 0;

    const currentLiabilities: { code: string; name: string; amount: number }[] = [];
    let totalCurrentLiabilities = 0;

    const longTermLiabilities: { code: string; name: string; amount: number }[] = [];
    let totalLongTermLiabilities = 0;

    const equity: { code: string; name: string; amount: number }[] = [];
    let baseEquity = 0;

    for (const bal of balances.values()) {
      const net = Math.round(bal.netBalance * 100) / 100;
      if (net === 0) continue;

      if (bal.account.type === 'ASSET') {
        const displayAmt = bal.account.isContra ? -net : net;
        if (
          bal.account.subtype === 'CASH' ||
          bal.account.subtype === 'ACCOUNTS_RECEIVABLE' ||
          bal.account.subtype === 'INVENTORY' ||
          bal.account.subtype === 'PREPAID_EXPENSE' ||
          bal.account.subtype === 'CURRENT_ASSET' ||
          (bal.account.subtype === 'CONTRA_ASSET' && bal.account.code.startsWith('11'))
        ) {
          currentAssets.push({ code: bal.account.code, name: bal.account.name, amount: displayAmt });
          totalCurrentAssets += displayAmt;
        } else {
          nonCurrentAssets.push({ code: bal.account.code, name: bal.account.name, amount: displayAmt });
          totalNonCurrentAssets += displayAmt;
        }
      } else if (bal.account.type === 'LIABILITY') {
        if (bal.account.subtype === 'LONG_TERM_LIABILITY') {
          longTermLiabilities.push({ code: bal.account.code, name: bal.account.name, amount: net });
          totalLongTermLiabilities += net;
        } else {
          currentLiabilities.push({ code: bal.account.code, name: bal.account.name, amount: net });
          totalCurrentLiabilities += net;
        }
      } else if (bal.account.type === 'EQUITY') {
        if (bal.account.subtype !== 'RETAINED_EARNINGS') {
          equity.push({ code: bal.account.code, name: bal.account.name, amount: net });
          baseEquity += net;
        }
      }
    }

    const initialRetainedEarnings = balances.get('3100')?.netBalance || 0;
    const totalRetainedEarnings = Math.round((initialRetainedEarnings + is.netIncome) * 100) / 100;

    const totalAssets = Math.round((totalCurrentAssets + totalNonCurrentAssets) * 100) / 100;
    const totalLiabilities = Math.round((totalCurrentLiabilities + totalLongTermLiabilities) * 100) / 100;
    const totalEquity = Math.round((baseEquity + totalRetainedEarnings) * 100) / 100;
    const totalLiabilitiesAndEquity = Math.round((totalLiabilities + totalEquity) * 100) / 100;

    const discrepancy = Math.round(Math.abs(totalAssets - totalLiabilitiesAndEquity) * 100) / 100;

    return {
      currentAssets,
      totalCurrentAssets: Math.round(totalCurrentAssets * 100) / 100,
      nonCurrentAssets,
      totalNonCurrentAssets: Math.round(totalNonCurrentAssets * 100) / 100,
      totalAssets,

      currentLiabilities,
      totalCurrentLiabilities: Math.round(totalCurrentLiabilities * 100) / 100,
      longTermLiabilities,
      totalLongTermLiabilities: Math.round(totalLongTermLiabilities * 100) / 100,
      totalLiabilities,

      equity,
      retainedEarnings: totalRetainedEarnings,
      totalEquity,

      totalLiabilitiesAndEquity,
      isBalanced: discrepancy < 0.01,
      discrepancy
    };
  }

  /**
   * Generates Statement of Cash Flows using the Indirect Method.
   */
  public generateCashFlowStatement(): CashFlowStatement {
    const is = this.generateIncomeStatement();
    const balances = this.calculateBalances();

    // 1. Operating: Net Income + Depreciation (non-cash)
    const depr = balances.get('6600')?.netBalance || 0;

    // Working Capital Changes
    const workingCapitalChanges: { description: string; amount: number }[] = [];
    let wcTotal = 0;

    // Change in AR (Asset increase = cash outflow, so -delta)
    const ar = balances.get('1100')?.netBalance || 0;
    if (ar !== 0) {
      workingCapitalChanges.push({ description: 'Increase in Accounts Receivable', amount: -ar });
      wcTotal -= ar;
    }

    // Change in Inventory (-delta)
    const inv = balances.get('1200')?.netBalance || 0;
    if (inv !== 0) {
      workingCapitalChanges.push({ description: 'Increase in Inventory', amount: -inv });
      wcTotal -= inv;
    }

    // Change in Prepaid Expenses (-delta)
    const prep = balances.get('1300')?.netBalance || 0;
    if (prep !== 0) {
      workingCapitalChanges.push({ description: 'Increase in Prepaid Expenses', amount: -prep });
      wcTotal -= prep;
    }

    // Change in AP (Liability increase = cash inflow, so +delta)
    const ap = balances.get('2000')?.netBalance || 0;
    if (ap !== 0) {
      workingCapitalChanges.push({ description: 'Increase in Accounts Payable', amount: ap });
      wcTotal += ap;
    }

    // Change in Accrued Liabilities (+delta)
    const acc = (balances.get('2100')?.netBalance || 0) + (balances.get('2110')?.netBalance || 0);
    if (acc !== 0) {
      workingCapitalChanges.push({ description: 'Increase in Accrued Expenses & Payroll', amount: acc });
      wcTotal += acc;
    }

    // Change in Deferred Revenue (+delta)
    const defRev = balances.get('2300')?.netBalance || 0;
    if (defRev !== 0) {
      workingCapitalChanges.push({ description: 'Increase in Deferred Revenue', amount: defRev });
      wcTotal += defRev;
    }

    // Change in Sales Tax Payable (+delta)
    const salesTax = balances.get('2200')?.netBalance || 0;
    if (salesTax !== 0) {
      workingCapitalChanges.push({ description: 'Increase in Sales Tax Payable', amount: salesTax });
      wcTotal += salesTax;
    }

    const totalOperating = Math.round((is.netIncome + depr + wcTotal) * 100) / 100;

    // 2. Investing: CapEx / Equipment purchases (Cash outflow)
    const equip = balances.get('1500')?.netBalance || 0;
    const investingItems: { description: string; amount: number }[] = [];
    let totalInvesting = 0;
    if (equip > 0) {
      investingItems.push({ description: 'Purchase of Equipment & Hardware (CapEx)', amount: -equip });
      totalInvesting -= equip;
    }

    // 3. Financing: Common stock issuance + Debt borrowings
    const commonStock = balances.get('3010')?.netBalance || 0;
    const apic = balances.get('3020')?.netBalance || 0;
    const debt = balances.get('2500')?.netBalance || 0;

    const financingItems: { description: string; amount: number }[] = [];
    let totalFinancing = 0;
    if (commonStock + apic > 0) {
      financingItems.push({ description: 'Proceeds from Issuance of Common Stock', amount: commonStock + apic });
      totalFinancing += commonStock + apic;
    }
    if (debt > 0) {
      financingItems.push({ description: 'Proceeds from Commercial Bank Note', amount: debt });
      totalFinancing += debt;
    }

    const netChangeInCash = Math.round((totalOperating + totalInvesting + totalFinancing) * 100) / 100;
    const beginningCash = 0;
    const endingCash = netChangeInCash;

    return {
      operatingActivities: {
        netIncome: is.netIncome,
        depreciationAddback: depr,
        workingCapitalChanges,
        totalOperating
      },
      investingActivities: {
        items: investingItems,
        totalInvesting: Math.round(totalInvesting * 100) / 100
      },
      financingActivities: {
        items: financingItems,
        totalFinancing: Math.round(totalFinancing * 100) / 100
      },
      netChangeInCash,
      beginningCash,
      endingCash
    };
  }
}
