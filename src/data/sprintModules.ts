import { SprintModule } from '../engine/types.ts';

export const SPRINT_MODULES: SprintModule[] = [
  // SPRINT 1
  {
    number: 1,
    title: 'General Ledger Architecture & US GAAP Foundations',
    badge: 'Core Foundation',
    summary: 'Master the 4-digit US Chart of Accounts, normal balances (DEAD CLIC), and the General Ledger posting cycle.',
    realWorldImpact: 'Every US corporate transaction starts in the GL. Inaccurate account coding corrupts all downstream financial reports and tax filings.',
    tasks: [
      {
        id: 's1-t1',
        sprintNumber: 1,
        title: 'Initial Capital Contribution & Entity Formation',
        category: 'Equity & Cash',
        gaapStandard: 'US GAAP ASC 505 (Equity) / Del. Corp. Code § 154',
        realWorldContext: 'Apex Cloud Technologies Inc. was incorporated in Delaware. The founders contributed $100,000 cash in exchange for 10,000,000 shares of common stock at $0.001 par value. The excess over par is recorded in Additional Paid-In Capital (APIC).',
        objective: 'Record the initial cash investment, allocating $10,000 to Common Stock (10,000,000 shares * $0.001 par) and $90,000 to Additional Paid-In Capital (APIC).',
        sourceDocument: {
          id: 'doc-s1-1',
          type: 'CAPITAL_CONTRIBUTION',
          title: 'Silicon Valley Bank - Wire Confirmation Receipt',
          docNumber: 'SVB-WIRE-2026-0041',
          date: '2026-01-02',
          issuer: 'Silicon Valley Bank, N.A.',
          recipient: 'Apex Cloud Technologies Inc.',
          totalAmount: 100000,
          details: {
            originator: 'Founders / Initial Shareholders',
            accountNumber: '****9821 (Operating Checking)',
            routingNumber: '121140399',
            memo: 'Subscription for 10,000,000 Common Shares @ $0.01 per share ($0.001 par value)',
            federalRefId: '20260102-FED-WIRE-992144'
          },
          notes: 'Corporate Charter specifies $0.001 par value per share. Total authorized: 20,000,000 shares.'
        },
        hints: [
          'Debit Cash & Checking (1010) for the full incoming wire amount of $100,000.',
          'Credit Common Stock (3010) for par value: 10,000,000 * $0.001 = $10,000.',
          'Credit Additional Paid-In Capital (3020) for the excess of issue price over par: $90,000.'
        ],
        expectedLines: [
          { accountCode: '1010', debit: 100000, credit: 0 },
          { accountCode: '3010', debit: 0, credit: 10000 },
          { accountCode: '3020', debit: 0, credit: 90000 }
        ],
        explanationOnComplete: 'Excellent! You preserved the fundamental accounting equation: Assets (+$100k) = Liabilities ($0) + Equity (+$10k Common Stock + $90k APIC). In US corporate practice, par value is set deliberately low ($0.001 or $0.0001) to minimize Delaware state franchise taxes.'
      },
      {
        id: 's1-t2',
        sprintNumber: 1,
        title: 'Commercial Bank Promissory Note (Debt Financing)',
        category: 'Debt & Liabilities',
        gaapStandard: 'US GAAP ASC 470 (Debt)',
        realWorldContext: 'To maintain liquidity, Apex secured a $50,000 commercial term loan from Silicon Valley Bank at 6.5% annual interest, repayable over 36 months.',
        objective: 'Record the receipt of loan proceeds and recognize the corresponding long-term commercial liability.',
        sourceDocument: {
          id: 'doc-s1-2',
          type: 'CAPITAL_CONTRIBUTION',
          title: 'Promissory Note & Loan Disbursement Notice',
          docNumber: 'LOAN-NOTE-2026-SVB',
          date: '2026-01-04',
          issuer: 'Silicon Valley Bank Commercial Lending',
          recipient: 'Apex Cloud Technologies Inc.',
          totalAmount: 50000,
          details: {
            principal: '$50,000.00',
            interestRate: '6.50% Fixed Annual',
            term: '36 Months',
            firstPaymentDate: '2026-02-01',
            collateral: 'First lien on all corporate business assets'
          },
          notes: 'Principal deposited directly into primary checking account 1010.'
        },
        hints: [
          'Debit Operating Cash & Checking (1010) for $50,000.',
          'Credit Notes Payable (2500) for $50,000.'
        ],
        expectedLines: [
          { accountCode: '1010', debit: 50000, credit: 0 },
          { accountCode: '2500', debit: 0, credit: 50000 }
        ],
        explanationOnComplete: 'Great job! You increased Cash (Asset) by $50,000 and increased Notes Payable (Liability) by $50,000. Note that interest expense will only be recognized in subsequent periods as time elapses under accrual principles.'
      }
    ]
  },

  // SPRINT 2
  {
    number: 2,
    title: 'Order-to-Cash (O2C) & Accounts Receivable',
    badge: 'Revenue & Cash Inflow',
    summary: 'Master ASC 606 revenue recognition, customer invoicing with US state sales tax, early-pay discounts (2/10 net 30), and ASC 326 CECL credit loss allowances.',
    realWorldImpact: 'Accounts Receivable is the lifeblood of working capital. Unreconciled customer invoicing creates revenue audit adjustments and cash shortfalls.',
    tasks: [
      {
        id: 's2-t1',
        sprintNumber: 2,
        title: 'Customer Sales Invoice with State Sales Tax',
        category: 'Revenue & Tax',
        gaapStandard: 'US GAAP ASC 606 (Revenue) / State Sales Tax Nexus',
        realWorldContext: 'Apex delivered enterprise cloud platform licenses to CyberDyne Systems in Austin, Texas. Total subscription fee is $20,000 plus 8.25% Texas State & Local Sales Tax ($1,650). Payment terms are 2/10 net 30.',
        objective: 'Invoice the customer for $21,650, recognizing $20,000 in SaaS Subscription Revenue and $1,650 in Sales Tax Payable.',
        sourceDocument: {
          id: 'doc-s2-1',
          type: 'CUSTOMER_INVOICE',
          title: 'Apex Cloud Commercial Sales Invoice',
          docNumber: 'INV-2026-1001',
          date: '2026-01-05',
          issuer: 'Apex Cloud Technologies Inc.',
          recipient: 'CyberDyne Systems Inc., 500 Congress Ave, Austin, TX 78701',
          totalAmount: 21650,
          details: {
            customerPO: 'PO-CDS-9921',
            terms: '2/10, Net 30',
            lineItems: [
              { description: 'Annual Enterprise Cloud License (100 seats)', amount: 20000 }
            ],
            subtotal: 20000,
            salesTaxRate: '8.25% (Texas Comptroller)',
            salesTaxAmount: 1650,
            invoiceTotal: 21650
          },
          notes: 'Sales tax collected is a fiduciary liability held in trust for state remittance.'
        },
        hints: [
          'Debit Accounts Receivable (1100) for the total amount due: $21,650.',
          'Credit SaaS Subscription Revenue (4010) for the net service fee: $20,000.',
          'Credit State & Local Sales Tax Payable (2200) for $1,650.'
        ],
        expectedLines: [
          { accountCode: '1100', debit: 21650, credit: 0 },
          { accountCode: '4010', debit: 0, credit: 20000 },
          { accountCode: '2200', debit: 0, credit: 1650 }
        ],
        explanationOnComplete: 'Perfect! Sales tax is never company revenue—it is collected on behalf of state tax authorities and booked directly as a current liability (2200).'
      },
      {
        id: 's2-t2',
        sprintNumber: 2,
        title: 'Customer Payment with 2/10 Early-Pay Cash Discount',
        category: 'Cash Collections',
        gaapStandard: 'US GAAP ASC 606-10-32-5 (Variable Consideration & Discounts)',
        realWorldContext: 'CyberDyne Systems paid on Jan 12 (within 10 days of invoice date Jan 5), qualifying for the 2% discount on the $20,000 base fee ($400 discount). The sales tax ($1,650) is not discountable. Net payment received: $21,250.',
        objective: 'Record the cash receipt of $21,250, record the $400 Sales Discount (contra-revenue), and clear the entire $21,650 Accounts Receivable balance.',
        sourceDocument: {
          id: 'doc-s2-2',
          type: 'CUSTOMER_INVOICE',
          title: 'Customer Remittance Advice & ACH Notice',
          docNumber: 'REMIT-CDS-1001',
          date: '2026-01-12',
          issuer: 'CyberDyne Systems Accounts Payable',
          recipient: 'Apex Cloud Technologies Inc.',
          totalAmount: 21250,
          details: {
            originalInvoice: 'INV-2026-1001 ($21,650.00)',
            discountApplied: '2% on $20,000 service base ($400.00)',
            nonDiscountableTax: '$1,650.00',
            netACHDisbursed: '$21,250.00',
            clearingBank: 'JPMorgan Chase ACH Network'
          },
          notes: 'Paid within 7 days; complies with 2/10 prompt payment terms.'
        },
        hints: [
          'Debit Operating Cash & Checking (1010) for actual cash received: $21,250.',
          'Debit Sales Discounts (4100) for $400 (this is a contra-revenue account with a normal debit balance).',
          'Credit Accounts Receivable (1100) for the full $21,650 to completely close out the customer balance.'
        ],
        expectedLines: [
          { accountCode: '1010', debit: 21250, credit: 0 },
          { accountCode: '4100', debit: 400, credit: 0 },
          { accountCode: '1100', debit: 0, credit: 21650 }
        ],
        explanationOnComplete: 'Outstanding! Sales Discounts (4100) reduces Net Revenue on the Multi-Step Income Statement. Reconciling the AR subledger to $0 ensures the customer account shows no outstanding balance.'
      },
      {
        id: 's2-t3',
        sprintNumber: 2,
        title: 'Current Expected Credit Loss (CECL) Bad Debt Reserve',
        category: 'Credit & Risk',
        gaapStandard: 'US GAAP ASC 326 (Financial Instruments - Credit Losses / CECL)',
        realWorldContext: 'Under ASC 326 (CECL), companies must estimate lifetime credit losses on open receivables rather than waiting for an actual default. Based on historical data, Apex estimates a 2.5% loss provision on new billings, requiring a $1,200 reserve addition.',
        objective: 'Record the addition to the Allowance for Credit Losses (Contra-Asset) and recognize Bad Debt Expense.',
        sourceDocument: {
          id: 'doc-s2-3',
          type: 'CUSTOMER_INVOICE',
          title: 'Quarterly AR Aging & CECL Provision Matrix',
          docNumber: 'CECL-MEMO-2026-Q1',
          date: '2026-01-31',
          issuer: 'Apex Finance & Credit Risk Dept',
          recipient: 'Controller / General Ledger',
          totalAmount: 1200,
          details: {
            totalPortfolioReceivables: '$48,000.00',
            historicalLossRate: '2.5%',
            macroeconomicAdjustment: '0.0%',
            requiredCECLProvision: '$1,200.00',
            priorAllowanceBalance: '$0.00'
          },
          notes: 'ASC 326 eliminates the legacy FASB incurred-loss model in favor of forward-looking estimates.'
        },
        hints: [
          'Debit Bad Debt & Credit Loss Expense (6700) for $1,200.',
          'Credit Allowance for Credit Losses (1110) for $1,200 (Contra-Asset normal credit balance).'
        ],
        expectedLines: [
          { accountCode: '6700', debit: 1200, credit: 0 },
          { accountCode: '1110', debit: 0, credit: 1200 }
        ],
        explanationOnComplete: 'Excellent! The Allowance for Credit Losses (1110) directly offsets Accounts Receivable on the Balance Sheet to present Net Realizable Value.'
      }
    ]
  },

  // SPRINT 3
  {
    number: 3,
    title: 'Procure-to-Pay (P2P) & Accounts Payable',
    badge: 'Disbursements & 1099s',
    summary: 'Master 3-way matching (PO vs Receiving Slip vs Bill), IRS $2,500 de minimis capitalization rules, vendor payment runs, and Form 1099 tracking.',
    realWorldImpact: 'Overpaying vendors, missing discounts, or misclassifying CapEx as OpEx skews EBITDA and triggers IRS audit penalties.',
    tasks: [
      {
        id: 's3-t1',
        sprintNumber: 3,
        title: '3-Way Match & Fixed Asset Capitalization (Safe Harbor)',
        category: 'Fixed Assets & AP',
        gaapStandard: 'IRS Reg. § 1.263(a)-1(f) (De Minimis Safe Harbor) / US GAAP ASC 360',
        realWorldContext: 'Apex received an invoice from Dell Technologies for $7,500. The invoice covers: 2 Enterprise Rack Servers ($3,000 each = $6,000) and Office Cables/Keyboards ($1,500). Under IRS De Minimis Safe Harbor rules, items over $2,500 per unit must be capitalized as Fixed Assets (1500), while items under $2,500 are expensed (6500).',
        objective: 'Record the vendor bill, capitalizing the $6,000 servers into Fixed Assets (1500), expensing $1,500 in Office Supplies (6500), and recognizing $7,500 in Accounts Payable (2000).',
        sourceDocument: {
          id: 'doc-s3-1',
          type: 'VENDOR_BILL',
          title: 'Dell Technologies Commercial Invoice & 3-Way Match Packet',
          docNumber: 'DELL-INV-88301',
          date: '2026-01-08',
          issuer: 'Dell Technologies Inc., Round Rock, TX',
          recipient: 'Apex Cloud Technologies Inc.',
          totalAmount: 7500,
          details: {
            matchedPO: 'PO-APEX-0104 (Approved by CTO)',
            matchedReceivingSlip: 'REC-WH-0210 (Inspected & Verified)',
            lineItems: [
              { item: 'Dell PowerEdge R750 Server (2 units @ $3,000)', unitPrice: 3000, total: 6000, action: 'CAPITALIZE (> $2,500 threshold)' },
              { item: 'Cat6 Ethernet Cables & Dual Mon Stand bundle', unitPrice: 1500, total: 1500, action: 'EXPENSE (< $2,500 threshold)' }
            ],
            paymentTerms: 'Net 30',
            vendorW9OnFile: 'Yes (EIN: 74-2481011 - Delaware C-Corp)'
          },
          notes: 'Capitalization policy threshold set at $2,500 per audited corporate accounting manual.'
        },
        hints: [
          'Debit Computer Equipment & Hardware (1500) for $6,000 (Capitalized Fixed Asset).',
          'Debit General Office Supplies & Expenses (6500) for $1,500 (Current Period Operating Expense).',
          'Credit Accounts Payable (2000) for the total invoice amount of $7,500.'
        ],
        expectedLines: [
          { accountCode: '1500', debit: 6000, credit: 0 },
          { accountCode: '6500', debit: 1500, credit: 0 },
          { accountCode: '2000', debit: 0, credit: 7500 }
        ],
        explanationOnComplete: 'Brilliant! You correctly applied the IRS § 1.263(a) De Minimis Safe Harbor. Capitalizing the servers prevents an artificial depression of current-month EBITDA and matches costs against future revenue through depreciation.'
      },
      {
        id: 's3-t2',
        sprintNumber: 3,
        title: 'Independent Contractor Bill (Form 1099-NEC Tracking)',
        category: 'Services & 1099',
        gaapStandard: 'IRS IRC § 6041A / Form 1099-NEC Compliance',
        realWorldContext: 'Apex engaged Sarah Jenkins, an independent cybersecurity consultant (Sole Proprietor / Single-Member LLC), for penetration testing. She submitted an invoice for $4,500. Payments over $600 to non-corporate entities require Form 1099-NEC reporting at year-end.',
        objective: 'Record the legal & professional expense and record Accounts Payable to the independent contractor.',
        sourceDocument: {
          id: 'doc-s3-2',
          type: 'VENDOR_BILL',
          title: 'Jenkins Security Consulting - Invoice',
          docNumber: 'INV-JSC-2026-03',
          date: '2026-01-15',
          issuer: 'Sarah Jenkins (DBA Jenkins Security Consulting)',
          recipient: 'Apex Cloud Technologies Inc.',
          totalAmount: 4500,
          details: {
            serviceRendered: 'SOC2 Type II Cloud Security Penetration Testing',
            hoursBilled: '30 hrs @ $150/hr',
            taxClassification: 'Sole Proprietor (W-9 signed on file)',
            form1099Eligibility: 'ELIGIBLE - Box 1 Nonemployee Compensation (> $600)',
            terms: 'Net 15'
          },
          notes: 'Failure to file Form 1099-NEC by Jan 31 incurs IRS penalties up to $310 per return.'
        },
        hints: [
          'Debit Legal, Accounting & Professional Fees (6400) for $4,500.',
          'Credit Accounts Payable (2000) for $4,500.'
        ],
        expectedLines: [
          { accountCode: '6400', debit: 4500, credit: 0 },
          { accountCode: '2000', debit: 0, credit: 4500 }
        ],
        explanationOnComplete: 'Well done! In US ERPs like NetSuite and QuickBooks, marking the vendor as "Eligible for 1099" is critical so the system can aggregate payments and generate Form 1099-NEC in January.'
      },
      {
        id: 's3-t3',
        sprintNumber: 3,
        title: 'Accounts Payable ACH Disbursement Run',
        category: 'Cash Outflow',
        gaapStandard: 'Internal Controls & Cash Disbursements (COSO Framework)',
        realWorldContext: 'Apex executes its mid-month AP disbursement run. The company pays Sarah Jenkins in full ($4,500) via commercial ACH transfer to satisfy payment terms.',
        objective: 'Disburse $4,500 via ACH from Operating Checking to clear the payable.',
        sourceDocument: {
          id: 'doc-s3-3',
          type: 'VENDOR_BILL',
          title: 'Silicon Valley Bank ACH Outbound Batch Report',
          docNumber: 'ACH-BATCH-20260120-01',
          date: '2026-01-20',
          issuer: 'Silicon Valley Bank Commercial ACH Services',
          recipient: 'Jenkins Security Consulting Checking Acct',
          totalAmount: 4500,
          details: {
            batchType: 'PPD Commercial Vendor Disbursement',
            debitAccount: 'Apex Cloud Operating (1010)',
            clearingStatus: 'SETTLED',
            invoicePaid: 'INV-JSC-2026-03 ($4,500.00)'
          },
          notes: 'Controller approval and dual-authorization confirmed.'
        },
        hints: [
          'Debit Accounts Payable (2000) for $4,500 to extinguish the liability.',
          'Credit Operating Cash & Checking (1010) for $4,500.'
        ],
        expectedLines: [
          { accountCode: '2000', debit: 4500, credit: 0 },
          { accountCode: '1010', debit: 0, credit: 4500 }
        ],
        explanationOnComplete: 'Great! Accounts Payable is cleared on the AP aging subledger, and cash is properly updated.'
      }
    ]
  },

  // SPRINT 4
  {
    number: 4,
    title: 'Month-End Close & Adjusting Journal Entries (AJEs)',
    badge: 'Accruals & Deferrals',
    summary: 'Master the accrual accounting matching principle: Prepaid insurance amortization, Deferred revenue (ASC 606), Accrued expenses, and Straight-Line Fixed Asset depreciation.',
    realWorldImpact: 'Month-End Close (MEC) is the core operational cadence of any finance team. Neglecting AJEs results in misstated net income, failed audits, and inaccurate tax returns.',
    tasks: [
      {
        id: 's4-t0',
        sprintNumber: 4,
        title: 'Prepaid Insurance Upfront Payment (Asset Setup)',
        category: 'Prepaids & Amortization',
        gaapStandard: 'US GAAP ASC 340 (Other Assets & Deferred Costs)',
        realWorldContext: 'On Jan 3, Apex paid $24,000 upfront for a 12-month commercial Directors & Officers (D&O) liability insurance policy starting Jan 1. Because coverage spans 12 future months, it cannot be expensed immediately—it must be capitalized as a Prepaid Asset.',
        objective: 'Record the $24,000 upfront cash payment into Prepaid Expenses & Insurance (1300).',
        sourceDocument: {
          id: 'doc-s4-0',
          type: 'VENDOR_BILL',
          title: 'The Hartford Insurance Group - Annual Policy Invoice',
          docNumber: 'INV-HARTFORD-99412',
          date: '2026-01-03',
          issuer: 'The Hartford Insurance Co., Hartford, CT',
          recipient: 'Apex Cloud Technologies Inc.',
          totalAmount: 24000,
          details: {
            policyTerm: 'Jan 1, 2026 to Dec 31, 2026 (12 Months)',
            annualPremium: '$24,000.00',
            paymentMethod: 'ACH Paid Jan 3, 2026'
          },
          notes: 'Capitalize as Prepaid Asset (1300) upon payment; amortize $2,000/month at month-end.'
        },
        hints: [
          'Debit Prepaid Expenses & Insurance (1300) for $24,000.',
          'Credit Operating Cash & Checking (1010) for $24,000.'
        ],
        expectedLines: [
          { accountCode: '1300', debit: 24000, credit: 0 },
          { accountCode: '1010', debit: 0, credit: 24000 }
        ],
        explanationOnComplete: 'Great! You capitalized the $24,000 annual premium as a Prepaid Asset. Next, you will amortize 1 month ($2,000) at month-end.'
      },
      {
        id: 's4-t1',
        sprintNumber: 4,
        title: 'Prepaid Insurance Monthly Amortization AJE',
        category: 'Prepaids & Amortization',
        gaapStandard: 'US GAAP Matching Principle / ASC 340',
        realWorldContext: 'At month-end (Jan 31), one full month ($2,000) of the $24,000 D&O insurance policy has expired and must be expensed to January operations.',
        objective: 'Book the month-end adjusting entry expensing $2,000 from Prepaid Expenses (1300) into Operating Expense (6500).',
        sourceDocument: {
          id: 'doc-s4-1',
          type: 'AMORTIZATION_SCHEDULE',
          title: 'The Hartford Insurance Group - D&O Policy Schedule',
          docNumber: 'POL-HARTFORD-99412',
          date: '2026-01-31',
          issuer: 'The Hartford Insurance Co., Hartford, CT',
          recipient: 'Apex Cloud Technologies Inc.',
          totalAmount: 2000,
          details: {
            policyTerm: 'Jan 1, 2026 to Dec 31, 2026 (12 Months)',
            totalPremiumPaid: '$24,000.00 upfront on Jan 3, 2026',
            monthlyAmortizationRate: '$24,000 / 12 = $2,000.00 / month',
            januaryExpiredCoverage: '$2,000.00',
            remainingUnamortizedAsset: '$22,000.00'
          },
          notes: 'Initial payment of $24,000 was posted to Prepaid Expenses (1300). Now record the Jan 31 AJE.'
        },
        hints: [
          'This is the Jan 31 Month-End Adjusting Entry.',
          'Debit Software & Internal SaaS Subscriptions / Operating Expense (6300 or 6500) for $2,000 (we use 6500 General Office Supplies & Expenses or 6100/6400). Here, debit 6500 General Office Supplies & Expenses for $2,000.',
          'Credit Prepaid Expenses & Insurance (1300) for $2,000 to reduce the prepaid asset balance.'
        ],
        expectedLines: [
          { accountCode: '6500', debit: 2000, credit: 0 },
          { accountCode: '1300', debit: 0, credit: 2000 }
        ],
        explanationOnComplete: 'Spot on! The prepaid asset drops from $24,000 to $22,000 on the Balance Sheet, and $2,000 is matched to January operations.'
      },
      {
        id: 's4-t1b',
        sprintNumber: 4,
        title: 'Annual SaaS Contract Cash Receipt (Deferred Revenue)',
        category: 'Revenue Recognition',
        gaapStandard: 'US GAAP ASC 606 (Contract Liabilities)',
        realWorldContext: 'On Jan 1, Apex collected $60,000 cash upfront from Acme Global Corp for a 12-month annual cloud platform contract. Under ASC 606, cash received before service delivery is a liability (Deferred Revenue), not immediate revenue.',
        objective: 'Record the $60,000 cash deposit and establish Deferred (Unearned) Revenue (2300).',
        sourceDocument: {
          id: 'doc-s4-1b',
          type: 'CUSTOMER_INVOICE',
          title: 'Acme Global Corp - Annual Prepayment Wire Receipt',
          docNumber: 'CONT-ACME-0091',
          date: '2026-01-01',
          issuer: 'Acme Global Corp',
          recipient: 'Apex Cloud Technologies Inc.',
          totalAmount: 60000,
          details: {
            contractTerm: 'Jan 1, 2026 to Dec 31, 2026 (12 Months)',
            upfrontCashReceived: '$60,000.00',
            monthlyEarnedRate: '$5,000.00 / month'
          },
          notes: 'Book to Deferred Revenue (2300); recognize $5,000/month ratably.'
        },
        hints: [
          'Debit Operating Cash & Checking (1010) for $60,000.',
          'Credit Deferred (Unearned) Revenue (2300) for $60,000.'
        ],
        expectedLines: [
          { accountCode: '1010', debit: 60000, credit: 0 },
          { accountCode: '2300', debit: 0, credit: 60000 }
        ],
        explanationOnComplete: 'Spot on! Cash increases by $60,000 and Deferred Revenue (Contract Liability) increases by $60,000.'
      },
      {
        id: 's4-t2',
        sprintNumber: 4,
        title: 'Deferred (Unearned) Revenue Monthly Recognition (ASC 606)',
        category: 'Revenue Recognition',
        gaapStandard: 'US GAAP ASC 606 (Step 5: Recognize Revenue as Performance Obligation is Satisfied)',
        realWorldContext: 'On Jan 1, Apex collected $60,000 cash upfront for an annual 12-month cloud platform service contract ($5,000/month). Cash was deposited and initially recorded as Deferred Revenue (2300). On Jan 31, one month of performance obligation has been fulfilled.',
        objective: 'Recognize $5,000 of SaaS subscription revenue for January, reducing Deferred Revenue liability.',
        sourceDocument: {
          id: 'doc-s4-2',
          type: 'AMORTIZATION_SCHEDULE',
          title: 'Apex Cloud Contract Revenue Waterfall Schedule',
          docNumber: 'REV-WATERFALL-2026-M01',
          date: '2026-01-31',
          issuer: 'Apex Revenue Accounting Dept',
          recipient: 'General Ledger',
          totalAmount: 5000,
          details: {
            contractRef: 'CONT-ACME-0091 (Acme Global Corp)',
            annualUpfrontPayment: '$60,000.00',
            contractTerm: 'Jan 1, 2026 to Dec 31, 2026',
            monthlyRecognitionAmount: '$60,000 / 12 = $5,000.00',
            januaryDeliveredRevenue: '$5,000.00',
            remainingDeferredLiability: '$55,000.00'
          },
          notes: 'ASC 606 strictly forbids recognizing upfront cash payments as immediate revenue.'
        },
        hints: [
          'Debit Deferred (Unearned) Revenue (2300) for $5,000 to decrease the liability.',
          'Credit SaaS Subscription Revenue (4010) for $5,000 to recognize earned revenue.'
        ],
        expectedLines: [
          { accountCode: '2300', debit: 5000, credit: 0 },
          { accountCode: '4010', debit: 0, credit: 5000 }
        ],
        explanationOnComplete: 'Outstanding! In SaaS accounting, Deferred Revenue (Contract Liability) on the balance sheet transitions to Revenue on the Income Statement ratably over time as service is delivered.'
      },
      {
        id: 's4-t3',
        sprintNumber: 4,
        title: 'Accrued Operating Expenses (Unbilled AWS Cloud Hosting)',
        category: 'Accruals & Matching',
        gaapStandard: 'US GAAP Matching Principle / ASC 420',
        realWorldContext: 'Apex consumed AWS server infrastructure during January. The official AWS invoice will not arrive until Feb 5, but the AWS cost explorer console shows $3,200 of incurred compute costs.',
        objective: 'Accrue $3,200 of cloud hosting cost of goods sold and establish an Accrued Operating Expenses liability.',
        sourceDocument: {
          id: 'doc-s4-3',
          type: 'VENDOR_BILL',
          title: 'AWS Cloud Cost Explorer - Unbilled Usage Report',
          docNumber: 'AWS-USAGE-2026-01',
          date: '2026-01-31',
          issuer: 'Amazon Web Services, Inc.',
          recipient: 'Apex Cloud Infrastructure Team',
          totalAmount: 3200,
          details: {
            accountNumber: 'AWS-1984-2091',
            serviceBillingCycle: 'Jan 1, 2026 - Jan 31, 2026',
            totalComputeCharges: '$3,200.00',
            billingInvoiceStatus: 'PENDING FEB 5 ISSUANCE'
          },
          notes: 'Under US GAAP, expenses must be recognized when incurred, not when the vendor invoice is received.'
        },
        hints: [
          'Debit Cloud Hosting & Infrastructure Cost (5020) for $3,200.',
          'Credit Accrued Operating Expenses (2100) for $3,200.'
        ],
        expectedLines: [
          { accountCode: '5020', debit: 3200, credit: 0 },
          { accountCode: '2100', debit: 0, credit: 3200 }
        ],
        explanationOnComplete: 'Perfect! This ensures January COGS and Gross Margin accurately reflect January infrastructure consumption.'
      },
      {
        id: 's4-t4',
        sprintNumber: 4,
        title: 'Straight-Line Fixed Asset Depreciation Engine',
        category: 'Depreciation & Amortization',
        gaapStandard: 'US GAAP ASC 360 (Property, Plant, and Equipment)',
        realWorldContext: 'Recall the $6,000 Dell enterprise servers capitalized on Jan 8. Company policy assigns computer hardware a 3-year (36-month) useful life with $0 salvage value. January depreciation is $6,000 / 36 = $166.67.',
        objective: 'Record monthly depreciation of $166.67, recognizing Depreciation Expense and Accumulated Depreciation (Contra-Asset).',
        sourceDocument: {
          id: 'doc-s4-4',
          type: 'AMORTIZATION_SCHEDULE',
          title: 'Fixed Asset Register & Depreciation Schedule',
          docNumber: 'FAR-EQUIP-2026-01',
          date: '2026-01-31',
          issuer: 'Apex Fixed Asset Management',
          recipient: 'General Ledger',
          totalAmount: 166.67,
          details: {
            assetDescription: 'Dell PowerEdge R750 Enterprise Servers (2 units)',
            capitalizedCost: '$6,000.00',
            salvageValue: '$0.00',
            depreciableBase: '$6,000.00',
            usefulLife: '36 Months (3 Years)',
            monthlyDepreciation: '$6,000.00 / 36 = $166.67',
            bookValuePostJan: '$5,833.33'
          },
          notes: 'Straight-line method used for GAAP financial reporting; MACRS 5-year 200% DB will be used on federal tax Form 1120.'
        },
        hints: [
          'Debit Depreciation Expense (6600) for $166.67.',
          'Credit Accumulated Depreciation - Equipment (1510) for $166.67 (Contra-Asset normal credit balance).'
        ],
        expectedLines: [
          { accountCode: '6600', debit: 166.67, credit: 0 },
          { accountCode: '1510', debit: 0, credit: 166.67 }
        ],
        explanationOnComplete: 'Great job! Accumulated Depreciation (1510) is a contra-asset that reduces the gross fixed asset value ($6,000) on the Balance Sheet to arrive at Net Book Value ($5,833.33).'
      }
    ]
  },

  // SPRINT 5
  {
    number: 5,
    title: 'Cash Controls & Bank Reconciliation',
    badge: 'Cash Audit & SOX Controls',
    summary: 'Reconcile General Ledger Cash against the monthly Bank Statement. Master timing differences: deposits in transit, outstanding checks, bank fees, and interest income.',
    realWorldImpact: 'Cash is the asset most vulnerable to theft, fraud, and misstatement. Unreconciled cash accounts lead to immediate audit failure under Sarbanes-Oxley (SOX 404).',
    tasks: [
      {
        id: 's5-t1',
        sprintNumber: 5,
        title: 'Bank Statement Reconciliation & Fee Adjusting Entry',
        category: 'Bank Reconciliation',
        gaapStandard: 'US GAAP ASC 305 (Cash & Cash Equivalents) / SOX 404 Controls',
        realWorldContext: 'The Silicon Valley Bank monthly statement for January arrives. It shows an ending bank balance that differs from the general ledger due to: $75 in commercial bank wire & maintenance fees, $120 in interest income earned on overnight sweep balances, and a $2,500 deposit in transit.',
        objective: 'Record the reconciling journal entry on the company books: recognizing $75 in Bank & Merchant Processing Fees, $120 in Interest Income, and netting the $45 difference into Operating Cash & Checking.',
        sourceDocument: {
          id: 'doc-s5-1',
          type: 'BANK_STATEMENT',
          title: 'Silicon Valley Bank - Commercial Account Statement',
          docNumber: 'STMT-SVB-2026-01-31',
          date: '2026-01-31',
          issuer: 'Silicon Valley Bank, Santa Clara, CA',
          recipient: 'Apex Cloud Technologies Inc.',
          totalAmount: 164295,
          details: {
            statementPeriod: 'Jan 01, 2026 - Jan 31, 2026',
            beginningBalance: '$0.00',
            totalDepositsAndCredits: '$171,370.00',
            totalChecksAndDebits: '$7,075.00',
            endingBankStatementBalance: '$164,295.00',
            unrecordedBankItems: [
              { item: 'Monthly Commercial Account Maintenance & Wire Fees', amount: -75 },
              { item: 'Overnight Treasury Sweep Interest Earned', amount: 120 }
            ],
            timingItems: [
              { item: 'Deposit in Transit (Customer check deposited Jan 31, cleared Feb 1)', amount: 2500 }
            ]
          },
          notes: 'Deposits in transit and outstanding checks require NO book adjusting entry (they are timing differences). Only unrecorded bank items (fees, interest) require book entries.'
        },
        hints: [
          'Debit Bank & Merchant Processing Fees (6800) for $75.00.',
          'Credit Interest Income (8010) for $120.00.',
          'Debit Operating Cash & Checking (1010) for the net increase of $45.00 ($120 interest minus $75 fees).'
        ],
        expectedLines: [
          { accountCode: '6800', debit: 75, credit: 0 },
          { accountCode: '1010', debit: 45, credit: 0 },
          { accountCode: '8010', debit: 0, credit: 120 }
        ],
        explanationOnComplete: 'Excellent! You identified the golden rule of bank reconciliation: only bank items not yet on the company books (interest, bank charges, NSF checks) require adjusting journal entries. Timing differences (deposits in transit and outstanding checks) resolve themselves naturally in the subsequent month.'
      }
    ]
  },

  // SPRINT 6
  {
    number: 6,
    title: 'US Payroll Accounting & Statutory Withholdings',
    badge: 'Payroll & Tax Compliance',
    summary: 'Master gross-to-net payroll calculations: FICA (Social Security & Medicare), Federal Income Tax Withholding (FITW), FUTA, SUTA, and employer tax matching.',
    realWorldImpact: 'Payroll is usually a company’s single largest operating expense. Miscalculating payroll taxes triggers severe IRS Section 6672 Trust Fund Recovery penalties and personal officer liability.',
    tasks: [
      {
        id: 's6-t1',
        sprintNumber: 6,
        title: 'Gross-to-Net Payroll & Employee Withholdings Journal Entry',
        category: 'Payroll Accounting',
        gaapStandard: 'IRC § 3102 (FICA Employee) / IRC § 3402 (FITW) / US GAAP ASC 715',
        realWorldContext: 'Apex processed its monthly payroll through Gusto for its 3 employees. Total Gross Salaries: $15,000. Employee withholdings: Federal Income Tax (FITW) $2,100, Social Security (6.2%) $930, Medicare (1.45%) $217.50. Net pay disbursed to employees via direct deposit: $11,752.50.',
        objective: 'Record the Gross Salaries Expense ($15,000), establish employee tax liabilities for FITW ($2,100) and FICA ($1,147.50), and record cash disbursed for Net Pay ($11,752.50).',
        sourceDocument: {
          id: 'doc-s6-1',
          type: 'PAYROLL_REGISTER',
          title: 'Gusto Payroll Summary Report & Tax Register',
          docNumber: 'PR-GUSTO-2026-M01',
          date: '2026-01-31',
          issuer: 'Gusto Embedded Payroll Platform',
          recipient: 'Apex Cloud Technologies Inc.',
          totalAmount: 15000,
          details: {
            payrollPeriod: 'Jan 1, 2026 - Jan 31, 2026 (Monthly Pay Run)',
            totalGrossPay: '$15,000.00',
            employeeWithholdings: {
              fitw: '$2,100.00 (Form W-4 brackets)',
              socialSecurityEE: '$930.00 (6.2% on $15,000)',
              medicareEE: '$217.50 (1.45% on $15,000)',
              totalEmployeeFICA: '$1,147.50'
            },
            netTakeHomePay: '$11,752.50 (Direct Deposit Disbursed)'
          },
          notes: 'Employee withholdings are trust fund taxes collected on behalf of the IRS.'
        },
        hints: [
          'Debit Salaries & Wages Expense (6010) for the full Gross Pay of $15,000.',
          'Credit Federal Income Tax Withholding (FITW) Payable (2120) for $2,100.',
          'Credit FICA Taxes Payable (2130) for $1,147.50 ($930 SS + $217.50 Medicare).',
          'Credit Operating Cash & Checking (1010) for net pay disbursed: $11,752.50.'
        ],
        expectedLines: [
          { accountCode: '6010', debit: 15000, credit: 0 },
          { accountCode: '2120', debit: 0, credit: 2100 },
          { accountCode: '2130', debit: 0, credit: 1147.50 },
          { accountCode: '1010', debit: 0, credit: 11752.50 }
        ],
        explanationOnComplete: 'Superb! Notice that Gross Pay ($15,000) is the actual expense to the company, while the taxes withheld are simply liabilities until remitted to the IRS via EFTPS.'
      },
      {
        id: 's6-t2',
        sprintNumber: 6,
        title: 'Employer Statutory Payroll Tax Expense (FICA Match, FUTA & SUTA)',
        category: 'Employer Taxes',
        gaapStandard: 'IRC § 3111 (Employer FICA) / IRC § 3301 (FUTA) / State Unemployment Insurance',
        realWorldContext: 'In addition to gross pay, employers in the US must pay matching statutory payroll taxes: Employer FICA match (6.2% SS $930 + 1.45% Med $217.50 = $1,147.50), Federal Unemployment (FUTA 0.6% on $7k wage base = $90), and State Unemployment (SUTA 2.7% on wage base = $405). Total Employer Tax: $1,642.50.',
        objective: 'Record the employer payroll tax expense and establish corresponding employer tax liabilities.',
        sourceDocument: {
          id: 'doc-s6-2',
          type: 'PAYROLL_REGISTER',
          title: 'Employer Statutory Payroll Tax Burden Schedule',
          docNumber: 'PR-TAX-BURDEN-2026-M01',
          date: '2026-01-31',
          issuer: 'Apex Payroll Compliance Dept',
          recipient: 'General Ledger',
          totalAmount: 1642.50,
          details: {
            employerFICA_SS: '$930.00 (Matching 6.2%)',
            employerFICA_Med: '$217.50 (Matching 1.45%)',
            totalEmployerFICA: '$1,147.50',
            futaExpense: '$90.00 (0.60% net of state credit)',
            sutaExpense: '$405.00 (2.70% Texas Workforce Commission)',
            totalEmployerTaxLiability: '$1,642.50'
          },
          notes: 'Quarterly Form 941 will reconcile total FICA (employee + employer) and FITW.'
        },
        hints: [
          'Debit Employer Payroll Tax Expense (6020) for the total statutory burden: $1,642.50.',
          'Credit FICA Taxes Payable (2130) for the employer match: $1,147.50.',
          'Credit Federal & State Unemployment (FUTA/SUTA) Payable (2140) for $495.00 ($90 FUTA + $405 SUTA).'
        ],
        expectedLines: [
          { accountCode: '6020', debit: 1642.50, credit: 0 },
          { accountCode: '2130', debit: 0, credit: 1147.50 },
          { accountCode: '2140', debit: 0, credit: 495 }
        ],
        explanationOnComplete: 'Great work! Total company payroll cost is not just Gross Pay ($15,000)—it is Gross Pay PLUS Employer Taxes ($1,642.50), resulting in an effective payroll burden rate of ~11.0%.'
      }
    ]
  },

  // SPRINT 7
  {
    number: 7,
    title: 'Inventory Costing & Cost of Goods Sold (COGS)',
    badge: 'Inventory & Valuation',
    summary: 'Master perpetual inventory tracking, FIFO vs LIFO vs Weighted Average cost flow assumptions under US GAAP, and Lower of Cost or Net Realizable Value (LCNRV).',
    realWorldImpact: 'Inventory method choice directly impacts reported Gross Margin, Net Income, and income tax liability. LIFO is unique to US GAAP (prohibited by IFRS) and subject to the LIFO conformity rule.',
    tasks: [
      {
        id: 's7-t0',
        sprintNumber: 7,
        title: 'Perpetual Inventory Purchase (Batch #A-101)',
        category: 'Inventory Costing',
        gaapStandard: 'US GAAP ASC 330 (Inventory Acquisition Cost)',
        realWorldContext: 'On Jan 6, Apex purchased 50 Edge-Computing IoT Hardware Hubs from its supplier at $200/unit landed cost ($10,000 total) on Net 30 terms.',
        objective: 'Record the $10,000 inventory purchase into Merchandise & Hardware Inventory (1200) and Accounts Payable (2000).',
        sourceDocument: {
          id: 'doc-s7-0',
          type: 'VENDOR_BILL',
          title: 'EdgeTech Manufacturing - Inventory Purchase Bill',
          docNumber: 'PO-INV-A101',
          date: '2026-01-06',
          issuer: 'EdgeTech Manufacturing Co.',
          recipient: 'Apex Cloud Technologies Inc.',
          totalAmount: 10000,
          details: {
            batchId: 'Batch #A-101',
            quantity: '50 Edge Hardware Hubs',
            unitCost: '$200.00 landed',
            totalCost: '$10,000.00 (Net 30)'
          },
          notes: 'Under perpetual inventory, purchases debit Inventory (1200) directly.'
        },
        hints: [
          'Debit Merchandise & Hardware Inventory (1200) for $10,000.',
          'Credit Accounts Payable (2000) for $10,000.'
        ],
        expectedLines: [
          { accountCode: '1200', debit: 10000, credit: 0 },
          { accountCode: '2000', debit: 0, credit: 10000 }
        ],
        explanationOnComplete: 'Great! You now have 50 units ($10,000) in Inventory (1200). Next, you will relieve 20 units ($4,000) upon sale.'
      },
      {
        id: 's7-t1',
        sprintNumber: 7,
        title: 'Inventory Sale & FIFO COGS Recognition',
        category: 'Inventory Costing',
        gaapStandard: 'US GAAP ASC 330 (Inventory Costing & Valuation)',
        realWorldContext: 'Apex sells specialized edge-computing IoT sensor hardware. On Jan 20, Apex sold 20 hardware hubs to a customer for $8,000 cash. Under FIFO (First-In, First-Out), the cost of these 20 units was $200 each ($4,000 total inventory cost).',
        objective: 'Record the inventory relief and recognize Cost of Goods Sold - Hardware for $4,000.',
        sourceDocument: {
          id: 'doc-s7-1',
          type: 'VENDOR_BILL',
          title: 'Warehouse Shipping Manifest & FIFO Inventory Ledger',
          docNumber: 'SHIP-WH-2026-081',
          date: '2026-01-20',
          issuer: 'Apex Central Logistics & Fulfillment',
          recipient: 'General Ledger',
          totalAmount: 4000,
          details: {
            unitsShipped: '20 Edge Hubs',
            batchPurchaseDate: 'Batch #A-101 (Purchased Jan 6 @ $200/unit landed)',
            inventoryCostRelieved: '20 units * $200 = $4,000.00',
            salesPriceBilled: '$8,000.00',
            grossMarginPercentage: '50.0%'
          },
          notes: 'Perpetual inventory system updates COGS and Inventory simultaneously upon each sale.'
        },
        hints: [
          'Debit Cost of Goods Sold - Hardware (5010) for $4,000.',
          'Credit Merchandise & Hardware Inventory (1200) for $4,000 to relieve inventory off the balance sheet.'
        ],
        expectedLines: [
          { accountCode: '5010', debit: 4000, credit: 0 },
          { accountCode: '1200', debit: 0, credit: 4000 }
        ],
        explanationOnComplete: 'Perfect! Under perpetual inventory, every sale has two sides: 1) Revenue and Receivable/Cash, and 2) COGS and Inventory relief. This maintains an up-to-the-minute inventory balance.'
      }
    ]
  },

  // SPRINT 8
  {
    number: 8,
    title: 'Financial Reporting, Statement of Cash Flows & Executive Analysis',
    badge: 'Executive Statements',
    summary: 'Master the preparation and analysis of the three core US GAAP financial statements: Multi-Step Income Statement, Classified Balance Sheet, and Statement of Cash Flows (Indirect Method).',
    realWorldImpact: 'These statements are what the Board of Directors, CFO, venture investors, commercial banks, and IRS examine. Errors in statement presentation undermine investor confidence and breach loan covenants.',
    tasks: [
      {
        id: 's8-t1',
        sprintNumber: 8,
        title: 'Closing Temporary Accounts to Retained Earnings (Year/Period Close)',
        category: 'Financial Statements',
        gaapStandard: 'US GAAP Accounting Cycle Closing Entries',
        realWorldContext: 'At period end, temporary accounts (Revenues, COGS, Expenses, Other Income) must be closed out to Retained Earnings (3100) so the Income Statement starts fresh at zero for the next period, and the Balance Sheet reflects accumulated earnings.',
        objective: 'Observe the automated generation of the Multi-Step Income Statement, Classified Balance Sheet, and Statement of Cash Flows across all posted sprint transactions.',
        sourceDocument: {
          id: 'doc-s8-1',
          type: 'AMORTIZATION_SCHEDULE',
          title: 'Period-End Financial Statement Audit Binder',
          docNumber: 'AUDIT-BINDER-2026-Q1',
          date: '2026-01-31',
          issuer: 'KPMG US LLP / Apex Internal Audit',
          recipient: 'Apex Board of Directors & Audit Committee',
          totalAmount: 0,
          details: {
            auditStatus: 'UNQUALIFIED (CLEAN) OPINION READY',
            framework: 'US GAAP (FASB Accounting Standards Codification)',
            keyRatios: [
              { metric: 'Current Ratio', formula: 'Current Assets / Current Liabilities', benchmark: '> 1.5x' },
              { metric: 'Quick Ratio', formula: '(Cash + AR) / Current Liabilities', benchmark: '> 1.0x' },
              { metric: 'Gross Margin %', formula: '(Revenue - COGS) / Revenue', benchmark: '> 70% for SaaS' }
            ]
          },
          notes: 'Review the generated financial statements tab in the navigation bar to inspect live balances.'
        },
        hints: [
          'Review the Financial Statements tab in the ERP workbench to inspect the Income Statement, Balance Sheet, and Statement of Cash Flows.'
        ],
        expectedLines: [],
        explanationOnComplete: 'Congratulations! You have mastered the entire accounting cycle from initial transaction to executive financial presentation!'
      }
    ]
  },

  // SPRINT 9
  {
    number: 9,
    title: 'Capstone: "Day in the Life of a US Staff Accountant"',
    badge: 'Real-World Capstone',
    summary: 'Comprehensive non-guided simulation. You are the sole staff accountant at Apex Cloud Technologies Inc. tasked with executing the entire Month-End Close checklist from messy raw source documents.',
    realWorldImpact: 'This capstone replicates your first 90 days on the job in a high-growth US company. Succeeding here demonstrates job-ready corporate accounting competence.',
    tasks: [
      {
        id: 's9-t1',
        sprintNumber: 9,
        title: 'Capstone Case Study: The Complete Month 1 Close Binder',
        category: 'Capstone Simulation',
        gaapStandard: 'Full US GAAP Framework & Internal Control Environment',
        realWorldContext: 'Apex Cloud Technologies Inc. has completed Month 1 of operations. You are provided with the raw transaction binder, bank statement, payroll registers, and unadjusted trial balance. Your mission is to verify all operational entries, book the month-end adjustments, reconcile cash, and generate the final audited statement package.',
        objective: 'Step through the Capstone Workbench, execute the Month-End Close checklist, and inspect the final audited financial statements.',
        sourceDocument: {
          id: 'doc-s9-1',
          type: 'CAPITAL_CONTRIBUTION',
          title: 'Apex Cloud Technologies - Month-End Close Binder',
          docNumber: 'MEC-BINDER-2026-01',
          date: '2026-01-31',
          issuer: 'Office of the CFO',
          recipient: 'Lead Staff Accountant',
          totalAmount: 100000,
          details: {
            companyName: 'Apex Cloud Technologies Inc.',
            incorporationState: 'Delaware',
            industry: 'B2B Enterprise SaaS & Edge Hardware',
            accountingMethod: 'Accrual Basis (US GAAP)',
            calendarYear: '2026 (Month 1 Complete)'
          },
          notes: 'All supporting schedules, T-Accounts, and trial balance rows are available in the workbench.'
        },
        hints: [
          'Review all sprints and ensure each task is completed to build the cumulative month 1 financial package.'
        ],
        expectedLines: [],
        explanationOnComplete: 'Mastery achieved! You have successfully simulated the real-world workflow of a US corporate staff accountant!'
      }
    ]
  }
];
