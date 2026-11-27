export type AccountType = 
  | 'ASSET'
  | 'LIABILITY'
  | 'EQUITY'
  | 'REVENUE'
  | 'COGS'
  | 'EXPENSE'
  | 'OTHER_INCOME'
  | 'OTHER_EXPENSE';

export type AccountSubtype =
  | 'CURRENT_ASSET'
  | 'CASH'
  | 'ACCOUNTS_RECEIVABLE'
  | 'INVENTORY'
  | 'PREPAID_EXPENSE'
  | 'NON_CURRENT_ASSET'
  | 'FIXED_ASSET'
  | 'CONTRA_ASSET'
  | 'CURRENT_LIABILITY'
  | 'ACCOUNTS_PAYABLE'
  | 'ACCRUED_EXPENSE'
  | 'DEFERRED_REVENUE'
  | 'PAYROLL_LIABILITY'
  | 'SALES_TAX_PAYABLE'
  | 'LONG_TERM_LIABILITY'
  | 'EQUITY_CAPITAL'
  | 'RETAINED_EARNINGS'
  | 'OPERATING_REVENUE'
  | 'CONTRA_REVENUE'
  | 'COST_OF_GOODS_SOLD'
  | 'OPERATING_EXPENSE'
  | 'PAYROLL_EXPENSE'
  | 'DEPRECIATION_EXPENSE';

export type NormalBalance = 'DEBIT' | 'CREDIT';

export interface Account {
  code: string;           // e.g. "1010"
  name: string;           // e.g. "Operating Checking Account"
  type: AccountType;
  subtype: AccountSubtype;
  normalBalance: NormalBalance;
  description: string;
  isContra?: boolean;
}

export interface JournalLine {
  id: string;
  accountCode: string;
  debit: number;
  credit: number;
  memo?: string;
}

export interface JournalEntry {
  id: string;
  date: string;           // YYYY-MM-DD
  reference: string;      // e.g., "INV-2026-001" or "JE-001"
  description: string;
  lines: JournalLine[];
  posted: boolean;
  sourceDocId?: string;
  createdSprintId?: number;
}

export interface AccountBalance {
  account: Account;
  debitTotal: number;
  creditTotal: number;
  netBalance: number; // positive = normal balance magnitude
}

export interface TrialBalanceRow {
  code: string;
  name: string;
  type: AccountType;
  debit: number;
  credit: number;
}

export interface TrialBalance {
  rows: TrialBalanceRow[];
  totalDebit: number;
  totalCredit: number;
  isBalanced: boolean;
}

export interface IncomeStatement {
  revenues: { code: string; name: string; amount: number }[];
  totalRevenue: number;
  cogs: { code: string; name: string; amount: number }[];
  totalCogs: number;
  grossProfit: number;
  operatingExpenses: { code: string; name: string; amount: number }[];
  totalOperatingExpenses: number;
  operatingIncome: number; // EBIT
  otherItems: { code: string; name: string; amount: number }[];
  netIncome: number;
}

export interface BalanceSheet {
  currentAssets: { code: string; name: string; amount: number }[];
  totalCurrentAssets: number;
  nonCurrentAssets: { code: string; name: string; amount: number }[];
  totalNonCurrentAssets: number;
  totalAssets: number;

  currentLiabilities: { code: string; name: string; amount: number }[];
  totalCurrentLiabilities: number;
  longTermLiabilities: { code: string; name: string; amount: number }[];
  totalLongTermLiabilities: number;
  totalLiabilities: number;

  equity: { code: string; name: string; amount: number }[];
  retainedEarnings: number;
  totalEquity: number;

  totalLiabilitiesAndEquity: number;
  isBalanced: boolean;
  discrepancy: number;
}

export interface CashFlowStatement {
  operatingActivities: {
    netIncome: number;
    depreciationAddback: number;
    workingCapitalChanges: { description: string; amount: number }[];
    totalOperating: number;
  };
  investingActivities: {
    items: { description: string; amount: number }[];
    totalInvesting: number;
  };
  financingActivities: {
    items: { description: string; amount: number }[];
    totalFinancing: number;
  };
  netChangeInCash: number;
  beginningCash: number;
  endingCash: number;
}

// Learning and Sprint types
export type SourceDocumentType = 
  | 'VENDOR_BILL'
  | 'CUSTOMER_INVOICE'
  | 'PURCHASE_ORDER'
  | 'BANK_STATEMENT'
  | 'PAYROLL_REGISTER'
  | 'CAPITAL_CONTRIBUTION'
  | 'CREDIT_MEMO'
  | 'AMORTIZATION_SCHEDULE';

export interface SourceDocument {
  id: string;
  type: SourceDocumentType;
  title: string;
  docNumber: string;
  date: string;
  issuer: string;
  recipient: string;
  totalAmount: number;
  details: Record<string, any>;
  notes?: string;
  rawTextPreview?: string;
}

export interface SprintTask {
  id: string;
  sprintNumber: number;
  title: string;
  category: string;
  realWorldContext: string;
  gaapStandard: string; // e.g. "ASC 606", "ASC 326", "US Tax Code IRC 162"
  objective: string;
  sourceDocument?: SourceDocument;
  hints: string[];
  expectedLines: {
    accountCode: string;
    debit?: number;
    credit?: number;
    descriptionMatch?: string;
  }[];
  explanationOnComplete: string;
}

export interface SprintModule {
  number: number;
  title: string;
  badge: string;
  summary: string;
  realWorldImpact: string;
  tasks: SprintTask[];
}
