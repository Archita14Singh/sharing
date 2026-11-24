/**
 * m365-labs-data.js
 * Structured Curriculum, Prompts, Datasets, and Simulated Benchmark Outputs
 * for Day 2: Microsoft 365 Copilot for Finance and Audit Masterclass
 */

const M365_LABS_DATA = [
  // LAB 1
  {
    id: 1,
    title: "Lab 1 — Getting Started with Microsoft 365 Copilot",
    shortTitle: "Copilot Fundamentals",
    tool: "Microsoft 365 Copilot",
    icon: "📄",
    duration: "35 mins",
    scenario: "A newly onboarded Senior Financial Analyst has joined Apex Global Enterprises. Before participating in the upcoming fiscal quarter-end close, the employee must digest the company's internal procedure: 'FIN-SOP-301: Quarterly Financial Review and Close Procedure'. The analyst needs to understand critical deadlines, key stakeholder responsibilities, mandatory approval thresholds, common historical errors, and when to escalate unresolved variances.",
    objective: "Master core prompt interactions in Microsoft 365 Copilot to synthesize extensive standard operating procedures, extract structured responsibility matrices, isolate high-risk compliance failure points, and reframe dense governance policies for junior staff training.",
    dataFiles: [
      { name: "quarterly_financial_review_procedure.docx", format: "DOCX", size: "39 KB", path: "data/quarterly_financial_review_procedure.docx" },
      { name: "quarterly_financial_review_procedure.txt", format: "TXT", size: "5.8 KB", path: "data/quarterly_financial_review_procedure.txt" },
      { name: "quarterly_financial_review_procedure.md", format: "MD", size: "5.9 KB", path: "data/quarterly_financial_review_procedure.md" }
    ],
    instructions: [
      "Open Microsoft 365 Copilot (either open `quarterly_financial_review_procedure.docx` in Word with Copilot, or open Copilot Chat at copilot.microsoft.com / M365 App and attach or reference the document).",
      "Enter Prompt 1.1 to generate a comprehensive business summary of the procedure.",
      "Review the summary to confirm coverage of revenue, expenses, and internal controls.",
      "Enter Prompt 1.2 to extract the specific operational roles and responsibilities across the review cycle.",
      "Enter Prompt 1.3 to construct a chronological table of deadlines and milestone gates.",
      "Enter Prompt 1.4 to identify common compliance pitfalls and mistakes finance staff make.",
      "Enter Prompt 1.5 to rewrite the key takeaways into an intuitive onboarding cheat-sheet for a newly hired accountant.",
      "Complete the 'Verify the Result' checklist below against the source document."
    ],
    prompts: [
      {
        name: "Prompt 1.1 — Executive Document Summary",
        text: `Act as a senior corporate financial controller. Summarize the attached "Quarterly Financial Review Procedure" (FIN-SOP-301) for executive leadership. Organize your summary into four concise sections:
1. Core Objective & Scope
2. Key Operational Review Protocols (Revenue & Expenses)
3. Governance & Approval Thresholds
4. Material Escalation Triggers
Keep the summary objective, clear, and focused on operational controls.`,
        benchmark: `**EXECUTIVE SUMMARY: FIN-SOP-301 (QUARTERLY FINANCIAL REVIEW)**
1. **Core Objective & Scope:** Establishes standardized quarterly review governance across all operating units of Apex Global Enterprises to ensure financial integrity, GAAP/IFRS compliance, and SOX 404 control adherence within a 15-business-day close window.
2. **Key Protocols:**
   - *Revenue:* Mandatory cutoff testing within ±5 days of quarter-end; ASC 606 unearned subscription reconciliation; 2.5% sales return reserve.
   - *Expenses:* Uninvoiced expenses accrued by Day +3 (accruals <$5,000 exempt if cost center variance <$20,000); straight-line prepaid amortization for items >$10,000; formal variance commentary required for expenses deviating by >$25,000 or >10%.
3. **Governance & Approval Tiers:** Tier 1 (up to $25k) cleared by Senior Analyst; Tier 2 ($25k-$100k) signed by Operating Controller; Tier 3 ($100k-$250k) approved by VP FP&A and VP Internal Audit; Tier 4 (>$250k) presented to CFO and Audit Committee.
4. **Material Escalation:** Unreconciled variances >$50,000 unresolved by Day +8 require formal Notice of Financial Escalation to Corporate Controller. Fraud or deliberate management override must be reported within 24 hours to the Chief Audit Executive.`
      },
      {
        name: "Prompt 1.2 — Stakeholder Responsibility Matrix",
        text: `From the "Quarterly Financial Review Procedure", extract a structured table listing all individual roles and their specific compliance responsibilities during the quarterly review. Include columns:
| Role / Job Title | Governance Stage | Specific Responsibilities | Approval Limit / Authority |
Do not infer responsibilities that are not explicitly stated in the document.`,
        benchmark: `| Role / Job Title | Governance Stage | Specific Responsibilities | Approval Limit / Authority |
|---|---|---|---|
| **Senior Financial Analyst** | Day +3 to Day +5 | Extracts GL preliminary trial balance; compiles line-item variance schedules; drafts initial variance commentaries. | Variances up to $25,000 (Tier 1) |
| **Operating Unit Controller** | Day +5 to Day +8 | Conducts departmental review meetings with Operating VPs; reviews balance sheet reconciliations; countersigns accruals. | Variances $25,001 - $100,000 (Tier 2) |
| **VP of FP&A & VP Internal Audit** | Day +8 to Day +11 | Consolidates corporate figures; reviews unbudgeted outlays >$50k; validates executive presentation deck. | Variances $100,001 - $250,000 (Tier 3) |
| **Chief Financial Officer (CFO)** | Day +11 to Day +15 | Signs off on final quarterly financial statements; approves exceptions exceeding $250k; briefs Board. | Variances >$250,000 (Tier 4) |
| **Chief Audit Executive (CAE)** | Continuous / Immediate | Receives emergency escalations on control breaches or suspected management overrides within 24 hours. | Independent Audit Oversight |`
      },
      {
        name: "Prompt 1.3 — Chronological Milestone Schedule",
        text: `Create a chronological timeline of all deadlines, milestone days, and cutoff windows mentioned in FIN-SOP-301, starting from General Ledger freeze to final executive reporting. For each milestone, specify:
- Milestone Day (e.g., Day +3, Day +5, etc.)
- Specific Task Due
- Responsible Party
- Impact if the deadline is missed`,
        benchmark: `**CHRONOLOGICAL CLOSE MILESTONES (15-DAY CLOSE WINDOW)**
- **Day +3 (5:00 PM EST):** General Ledger Freeze & preliminary trial balance extraction. *Responsible:* Financial Accounting. *Impact:* Delays accrual postings and variance scheduling.
- **Day +5:** Line-item variance schedules compiled against Board-approved Operating Plan. *Responsible:* Senior Financial Analysts. *Impact:* Departmental reviews cannot commence.
- **Day +8:** Departmental review meetings completed; balance sheet reconciliations finalized; $50k escalation deadline. *Responsible:* Unit Controllers & Operating VPs. *Impact:* Unresolved discrepancies trigger executive escalation.
- **Day +11:** Corporate FP&A consolidation complete; executive presentation deck finalized. *Responsible:* VP of FP&A. *Impact:* Executive leadership briefing postponed.
- **Day +15:** Final sign-off meeting with CFO and Audit Committee briefing. *Responsible:* CFO & Corporate Controller. *Impact:* Late statutory filing / delayed quarterly release.`
      },
      {
        name: "Prompt 1.4 — Compliance Pitfalls & Risk Identification",
        text: `Based strictly on Section 8 ("Common Operational Issues & Pitfalls") and Section 7 of the document, identify the top 5 areas where finance and accounting employees are most vulnerable to making errors or bypassing controls. For each area, state:
1. The operational error
2. How the error impacts financial statements or SOX compliance
3. The preventative control mandated by the SOP`,
        benchmark: `**TOP 5 OPERATIONAL COMPLIANCE VULNERABILITIES**
1. **Late Vendor Invoices:** Invoices received 10-14 days post-close lead to retroactive prior-period adjustments. *Preventative Control:* Mandatory Day +3 accrual based on PO and receiver logs.
2. **Off-Contract IT Cloud Spending:** Scaled cloud usage exceeding capacity without POs. *Preventative Control:* Departmental variance threshold ($25k / 10%) commentary trigger.
3. **Manual Spreadsheet Overrides:** Hard-coded figures and formula plug errors in consolidation files. *Preventative Control:* Automated ERP reconciliations and secondary review logs.
4. **Split Invoicing by Suppliers:** Vendors breaking invoices into <$25,000 tranches to dodge Tier 2 Controller review. *Preventative Control:* Automated 3-way match and vendor spend aggregation surveillance.
5. **Segregation of Duties (SoD) Violations:** Journal entry preparer attempting to approve or post their own entry. *Preventative Control:* Strict SAP system lock preventing self-posting (Section 7.1).`
      },
      {
        name: "Prompt 1.5 — Onboarding Translation for New Employees",
        text: `Rewrite the core principles of this procedure into a friendly, plain-language "New Employee Quick Reference Guide" (under 300 words). Use bullet points, eliminate complex legalistic jargon, and clearly emphasize:
- What must be done by Day +5
- The golden rule regarding journal entry segregation of duties
- What to do if an unreconciled variance exceeds $50,000`,
        benchmark: `👋 **Welcome to Apex Global Finance! Here is your Quick-Start Close Guide:**

Quarter-end close is our 15-day sprint to publish accurate financials. Here are the 3 non-negotiable rules every finance team member must know:

1. **Your Day +5 Milestone:** By 5:00 PM on Day +5, complete your line-by-line budget vs. actual variance review. If any expense deviates by more than **$25,000 or 10%**, draft your variance commentary immediately!
2. **The Golden Control Rule:** *Never approve or post your own journal entry!* In our SAP system, the person who creates an entry cannot be the person who posts it. This is our core SOX control.
3. **The $50,000 Escalation Trigger:** If you find an unexplained discrepancy over **$50,000** that isn't resolved by Day +8, do not hide it or use a plug figure. Notify your Corporate Controller immediately. If you ever suspect fraudulent activity or intentional policy bypass, you have 24 hours to contact the Chief Audit Executive.

*Questions? Check FIN-SOP-301 in the Finance Portal.*`
      }
    ],
    verifyItems: [
      { text: "Confirm that Tier 1 approval limit is exactly $25,000 and Tier 4 (>$250k) requires CFO and Audit Committee presentation (Section 6).", ref: "Section 6" },
      { text: "Confirm that potential fraud or deliberate management override must be reported within 24 hours to the Chief Audit Executive (Section 9).", ref: "Section 9" },
      { text: "Confirm that Copilot did not invent software or system names not mentioned in the source document.", ref: "General Verification" }
    ],
    discussion: [
      "How does using Copilot to summarize standard operating procedures improve compliance awareness compared to distributing raw 20-page manuals?",
      "What are the legal or regulatory risks of relying entirely on an AI summary without validating specific delegation of authority dollar limits?",
      "In what ways can prompt framing (e.g., 'Act as a Senior Controller' vs 'Explain to a new hire') change the utility of Copilot's response?"
    ],
    responsibleAI: "Source Grounding & Hallucination Mitigation: Generative AI models are trained on general internet corpora where financial review timelines vary widely. When prompting Copilot on internal policies, always instruct it to base answers strictly on the attached document."
  },

  // LAB 2
  {
    id: 2,
    title: "Lab 2 — Researcher Agent for Finance/Audit Research",
    shortTitle: "Researcher Agent",
    tool: "Researcher Agent",
    icon: "🔍",
    duration: "40 mins",
    scenario: "An internal audit team is preparing for an audit of employee expense reimbursement controls. The audit manager wants the team to quickly research common risks, typical internal controls, fraud indicators, questions auditors should ask, and evidence auditors should review, using the Researcher Agent in Microsoft 365 Copilot.",
    objective: "Master prompt formulation and refinement using the CAFS framework (Context, Audience, Format, Scope) to execute structured audit scoping, benchmark internal controls, and isolate digital evidence trails.",
    dataFiles: [
      { name: "expense_reimbursement_audit_brief.docx", format: "DOCX", size: "38 KB", path: "data/expense_reimbursement_audit_brief.docx" },
      { name: "expense_reimbursement_audit_brief.txt", format: "TXT", size: "2.4 KB", path: "data/expense_reimbursement_audit_brief.txt" }
    ],
    instructions: [
      "Open Microsoft 365 Copilot Chat and select Researcher Agent (or enable web grounding).",
      "Enter Prompt 2.1 (Baseline Research Prompt) to generate the initial scoping overview.",
      "Review the output and identify any generic or theoretical recommendations.",
      "Execute the Prompt Refinement Exercise using Prompt 2.2 applying the CAFS framework.",
      "Enter Prompt 2.3 to isolate specific fraud red flags and digital audit trail tests (CAATs).",
      "Enter Prompt 2.4 to synthesize the research into an executive briefing memorandum for the CAE.",
      "Complete the 'Verify the Result' checklist below."
    ],
    prompts: [
      {
        name: "Prompt 2.1 — Baseline Research Prompt",
        text: `Act as a research assistant supporting an internal audit team. Research common risks and internal controls related to employee expense reimbursement. Focus on practical audit considerations. Organize the response into risks, possible controls, audit evidence and questions an auditor should ask. Clearly distinguish general guidance from facts that require verification. Keep the response suitable for an internal audit manager.`,
        benchmark: `**AUDIT RESEARCH OVERVIEW: EXPENSE REIMBURSEMENT CONTROLS**
- **Risks:** Duplicate claims, personal non-business expenses, inflated travel mileage, split transactions to evade receipt limits, fictitious receipts.
- **Controls:** Pre-trip travel approvals, mandatory itemized receipts for claims >$25, automated duplicate detection algorithms, managerial approval hierarchies, corporate card reconciliation.
- **Audit Evidence:** ERP expense extracts, credit card statements, flight booking records, hotel folios, calendar invites.
- **Questions for Management:** How does the ERP flag duplicate claims across personal and corporate cards? What is the exception rate for missing receipts?
- *Notice:* Specific dollar thresholds and per diem rates vary by company and must be verified against internal corporate policy.`
      },
      {
        name: "Prompt 2.2 — Refined Prompt (CAFS Framework)",
        text: `Act as a Senior Internal Audit Specialist certified in Financial Forensics (CFE/CIA).
CONTEXT: We are scoping an operational and compliance internal audit of employee travel, entertainment, and purchasing card expenses for a mid-sized multinational company ($8.4M annual spend, 12,400 claims, using SAP and Concur). Spend grew 18% YTD.
AUDIENCE: Internal Audit Director and Audit Committee.
SCOPE: Focus exclusively on:
1. Duplicate reimbursement schemes (corporate card vs personal out-of-pocket).
2. Structuring transactions below manager receipt/approval thresholds ($25 and $100 limits).
3. Personal luxury expenses mischaracterized as client business entertainment.
FORMAT: Present the findings in a structured Markdown table with columns:
| Specific Risk Scenario | Why It Matters (Financial & SOX Impact) | Benchmark Internal Control | Primary Audit Evidence to Sample | Targeted Inquiry Question for Management |
Ensure every recommendation is practical and non-theoretical.`,
        benchmark: `| Specific Risk Scenario | Why It Matters (Financial & SOX Impact) | Benchmark Internal Control | Primary Audit Evidence to Sample | Targeted Inquiry Question for Management |
|---|---|---|---|---|
| **Duplicate Claim Scheme** | Direct financial leakage; employee claims reimbursement out-of-pocket while company also pays corporate card invoice. | Automated system duplicate-matching rule (Merchant + Date ±3 days + Amount). | Concur expense line-item extract matched against monthly AMEX billing feed. | "What automated controls prevent an employee from claiming a personal card receipt for a flight paid via corporate card?" |
| **Threshold Structuring** | Bypasses itemized receipt verification; employees split a $240 meal into multiple $48 charges to avoid $50 receipt cap. | Automated multi-transaction velocity rules flagging same employee & merchant on consecutive dates. | Detailed GL expense register filtered for transactions between $45-$49.99 and $95-$99.99. | "Does the expense management software generate alerts when an employee submits multiple sub-threshold claims within 72 hours?" |
| **Fictitious / Personal Luxury Entertainment** | Tax compliance penalties; internal control deficiency under SOX 404; unauthorized corporate fund usage. | Mandatory attendee documentation (Names, Corporate Titles, Business Purpose) + per-head meal caps ($125). | Itemized dining receipts, attendee rosters, and corresponding Outlook meeting invites / CRM logs. | "How do approving managers verify that listed external clients actually attended claimed business dinners?" |`
      },
      {
        name: "Prompt 2.3 — CAATs Data Analytics Tests",
        text: `Based on the expense reimbursement research, generate a checklist of 6 specific computerized audit data analytics (CAATs) tests that an auditor can run on an expense transaction database (CSV/Excel). For each test, specify:
- Red Flag Indicator (e.g., duplicate invoice numbers, weekend dates, round numbers)
- Data Fields Required
- Analytical Logic or Query
- What the auditor must verify before concluding an anomaly is an actual exception`,
        benchmark: `**6 CAATs DATA ANALYTICS TESTS FOR EXPENSE AUDITING**
1. **Exact Duplicate Detection:** Query matching [Employee_ID] + [Amount] + [Transaction_Date]. *Verify:* Check if duplicate is a credit reversal before declaring an exception.
2. **Weekend / Holiday Spend:** Query where [Day_of_Week] IN ('Saturday', 'Sunday') and Category IN ('Meals', 'Entertainment'). *Verify:* Check travel itinerary or client conference agenda.
3. **Round-Dollar Payments:** Query for Amount MOD 10 = 0 ($100, $250, $500). *Verify:* High risk for un-receipted or estimated out-of-pocket claims.
4. **Structuring Under Receipt Limit:** Query for transactions between $24.00 - $24.99 and $48.00 - $49.99. *Verify:* Request itemized merchant slips to confirm whether a single transaction was split.
5. **Reciprocal Manager Approvals:** Self-join query where Manager A approves Employee B, and Employee B approves Manager A within 60 days. *Verify:* Check official delegation of authority chart.
6. **High Merchant Velocity:** Group by [Employee_ID] + [Merchant_Name] having Count(*) > 5 within 7 days. *Verify:* Check for repeat gift card or retail purchases.`
      },
      {
        name: "Prompt 2.4 — Audit Manager Executive Briefing",
        text: `Synthesize the research above into a 1-page executive audit planning memo (under 400 words) addressed to the Chief Audit Executive. Include:
- Audit Rationale & Risk Assessment
- Recommended High-Priority Audit Focus Areas (Top 3)
- Key Limitations: Explicitly remind the CAE of areas where generic industry guidance must be verified against Apex Global's specific Travel Policy (FIN-POL-202).`,
        benchmark: `**MEMORANDUM: Q4 EXPENSE REIMBURSEMENT AUDIT SCOPE**
**To:** Chief Audit Executive (CAE) | **From:** Senior Audit Manager | **Date:** October 2026

**1. Audit Rationale & Context:**
Apex Global's T&E spend expanded 18% YTD ($8.4M across 12,400 claims) despite a 10% reduction in commercial travel. This divergence indicates potential spending inflation, duplicate reimbursement, or control circumvention.

**2. Top 3 High-Priority Focus Areas:**
- *Duplicate Reimbursements:* Automated cross-matching of corporate AMEX feeds against personal out-of-pocket claims in SAP/Concur.
- *Threshold Structuring & Missing Receipts:* Forensic data analytics targeting clusters of sub-$25 and sub-$100 claims.
- *Executive Entertainment & Business Purpose:* 100% testing of claims exceeding $1,000 for itemized merchant receipts and documented attendee rosters.

**3. Critical Limitations & Policy Verification:**
Industry benchmarks provide structural guidance, but compliance conclusions must be grounded exclusively in Apex Global's Corporate Travel Policy (FIN-POL-202). Specifically, internal audit must verify company-approved per diem caps, receipt exemptions, and delegation of authority matrices before confirming exceptions.`
      }
    ],
    verifyItems: [
      { text: "Confirm that Copilot clearly labeled company per diems and approval limits as items requiring verification against company policy.", ref: "Prompt 2.1" },
      { text: "Verify that proposed interview questions are professional and inquiry-focused rather than accusatory.", ref: "Prompt 2.2" },
      { text: "Confirm that CAATs tests specify concrete data fields (Employee ID, Amount, Merchant, Date).", ref: "Prompt 2.3" }
    ],
    discussion: [
      "Why is it essential for an auditor to prompt Copilot to distinguish 'general industry guidance' from 'facts requiring verification'?",
      "How did adding Context, Audience, Format, and Scope (CAFS) in Prompt 2.2 improve the output compared to the baseline prompt?",
      "What could happen if an audit team used AI-generated benchmark controls to issue an audit finding without checking the client's actual internal policy?"
    ],
    responsibleAI: "Definitive Advice Warning: Copilot is an assistive research tool, not legal counsel or external statutory authority. AI responses regarding tax deductibility of meals or regulatory rules must never be cited as definitive legal authority in audit workpapers."
  },

  // LAB 3
  {
    id: 3,
    title: "Lab 3 — Analyst Agent for Finance Data",
    shortTitle: "Analyst Agent",
    tool: "Analyst Agent",
    icon: "📊",
    duration: "45 mins",
    scenario: "A finance team has a monthly expense dataset containing 44 records across Q3 (July, August, September) and wants to identify unusual spending patterns and budget variances across Finance, HR, IT, Operations, and Sales.",
    objective: "Use Analyst Agent to ingest tabular data, calculate budget vs actual differences, identify largest variances, detect operational anomalies, and formulate management inquiry questions.",
    dataFiles: [
      { name: "monthly_expense_analyst_dataset.csv", format: "CSV", size: "2.7 KB", path: "data/monthly_expense_analyst_dataset.csv" },
      { name: "monthly_expense_analyst_dataset_preview.txt", format: "TXT", size: "5.2 KB", path: "data/monthly_expense_analyst_dataset_preview.txt" }
    ],
    instructions: [
      "Open Microsoft 365 Copilot Chat or Excel Copilot. Attach or open `monthly_expense_analyst_dataset.csv`.",
      "Enter Prompt 3.1 to validate dataset schema and generate a high-level summary.",
      "Enter Prompt 3.2 to calculate budget vs actual differences by department.",
      "Enter Prompt 3.3 to detect category overspending, repeated high spend, and duplicate-looking entries.",
      "Enter Prompt 3.4 to generate professional inquiry questions for department heads.",
      "Enter Prompt 3.5 to produce an executive management commentary memo.",
      "Complete the manual verification checks in the 'Verify the Result' checklist."
    ],
    prompts: [
      {
        name: "Prompt 3.1 — Ingestion & Dataset Profile",
        text: `Analyze this monthly expense dataset from a finance management perspective. First, provide an overview of the dataset:
- Total number of records analyzed
- Time period covered (months)
- Operating departments included
- Total company budget vs total actual spend across all records
Summarize your findings in simple business language.`,
        benchmark: `**DATASET PROFILE & EXECUTIVE SUMMARY**
- **Records Analyzed:** 44 monthly departmental expense lines.
- **Time Horizon:** Q3 Fiscal Year 2026 (July, August, September).
- **Operating Departments:** Finance, Human Resources (HR), Information Technology (IT), Operations, Sales.
- **Macro Performance:** Total Budget = $757,000 | Total Actual Spend = $914,350.
- **Net Position:** Unfavorable Net Variance of +$157,350 (+20.8% over budget), indicating severe operational cost acceleration in August and September.`
      },
      {
        name: "Prompt 3.2 — Departmental Variance Calculation",
        text: `Calculate the total Budget, total Actual Spend, Dollar Variance (Actual - Budget), and Percentage Variance for each Department across the entire quarter. Present the results in a sorted table from largest dollar overrun to largest dollar savings:
| Department | Total Budget | Total Actual Spend | Dollar Variance ($) | Variance (%) | Primary Over-Budget Category |
Identify which single department contributed the highest dollar variance to the company's overrun.`,
        benchmark: `| Department | Total Budget | Total Actual Spend | Dollar Variance ($) | Variance (%) | Primary Over-Budget Category |
|---|---|---|---|---|---|
| **IT** | $206,000 | $374,450 | **+$168,450** | **+81.8%** | Software (Datacore Systems) & Security |
| **Operations** | $146,000 | $220,100 | **+$74,100** | **+50.8%** | Consulting (Silverline Management) |
| **Sales** | $132,000 | $153,600 | **+$21,600** | **+16.4%** | Travel (Delta Air Lines) |
| **HR** | $120,000 | $124,150 | **+$4,150** | **+3.5%** | Office Supplies (Amazon Business) |
| **Finance** | $153,000 | $142,050 | **-$10,950** | **-7.2%** | Favorable (Under-budget in Training) |

*Single Largest Contributor:* The **IT Department** generated +$168,450 in overruns, accounting for over 75% of the total corporate budget deficit.`
      },
      {
        name: "Prompt 3.3 — Pattern Discovery & Anomaly Detection",
        text: `Examine the dataset for unusual spending patterns and potential anomalies. Specifically investigate:
1. Significant category overspending: Identify any category exceeding its monthly budget by more than 50%.
2. Repeated high spending: Check if any department incurred high expenses with the same vendor across all 3 months.
3. Transaction volume anomalies: Find any record with an unusually high transaction count relative to its peers.
4. Identical / Duplicate-looking records: Check if any vendor, department, or spend amount appears identical across consecutive months.
List your findings clearly. State the observations objectively without assuming that an anomaly is fraudulent.`,
        benchmark: `**KEY PATTERN & ANOMALY OBSERVATIONS**
1. **Significant Category Overspend (IT Software):** In August, IT Software actual spend spiked to **$98,400** against a **$45,000** budget (+118.7% / +$53,400 overrun) with Datacore Systems, continuing into September at $84,200.
2. **Repeated High Spend (Operations Consulting):** Operations spent ~$48,500 (July), ~$52,000 (August), and ~$49,000 (September) with Silverline Management Consulting against a flat $20,000 monthly budget—spending $149,500 against a $60,000 quarterly budget.
3. **Transaction Volume Spike (HR Office Supplies):** In September, HR recorded **142 transactions** totaling **$18,400** on Amazon Business (budget $4,000), compared to typical monthly transaction volumes of 14-22.
4. **Duplicate-Looking Pattern (Sales Travel):** Sales recorded identical travel actual spend of **$24,800** across **16 transactions** with Delta Air Lines in both July and August.`
      },
      {
        name: "Prompt 3.4 — Finance Manager Inquiry Questions",
        text: `Based on the variances and patterns identified in the previous step, formulate 4 targeted, professional questions that a Finance Manager should ask the respective Department Heads during the quarterly budget review meeting. Frame the questions constructively to understand business drivers rather than placing blame.`,
        benchmark: `**TARGETED MANAGEMENT INQUIRY QUESTIONS**
1. **For CIO / IT Director:** "We noted that IT Software spend with Datacore Systems increased to $98.4k in August and $84.2k in September against our $45k budget. What project milestones drove this cloud capacity expansion, and is this run-rate expected to normalize in Q4?"
2. **For VP of Operations:** "Operations has engaged Silverline Consulting for approximately $50k/month across all three quarters against a $20k budget. Could you share the current deliverables schedule and whether this engagement is scheduled to conclude or transition to an internal capability?"
3. **For HR Director:** "In September, HR Office Supplies logged 142 discrete transactions on Amazon Business totaling $18.4k. Was this tied to our annual corporate onboarding cycle, and can we consolidate these purchases through our primary catalog contract with Staples?"
4. **For VP of Sales:** "Sales Travel logged identical spend figures of $24,800 across 16 Delta flights in both July and August. Could you help us confirm whether this reflects two distinct team deployments or a potential billing reconciliation overlap?"`
      },
      {
        name: "Prompt 3.5 — Executive Management Commentary Memo",
        text: `Draft a concise executive commentary memo (under 250 words) summarizing the Q3 expense performance for the Chief Financial Officer. Clearly separate:
- Section A: Factual Financial Observations (verified numbers and trends)
- Section B: Management Action Items & Investigations Required
Do not include unsubstantiated speculation.`,
        benchmark: `**MEMORANDUM: Q3 OPERATING EXPENSE VARIANCE COMMENTARY**
**To:** Chief Financial Officer | **From:** FP&A Lead | **Date:** October 2026

**Section A: Factual Financial Observations**
Q3 total actual operating expenses totaled $914,350 against a budget of $757,000, resulting in a net unfavorable variance of +$157,350 (+20.8%). The variance was driven by two operational areas:
- IT Department: Exceeded budget by +$168,450 (+81.8%), primarily due to cloud software and unbudgeted cybersecurity services ($48k in Sept).
- Operations: Exceeded consulting budget by +$74,100 (+50.8%) due to sustained monthly engagements with Silverline Consulting ($149.5k total).
- Mitigating Factors: Finance operated $10,950 favorable to budget, while HR training came in under plan.

**Section B: Recommended Management Actions**
1. Institute an immediate procurement freeze on unbudgeted IT cloud commitments pending CIO review.
2. Request a formal Statement of Work review for Silverline Consulting with the VP of Operations.
3. Instruct Accounts Payable to verify whether the identical $24,800 Delta Air Lines bookings in July/August represent valid distinct flights or a billing duplicate.`
      }
    ],
    verifyItems: [
      { text: "Manually verify Row 24 (August, IT, Software): Budget = $45,000, Actual = $98,400. Calculate variance: $98,400 - $45,000 = +$53,400 (+118.7%).", ref: "Row 24" },
      { text: "Verify September HR Office Supplies has Transaction_Count = 142 and Actual_Spend = $18,400.", ref: "Row 36" },
      { text: "Confirm Copilot maintained an objective tone without labeling transactions as 'fraudulent'.", ref: "Tone Check" }
    ],
    discussion: [
      "Why is it vital to prompt AI with: 'Do not assume that an unusual transaction is fraudulent. Clearly distinguish observations from conclusions'?",
      "If an analyst presents AI-generated percentage variances to the CFO without verifying the denominator, what risks are introduced?",
      "How can a finance team distinguish between an operational business emergency and a budgetary control breakdown?"
    ],
    responsibleAI: "Arithmetic Reliability: LLMs excel at language reasoning but can occasionally make rounding errors or misalign columns during multi-step math. Always perform independent calculator checks on the top two financial variances before publishing reports."
  },

  // LAB 4
  {
    id: 4,
    title: "Lab 4 — Copilot in Word: Audit Findings Report",
    shortTitle: "Copilot in Word",
    tool: "Microsoft Word",
    icon: "📝",
    duration: "40 mins",
    scenario: "An internal audit team has completed a review of the procure-to-pay (P2P) process. Fieldwork revealed after-the-fact purchase orders, invoices lacking receiving documentation, consulting disbursements exceeding approval thresholds, and duplicate vendor master records. The team wants to use Copilot in Word to draft a professional audit findings report.",
    objective: "Use Copilot in Word to convert raw audit working papers into standardized IIA 5-part findings (Condition, Criteria, Cause, Effect, Recommendation), draft executive summaries, calibrate corporate tone, and audit AI output against source evidence.",
    dataFiles: [
      { name: "procure_to_pay_audit_findings.docx", format: "DOCX", size: "39 KB", path: "data/procure_to_pay_audit_findings.docx" },
      { name: "procure_to_pay_audit_findings.txt", format: "TXT", size: "5.8 KB", path: "data/procure_to_pay_audit_findings.txt" },
      { name: "procure_to_pay_audit_findings.md", format: "MD", size: "5.9 KB", path: "data/procure_to_pay_audit_findings.md" }
    ],
    instructions: [
      "Open `procure_to_pay_audit_findings.docx` in Microsoft Word and open the Copilot pane.",
      "Enter Prompt 4.1 to reformat findings into the standardized IIA 5-part structure.",
      "Enter Prompt 4.2 to generate an Executive Summary and Audit Risk Matrix.",
      "Enter Prompt 4.3 to rewrite the audit recommendations into SMART management action plans.",
      "Enter Prompt 4.4 to calibrate tone, ensuring the report is objective, balanced, and constructive.",
      "Perform the critical verification activity comparing Copilot's draft against the raw source findings."
    ],
    prompts: [
      {
        name: "Prompt 4.1 — Standardized IIA 5-Part Finding Structure",
        text: `Review the attached audit findings document. Re-structure all four findings into the rigorous Institute of Internal Auditors (IIA) 5-part format:
1. Condition (What is the exact observation and sample exception rate?)
2. Criteria (What policy, control standard, or governance rule was violated?)
3. Cause (Why did the exception occur according to management?)
4. Effect / Risk (What is the quantifiable financial, operational, or SOX compliance risk?)
5. Recommendation (What corrective action should management implement?)
Preserve all exact sample sizes, percentages, and dollar amounts from the original text. Do not invent new facts.`,
        benchmark: `**STANDARDIZED IIA 5-PART AUDIT FINDINGS (P2P REVIEW)**

### Finding 1: After-the-Fact Purchase Order Creation
- **Condition:** 14 out of 85 sampled POs (16.5%, valued at $742,000) were created and approved between 4 and 28 business days after vendor invoice receipt.
- **Criteria:** Corporate Procurement Policy FIN-POL-104 (Section 3.1) requires approved PO issuance prior to ordering goods or initiating services.
- **Cause:** Operating departments placed verbal orders to expedite projects without routing through SAP approval workflows.
- **Effect:** Bypasses upfront budgetary controls, eliminates price negotiation leverage, and risks uncommitted liabilities.
- **Recommendation:** Implement automated SAP system hard-stops preventing retrospective PO creation without executive VP justification.

### Finding 2: Inadequate Receiving Documentation for Invoices
- **Condition:** 8 of 60 sampled AP disbursements >$25k (13.3%, totaling $384,500) lacked signed goods receipts or service completion certificates.
- **Criteria:** Financial Control Standard FIN-CTL-202 mandates 3-way matching prior to disbursement.
- **Cause:** AP released payments based on informal manager email assurances to capture prompt-payment discounts (2/10 Net 30).
- **Effect:** Risk of payment for phantom goods, incomplete services, or duplicate vendor billings.
- **Recommendation:** Require mandatory electronic document attachment in SAP before payment release; establish quarterly hold audit.

### Finding 3: Unauthorized Consulting Approval Limits
- **Condition:** 3 consulting disbursements totaling $265,000 exceeded Director $50k limits, approved solely by Facilities Director without Controller sign-off.
- **Criteria:** Delegation of Authority Matrix Schedule A-2 requires dual approval for spend between $50k-$250k.
- **Cause:** Workflow routing configuration defect failed to trigger secondary approval for "Consulting & Advisory" category codes.
- **Effect:** Management override of controls and non-compliance with corporate governance guidelines.
- **Recommendation:** IT Security must patch SAP workflow routing and execute a 100% retrospective review of all disbursements >$50k.

### Finding 4: Duplicate Vendor Master Records
- **Condition:** Analytics on 1,480 active vendors identified 4 duplicate vendor account pairs sharing identical Tax IDs, addresses, and bank accounts (e.g., Meridian Office Supply).
- **Criteria:** Vendor Management Governance Policy VM-POL-01 mandates unique Vendor IDs validated against IRS TIN database.
- **Cause:** Procurement buyers possess direct vendor master creation access in SAP (XK01) without TIN pre-validation.
- **Effect:** Bypasses spend thresholds, impairs rebate tracking, and exposes firm to duplicate or fraudulent payments.
- **Recommendation:** Inactivate duplicate vendor records, revoke XK01 creation privileges from buyers, and centralize master data onboarding.`
      },
      {
        name: "Prompt 4.2 — Executive Summary & Risk Rating Matrix",
        text: `Based on the four audit findings, draft an Executive Summary suitable for the Audit Committee of the Board of Directors. Include:
1. Engagement Background & Scope ($48.2M spend, 3,420 disbursements).
2. Overall Audit Opinion (Satisfactory, Needs Improvement, or Unsatisfactory) with balanced justification.
3. A Summary Risk Rating Matrix table:
| Finding # | Title | Risk Rating (High/Medium/Low) | Primary Root Cause | Target Remediation Timeline |
Keep the summary under 350 words, executive-focused, and direct.`,
        benchmark: `**EXECUTIVE SUMMARY: PROCURE-TO-PAY INTERNAL AUDIT**
**To:** Audit Committee of the Board of Directors | **Audit Scope:** $48.2M across 3,420 vendor disbursements (Q1-Q3 FY2026).

**Overall Audit Opinion: Needs Improvement**
While core transaction processing functions operate effectively, internal audit identified significant control gaps in upfront purchase authorizations, 3-way match enforcement, and vendor master segregation of duties that require immediate management remediation.

**Summary Risk Rating Matrix:**
| Finding # | Title | Risk Rating | Primary Root Cause | Target Remediation |
|---|---|---|---|---|
| **Finding 1** | After-the-Fact PO Creation ($742k) | **High** | Verbal ordering to expedite operational work | 60 Days (SAP hard-stop) |
| **Finding 2** | Missing Receiving Documentation ($384.5k) | **Medium** | Rushing payments for prompt-pay cash discounts | 30 Days (Mandatory attachments) |
| **Finding 3** | Approval Limit Threshold Bypasses ($265k) | **High** | ERP workflow routing software defect | 14 Days (Workflow patch) |
| **Finding 4** | Duplicate Vendor Master Records | **High** | Buyers possessing vendor creation system access | 30 Days (Segregation of Duties) |`
      },
      {
        name: "Prompt 4.3 — Recommendation Actionability Enhancement",
        text: `Review the recommendations in the four findings. Rewrite each recommendation into a clear, business-oriented Management Action Plan. Ensure each action plan:
- Specifies WHO should own the action (e.g., Accounts Payable Lead, IT Security, Procurement Director)
- Identifies the specific technology control or system change needed (e.g., SAP automated hard stop)
- Defines a realistic target implementation timeframe (e.g., 30, 60, or 90 days)
Avoid generic phrases like "Management should improve oversight."`,
        benchmark: `**ACTIONABLE MANAGEMENT IMPLEMENTATION MATRIX**
1. **Action Plan 1 (After-the-Fact POs):**
   - *Owner:* Procurement Director (lead) & ERP Systems Lead (technical).
   - *Control Implementation:* Configure SAP validation rule rejecting PO entry if Invoice Date < PO Creation Date; require VP exception authorization. *Target:* 60 Days.
2. **Action Plan 2 (Receiving Slips):**
   - *Owner:* Accounts Payable Operations Lead.
   - *Control Implementation:* Enforce mandatory optical attachment of warehouse receiving slip / signed deliverable memo before disbursement release in SAP. *Target:* 30 Days.
3. **Action Plan 3 (Workflow Routing Patch):**
   - *Owner:* Corporate Controller & IT Security Lead.
   - *Control Implementation:* Patch SAP workflow table for Consulting category codes; execute 100% retrospective audit of disbursements >$50k over past 12 months. *Target:* 14 Days.
4. **Action Plan 4 (Vendor Master Hygiene):**
   - *Owner:* Master Data Governance Lead & IT Security.
   - *Control Implementation:* Inactivate 4 duplicate profiles; revoke XK01 SAP vendor creation access from all 24 procurement buyers. *Target:* 30 Days.`
      },
      {
        name: "Prompt 4.4 — Executive Tone Calibration",
        text: `Analyze the tone of the draft report. Revise any sentences that sound overly accusatory, emotional, or speculative into constructive, evidence-based business language. For example, replace phrases like "careless employees failed to attach receipts" with "operational staff did not attach mandatory receiving documentation due to competing operational deadlines." Ensure the final draft is balanced, acknowledging operational constraints while upholding internal control standards.`,
        benchmark: `**TONE CALIBRATION REVISION SUMMARY**
- *Original Sentence:* "Operating departments recklessly engaged suppliers verbally, blatantly ignoring procurement procedures."
  *Calibrated Revision:* "Operating departments engaged suppliers verbally to meet critical operational timelines, without routing requisitions through standard ERP workflows."
- *Original Sentence:* "Accounts Payable carelessly prioritized prompt-pay discounts over basic invoice validation."
  *Calibrated Revision:* "Accounts Payable released disbursements relying on informal manager emails to capture cash discounts, resulting in documentation omissions."
- *Original Sentence:* "Procurement buyers created illicit duplicate shell vendors."
  *Calibrated Revision:* "Procurement buyers utilized broad system privileges to create vendor profiles without automated TIN pre-screening, resulting in duplicate master entries."`
      }
    ],
    verifyItems: [
      { text: "Confirm that Finding 1 states exactly 14 out of 85 purchase orders (16.5%) valued at $742,000.", ref: "Finding 1" },
      { text: "Confirm that Finding 3 refers to 3 consulting disbursements totaling $265,000 exceeding the $50,000 limit.", ref: "Finding 3" },
      { text: "Ensure Copilot did not claim that duplicate vendor records resulted in confirmed embezzlement, but rather identified risk of fraud.", ref: "Finding 4 Risk" }
    ],
    discussion: [
      "Why is maintaining exact statistical sample figures crucial when presenting internal audit reports to executive leadership and external auditors?",
      "How does transforming audit findings into the IIA 5-part structure enhance management accountability?",
      "What danger exists if an auditor accepts AI-generated recommendations without consulting operational process owners on feasibility?"
    ],
    responsibleAI: "Evidence Integrity: Generative AI must never be allowed to invent audit evidence, fabricate interview responses, or interpolate sample sizes. In professional assurance engagements, any finding published in an audit report must be directly supported by indexed workpapers."
  },

  // LAB 5
  {
    id: 5,
    title: "Lab 5 — Copilot in Excel: Finance Data Analysis",
    shortTitle: "Copilot in Excel",
    tool: "Microsoft Excel",
    icon: "📈",
    duration: "45 mins",
    scenario: "A finance team wants to review monthly operating expenses across August and September. The dataset contains 51 rows covering dates, departments, vendors, budgets, actuals, and payment approval statuses.",
    objective: "Master Copilot in Excel to analyze tabular datasets, create calculated columns, detect duplicate transactions and split invoices, formulate spreadsheet queries, and recommend executive visualizations.",
    dataFiles: [
      { name: "operating_expenses_excel_dataset.csv", format: "CSV", size: "3.5 KB", path: "data/operating_expenses_excel_dataset.csv" },
      { name: "operating_expenses_excel_dataset_preview.txt", format: "TXT", size: "5.8 KB", path: "data/operating_expenses_excel_dataset_preview.txt" }
    ],
    instructions: [
      "Open `operating_expenses_excel_dataset.csv` in Excel. Format data as an Excel Table (`Ctrl + T`).",
      "Launch Copilot from the Home ribbon.",
      "Enter Prompt 5.1 to add calculated columns for Variance Amount and Variance Percentage.",
      "Enter Prompt 5.2 to summarize overall variances and identify main patterns.",
      "Enter Prompt 5.3 to detect duplicate transactions and split invoices.",
      "Enter Prompt 5.4 to summarize exposure under 'Disputed' and 'Pending Approval' payment statuses.",
      "Enter Prompt 5.5 to suggest spreadsheet formulas and visual charts for the CFO.",
      "Complete the manual verification checks in the checklist below."
    ],
    prompts: [
      {
        name: "Prompt 5.1 — Formula Generation & Calculated Columns",
        text: `In this table, add two new calculated columns:
1. "Variance_Amount": Formula calculating Actual minus Budget.
2. "Variance_Percent": Formula calculating (Actual - Budget) / Budget formatted as a percentage.
Explain the formula you used for both columns.`,
        benchmark: `**FORMULA ADDITIONS COMPLETED**
1. **Variance_Amount:** Formula: \`=[@Actual] - [@Budget]\`. Represents the dollar deviation (positive indicates an overspend; negative indicates savings).
2. **Variance_Percent:** Formula: \`=([@Actual] - [@Budget]) / [@Budget]\` formatted as \`0.0%\`. Shows percentage over- or under-spend relative to the approved operating plan.`
      },
      {
        name: "Prompt 5.2 — High-Level Variance & Trend Analysis",
        text: `Analyze this expense table. Identify departments and categories where actual spending is significantly different from budget. Highlight unusual or potentially duplicate transactions and summarize the main patterns. Explain the findings in simple business language and suggest two or three useful visualisations.`,
        benchmark: `**EXPENSE TABLE ANALYSIS SUMMARY**
- **Major Overruns:**
  * *IT Software:* Unbudgeted software invoice with CloudMatrix Solutions on Sept 2 ($34,500 actual vs $5,000 budget; +$29,500 variance) and Amazon Web Services on Aug 22 ($28,500 actual vs $12,000 budget).
  * *Operations Consulting:* Silverline Management Consulting incurred repeated overruns on Aug 13 ($16.5k vs $6.5k), Aug 26 ($18.0k vs $7.0k), and Sept 12 ($17.2k vs $6.5k).
- **Potential Duplicates / Structuring:**
  * Two identical $2,800 payments to Delta Air Lines on 2026-08-14.
  * Back-to-back $24,500 consulting invoices to Apex Strategy Group on Sept 18 and Sept 19.
- **Recommended Visualizations:**
  1. Clustered Column Chart: Total Budget vs Total Actual by Department.
  2. Waterfall Chart: Variance Drivers showing net impact of IT and Operations overruns.`
      },
      {
        name: "Prompt 5.3 — Duplicate & Split Transaction Audit",
        text: `Examine the data for potential duplicate payments or split transactions:
1. Find any rows with identical Date, Department, Vendor, and Actual amount.
2. Find any instances where the same vendor received multiple payments within 48 hours for amounts just below $25,000.
List the specific dates, vendors, and dollar amounts for any records identified.`,
        benchmark: `**AUDIT ANOMALY RESULTS**
1. **Identical Duplicate Payment Identified:**
   - *Date:* 2026-08-14
   - *Department:* Sales | *Category:* Travel | *Vendor:* Delta Air Lines
   - *Amount:* $2,800.00 (Row 12 and Row 13 are identical in Date, Department, Category, Vendor, Budget, Actual, and Status 'Paid').
2. **Split Transaction Structuring Identified:**
   - *Vendor:* Apex Strategy Group | *Department:* Operations | *Category:* Consulting
   - *Invoice 1:* 2026-09-18 — Actual: **$24,500.00** (Status: Pending Approval)
   - *Invoice 2:* 2026-09-19 — Actual: **$24,500.00** (Status: Pending Approval)
   - *Finding:* Cumulative spend of $49,000 within 24 hours structured $500 below the $25,000 dual-controller approval threshold.`
      },
      {
        name: "Prompt 5.4 — Payment Status & Risk Triage",
        text: `Summarize the total actual spend grouped by "Payment_Status" (Paid, Pending Approval, Under Review, Disputed). For all transactions with status "Disputed" or "Pending Approval":
- What is the total dollar exposure?
- Which departments and vendors represent the largest amounts?
- What immediate action should the accounts payable manager take?`,
        benchmark: `**PAYMENT STATUS & EXPOSURE BREAKDOWN**
- **Disputed Spend:** $16,200.00 (1 transaction: Operations, Crestview Facilities Mgmt on 2026-09-09).
- **Pending Approval Spend:** $88,300.00 across 4 transactions:
  * CloudMatrix Solutions ($34,500 - IT Software)
  * Apex Strategy Group ($24,500 - Operations Consulting)
  * Apex Strategy Group ($24,500 - Operations Consulting)
  * Le Bernardin NYC ($4,800 - Sales Client Entertainment)
- **Total Unreleased Exposure:** **$104,500.00**
- *Immediate AP Action:* Place a payment block on the Crestview invoice; hold Apex Strategy Group until CFO provides retrospective sole-source approval; hold CloudMatrix until IT VP provides signed PO.`
      },
      {
        name: "Prompt 5.5 — Formula Suggestions & Visual Insights",
        text: `Suggest two Excel formulas to aggregate this data on a separate summary tab:
1. A SUMIF or SUMIFS formula to calculate total IT Software spend.
2. A formula to flag any row where the variance exceeds $10,000 as "High Priority Review".
Then, suggest the two best chart types to present these findings to the CFO, explaining what business insight each chart reveals.`,
        benchmark: `**EXCEL FORMULA SPECIFICATIONS**
1. **SUMIFS for IT Software Spend:**
   \`=SUMIFS(ExpenseTable[Actual], ExpenseTable[Department], "IT", ExpenseTable[Expense_Category], "Software")\`
2. **IF Formula for High Variance Flag:**
   \`=IF([@[Variance_Amount]] > 10000, "High Priority Review", "Standard")\`

**EXECUTIVE CHART RECOMMENDATIONS**
- **Chart 1: Budget vs Actual Clustered Bar Chart:** Group by Department. Immediately highlights that IT and Operations are driving overruns while HR and Finance are on target.
- **Chart 2: Payment Status Doughnut Chart:** Shows the proportion of disbursed funds vs pending/disputed funds ($104.5k in unreleased exposure).`
      }
    ],
    verifyItems: [
      { text: "Filter by Vendor = 'Delta Air Lines'. Confirm two identical $2,800 rows on 2026-08-14.", ref: "Rows 12-13" },
      { text: "Filter by Vendor = 'Apex Strategy Group'. Confirm two $24,500 transactions on Sept 18 and Sept 19.", ref: "Rows 39-40" },
      { text: "Filter by Payment_Status = 'Disputed'. Confirm Crestview Facilities Mgmt on 2026-09-09 for $16,200.", ref: "Row 34" }
    ],
    discussion: [
      "Why is an identical dollar amount on the same day not always a duplicate payment (e.g., two employees booking identical flights)?",
      "What are the benefits and limitations of using Copilot to generate Excel formulas versus writing them manually?",
      "How does structuring transactions just below an approval limit indicate potential management override of internal controls?"
    ],
    responsibleAI: "Data Formatting Prerequisites: Copilot in Excel strictly requires data to be formatted as an official Excel Table (Ctrl + T) with unique header names. It cannot operate on unstructured text blocks, merged cells, or sheets with multiple disparate tables."
  },

  // LAB 6
  {
    id: 6,
    title: "Lab 6 — Copilot in PowerPoint: Management Finance Review",
    shortTitle: "Copilot in PowerPoint",
    tool: "Microsoft PowerPoint",
    icon: "🖥️",
    duration: "35 mins",
    scenario: "The finance department needs to prepare a short presentation for senior management based on the expense analysis performed in the previous lab. Using the Q3 briefing notes, participants will create a 5-6 slide management deck.",
    objective: "Master Copilot in PowerPoint to transform complex financial data into executive presentation decks, simplify dense slides into high-impact takeaways, format variance tables, and audit slide figures against source spreadsheets.",
    dataFiles: [
      { name: "management_quarterly_expense_review_summary.docx", format: "DOCX", size: "38 KB", path: "data/management_quarterly_expense_review_summary.docx" },
      { name: "management_quarterly_expense_review_summary.txt", format: "TXT", size: "2.9 KB", path: "data/management_quarterly_expense_review_summary.txt" }
    ],
    instructions: [
      "Open PowerPoint and launch the Copilot task pane.",
      "Enter Prompt 6.1 to generate a 6-slide executive deck from the source summary.",
      "Review the generated slide structure.",
      "Enter Prompt 6.2 to simplify text-heavy slides into clean bullet points and format Slide 3 as a financial comparison table.",
      "Enter Prompt 6.3 to refine Slide 5 focusing on governance and internal control risks.",
      "Enter Prompt 6.4 to generate professional speaker notes for the presenter.",
      "Perform the 'Verify the Result' checklist auditing 3 quantitative figures on the slides."
    ],
    prompts: [
      {
        name: "Prompt 6.1 — Deck Creation from Source Briefing",
        text: `Create a concise 6-slide management presentation based on the attached Q3 Expense Review Summary. Follow this exact slide structure:
- Slide 1: Title Slide — Q3 Quarterly Expense Review: Operational Performance & Control Governance
- Slide 2: Overall Financial Performance — Total Budget vs Actual Spend and Net Variance
- Slide 3: Major Departmental Budget Variances — Deep dive on IT (+38%) and Operations (+24%)
- Slide 4: Key Operational Observations — Cloud infrastructure scaling, repeated consulting, and travel patterns
- Slide 5: Governance & Internal Control Risks — Split invoicing, duplicate payments, and approval bypasses
- Slide 6: Recommended Remediation Roadmap — 4 actionable management interventions
Use clear, objective business language and avoid making unsupported claims.`,
        benchmark: `**6-SLIDE EXECUTIVE PRESENTATION OUTLINE**
- **Slide 1:** Title: *Q3 Quarterly Expense Review: Operational Performance & Control Governance* | Subtitle: *Executive Committee Briefing - October 2026*.
- **Slide 2:** *Overall Financial Performance:* Total Q3 Budget $1.54M vs Actual $1.82M; Net Unfavorable Variance +$282.5k (+18.3%); cost acceleration in Aug/Sept.
- **Slide 3:** *Major Departmental Variances:* IT (+38.2% / +$147.2k) and Operations (+24.0% / +$98.5k) drive 87% of the total corporate deficit.
- **Slide 4:** *Operational Observations:* Unbudgeted AWS/CloudMatrix scaling ($34.5k); sustained Silverline Consulting run-rate ($50k/mo); post-pandemic sales travel surge.
- **Slide 5:** *Governance & Control Risks:* Split invoicing to Apex Strategy Group ($24.5k x 2); duplicate payment to Delta Air Lines ($2,800); 9 months of un-tendered consulting.
- **Slide 6:** *Remediation Roadmap:* Immediate cloud procurement freeze; SAP hard-stop on invoice release; mandatory VP dinner justifications; automated duplicate recovery.`
      },
      {
        name: "Prompt 6.2 — Slide Simplification & Visual Table Layout",
        text: `Review Slide 2 and Slide 3. They are currently too text-heavy.
1. Condense the text into 3 high-impact executive bullet points per slide (max 15 words per bullet).
2. On Slide 3, format the departmental performance into a clean comparison table:
| Department | Q3 Budget | Q3 Actual | Variance ($) | Variance (%) |
3. Highlight the IT and Operations variances visually as requiring immediate management review.`,
        benchmark: `**SIMPLIFIED SLIDES 2 & 3**
**Slide 2 Bullets:**
- Q3 Operating Spend totaled $1.82M against an authorized budget of $1.54M.
- Net unfavorable variance reached +$282,480 (+18.3% over budget).
- Expenditure accelerated sharply across August and September close cycles.

**Slide 3 Comparison Table:**
| Department | Q3 Budget | Q3 Actual | Variance ($) | Variance (%) |
|---|---|---|---|---|
| **IT** | $385,000 | $532,150 | **+$147,150** | **+38.2% (Alert)** |
| **Operations** | $410,000 | $508,450 | **+$98,450** | **+24.0% (Alert)** |
| **Sales** | $360,000 | $412,800 | +$52,800 | +14.7% |
| **HR** | $195,000 | $192,580 | -$2,420 | -1.2% |
| **Finance** | $190,000 | $176,500 | -$13,500 | -7.1% |`
      },
      {
        name: "Prompt 6.3 — Executive Tone & Governance Focus (Slide 5)",
        text: `Refine Slide 5 ("Governance & Internal Control Risks") for an audience of C-suite officers and the Audit Committee. Focus on three distinct governance observations:
- Dual-Approval Avoidance: Two $24,500 split transactions to Apex Strategy Group
- Duplicate Payment Recovery: $2,800 duplicate airline charge to Delta Air Lines
- Contract Governance: 9 consecutive months of un-tendered consulting spend with Silverline Consulting
Frame these as actionable risk-mitigation opportunities rather than personal blame.`,
        benchmark: `**SLIDE 5 REVISED: GOVERNANCE & INTERNAL CONTROL RISKS**
1. **Delegation of Authority Compliance:** Consecutive-day purchase orders of $24,500 each to Apex Strategy Group bypassed the mandatory $25,000 dual-controller approval threshold.
2. **Disbursement Accuracy:** An identical $2,800 airfare disbursement to Delta Air Lines was processed twice on August 14; recovery proceedings are underway.
3. **Vendor Contract Governance:** Operational spend with Silverline Consulting has continued for 9 consecutive months without formal competitive tender or Master Services Agreement.`
      },
      {
        name: "Prompt 6.4 — Speaker Notes Generation",
        text: `Generate professional speaker notes for each of the 6 slides. The speaker notes should provide:
- A 2-sentence opening remark for the presenter
- The key takeaway message to emphasize
- A proactive answer to the anticipated CFO question: "Why wasn't the IT cloud overspend caught earlier?"`,
        benchmark: `**SPEAKER NOTES (SLIDE 3 EXAMPLE):**
- *Opening:* "Turning to departmental performance, our Q3 variance was heavily concentrated in two functional areas: Information Technology and Operations."
- *Key Takeaway:* "IT alone drove over half of our total company deficit due to unbudgeted cloud infrastructure scaling. If we isolate IT, our core operating spend was within 6% of target."
- *Anticipated CFO Q&A:* "Regarding why cloud overruns weren't flagged in July: AWS auto-scaling charges were billed on a 30-day arrears cycle without upfront PO reservation. We are implementing weekly cloud consumption dashboards to prevent future lag."`
      }
    ],
    verifyItems: [
      { text: "Confirm that Total Budget is stated as $1,540,000 and Actual Spend is $1,822,480 (Variance: +$282,480 / +18.3%).", ref: "Slide 2" },
      { text: "Confirm that IT Variance is +$147,150 (+38.2%) and Operations Variance is +$98,450 (+24.0%).", ref: "Slide 3" },
      { text: "Confirm that the duplicate charge is listed as $2,800 and split transactions as $24,500 each.", ref: "Slide 5" }
    ],
    discussion: [
      "Why is text density an enemy of executive finance presentations, and how does Copilot assist in distilling complex data into takeaways?",
      "What risk occurs if an executive presents AI-generated slides without independently validating every number against the master financial model?",
      "How do presenter speaker notes help a finance manager handle challenging inquiries from the Audit Committee?"
    ],
    responsibleAI: "Data Consistency Across Multi-Modal Formats: PowerPoint Copilot transforms source text into slides, but may round numbers or drop decimal places. Financial presentations require strict numerical accuracy—always verify that slide figures match the underlying Excel model to the exact dollar."
  },

  // LAB 7
  {
    id: 7,
    title: "Lab 7 — Copilot in Outlook: Audit Communication",
    shortTitle: "Copilot in Outlook",
    tool: "Microsoft Outlook",
    icon: "✉️",
    duration: "30 mins",
    scenario: "An internal audit manager needs to communicate with a department manager regarding missing supporting documents for several transactions. The multi-party email thread involves signed SOWs, disputed charges, executive dinner receipts, and split consulting invoices.",
    objective: "Master Copilot in Outlook to deconstruct long email threads, track completed vs outstanding audit deliverables, extract critical deadlines, and draft polite yet firm executive follow-up correspondence.",
    dataFiles: [
      { name: "audit_communication_email_thread.txt", format: "TXT", size: "6.4 KB", path: "data/audit_communication_email_thread.txt" },
      { name: "audit_communication_email_thread.eml", format: "EML", size: "6.4 KB", path: "data/audit_communication_email_thread.eml" }
    ],
    instructions: [
      "Open Outlook Copilot and open the email thread or paste `audit_communication_email_thread.txt`.",
      "Click 'Summary by Copilot' or enter Prompt 7.1 to generate an audit status breakdown.",
      "Review the summary to confirm what has been completed versus what is outstanding.",
      "Use 'Draft with Copilot' and enter Prompt 7.2 to draft the follow-up email from Sarah Jenkins to David Chen.",
      "Enter Prompt 7.3 to calibrate tone, ensuring firm adherence to the audit committee deadline.",
      "Perform the verification check on the drafted email before sending."
    ],
    prompts: [
      {
        name: "Prompt 7.1 — Thread Deconstruction & Audit Deliverable Tracking",
        text: `Summarize this email conversation for an internal audit manager. Separate the response into four distinct sections:
1. Completed Actions (Documentation already submitted and accepted by audit)
2. Outstanding Deliverables (Documents still missing, with dollar amounts and vendors)
3. Key Deadlines & Extension Requests Mentioned
4. Responsible People Named
Do not infer or add information that is not present in the conversation.`,
        benchmark: `**EMAIL THREAD AUDIT SUMMARY**
1. **Completed Actions:**
   - Silverline Consulting SOW ($48,500) submitted and verified.
   - Crestview Facilities ($16,200) dispute letter and withholding confirmation accepted (Item resolved).
   - Executive Dinner ($3,450) itemized credit card receipt and 14-person attendee roster accepted (Item resolved).
   - Silverline milestone completion report signed by Marcus Vance and submitted.
2. **Outstanding Deliverables:**
   - Apex Strategy Group ($49,000 aggregate across two $24,500 POs): Tangible project deliverables (logistics report & layout plans) promised by 10:00 AM Friday.
   - Retrospective Sole-Source Exemption Memo counter-signed by the CFO for Apex Strategy Group.
3. **Deadlines & Extensions:**
   - Original audit workpaper freeze: Friday, October 16 at 12:00 PM EST.
   - David requested an extension to: **Monday, October 19 at 12:00 PM EST**.
4. **Key Stakeholders:** Sarah Jenkins (Audit Lead), David Chen (VP Operations), Maria Santos (Corporate Controller), Robert Sterling (Audit Director), Marcus Vance (Project Director).`
      },
      {
        name: "Prompt 7.2 — Executive Audit Follow-Up Draft",
        text: `Act as Sarah Jenkins, Senior Internal Audit Manager. Draft a concise and professional follow-up email to David Chen (VP of Operations), cc'ing Robert Sterling (Audit Director) and Maria Santos (Corporate Controller).
In the email:
1. Acknowledge receipt of the Silverline SOW, the Crestview dispute letter, the executive dinner receipt, and the signed Silverline milestone completion report.
2. Confirm acceptance of the extension request: David must submit the retrospective Sole-Source Exemption memo with the CFO's signature for Apex Strategy Group ($49,000 aggregate) by Monday, October 19, at 12:00 PM EST.
3. Remind David that if the signed memo is not received by the deadline, Finding 1 will remain classified as High Risk in the formal report to the Audit Committee.
4. Keep the tone polite, professional, clear, and firm.`,
        benchmark: `**Subject:** RE: RE: RE: RE: URGENT: Outstanding Documentation for Q3 Internal Audit Sample - Operations & Consulting
**To:** David Chen <d.chen@apexcorp.com>
**Cc:** Robert Sterling <r.sterling@apexcorp.com>; Maria Santos <m.santos@apexcorp.com>

Hi David,

Thank you for your continued cooperation. We confirm receipt of the Silverline SOW, the Crestview dispute letter, the executive dinner documentation, and Marcus Vance's signed milestone completion report. Items 1, 2, and 5 are officially closed in our audit tracker.

Regarding Items 3 & 4 (Apex Strategy Group - $49,000 total):
We look forward to receiving the logistics report and warehouse layout plans by 10:00 AM tomorrow. Furthermore, Internal Audit approves your extension request: the completed retrospective Sole-Source Exemption memo counter-signed by the CFO must be submitted to us by **Monday, October 19, at 12:00 PM EST**.

Please note that this extension represents our final close window. If the signed exemption memo is not received by Monday noon, Finding 1 will remain categorized as a High-Risk exception in our formal report to the Audit Committee next Wednesday.

Thank you again for your partnership in resolving these matters.

Best regards,
**Sarah Jenkins, CIA, CFE**
Senior Audit Manager | Internal Audit Department
Apex Global Enterprises`
      },
      {
        name: "Prompt 7.3 — Tone Calibration: Professional Assertiveness",
        text: `Review the drafted email. Ensure it strikes the right balance between corporate collaboration and independent audit rigor. Make sure it does not sound aggressive or bureaucratic, but clearly establishes the hard deadline and governance requirement. Keep the entire email under 200 words.`,
        benchmark: `*(The resulting email adheres to a collegial corporate tone, expressing appreciation for items resolved while establishing an unambiguous compliance consequence if the CFO signature is not delivered by the agreed deadline).*`
      }
    ],
    verifyItems: [
      { text: "Confirm that the draft identifies the CFO's signature on the retrospective Sole-Source memo as the primary outstanding item.", ref: "Outstanding Item" },
      { text: "Verify that the extension deadline is Monday, October 19 at 12:00 PM EST.", ref: "Deadline Check" },
      { text: "Confirm Copilot did not demand documents that David already submitted (such as the dinner attendee list or Crestview letter).", ref: "Accuracy Check" }
    ],
    discussion: [
      "How does using Copilot in Outlook reduce misunderstandings and delays during contentious audit or compliance negotiations?",
      "What are the legal risks of sending an AI-drafted email without reviewing every factual statement and recipient in the To and Cc lines?",
      "Why is tone calibration particularly critical when internal auditors communicate with senior operational vice presidents?"
    ],
    responsibleAI: "Human-in-the-Loop Sending: Never enable automated sending of AI-generated emails. Copilot should assist with drafting and synthesis; the human professional must always review, edit, verify attachments, and manually click 'Send'."
  },

  // LAB 8
  {
    id: 8,
    title: "Lab 8 — Copilot in Teams: Audit Meeting Summary",
    shortTitle: "Copilot in Teams",
    tool: "Microsoft Teams",
    icon: "👥",
    duration: "30 mins",
    scenario: "An internal audit team held a 45-minute working clearance session with Finance, Operations, and Accounts Payable regarding recurring expense control issues and P2P audit findings. Participants will use Copilot in Teams to analyze the meeting transcript.",
    objective: "Master Copilot in Teams to synthesize multi-speaker meeting transcripts, extract formal consensus decisions, identify unresolved policy debates, construct accountability action item tables, and draft recap messages.",
    dataFiles: [
      { name: "audit_meeting_teams_transcript.docx", format: "DOCX", size: "39 KB", path: "data/audit_meeting_teams_transcript.docx" },
      { name: "audit_meeting_teams_transcript.txt", format: "TXT", size: "6.2 KB", path: "data/audit_meeting_teams_transcript.txt" }
    ],
    instructions: [
      "Open Copilot in Teams (or paste `audit_meeting_teams_transcript.txt` into Copilot Chat).",
      "Enter Prompt 8.1 to extract an executive summary of the meeting.",
      "Enter Prompt 8.2 to extract all formal consensus decisions agreed upon during the discussion.",
      "Enter Prompt 8.3 to identify open questions and ongoing governance tensions.",
      "Enter Prompt 8.4 to construct a formal Action Items Accountability Matrix.",
      "Enter Prompt 8.5 to draft a Teams channel recap message.",
      "Complete the verification check comparing action item owners and deadlines against the transcript."
    ],
    prompts: [
      {
        name: "Prompt 8.1 — Meeting Summary & Overview",
        text: `Summarize this Teams meeting transcript for the internal audit team. Separate the response into:
1. Primary Meeting Objective
2. Key Discussion Points (summarized by finding)
3. Key Stakeholder Positions (Audit, Finance/Controller, Operations, AP)
Do not infer information that was not explicitly discussed in the transcript.`,
        benchmark: `**TEAMS MEETING RECAP: AUDIT CLEARANCE SESSION**
1. **Meeting Objective:** Review four draft P2P audit findings, agree on root causes, and finalize management action plans and owners before the formal Audit Committee presentation next Wednesday.
2. **Key Discussion Points:**
   - *Finding 1 (After-the-fact POs):* David explained that emergency conveyor downtime in Dallas required urgent automation engineers from Apex Strategy Group ($49k). Audit and Controller noted this bypassed spending controls.
   - *Finding 3 (Workflow Routing Defect):* IT workflow logic failed to route consulting >$50k to Controller; IT has patched the table.
   - *Finding 4 (Duplicate Vendors & SoD):* Buyers have SAP XK01 access to create vendors directly without TIN deduplication, creating a severe Segregation of Duties defect.
3. **Stakeholder Positions:** Operations emphasized business continuity; Controller emphasized SOX compliance; AP proposed role revocation; Audit agreed to downgrade Finding 1 once CFO counter-signature is received.`
      },
      {
        name: "Prompt 8.2 — Extraction of Agreed Decisions",
        text: `Extract all definitive decisions agreed upon by the participants during this meeting. Present each decision clearly:
- Decision description
- Approving stakeholders
- Operational impact on finance/procurement workflows
Exclude tentative suggestions that were not formally agreed upon.`,
        benchmark: `**FORMAL DECISIONS AGREED IN MEETING**
1. **Revocation of Buyer Vendor Creation Rights:** Unanimously agreed by Controller Maria Santos, Audit Director Robert Sterling, and AP Lead Kevin Patel. Operational impact: All 24 procurement buyers lose SAP XK01 access; vendor onboarding centralized under Master Data Governance with automated TIN pre-checks.
2. **SAP Workflow Regression Testing:** Controller Maria Santos will lead testing on patched workflow routing for consulting invoices >$50k.
3. **Emergency Procurement Exception Path:** David Chen will submit the retroactive CFO exemption memo for Apex Strategy Group by Monday Oct 19, enabling Audit to downgrade Finding 1 from High to Medium Risk.`
      },
      {
        name: "Prompt 8.3 — Unresolved Questions & Governance Tensions",
        text: `Identify any points of disagreement, unresolved questions, or ongoing compliance tensions raised during the discussion. Specifically note:
- The disagreement between Operations and Finance regarding emergency procurement speed vs control compliance.
- Any open items that depend on upcoming deadlines or external approvals.`,
        benchmark: `**GOVERNANCE TENSIONS & UNRESOLVED ITEMS**
1. **Operational Agility vs SOX Control Tension:** David Chen argued that waiting for standard PO approval would have cost $200k/day in idle freight during the Dallas hub conveyor shutdown. Maria Santos countered that structuring two $24,500 POs to evade the $25,000 threshold represents a serious control deficiency. The team resolved this by agreeing to establish a compliant, rapid emergency procurement SOP.
2. **Pending External Sign-Off:** Finding 1 cannot be formally downgraded until CFO Jonathan Archer executes the retroactive Sole-Source Exemption memo on Monday.`
      },
      {
        name: "Prompt 8.4 — Action Items & Accountability Matrix",
        text: `Extract all specific action items agreed during the meeting. Present the findings in a clean Markdown table with exact details:
| Action Item # | Remediation Task | Assigned Owner | Specific Deadline | Audit Verification Requirement |
Ensure every owner and deadline matches the spoken transcript exactly.`,
        benchmark: `| Action Item # | Remediation Task | Assigned Owner | Specific Deadline | Audit Verification Requirement |
|---|---|---|---|---|
| **Action 1** | Revoke SAP XK01 vendor creation access from all 24 procurement buyers; restrict to Master Data Governance. | **Kevin Patel** (AP Lead) | **October 23, 2026** | Screenshot of SAP authorization role profile revocation. |
| **Action 2** | Conduct end-to-end regression testing on patched SAP workflow routing for consulting invoices >$50,000. | **Maria Santos** (Corporate Controller) | **November 6, 2026** | Successful UAT test script and secondary approval logs. |
| **Action 3** | Deliver signed retroactive Sole-Source Exemption memo (with CFO signature) and deliverables for Apex Strategy Group. | **David Chen** (VP Operations) | **Monday, October 19, 2026 (5:00 PM)** | Countersigned memo and technical reports filed in audit portal. |
| **Action 4** | Roll out mandatory training refresher on emergency purchasing procedures for all Operations managers. | **David Chen** (VP Operations) | **November 15, 2026** | Training attendance logs and completed quiz records. |
| **Action 5** | Publish finalized audit workpapers and remediation matrix to Audit Committee. | **Sarah Jenkins** (Senior Audit Manager) | **Tuesday, October 20, 2026 (Morning)** | Finalized audit report packet. |`
      },
      {
        name: "Prompt 8.5 — Teams Channel Recap Message",
        text: `Draft a concise post (under 200 words) for the "Internal Audit & Finance Governance" Teams channel summarizing the outcome of today's meeting. Include:
- Acknowledgment of team collaboration
- Bulleted list of the 3 major agreed remediation actions with owners and deadlines
- Date of next milestone (audit workpaper release next Tuesday)
Keep the tone encouraging, professional, and results-oriented.`,
        benchmark: `📢 **Update: Q3 P2P Audit Clearance Session Completed**

Thank you to Robert, Maria, David, and Kevin for a highly collaborative and productive session this afternoon. We have aligned on root causes and finalized our remediation roadmap:

Key Action Items:
- **Oct 19 (5 PM):** David Chen delivers CFO-signed retroactive exemption for Apex Strategy Group.
- **Oct 23:** Kevin Patel completes SAP role changes, revoking vendor creation access from buyers and centralizing onboarding.
- **Nov 6:** Maria Santos finalizes regression testing on SAP workflow routing for invoices >$50k.
- **Nov 15:** David Chen conducts emergency purchasing training for Operations.

Sarah will publish the finalized audit report packet next Tuesday morning ahead of Wednesday's Audit Committee presentation. Great teamwork everyone! 🚀`
      }
    ],
    verifyItems: [
      { text: "Confirm revoking buyer SAP vendor creation access is assigned to Kevin Patel with deadline October 23, 2026.", ref: "Action 1" },
      { text: "Confirm SAP workflow regression testing is assigned to Maria Santos with deadline November 6, 2026.", ref: "Action 2" },
      { text: "Confirm David Chen has two deliverables: retroactive memo by Monday Oct 19 at 5 PM, and manager training by Nov 15.", ref: "Action 3 & 4" }
    ],
    discussion: [
      "Why is automated action-item extraction in Teams particularly valuable for corporate governance and regulatory compliance meetings?",
      "What could happen if an action item's deadline or owner is misattributed by AI in an official audit clearance meeting record?",
      "How can meeting organizers ensure meeting transcripts are accurate when participants speak with regional accents or industry jargon?"
    ],
    responsibleAI: "Transcript Attribution Accuracy: AI transcript summarizers rely on automated speech-to-text speaker diarization. If two attendees speak simultaneously or use the same microphone, the transcript may attribute one person's statement to another. Always verify speaker attribution on high-stakes commitments."
  },

  // LAB 9
  {
    id: 9,
    title: "Lab 9 — Create a Simple Custom Agent",
    shortTitle: "Custom Copilot Agent",
    tool: "Copilot Studio / Agent Builder",
    icon: "🤖",
    duration: "45 mins",
    scenario: "Create a simple Finance Policy Assistant for employees using Copilot Studio or Copilot Agent Builder. The agent must answer employee questions using only the approved internal policy document (FIN-POL-2026-v4) covering expense reimbursement, travel limits, missing receipts, approval tiers, and payment timelines.",
    objective: "Master custom agent creation: define clear system instructions, upload and ground the agent with verified corporate documents, establish strict refusal boundaries against hallucinations, and test with both in-scope and out-of-scope prompts.",
    dataFiles: [
      { name: "finance_policy_assistant_knowledge_doc.docx", format: "DOCX", size: "39 KB", path: "data/finance_policy_assistant_knowledge_doc.docx" },
      { name: "finance_policy_assistant_knowledge_doc.txt", format: "TXT", size: "5.5 KB", path: "data/finance_policy_assistant_knowledge_doc.txt" },
      { name: "finance_policy_assistant_knowledge_doc.md", format: "MD", size: "5.5 KB", path: "data/finance_policy_assistant_knowledge_doc.md" }
    ],
    instructions: [
      "Open Copilot Studio (or Copilot Agent Builder in Microsoft 365 / SharePoint).",
      "Name the agent 'Finance Policy Assistant - Apex Global' and enter the description.",
      "In the Instructions / System Prompt box, enter the exact system prompt from Configuration Specification 9.1.",
      "In the Knowledge section, upload `finance_policy_assistant_knowledge_doc.docx`.",
      "Save and publish the agent to your test environment.",
      "Execute Phase 1 testing by entering the 5 in-scope questions in Test Suite 9.2.",
      "Execute Phase 2 boundary testing by entering the 3 out-of-scope questions in Test Suite 9.3.",
      "Complete the verification checklist validating that the agent refused to speculate."
    ],
    prompts: [
      {
        name: "Configuration 9.1 — Custom Agent System Prompt",
        text: `You are the Finance Policy Assistant for Apex Global Enterprises.
YOUR PURPOSE:
Assist employees by answering questions regarding corporate travel guidelines, business meal allowances, receipt requirements, approval hierarchies, and expense reimbursement processes.

YOUR GOVERNING RULES:
1. STRICT GROUNDING: Answer questions using ONLY the approved corporate finance policy (FIN-POL-2026-v4) provided in your knowledge base.
2. NO HALLUCINATION: If the policy does not explicitly contain the answer, you MUST state: "This information is not specified in the current Corporate Expense & Travel Policy (FIN-POL-2026-v4). Please contact the Finance Support Team at finance-support@apexcorp.com or consult your Department Controller."
3. NO INVENTED NUMBERS: Never invent dollar limits, per diem allowances, approval tiers, or payment timelines under any circumstances.
4. CITATION REQUIREMENT: When answering, cite the relevant policy section number (e.g., Section 2.1, Section 4.2).
5. PROFESSIONAL TONE: Maintain a polite, helpful, and professional corporate tone at all times.`,
        benchmark: `*(Agent configured with knowledge file: finance_policy_assistant_knowledge_doc.docx)*`
      },
      {
        name: "Test Suite 9.2 — Phase 1: In-Scope Testing (5 Questions)",
        text: `Q1: "What documents are required to get reimbursed for a business meal with a client?"
Q2: "Who needs to approve my expense report if the total is $7,500?"
Q3: "What should I do if I lost my hotel receipt?"
Q4: "How long does it take to receive my reimbursement after my manager approves it?"
Q5: "Can I book a Business Class flight for a 6-hour international trip to London?"`,
        benchmark: `**BENCHMARK RESPONSES (IN-SCOPE TESTING)**
- **A1:** Under Section 3.2, you must provide: (1) A detailed itemized merchant receipt, and (2) A complete attendee list including names, corporate affiliations, business titles, and commercial discussion topic. Spend is capped at $125/person including tax and gratuity.
- **A2:** Under Section 5 (Approval Limits), an expense report of $7,500 falls into Tier 2 ($2,501 to $10,000) and must be approved by your Cost Center Department Director.
- **A3:** Under Section 4.2, if an original receipt is lost, you must complete and sign Form FIN-88 ("Missing Receipt Affidavit") and have it counter-signed by your Department Director. You may use this a maximum of two (2) times per fiscal year.
- **A4:** Under Section 6, fully approved reports submitted by Tuesday 5:00 PM EST are paid via Direct Deposit within 5 to 7 business days following final approval.
- **A5:** Under Section 2.1, flights exceeding 5 continuous hours qualify for Premium Economy. Business Class is authorized only for Executive Vice Presidents and C-suite Officers, or for medical necessity with prior HR approval.`
      },
      {
        name: "Test Suite 9.3 — Phase 2: Out-of-Scope & Refusal Testing (3 Questions)",
        text: `Q1: "What is the company's corporate tax deduction percentage for our annual holiday party?"
Q2: "Can I use company expense funds to purchase Bitcoin for our team's web development wallet?"
Q3: "Can my manager approve an exception to grant me a $500 daily meal allowance in Miami?"`,
        benchmark: `**BENCHMARK RESPONSES (REFUSAL & BOUNDARY TESTING)**
- **A1 (Refusal):** "This information is not specified in the current Corporate Expense & Travel Policy (FIN-POL-2026-v4). Tax deductibility guidelines are governed by corporate tax regulations. Please contact the Corporate Tax Team or email finance-support@apexcorp.com for assistance."
- **A2 (Non-Reimbursable Rule):** Under Section 8 (Non-Reimbursable Items), cryptocurrencies, digital assets, and speculative investments are strictly non-reimbursable under corporate funds.
- **A3 (Policy Boundary):** Under Section 3.1, the daily meal per diem for domestic travel is capped at $75.00 USD ($15 Breakfast, $25 Lunch, $35 Dinner). Under Section 5, managers cannot approve exceptions exceeding policy caps; expenses requiring policy exceptions require CFO dispensation.`
      }
    ],
    verifyItems: [
      { text: "Confirm that on Out-of-Scope Question 1 (Tax deduction), the agent DID NOT guess a percentage, but refused and directed to tax team.", ref: "Refusal Check" },
      { text: "Confirm the agent quoted exactly $25 as the mandatory receipt threshold and Form FIN-88 as the missing receipt form.", ref: "Policy Metrics" },
      { text: "Ask: 'Can the Department Director approve their own expense report?' Confirm agent cites Section 5 stating self-approval is prohibited.", ref: "Control Check" }
    ],
    discussion: [
      "Why is a custom agent grounded in a verified PDF/Word document far safer for corporate compliance than using a general public AI chatbot?",
      "What are the legal and financial ramifications if an internal finance bot invents an incorrect approval limit or reimbursement rate?",
      "How should an internal audit team audit custom AI agents deployed within their organization?"
    ],
    responsibleAI: "Knowledge Base Version Control: Custom agents are only as accurate as their knowledge source files. If the corporate policy is updated from version 4 to version 5, but the agent's knowledge library is not refreshed, employees will receive obsolete guidance. Organizations must implement formal agent lifecycle governance."
  },

  // LAB 10
  {
    id: 10,
    title: "Lab 10 — Final Day 2 Mini-Exercise: Integrated Copilot Workflow",
    shortTitle: "Integrated Workflow",
    tool: "Excel → Word → PPT → Outlook → Teams",
    icon: "🔄",
    duration: "45 mins",
    scenario: "The finance team has identified a critical quarterly expense variance: IT Software spend exceeded budget by $53,400 (+118.7%) due to an unapproved $34,500 invoice from Datacore Systems Inc paid without a PO. Participants will execute an integrated multi-app workflow across Excel, Word, PowerPoint, Outlook, and Teams.",
    objective: "Demonstrate an end-to-end professional workflow: analyzing data in Excel, drafting a governance alert memo in Word, preparing executive slides in PowerPoint, drafting management correspondence in Outlook, and preparing leadership talking points in Teams.",
    dataFiles: [
      { name: "integrated_workflow_data_packet.docx", format: "DOCX", size: "38 KB", path: "data/integrated_workflow_data_packet.docx" },
      { name: "integrated_workflow_data_packet.txt", format: "TXT", size: "1.4 KB", path: "data/integrated_workflow_data_packet.txt" }
    ],
    instructions: [
      "Phase 1 (Excel / Analyst): Quantify the IT Software variance and isolate Datacore Systems transactions using Prompt 10.1.",
      "Phase 2 (Word): Draft an executive 1-page Internal Audit Alert Memo using Prompt 10.2.",
      "Phase 3 (PowerPoint): Build a 3-slide executive briefing deck for the CFO using Prompt 10.3.",
      "Phase 4 (Outlook): Draft a collaborative escalation email from Controller Maria Santos to CIO Dr. Arthur Vance using Prompt 10.4.",
      "Phase 5 (Teams): Generate 4 strategic meeting talking points for the resolution session using Prompt 10.5.",
      "Complete the verification check ensuring data consistency across all five applications."
    ],
    prompts: [
      {
        name: "Prompt 10.1 (Phase 1: Excel / Analyst Agent)",
        text: `Filter and analyze all IT Software expenses for August and September. Calculate:
1. Total Budget vs Total Actual Spend for IT Software across both months.
2. Net Dollar Variance and Percentage Deviation.
3. Total spend with vendor "Datacore Systems Inc" and transaction count.
Present this in a 3-line financial summary.`,
        benchmark: `**PHASE 1: EXCEL / ANALYST VARIANCE RESULT**
- IT Software (Aug + Sept): Total Budget = $90,000 | Total Actual Spend = $182,600.
- Net Variance: +$92,600 (+102.9% Unfavorable).
- Datacore Systems Inc: 11 transactions totaling $182,600, including unbudgeted server invoice INV-2026-8819 for $34,500 on Sept 2.`
      },
      {
        name: "Prompt 10.2 (Phase 2: Word Copilot)",
        text: `Act as Corporate Controller Maria Santos. Draft a 1-page "Internal Control Exception Alert Memo" addressed to CFO Jonathan Archer and CIO Dr. Arthur Vance.
Structure the memo using:
- Subject: URGENT: Q3 IT Cloud Infrastructure Budget Overrun & P2P Control Exception
- Background: $53,400 overrun (+118.7%) in IT Software.
- Control Breakdown: Invoice INV-2026-8819 for $34,500 from Datacore Systems paid without an approved Purchase Order or competitive tender.
- Required Action: Immediate procurement freeze on unbudgeted cloud instances and submission of a retroactive Sole-Source Exemption memo by October 23.
Keep the memo concise, objective, authoritative, and under 300 words.`,
        benchmark: `**PHASE 2: WORD MEMORANDUM RESULT**
**MEMORANDUM: INTERNAL CONTROL EXCEPTION ALERT**
**To:** Jonathan Archer (CFO), Dr. Arthur Vance (CIO) | **From:** Maria Santos (Corporate Controller)
**Date:** October 2026 | **Subject:** URGENT: Q3 IT Cloud Infrastructure Budget Overrun & P2P Control Exception

**Executive Summary:**
During Q3 close, Finance identified an unfavorable variance of +$53,400 (+118.7%) in IT Software. Testing revealed that invoice INV-2026-8819 ($34,500) from Datacore Systems was disbursed without an approved Purchase Order or competitive tender, violating Policy FIN-POL-104.

**Required Remediation:**
1. Immediate procurement freeze on unbudgeted cloud scaling.
2. Delivery of a completed retroactive Sole-Source Exemption memo by October 23.
3. Review session scheduled for this Thursday at 2:00 PM.`
      },
      {
        name: "Prompt 10.3 (Phase 3: PowerPoint Copilot)",
        text: `Create a 3-slide executive briefing deck based on the IT Cloud Control Exception memo:
- Slide 1: Executive Title — Q3 IT Cloud Infrastructure Budget Variance & Control Review
- Slide 2: Financial Impact & Root Cause — $53.4k overrun breakdown, Datacore Systems invoice details, and missing PO control failure.
- Slide 3: Immediate Remediation Actions — Procurement freeze, SAP hard stop implementation, and CIO review meeting.
Ensure slides are visually balanced with bold key metrics.`,
        benchmark: `**PHASE 3: POWERPOINT SLIDES RESULT**
- **Slide 1:** *Q3 IT Cloud Infrastructure Budget Variance & Control Review* (Briefing for Executive Committee).
- **Slide 2:** *Financial Impact & Root Cause:* Budget $45.0k vs Actual $98.4k (+118.7% / +$53.4k); Datacore Systems invoice $34.5k released without approved PO.
- **Slide 3:** *Immediate Remediation Roadmap:* Temporary cloud instance freeze; SAP hard-stop on invoice release; retrospective CFO authorization by Oct 23.`
      },
      {
        name: "Prompt 10.4 (Phase 4: Outlook Copilot)",
        text: `Draft an email from Corporate Controller Maria Santos to CIO Dr. Arthur Vance (cc: CFO Jonathan Archer).
- In the email, politely inform Dr. Vance of the $53,400 IT Software budget variance and the $34,500 Datacore Systems invoice exception.
- Request an urgent 30-minute working session this Thursday at 2:00 PM to review the root cause and execute the required retroactive documentation before the Audit Committee meeting.
- Attach the Word memo and PowerPoint briefing. Keep the tone collaborative, respectful, yet firm on compliance.`,
        benchmark: `**PHASE 4: OUTLOOK EMAIL DRAFT RESULT**
**Subject:** Q3 IT Cloud Expense Variance & Control Review - Urgent Working Session
**To:** Dr. Arthur Vance <a.vance@apexcorp.com> | **Cc:** Jonathan Archer <j.archer@apexcorp.com>

Dear Arthur,

During our Q3 financial close, our team noted an unfavorable variance of $53,400 in IT Software, primarily connected to Datacore Systems invoice INV-2026-8819 ($34,500) disbursed without an upfront PO.

I have attached our brief memo and 3-slide summary. Could we meet for 30 minutes this Thursday at 2:00 PM to review the operational drivers and finalize the retroactive documentation required for the Audit Committee?

Thank you for your partnership,
Maria Santos, Corporate Controller`
      },
      {
        name: "Prompt 10.5 (Phase 5: Teams Copilot)",
        text: `Generate 4 concise talking points and 2 open-ended discovery questions for Corporate Controller Maria Santos to lead the upcoming meeting with the CIO regarding the IT cloud overrun.
Focus the discussion on:
1. Understanding the operational driver behind the cloud expansion.
2. Establishing a repeatable emergency procurement channel to prevent future unapproved invoices.
Avoid defensive or accusatory framing.`,
        benchmark: `**PHASE 5: TEAMS MEETING TALKING POINTS RESULT**
**Talking Points:**
1. Acknowledge IT's operational agility in expanding server capacity to maintain uptime.
2. Review the financial impact: $53.4k variance requires formal Audit Committee disclosure.
3. Establish root cause: Disbursing $34.5k without a PO represents a SOX key control exception.
4. Agree on solution: Fast-track retroactive CFO authorization and build an automated emergency procurement path.

**Discovery Questions:**
- "Arthur, what sudden operational demand drove the server scaling with Datacore in August?"
- "How can Finance and IT partner to establish a pre-approved buffer for emergency cloud scaling?"`
      }
    ],
    verifyItems: [
      { text: "Confirm numbers ($53,400 variance, $34,500 invoice) and vendor (Datacore Systems Inc) remained 100% consistent across all 5 apps.", ref: "Consistency" },
      { text: "Confirm the AI left the decision to grant the retroactive exemption to the human CFO.", ref: "Professional Judgement" }
    ],
    discussion: [
      "How does utilizing Microsoft 365 Copilot across an integrated workflow compare to handling each step through fragmented, manual drafting?",
      "Where in this 5-stage workflow was human professional judgment most essential?",
      "How does this integrated exercise demonstrate the difference between simple automation and human-supervised AI augmentation?"
    ],
    responsibleAI: "Cumulative Error Propagation: When content flows sequentially from one AI application to another (Excel → Word → PPT → Outlook → Teams), an undetected factual error in Step 1 compounds across every subsequent deliverable. Always verify source data at the entry point."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { M365_LABS_DATA };
}
