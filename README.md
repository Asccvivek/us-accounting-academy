# LedgerCraft US: Enterprise Practical US Accounting & Simulation System

> **A real-world, interactive US Accounting laboratory built to teach corporate US GAAP, source document analysis, double-entry ledger mechanics, and month-end close workflows.**

[![US GAAP Verified](https://img.shields.io/badge/Accounting_Framework-US_GAAP_(FASB)-4F46E5.svg)](https://fasb.org)
[![Double Entry Invariant](https://img.shields.io/badge/Ledger_Engine-Debits_%E2%89%A1_Credits-10B981.svg)]()
[![Scrum Sprints](https://img.shields.io/badge/Curriculum-9_Agile_Sprints-3B82F6.svg)]()
[![Build & Test](https://img.shields.io/badge/Test_Suite-100%25_Passing-059669.svg)]()

---

## 🌟 Why LedgerCraft US?

Traditional academic accounting education fails because students are given pre-digested prompts:
> *"Debit Cash \$10,000, Credit Common Stock \$10,000"*

In real US corporate, startup, and CPA firm environments, **nobody gives you debits and credits**.
Instead, you receive **messy source documents**:
- Vendor bills with sales tax and prompt-payment terms (`2/10, net 30`).
- Silicon Valley Bank wire notifications and Plaid transaction feeds.
- Complex multi-tier Gusto/ADP payroll registers with FICA, FITW, FUTA, and SUTA statutory withholdings.
- Fixed asset invoices that must be vetted against the IRS \$2,500 *De Minimis Safe Harbor* rule.
- ASC 606 revenue contracts requiring ratable monthly amortization of deferred revenue.

**LedgerCraft US bridges this gap by providing an authentic, interactive ERP simulator (NetSuite / QuickBooks Online / SAP style) driven by a strict mathematical double-entry accounting engine.**

---

## 🏗️ Architecture & Technical Stack

- **Framework**: React 19 + TypeScript + Vite + TailwindCSS v4 + Lucide Icons + Canvas-Confetti.
- **Location**: `/Users/vivekdebnath/.gemini/antigravity/scratch/us-accounting-academy`
- **Core Engine**: Pure mathematical ledger verifying:
  1. $\sum \text{Debits} \equiv \sum \text{Credits}$ for all journal entries.
  2. $\text{Assets} = \text{Liabilities} + \text{Equity}$ across all transaction states.
  3. Continuous dynamic roll-up from Journal Lines $\to$ T-Accounts $\to$ Trial Balance $\to$ Multi-Step Income Statement, Classified Balance Sheet, and Statement of Cash Flows (Indirect Method).

---

## 📅 The 9-Sprint Scrum Curriculum

| Sprint | Domain | Key Real-World Topics & US GAAP Standards |
|---|---|---|
| **Sprint 1** | **General Ledger & US GAAP Foundations** | Delaware C-Corp capitalization, Par Value (\$0.001) vs APIC, Promissory note debt financing, DEAD CLIC normal balances, Unadjusted Trial Balance. |
| **Sprint 2** | **Order-to-Cash (O2C) & Accounts Receivable** | Customer invoicing, Texas 8.25% State Sales Tax liability, 2/10 Net 30 prompt payment discounts (ASC 606 contra-revenue), ASC 326 CECL Allowance for Doubtful Accounts. |
| **Sprint 3** | **Procure-to-Pay (P2P) & Accounts Payable** | 3-Way Matching (PO $\leftrightarrow$ Receiving Slip $\leftrightarrow$ Vendor Bill), IRS \$2,500 De Minimis Safe Harbor (CapEx vs OpEx), Independent Contractor 1099-NEC tracking, ACH disbursement batching. |
| **Sprint 4** | **Month-End Close & Adjusting Entries (AJEs)** | Accrual matching principle, Prepaid D&O Insurance monthly amortization, Deferred (Unearned) SaaS Revenue recognition (ASC 606), Accrued unbilled AWS hosting, Straight-line fixed asset depreciation. |
| **Sprint 5** | **Cash Controls & Bank Reconciliation** | General Ledger Cash vs Silicon Valley Bank statement, timing differences (deposits in transit, outstanding checks), unrecorded bank fees, interest income, SOX 404 audit compliance. |
| **Sprint 6** | **US Payroll & Statutory Withholdings** | Gross-to-Net payroll, employee trust-fund taxes (FITW, Social Security 6.2%, Medicare 1.45%), employer tax burden (FICA match, FUTA 0.6%, SUTA 2.7%), Form 941 reconciliation. |
| **Sprint 7** | **Inventory Costing & Valuation** | Perpetual inventory engine, FIFO vs LIFO vs Weighted Average comparison, Lower of Cost or Net Realizable Value (LCNRV), inventory shrink adjustments. |
| **Sprint 8** | **Financial Reporting & Statement of Cash Flows** | Multi-Step Income Statement (Gross Margin, EBITDA, Net Income), Classified Balance Sheet, Indirect Method Cash Flow statement, Working Capital, Current/Quick ratios. |
| **Sprint 9** | **Real-World Capstone Certification** | Full Month 1 Close for *Apex Cloud Technologies Inc.* (Delaware SaaS + IoT Hardware Series A startup). Non-guided execution of Month-End Close Master Checklist. |

---

## 🚀 Getting Started

### 1. Run Unit Tests (Math Engine Verification)
```bash
cd /Users/vivekdebnath/.gemini/antigravity/scratch/us-accounting-academy
npm run test:unit
```

### 2. Run Full 9-Sprint Integration Suite
```bash
npm test
```

### 3. Build Production Bundle
```bash
npm run build
```

### 4. Start Interactive Web Application
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 💼 Simulating "Apex Cloud Technologies Inc."

Throughout the simulation, the user acts as the Lead Staff Accountant for:
- **Company**: Apex Cloud Technologies Inc.
- **Legal Form**: Delaware C-Corporation
- **Industry**: B2B Cloud Enterprise SaaS & Edge Hardware
- **Accounting Basis**: Full Accrual Basis under US GAAP (FASB ASC)
- **Period**: Month 1 Closed as of January 31, 2026

---

## 🛡️ Internal Controls & Audit Standards

- Strict arithmetic equality enforcement ($\Delta\text{Debits} - \Delta\text{Credits} = 0$).
- Negative numbers are barred in accordance with classical double-entry accounting.
- Separation of operational transactions vs adjusting journal entries (AJEs).
- Full audit drill-down from Financial Statement line items $\to$ T-Account ledger $\to$ Individual Journal Lines.
