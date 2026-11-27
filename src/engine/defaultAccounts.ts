import { Account } from './types.ts';

export const DEFAULT_ACCOUNTS: Account[] = [
  // 1000s: ASSETS
  {
    code: '1010',
    name: 'Operating Cash & Checking',
    type: 'ASSET',
    subtype: 'CASH',
    normalBalance: 'DEBIT',
    description: 'Primary corporate checking account for operations, payroll, and receipts.'
  },
  {
    code: '1020',
    name: 'Money Market & Cash Equivalents',
    type: 'ASSET',
    subtype: 'CASH',
    normalBalance: 'DEBIT',
    description: 'High-yield operational reserve accounts.'
  },
  {
    code: '1100',
    name: 'Accounts Receivable (A/R)',
    type: 'ASSET',
    subtype: 'ACCOUNTS_RECEIVABLE',
    normalBalance: 'DEBIT',
    description: 'Amounts owed by commercial customers for goods or services billed on credit terms.'
  },
  {
    code: '1110',
    name: 'Allowance for Credit Losses (CECL)',
    type: 'ASSET',
    subtype: 'CONTRA_ASSET',
    normalBalance: 'CREDIT',
    isContra: true,
    description: 'Contra-asset estimating uncollectible accounts receivable under ASC 326.'
  },
  {
    code: '1200',
    name: 'Merchandise & Hardware Inventory',
    type: 'ASSET',
    subtype: 'INVENTORY',
    normalBalance: 'DEBIT',
    description: 'Finished goods held for sale, valued at Lower of Cost or Net Realizable Value.'
  },
  {
    code: '1300',
    name: 'Prepaid Expenses & Insurance',
    type: 'ASSET',
    subtype: 'PREPAID_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Advance payments for corporate insurance, software licenses, and services.'
  },
  {
    code: '1500',
    name: 'Computer Equipment & Hardware',
    type: 'ASSET',
    subtype: 'FIXED_ASSET',
    normalBalance: 'DEBIT',
    description: 'Capitalized tangible fixed assets costing over the $2,500 de minimis safe harbor.'
  },
  {
    code: '1510',
    name: 'Accumulated Depreciation - Equipment',
    type: 'ASSET',
    subtype: 'CONTRA_ASSET',
    normalBalance: 'CREDIT',
    isContra: true,
    description: 'Cumulative straight-line depreciation expensed on equipment over its useful life.'
  },

  // 2000s: LIABILITIES
  {
    code: '2000',
    name: 'Accounts Payable (A/P)',
    type: 'LIABILITY',
    subtype: 'ACCOUNTS_PAYABLE',
    normalBalance: 'CREDIT',
    description: 'Short-term liabilities owed to vendors and suppliers for goods and services received.'
  },
  {
    code: '2100',
    name: 'Accrued Operating Expenses',
    type: 'LIABILITY',
    subtype: 'ACCRUED_EXPENSE',
    normalBalance: 'CREDIT',
    description: 'Expenses incurred during the period but not yet invoiced or billed by vendors.'
  },
  {
    code: '2110',
    name: 'Accrued Payroll & Salaries',
    type: 'LIABILITY',
    subtype: 'PAYROLL_LIABILITY',
    normalBalance: 'CREDIT',
    description: 'Earned employee compensation owed at the end of the accounting period.'
  },
  {
    code: '2120',
    name: 'Federal Income Tax Withholding (FITW) Payable',
    type: 'LIABILITY',
    subtype: 'PAYROLL_LIABILITY',
    normalBalance: 'CREDIT',
    description: 'Trust fund tax withheld from employee paychecks to be remitted to the IRS.'
  },
  {
    code: '2130',
    name: 'FICA (Social Security & Medicare) Taxes Payable',
    type: 'LIABILITY',
    subtype: 'PAYROLL_LIABILITY',
    normalBalance: 'CREDIT',
    description: 'Combined employee withholding and employer match for OASDI and Medicare.'
  },
  {
    code: '2140',
    name: 'Federal & State Unemployment (FUTA/SUTA) Payable',
    type: 'LIABILITY',
    subtype: 'PAYROLL_LIABILITY',
    normalBalance: 'CREDIT',
    description: 'Employer statutory unemployment insurance liabilities.'
  },
  {
    code: '2200',
    name: 'State & Local Sales Tax Payable',
    type: 'LIABILITY',
    subtype: 'SALES_TAX_PAYABLE',
    normalBalance: 'CREDIT',
    description: 'Sales taxes collected from customers to be remitted to state revenue departments.'
  },
  {
    code: '2300',
    name: 'Deferred (Unearned) Revenue',
    type: 'LIABILITY',
    subtype: 'DEFERRED_REVENUE',
    normalBalance: 'CREDIT',
    description: 'Cash collected in advance from customers prior to performance obligation delivery (ASC 606).'
  },
  {
    code: '2500',
    name: 'Notes Payable (Bank Loan)',
    type: 'LIABILITY',
    subtype: 'LONG_TERM_LIABILITY',
    normalBalance: 'CREDIT',
    description: 'Principal balance on long-term commercial debt and promissory notes.'
  },

  // 3000s: STOCKHOLDERS EQUITY
  {
    code: '3010',
    name: 'Common Stock ($0.001 Par Value)',
    type: 'EQUITY',
    subtype: 'EQUITY_CAPITAL',
    normalBalance: 'CREDIT',
    description: 'Legal capital representing the par value of issued voting shares.'
  },
  {
    code: '3020',
    name: 'Additional Paid-In Capital (APIC)',
    type: 'EQUITY',
    subtype: 'EQUITY_CAPITAL',
    normalBalance: 'CREDIT',
    description: 'Capital received from investors in excess of common stock par value.'
  },
  {
    code: '3100',
    name: 'Retained Earnings',
    type: 'EQUITY',
    subtype: 'RETAINED_EARNINGS',
    normalBalance: 'CREDIT',
    description: 'Cumulative historical net income retained in the business, less dividends.'
  },

  // 4000s: REVENUE
  {
    code: '4010',
    name: 'SaaS Subscription Revenue',
    type: 'REVENUE',
    subtype: 'OPERATING_REVENUE',
    normalBalance: 'CREDIT',
    description: 'Recurring cloud software subscription revenue recognized over the service term (ASC 606).'
  },
  {
    code: '4020',
    name: 'Hardware & Product Sales',
    type: 'REVENUE',
    subtype: 'OPERATING_REVENUE',
    normalBalance: 'CREDIT',
    description: 'Revenue from sales of physical IoT hardware and appliances upon title transfer.'
  },
  {
    code: '4030',
    name: 'Professional Services & Implementation',
    type: 'REVENUE',
    subtype: 'OPERATING_REVENUE',
    normalBalance: 'CREDIT',
    description: 'Custom implementation and consulting fees recognized as milestones complete.'
  },
  {
    code: '4100',
    name: 'Sales Discounts (2/10 Net 30)',
    type: 'REVENUE',
    subtype: 'CONTRA_REVENUE',
    normalBalance: 'DEBIT',
    isContra: true,
    description: 'Contra-revenue account for prompt payment discounts taken by customers.'
  },

  // 5000s: COST OF GOODS SOLD (COGS)
  {
    code: '5010',
    name: 'Cost of Goods Sold - Hardware',
    type: 'COGS',
    subtype: 'COST_OF_GOODS_SOLD',
    normalBalance: 'DEBIT',
    description: 'Direct manufacturing, component, and landed freight costs of inventory sold.'
  },
  {
    code: '5020',
    name: 'Cloud Hosting & Infrastructure Cost',
    type: 'COGS',
    subtype: 'COST_OF_GOODS_SOLD',
    normalBalance: 'DEBIT',
    description: 'AWS/GCP/Cloudflare server infrastructure directly powering user-facing SaaS applications.'
  },

  // 6000s: OPERATING EXPENSES (OPEX)
  {
    code: '6010',
    name: 'Salaries & Wages Expense',
    type: 'EXPENSE',
    subtype: 'PAYROLL_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Gross employee compensation across engineering, sales, and administration.'
  },
  {
    code: '6020',
    name: 'Employer Payroll Tax Expense',
    type: 'EXPENSE',
    subtype: 'PAYROLL_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Employer share of FICA (6.2% + 1.45%), FUTA, and SUTA unemployment taxes.'
  },
  {
    code: '6100',
    name: 'Facilities & Rent Expense',
    type: 'EXPENSE',
    subtype: 'OPERATING_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Office lease and co-working rent expense recognized under ASC 842 / accruals.'
  },
  {
    code: '6200',
    name: 'Marketing & Digital Advertising',
    type: 'EXPENSE',
    subtype: 'OPERATING_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Customer acquisition costs, ad spend, and demand generation programs.'
  },
  {
    code: '6300',
    name: 'Software & Internal SaaS Subscriptions',
    type: 'EXPENSE',
    subtype: 'OPERATING_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Corporate tools: Slack, Google Workspace, GitHub, ERP licenses.'
  },
  {
    code: '6400',
    name: 'Legal, Accounting & Professional Fees',
    type: 'EXPENSE',
    subtype: 'OPERATING_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Outside CPA audit fees, corporate counsel, and tax preparation services.'
  },
  {
    code: '6500',
    name: 'General Office Supplies & Expenses',
    type: 'EXPENSE',
    subtype: 'OPERATING_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Non-capitalized equipment, supplies, and miscellaneous office operating costs.'
  },
  {
    code: '6600',
    name: 'Depreciation Expense',
    type: 'EXPENSE',
    subtype: 'DEPRECIATION_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Periodic amortization of capitalized fixed asset costs over estimated useful life.'
  },
  {
    code: '6700',
    name: 'Bad Debt & Credit Loss Expense',
    type: 'EXPENSE',
    subtype: 'OPERATING_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Expected credit loss additions under ASC 326 CECL model.'
  },
  {
    code: '6800',
    name: 'Bank & Merchant Processing Fees',
    type: 'EXPENSE',
    subtype: 'OPERATING_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Credit card merchant swipe fees (Stripe/Amex) and commercial bank wire charges.'
  },

  // 8000s: OTHER INCOME / EXPENSE
  {
    code: '8010',
    name: 'Interest Income',
    type: 'OTHER_INCOME',
    subtype: 'OPERATING_REVENUE',
    normalBalance: 'CREDIT',
    description: 'Interest earned on sweep accounts and treasury bills.'
  },
  {
    code: '8100',
    name: 'Interest Expense',
    type: 'OTHER_EXPENSE',
    subtype: 'OPERATING_EXPENSE',
    normalBalance: 'DEBIT',
    description: 'Interest paid or accrued on commercial notes and bank credit facilities.'
  }
];
