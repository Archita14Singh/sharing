# DAY 2 — MICROSOFT 365 COPILOT FOR EVERYDAY PROFESSIONAL WORK
## Hands-On Laboratory Manual: AI for Finance, Accounting, and Internal Audit

**Course:** AI for Finance and Audit (5-Day Masterclass)  
**Day 2 Theme:** Everyday Professional Productivity, AI Agents, and Assurance with Microsoft 365 Copilot  
**Audience:** Finance Managers, FP&A Analysts, Senior Accountants, Internal Auditors, Compliance & Risk Officers  
**Skill Level:** Beginner to Intermediate (Zero programming or technical AI background required)  
**Governing Standard:** IIA Standards, COSO Internal Control Framework, SOX 404, NIST AI RMF, Responsible AI Principles  

---

## Course & Environment Overview

Microsoft 365 Copilot is an AI-powered productivity engine designed to augment professional knowledge work across Microsoft Word, Excel, PowerPoint, Outlook, Teams, and specialized Copilot Agents (Researcher, Analyst, and Custom Copilot Studio Agents).

For finance, accounting, and internal audit professionals, Copilot serves as an **intelligent analytical and drafting assistant**—accelerating document synthesis, variance identification, control gap identification, presentation drafting, and audit correspondence.

### Critical Operating Principles for Finance & Audit Professionals
1. **Copilot is a Co-Pilot, Not the Pilot:** The professional retains ultimate fiduciary, accounting, and audit responsibility for all conclusions, workpapers, and reports.
2. **Mandatory Independent Verification:** Generative AI models can summarize, calculate, and format, but they can also misinterpret nuanced transaction conditions, omit subtle caveats, or calculate arithmetic incorrectly. Every quantitative figure, date, and policy interpretation must be cross-checked against source ledgers and underlying documentation.
3. **Data Privacy & Synthetic Data:** All labs in this curriculum utilize synthetic, fictionalized corporate data representing **Apex Global Enterprises**. Never upload un-redacted confidential financial records, proprietary client data, or personally identifiable information (PII) into public AI engines.
4. **Three-Tier Analytical Distinction:**
   * **AI Observation:** What the AI detected in the text or numbers (e.g., *"Vendor X spend increased by 118%"*).
   * **Human Interpretation:** What the observation means in business context (e.g., *"An unbudgeted cloud infrastructure migration occurred"*).
   * **Professional Judgement:** The audit or financial conclusion (e.g., *"A control failure occurred due to lack of upfront PO approval under Policy FIN-POL-104"*).

---

## Lab Architecture & Inventory

| Lab # | Module & Tool | Business Scenario | Core Professional Skill | Estimated Time |
|:---:|:---|:---|:---|:---:|
| **Lab 1** | **Microsoft 365 Copilot** | Quarterly Financial Review Procedure | Document synthesis, role & deadline extraction, onboarding translation | 35 mins |
| **Lab 2** | **Researcher Agent** | Expense Reimbursement Audit Planning | Systematic risk scoping, control benchmarking, prompt refinement | 40 mins |
| **Lab 3** | **Analyst Agent** | Monthly Operating Expense Anomaly Analysis | Natural language data querying, variance detection, trend exploration | 45 mins |
| **Lab 4** | **Copilot in Word** | Procure-to-Pay Audit Findings Report | Audit report structuring (5-part finding), risk matrix, tone calibration | 40 mins |
| **Lab 5** | **Copilot in Excel** | Operating Expense Spreadsheet Analysis | Formula generation, duplicate detection, variance triage, pivot suggestions | 45 mins |
| **Lab 6** | **Copilot in PowerPoint** | Executive Finance Review Presentation | Data-to-slide transformation, executive summarization, visual layout | 35 mins |
| **Lab 7** | **Copilot in Outlook** | Audit Exception Correspondence | Multi-party email thread synthesis, tracking deliverables, executive drafting | 30 mins |
| **Lab 8** | **Copilot in Teams** | Audit Clearance Meeting Intelligence | Meeting transcript deconstruction, action item assignment, audit recap | 30 mins |
| **Lab 9** | **Custom Agent Builder** | Finance Policy Assistant Agent | Knowledge grounding, boundary rules, policy Q&A, refusal testing | 45 mins |
| **Lab 10** | **Integrated Workflow** | End-to-End Expense Variance Investigation | Multi-app integration (Excel → Word → PPT → Outlook → Teams) | 45 mins |

---

## Lab 1 — Getting Started with Microsoft 365 Copilot

### Business Scenario
A newly onboarded Senior Financial Analyst has joined Apex Global Enterprises. Before participating in the upcoming fiscal quarter-end close, the employee must digest the company’s lengthy internal procedure document: **FIN-SOP-301: Quarterly Financial Review and Close Procedure**. The analyst needs to understand critical deadlines, key stakeholder responsibilities, mandatory approval thresholds, common historical errors, and when to escalate unresolved variances.

### Objective
Participants will learn how to use Microsoft 365 Copilot in Microsoft 365 Chat / Word to quickly summarize extensive corporate standard operating procedures, extract structured responsibility matrices, isolate high-risk compliance failure points, and reframe dense governance policies for junior staff training.

### Tools
- Microsoft 365 Copilot (Copilot Chat / Microsoft 365 Home / Word Copilot)

### Data/Files Required
- File: [`data/quarterly_financial_review_procedure.docx`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/quarterly_financial_review_procedure.docx) (or `.txt` / `.md` mirror in the same directory)
- Organization: Apex Global Enterprises | SOP FIN-SOP-301 Rev 3.2

### Step-by-Step Instructions
1. Open Microsoft 365 Copilot (either open `quarterly_financial_review_procedure.docx` in Word with Copilot, or open Copilot Chat at `copilot.microsoft.com` / Microsoft 365 App and attach or reference the document).
2. Enter **Prompt 1.1** to generate a comprehensive business summary of the procedure.
3. Review the summary to confirm coverage of revenue, expenses, and controls.
4. Enter **Prompt 1.2** to extract the specific operational roles and responsibilities across the review cycle.
5. Enter **Prompt 1.3** to construct a chronological table of deadlines and milestone gates.
6. Enter **Prompt 1.4** to identify common compliance pitfalls and mistakes finance staff make.
7. Enter **Prompt 1.5** to rewrite the key takeaways into an intuitive onboarding cheat-sheet for a newly hired accountant.
8. Complete the **Verify the Result** activity against the source document.

### Copilot Prompts

#### Prompt 1.1 — Executive Document Summary
```text
Act as a senior corporate financial controller. Summarize the attached "Quarterly Financial Review Procedure" (FIN-SOP-301) for executive leadership. Organize your summary into four concise sections:
1. Core Objective & Scope
2. Key Operational Review Protocols (Revenue & Expenses)
3. Governance & Approval Thresholds
4. Material Escalation Triggers
Keep the summary objective, clear, and focused on operational controls.
```

#### Prompt 1.2 — Stakeholder Responsibility Extraction
```text
From the "Quarterly Financial Review Procedure", extract a structured table listing all individual roles and their specific compliance responsibilities during the quarterly review. Include columns:
| Role / Job Title | Governance Stage | Specific Responsibilities | Approval Limit / Authority |
Do not infer responsibilities that are not explicitly stated in the document.
```

#### Prompt 1.3 — Chronological Milestone & Deadline Schedule
```text
Create a chronological timeline of all deadlines, milestone days, and cutoff windows mentioned in FIN-SOP-301, starting from General Ledger freeze to final executive reporting. For each milestone, specify:
- Milestone Day (e.g., Day +3, Day +5, etc.)
- Specific Task Due
- Responsible Party
- Impact if the deadline is missed
```

#### Prompt 1.4 — Compliance Pitfall & Risk Identification
```text
Based strictly on Section 8 ("Common Operational Issues & Pitfalls") and Section 7 of the document, identify the top 5 areas where finance and accounting employees are most vulnerable to making errors or bypassing controls. For each area, state:
1. The operational error
2. How the error impacts financial statements or SOX compliance
3. The preventative control mandated by the SOP
```

#### Prompt 1.5 — Onboarding Translation for New Employees
```text
Rewrite the core principles of this procedure into a friendly, plain-language "New Employee Quick Reference Guide" (under 300 words). Use bullet points, eliminate complex legalistic jargon, and clearly emphasize:
- What must be done by Day +5
- The golden rule regarding journal entry segregation of duties
- What to do if an unreconciled variance exceeds $50,000
```

### Expected Outcome
Copilot produces a structured, four-part summary; a clean four-column table mapping responsibilities (Senior Financial Analyst, Department Controller, VP of FP&A, Corporate Controller, CFO, Audit Committee); a chronological milestone schedule detailing Day +3, Day +5, Day +8, Day +11, and Day +15; and an accessible onboarding cheat-sheet.

### Verify the Result
* [ ] **Verify Approval Limits (Section 6):** Confirm whether Copilot correctly stated that Cost Center Senior Financial Analysts can only clear variances up to **$25,000**, while variances exceeding **$250,000** require presentation to the CFO and Audit Committee.
* [ ] **Verify Escalation Window (Section 9):** Check whether Copilot noted that potential fraudulent reporting or management override must be reported within **24 hours** to the Chief Audit Executive.
* [ ] **Check for Inferred Content:** Ensure Copilot did not invent software names (e.g., Oracle/SAP) unless mentioned in the text.

### Discussion Questions
1. How does using Copilot to summarize standard operating procedures improve compliance awareness compared to distributing raw 20-page manuals?
2. What are the legal or regulatory risks of relying entirely on an AI summary without validating specific delegation of authority dollar limits?
3. In what ways can prompt framing (e.g., "Act as a Senior Controller" vs "Explain to a new hire") change the utility of Copilot's response?

### Responsible AI Check
> [!IMPORTANT]
> **Source Grounding & Hallucination Mitigation:** Generative AI models are trained on general internet corpora where financial review timelines vary widely (e.g., 5-day closes vs 15-day closes). When prompting Copilot on internal policies, always instruct it to: *"Base your response strictly on the attached document and do not infer details not present."*

---

## Lab 2 — Researcher Agent for Finance/Audit Research

### Business Scenario
The Internal Audit team at Apex Global Enterprises is launching an audit of **Employee Travel, Entertainment, and Operational Expense Reimbursement Controls**. Corporate T&E expenditures grew by 18% year-to-date, and executive leadership has requested a thorough risk-based review. Before drafting the audit test program, the Senior Audit Manager wants the team to use the **Researcher Agent** in Microsoft 365 Copilot to conduct an evidence-backed survey of common fraud indicators, internal control benchmarks, and effective auditor interview inquiries.

### Objective
Participants will learn how to prompt Microsoft 365 Copilot’s Researcher Agent to execute structured audit scoping, benchmark internal controls against industry standards (COSO/IIA), distinguish between general best practices and verifiable client-specific facts, and iteratively refine prompts using the Context-Audience-Format-Scope (CAFS) framework.

### Tools
- Microsoft 365 Copilot (Researcher Agent / Copilot Chat with Web Grounding)

### Data/Files Required
- File: [`data/expense_reimbursement_audit_brief.docx`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/expense_reimbursement_audit_brief.docx) (or `.txt` mirror)
- Topic: Employee Expense Reimbursement Audit Scoping

### Step-by-Step Instructions
1. Access Microsoft 365 Copilot. If Researcher Agent is available as a dedicated side-agent in your tenant, select **Researcher**; otherwise, use Microsoft 365 Copilot Chat with web grounding enabled.
2. Enter **Prompt 2.1 (Baseline Research Prompt)** to generate the initial scoping matrix.
3. Review the output and identify any generic or overly vague recommendations.
4. Execute the **Prompt Refinement Exercise** using **Prompt 2.2**, which applies the CAFS (Context, Audience, Format, Scope) framework.
5. Enter **Prompt 2.3** to isolate specific fraud red flags and digital audit trail evidence.
6. Enter **Prompt 2.4** to synthesize the research into an executive briefing memorandum for the Chief Audit Executive (CAE).
7. Perform the **Verify the Result** activity to audit the AI's claims.

### Copilot Prompts

#### Prompt 2.1 — Baseline Research Prompt
```text
Act as a research assistant supporting an internal audit team. Research common risks and internal controls related to employee expense reimbursement. Focus on practical audit considerations. Organize the response into risks, possible controls, audit evidence and questions an auditor should ask. Clearly distinguish general guidance from facts that require verification. Keep the response suitable for an internal audit manager.
```

#### Prompt 2.2 — Refined Prompt (Adding Context, Audience, Format & Scope - CAFS)
```text
Act as a Senior Internal Audit Specialist certified in Financial Forensics (CFE/CIA).
CONTEXT: We are scoping an operational and compliance internal audit of employee travel, entertainment, and purchasing card expenses for a mid-sized multinational company ($8.4M annual spend, 12,400 claims, using SAP and Concur). Spend grew 18% YTD.
AUDIENCE: Internal Audit Director and Audit Committee.
SCOPE: Focus exclusively on:
1. Duplicate reimbursement schemes (corporate card vs personal out-of-pocket).
2. Structuring transactions below manager receipt/approval thresholds ($25 and $100 limits).
3. Personal luxury expenses mischaracterized as client business entertainment.
FORMAT: Present the findings in a structured Markdown table with columns:
| Specific Risk Scenario | Why It Matters (Financial & SOX Impact) | Benchmark Internal Control | Primary Audit Evidence to Sample | Targeted Inquiry Question for Management |
Ensure every recommendation is practical and non-theoretical.
```

#### Prompt 2.3 — Digital Evidence & Red Flag Analytics
```text
Based on the expense reimbursement research, generate a checklist of 6 specific computerized audit data analytics (CAATs) tests that an auditor can run on an expense transaction database (CSV/Excel). For each test, specify:
- Red Flag Indicator (e.g., duplicate invoice numbers, weekend dates, round numbers)
- Data Fields Required
- Analytical Logic or Query
- What the auditor must verify before concluding an anomaly is an actual exception
```

#### Prompt 2.4 — Audit Manager Executive Briefing
```text
Synthesize the research above into a 1-page executive audit planning memo (under 400 words) addressed to the Chief Audit Executive. Include:
- Audit Rationale & Risk Assessment
- Recommended High-Priority Audit Focus Areas (Top 3)
- Key Limitations: Explicitly remind the CAE of areas where generic industry guidance must be verified against Apex Global's specific Travel Policy (FIN-POL-202).
```

### Expected Outcome
The Researcher Agent generates a multi-dimensional audit framework covering duplicate claims, threshold split transactions, and fictitious entertainment. It outlines specific audit tests (e.g., matching Merchant Name + Amount + Date within a 3-day window; identifying transactions ending in $00 or just below $25/$50 limits) and drafts an executive memo emphasizing that industry benchmarks do not replace company policy.

### Verify the Result
* [ ] **Verify Generic vs Specific Claims:** Ensure the agent explicitly identified that per diem rates, receipt thresholds, and approval tiers are governed by *individual company policy* and cannot be asserted as universal legal requirements.
* [ ] **Check Question Quality:** Evaluate whether the proposed interview questions are open-ended and professional (e.g., *"Can you walk me through how the ERP handles concurrent claims on corporate cards?"*) rather than accusatory.
* [ ] **Data Fields Completeness:** Confirm that the suggested CAATs query lists tangible fields (Transaction Date, Employee ID, Vendor Name, Amount, Approval Timestamp).

### Discussion Questions
1. Why is it essential for an auditor to prompt Copilot to distinguish "general industry guidance" from "facts requiring verification"?
2. How did adding Context, Audience, Format, and Scope (CAFS) in Prompt 2.2 improve the output compared to the baseline prompt?
3. What could happen if an audit team used AI-generated benchmark controls to issue an audit finding without checking the client's actual internal policy?

### Responsible AI Check
> [!WARNING]
> **Definitive Legal & Accounting Advice Warning:** Microsoft 365 Copilot is an assistive research tool, not a certified legal counsel, external statutory auditor, or regulatory body. AI responses regarding tax deductibility of meals, IRS per diem allowances, or local labor laws must never be cited as definitive legal authority in audit workpapers.

---

## Lab 3 — Analyst Agent for Finance Data

### Business Scenario
The FP&A team at Apex Global Enterprises is conducting its Q3 operational expense close. The monthly departmental expense ledger contains 44 transaction records across July, August, and September for five key departments: Finance, HR, IT, Operations, and Sales. The Finance Director needs the **Analyst Agent** in Microsoft 365 Copilot to ingest the dataset, calculate budget vs actual variances, pinpoint abnormal spending surges, detect duplicate-looking patterns, and generate management questions without assuming that every anomaly is fraudulent.

### Objective
Participants will learn how to utilize Microsoft 365 Copilot’s Analyst Agent to conduct automated exploratory data analysis, calculate dollar and percentage variances across dimensions, detect operational anomalies, generate management commentary, and independently cross-verify AI-generated statistical observations against raw data.

### Tools
- Microsoft 365 Copilot (Analyst Agent / Copilot in Excel / Microsoft 365 Chat Data Analysis)

### Data/Files Required
- File: [`data/monthly_expense_analyst_dataset.csv`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/monthly_expense_analyst_dataset.csv) (44 rows, 7 columns)
- Schema: `Month`, `Department`, `Expense_Category`, `Budget`, `Actual_Spend`, `Vendor`, `Transaction_Count`

### Step-by-Step Instructions
1. Open Microsoft 365 Copilot Chat or Excel Copilot. Attach or open `monthly_expense_analyst_dataset.csv`.
2. Enter **Prompt 3.1** to request a high-level summary and schema validation of the dataset.
3. Enter **Prompt 3.2** to compute net departmental variances and identify the largest dollar overruns.
4. Enter **Prompt 3.3** to isolate abnormal spending patterns, transaction spikes, and duplicate-looking entries.
5. Enter **Prompt 3.4** to generate investigative inquiry questions for the Finance Manager to ask department heads.
6. Enter **Prompt 3.5** to produce an executive management commentary distinguishing neutral observations from speculative conclusions.
7. Perform the **Verify the Result** activity to manually validate Copilot's arithmetic.

### Copilot Prompts

#### Prompt 3.1 — Ingestion & Dataset Profile
```text
Analyze this monthly expense dataset from a finance management perspective. First, provide an overview of the dataset:
- Total number of records analyzed
- Time period covered (months)
- Operating departments included
- Total company budget vs total actual spend across all records
Summarize your findings in simple business language.
```

#### Prompt 3.2 — Departmental Variance Calculation
```text
Calculate the total Budget, total Actual Spend, Dollar Variance (Actual - Budget), and Percentage Variance for each Department across the entire quarter. Present the results in a sorted table from largest dollar overrun to largest dollar savings:
| Department | Total Budget | Total Actual Spend | Dollar Variance ($) | Variance (%) | Primary Over-Budget Category |
Identify which single department contributed the highest dollar variance to the company's overrun.
```

#### Prompt 3.3 — Pattern Discovery & Anomaly Detection
```text
Examine the dataset for unusual spending patterns and potential anomalies. Specifically investigate:
1. Significant category overspending: Identify any category exceeding its monthly budget by more than 50%.
2. Repeated high spending: Check if any department incurred high expenses with the same vendor across all 3 months.
3. Transaction volume anomalies: Find any record with an unusually high transaction count relative to its peers.
4. Identical / Duplicate-looking records: Check if any vendor, department, or spend amount appears identical across consecutive months.
List your findings clearly. State the observations objectively without assuming that an anomaly is fraudulent.
```

#### Prompt 3.4 — Finance Manager Inquiry Questions
```text
Based on the variances and patterns identified in the previous step, formulate 4 targeted, professional questions that a Finance Manager should ask the respective Department Heads during the quarterly budget review meeting. Frame the questions constructively to understand business drivers rather than placing blame.
```

#### Prompt 3.5 — Executive Management Commentary Memo
```text
Draft a concise executive commentary memo (under 250 words) summarizing the Q3 expense performance for the Chief Financial Officer. Clearly separate:
- Section A: Factual Financial Observations (verified numbers and trends)
- Section B: Management Action Items & Investigations Required
Do not include unsubstantiated speculation.
```

### Expected Outcome
Analyst Agent calculates total company budget (~$757,000) vs actual spend (~$914,000), highlighting an overall net unfavorable variance of ~$157,000. It correctly isolates:
1. **IT Software Surge:** August budget $45,000 vs actual $98,400 (+$53,400 / +118.7%) and September actual $84,200 with Datacore Systems.
2. **Operations Consulting Run-Rate:** Silverline Consulting billed ~$48.5k (July), ~$52.0k (August), and ~$49.0k (September) against a $20,000 monthly budget.
3. **HR Micro-Transaction Spike:** September Office Supplies on Amazon Business recorded 142 transactions totaling $18,400 (budget $4,000).
4. **Sales Travel Duplicate Pattern:** Identical actual spend of $24,800 across 16 transactions with Delta Air Lines in both July and August.

### Verify the Result
* [ ] **Manual Calculation Check 1 (IT Software August):** Open `monthly_expense_analyst_dataset.csv`. Find Row 24 (August, IT, Software). Verify that Budget = $45,000, Actual = $98,400. Calculate variance: $\$98,400 - \$45,000 = +\$53,400$. Check if Copilot’s math matches exactly.
* [ ] **Manual Calculation Check 2 (HR September Office Supplies):** Verify that September HR Office Supplies has Transaction_Count = 142 and Actual_Spend = $18,400. Calculate average per transaction: $\$18,400 / 142 = \$129.58$.
* [ ] **Check for Objective Tone:** Confirm that Copilot did not label Silverline Consulting or Datacore Systems as "fraudulent" or "illegal," but rather as "significant operational budget variances requiring management review."

### Discussion Questions
1. Why is it vital to prompt AI with: *"Do not assume that an unusual transaction is fraudulent. Clearly distinguish observations from conclusions"*?
2. If an analyst presents AI-generated percentage variances to the CFO without verifying the denominator, what risks are introduced?
3. How can a finance team distinguish between an operational business emergency (e.g., unexpected IT server replacement) and a budgetary control breakdown?

### Responsible AI Check
> [!NOTE]
> **Arithmetic Reliability in LLMs:** Large Language Models excel at syntactic structure and natural language reasoning, but can occasionally make rounding errors or misalign columns during multi-step math. Always perform independent calculator verification on the top two financial variances before publishing reports.

---

## Lab 4 — Copilot in Word: Audit Findings Report

### Business Scenario
The Internal Audit team at Apex Global Enterprises has concluded fieldwork for the **Procure-to-Pay (P2P) Cycle Audit**. The team tested $48.2M in disbursements and documented four core findings: after-the-fact purchase orders, invoices lacking goods receipt documentation, consulting disbursements exceeding approval thresholds, and duplicate vendor master records. The Audit Manager wants to use **Copilot in Microsoft Word** to structure these raw working paper findings into an executive-ready, professional internal audit report adhering to the Institute of Internal Auditors (IIA) 5-part finding structure.

### Objective
Participants will learn how to use Copilot in Word to convert rough audit observations into structured 5-part audit findings (Condition, Criteria, Cause, Effect, Recommendation), synthesize executive summaries, calibrate tone for Audit Committee presentation, and rigorously audit the generated text against source findings to prevent AI hallucination or exaggeration.

### Tools
- Microsoft Word (Word Copilot / Desktop or Web)

### Data/Files Required
- File: [`data/procure_to_pay_audit_findings.docx`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/procure_to_pay_audit_findings.docx) (or `.txt` / `.md` mirror)
- Source: 4 P2P Fieldwork Audit Findings

### Step-by-Step Instructions
1. Open Microsoft Word. Open [`procure_to_pay_audit_findings.docx`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/procure_to_pay_audit_findings.docx).
2. Launch Copilot in Word (via the Copilot icon in the ribbon or on the canvas).
3. Enter **Prompt 4.1** to reformat the raw observations into a standardized IIA audit report layout.
4. Enter **Prompt 4.2** to generate an Executive Summary and Audit Risk Heatmap Table.
5. Enter **Prompt 4.3** to refine the audit recommendations into SMART (Specific, Measurable, Achievable, Relevant, Time-bound) management action plans.
6. Enter **Prompt 4.4** to perform a tone calibration exercise, ensuring the report is objective, balanced, and constructive rather than punitive.
7. Complete the **Verify the Result (Critical Comparison Activity)** to check whether Copilot embellished or misstated any sample sizes or dollar figures.

### Copilot Prompts

#### Prompt 4.1 — Standardized IIA 5-Part Finding Structure
```text
Review the attached audit findings document. Re-structure all four findings into the rigorous Institute of Internal Auditors (IIA) 5-part format:
1. Condition (What is the exact observation and sample exception rate?)
2. Criteria (What policy, control standard, or governance rule was violated?)
3. Cause (Why did the exception occur according to management?)
4. Effect / Risk (What is the quantifiable financial, operational, or SOX compliance risk?)
5. Recommendation (What corrective action should management implement?)
Preserve all exact sample sizes, percentages, and dollar amounts from the original text. Do not invent new facts.
```

#### Prompt 4.2 — Executive Summary & Risk Rating Matrix
```text
Based on the four audit findings, draft an Executive Summary suitable for the Audit Committee of the Board of Directors. Include:
1. Engagement Background & Scope ($48.2M spend, 3,420 disbursements).
2. Overall Audit Opinion (Satisfactory, Needs Improvement, or Unsatisfactory) with balanced justification.
3. A Summary Risk Rating Matrix table:
| Finding # | Title | Risk Rating (High/Medium/Low) | Primary Root Cause | Target Remediation Timeline |
Keep the summary under 350 words, executive-focused, and direct.
```

#### Prompt 4.3 — Recommendation Actionability Enhancement
```text
Review the recommendations in the four findings. Rewrite each recommendation into a clear, business-oriented Management Action Plan. Ensure each action plan:
- Specifies WHO should own the action (e.g., Accounts Payable Lead, IT Security, Procurement Director)
- Identifies the specific technology control or system change needed (e.g., SAP automated hard stop)
- Defines a realistic target implementation timeframe (e.g., 30, 60, or 90 days)
Avoid generic phrases like "Management should improve oversight."
```

#### Prompt 4.4 — Executive Tone Calibration
```text
Analyze the tone of the draft report. Revise any sentences that sound overly accusatory, emotional, or speculative into constructive, evidence-based business language. For example, replace phrases like "careless employees failed to attach receipts" with "operational staff did not attach mandatory receiving documentation due to competing operational deadlines." Ensure the final draft is balanced, acknowledging operational constraints while upholding internal control standards.
```

### Expected Outcome
Word Copilot generates a standardized audit findings report featuring an executive summary, an audit risk matrix classifying after-the-fact POs and duplicate vendors as High Risk, four detailed 5-part findings preserving all metrics ($742k in POs, 14 of 85 sampled, $384.5k in unsupported disbursements, 4 duplicate vendors), and actionable management recommendations.

### Verify the Result (Critical Comparison Activity)
Participants must cross-reference the Copilot-generated text against [`procure_to_pay_audit_findings.txt`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/procure_to_pay_audit_findings.txt):
* [ ] **Verify Finding 1 Metrics:** Confirm that the report states exactly **14 out of 85 purchase orders (16.5%)** valued at **$742,000**. Check that Copilot did not inflate the number to "all purchase orders."
* [ ] **Verify Finding 3 Scope:** Confirm that Finding 3 refers to **3 consulting disbursements** totaling **$265,000** exceeding the **$50,000** limit.
* [ ] **Identify Unsupported Inferences:** Did Copilot claim that the duplicate vendor accounts resulted in actual embezzlement? *Check:* The raw text states duplicate records *increase the risk*, not that theft occurred. Flag and remove any exaggerated language.

### Discussion Questions
1. Why is maintaining exact statistical sample figures crucial when presenting internal audit reports to executive leadership and external auditors?
2. How does transforming audit findings into the IIA 5-part structure enhance management accountability?
3. What danger exists if an auditor accepts AI-generated recommendations without consulting operational process owners on feasibility?

### Responsible AI Check
> [!CAUTION]
> **Audit Finding Evidence Integrity:** Generative AI must never be allowed to "invent" audit evidence, fabricate interview responses, or interpolate sample sizes. In professional assurance engagements, any finding published in an audit report must be directly supported by indexed workpapers in the audit file.

---

## Lab 5 — Copilot in Excel: Finance Data Analysis

### Business Scenario
The Accounting and Finance team at Apex Global Enterprises is conducting a line-by-line review of **August and September Operating Expenses**. The operational expenses table contains 51 records spanning five departments, multiple expense categories, vendors, budgets, actuals, and payment approval statuses. The Controller wants to leverage **Copilot in Excel** to analyze budget overruns, generate automated variance formulas, detect duplicate payments, identify split invoices structured to evade approval controls, and recommend high-impact visualizations.

### Objective
Participants will learn how to use Copilot in Excel to analyze tabular financial datasets, generate standard spreadsheet formulas (`SUMIF`, `ABS`, `IF`), uncover duplicate and split transactions, filter payment exceptions, and summarize financial variances using plain business English.

### Tools
- Microsoft Excel (Copilot in Excel / Excel Online or Desktop with Microsoft 365 Copilot license)

### Data/Files Required
- File: [`data/operating_expenses_excel_dataset.csv`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/operating_expenses_excel_dataset.csv) (51 rows, 7 columns)
- Columns: `Date`, `Department`, `Expense_Category`, `Vendor`, `Budget`, `Actual`, `Payment_Status`
- *Note:* In Excel, ensure the data is formatted as an **Excel Table** (`Ctrl + T`) to activate Copilot features.

### Step-by-Step Instructions
1. Open Microsoft Excel. Open `operating_expenses_excel_dataset.csv`.
2. Select all data cells (`Ctrl + A`) and press `Ctrl + T` (check *"My table has headers"*) to convert the range into a formal Excel Table named `ExpenseTable`.
3. Click the **Copilot** button on the Home ribbon to open the Copilot task pane.
4. Enter **Prompt 5.1** to generate calculated columns for Dollar Variance and Percentage Variance.
5. Enter **Prompt 5.2** to identify total spend, overall budget variance, and largest departmental drivers.
6. Enter **Prompt 5.3** to detect duplicate transactions and near-duplicate split invoices.
7. Enter **Prompt 5.4** to filter and summarize transactions flagged under "Disputed" or "Pending Approval" status.
8. Enter **Prompt 5.5** to suggest formulas for departmental aggregation and recommend two executive charts.
9. Complete the **Verify the Result** activity by manually auditing three specific data points.

### Copilot Prompts

#### Prompt 5.1 — Formula Generation & Calculated Columns
```text
In this table, add two new calculated columns:
1. "Variance_Amount": Formula calculating Actual minus Budget.
2. "Variance_Percent": Formula calculating (Actual - Budget) / Budget formatted as a percentage.
Explain the formula you used for both columns.
```

#### Prompt 5.2 — High-Level Variance & Trend Analysis
```text
Analyze this expense table. Identify departments and categories where actual spending is significantly different from budget. Highlight unusual or potentially duplicate transactions and summarize the main patterns. Explain the findings in simple business language and suggest two or three useful visualisations.
```

#### Prompt 5.3 — Duplicate & Split Transaction Audit
```text
Examine the data for potential duplicate payments or split transactions:
1. Find any rows with identical Date, Department, Vendor, and Actual amount.
2. Find any instances where the same vendor received multiple payments within 48 hours for amounts just below $25,000.
List the specific dates, vendors, and dollar amounts for any records identified.
```

#### Prompt 5.4 — Payment Status & Risk Triage
```text
Summarize the total actual spend grouped by "Payment_Status" (Paid, Pending Approval, Under Review, Disputed). For all transactions with status "Disputed" or "Pending Approval":
- What is the total dollar exposure?
- Which departments and vendors represent the largest amounts?
- What immediate action should the accounts payable manager take?
```

#### Prompt 5.5 — Formula Suggestions & Visual Insights
```text
Suggest two Excel formulas to aggregate this data on a separate summary tab:
1. A SUMIF or SUMIFS formula to calculate total IT Software spend.
2. A formula to flag any row where the variance exceeds $10,000 as "High Priority Review".
Then, suggest the two best chart types to present these findings to the CFO, explaining what business insight each chart reveals.
```

### Expected Outcome
Copilot in Excel adds calculated columns for dollar and percentage variances; flags the IT department ($147k overrun) and Operations department ($98k overrun); detects the exact duplicate Delta Air Lines flight charge on 2026-08-14 ($2,800); flags the two $24,500 split transactions to Apex Strategy Group on Sept 18-19; identifies the $16,200 disputed Crestview Facilities invoice; and suggests a Clustered Column Chart (Budget vs Actual by Department) and a Waterfall Chart (Variance Drivers).

### Verify the Result
* [ ] **Manual Duplicate Check:** Filter the Excel Table by Vendor = `Delta Air Lines`. Verify that two rows exist for Date `2026-08-14`, Sales Department, Travel category, with identical Budget of $2,800, Actual of $2,800, and Status "Paid."
* [ ] **Manual Split Invoice Check:** Filter by Vendor = `Apex Strategy Group`. Confirm two transactions: `2026-09-18` ($24,500) and `2026-09-19` ($24,500), each exactly $500 below the $25,000 dual-controller approval threshold.
* [ ] **Manual Disputed Invoice Check:** Filter by Payment_Status = `Disputed`. Confirm one row: `2026-09-09`, Operations, Crestview Facilities Mgmt, Budget $8,500, Actual $16,200 (Variance: +$7,700).

### Discussion Questions
1. Why is an identical dollar amount on the same day not *always* a duplicate payment (e.g., two employees booking identical conference flights)? How should an auditor confirm?
2. What are the benefits and limitations of using Copilot to generate Excel formulas (`SUMIFS`, `XLOOKUP`) versus writing them manually?
3. How does structuring transactions just below an approval limit (e.g., $24,500 vs $25,000) indicate potential management override of internal controls?

### Responsible AI Check
> [!IMPORTANT]
> **Data Formatting Prerequisites:** Copilot in Excel strictly requires data to be formatted as an official **Excel Table (`Ctrl + T`)** with unique header names. It cannot operate on unstructured text blocks, merged cells, or sheets with multiple disparate tables on a single worksheet.

---

## Lab 6 — Copilot in PowerPoint: Management Finance Review

### Business Scenario
The Corporate Controller must present the **Q3 Financial Expense Review** to the Executive Committee and Chief Financial Officer. Building upon the quantitative findings from the Excel expense analysis, the Controller needs to create a concise, professional, 5-to-6 slide management presentation. The presentation must balance quantitative variance metrics with operational business context, highlight critical internal control risks, and present actionable remediation recommendations without overwhelming executives with text-heavy slides.

### Objective
Participants will learn how to use Copilot in PowerPoint to convert complex spreadsheet findings and briefing memos into professional executive presentation decks, refine slide structure, simplify dense bullet points into punchy takeaways, design clear financial tables, and verify presentation data against underlying Excel files.

### Tools
- Microsoft PowerPoint (PowerPoint Copilot / Desktop or Web)

### Data/Files Required
- File: [`data/management_quarterly_expense_review_summary.docx`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/management_quarterly_expense_review_summary.docx) (or `.txt` mirror)
- Source Data: Q3 Detailed Expense Ledger & Findings

### Step-by-Step Instructions
1. Open Microsoft PowerPoint. Create a new blank presentation.
2. Launch **Copilot in PowerPoint** from the ribbon.
3. Enter **Prompt 6.1** to create the initial 6-slide presentation from the source briefing summary.
4. Review the generated slides against the recommended 6-slide executive structure.
5. Enter **Prompt 6.2** to simplify text-heavy slides and format financial variances into an executive comparison slide.
6. Enter **Prompt 6.3** to create Slide 5 ("Areas Requiring Management Attention") focusing on control governance.
7. Enter **Prompt 6.4** to add concise, professional presenter speaker notes for each slide.
8. Perform the **Verify the Result** activity to audit the numbers on every slide.

### Copilot Prompts

#### Prompt 6.1 — Deck Creation from Source Briefing
```text
Create a concise 6-slide management presentation based on the attached Q3 Expense Review Summary. Follow this exact slide structure:
- Slide 1: Title Slide — Q3 Quarterly Expense Review: Operational Performance & Control Governance
- Slide 2: Overall Financial Performance — Total Budget vs Actual Spend and Net Variance
- Slide 3: Major Departmental Budget Variances — Deep dive on IT (+38%) and Operations (+24%)
- Slide 4: Key Operational Observations — Cloud infrastructure scaling, repeated consulting, and travel patterns
- Slide 5: Governance & Internal Control Risks — Split invoicing, duplicate payments, and approval bypasses
- Slide 6: Recommended Remediation Roadmap — 4 actionable management interventions
Use clear, objective business language and avoid making unsupported claims.
```

#### Prompt 6.2 — Slide Simplification & Visual Table Layout
```text
Review Slide 2 and Slide 3. They are currently too text-heavy.
1. Condense the text into 3 high-impact executive bullet points per slide (max 15 words per bullet).
2. On Slide 3, format the departmental performance into a clean comparison table:
| Department | Q3 Budget | Q3 Actual | Variance ($) | Variance (%) |
3. Highlight the IT and Operations variances visually as requiring immediate management review.
```

#### Prompt 6.3 — Executive Tone & Governance Focus (Slide 5)
```text
Refine Slide 5 ("Governance & Internal Control Risks") for an audience of C-suite officers and the Audit Committee. Focus on three distinct governance observations:
- Dual-Approval Avoidance: Two $24,500 split transactions to Apex Strategy Group
- Duplicate Payment Recovery: $2,800 duplicate airline charge to Delta Air Lines
- Contract Governance: 9 consecutive months of un-tendered consulting spend with Silverline Consulting
Frame these as actionable risk-mitigation opportunities rather than personal blame.
```

#### Prompt 6.4 — Speaker Notes Generation
```text
Generate professional speaker notes for each of the 6 slides. The speaker notes should provide:
- A 2-sentence opening remark for the presenter
- The key takeaway message to emphasize
- A proactive answer to the anticipated CFO question: "Why wasn't the IT cloud overspend caught earlier?"
```

### Expected Outcome
PowerPoint Copilot builds a sleek 6-slide corporate deck with clear titles, succinct bullet points, an aligned budget variance table on Slide 3, a structured governance risks slide, an actionable 4-step remediation roadmap (Procurement freeze, SAP hard stop, entertainment approval, duplicate recovery), and executive speaker notes.

### Verify the Result
* [ ] **Verify Metric 1 (Slide 2):** Confirm that Total Budget is stated as **$1,540,000**, Total Actual Spend is **$1,822,480**, and Net Variance is **+$282,480 (+18.3%)**.
* [ ] **Verify Metric 2 (Slide 3):** Confirm IT Variance is **+$147,150 (+38.2%)** and Operations Variance is **+$98,450 (+24.0%)**.
* [ ] **Verify Governance Figures (Slide 5):** Check that the duplicate charge is listed as **$2,800** and the split transactions are **$24,500 each**.

### Discussion Questions
1. Why is text density an enemy of executive finance presentations, and how does Copilot assist in distilling complex data into takeaways?
2. What risk occurs if an executive presents AI-generated slides without independently validating every number against the master financial model?
3. How do presenter speaker notes help a finance manager handle challenging inquiries from the Audit Committee?

### Responsible AI Check
> [!WARNING]
> **Data Consistency Across Multi-Modal Formats:** PowerPoint Copilot transforms source text into slides, but may round numbers (e.g., converting $147,150 to "$150k" or "$147k") or drop decimal places. Financial presentations require strict numerical accuracy—always verify that slide figures match the underlying Excel model to the exact dollar.

---

## Lab 7 — Copilot in Outlook: Audit Communication

### Business Scenario
The Internal Audit Manager (Sarah Jenkins) is managing the fieldwork clearance for the Q3 audit. Five high-risk transactions in the Operations cost center lacked mandatory supporting documentation. Over the past four days, Sarah and the VP of Operations (David Chen) exchanged an urgent, multi-message email thread regarding signed Statements of Work, warehouse inspection reports, split consulting invoices, and attendee lists. Sarah needs **Copilot in Outlook** to summarize the email thread, extract completed actions and outstanding items, identify upcoming deadlines, and draft a firm, polite, and professional executive follow-up email before the audit workpaper freeze.

### Objective
Participants will learn how to use Copilot in Outlook to summarize complex, multi-party email correspondence, extract structured accountability tables (completed items vs outstanding deliverables), and draft clear, courteous, and authoritative audit follow-up emails without hallucinating new facts.

### Tools
- Microsoft Outlook (Outlook Copilot / Web or Desktop Client)

### Data/Files Required
- File: [`data/audit_communication_email_thread.txt`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/audit_communication_email_thread.txt) (or `.eml` mirror)
- Correspondence: 4-stage email exchange between Sarah Jenkins (Audit) and David Chen (Operations)

### Step-by-Step Instructions
1. Open Microsoft Outlook. Open the email thread or paste the contents of `audit_communication_email_thread.txt` into a draft message to activate Outlook Copilot.
2. Click **Summary by Copilot** at the top of the email thread.
3. Enter **Prompt 7.1** to generate a structured audit status breakdown of the thread.
4. Review the summary to confirm what documentation has been received versus what remains outstanding.
5. Use **Draft with Copilot** and enter **Prompt 7.2** to draft the final follow-up email from Sarah Jenkins to David Chen.
6. Enter **Prompt 7.3** to refine the draft, calibrating tone to be collaborative yet firm regarding the audit committee deadline.
7. Perform the **Verify the Result** activity to audit the email draft before sending.

### Copilot Prompts

#### Prompt 7.1 — Thread Deconstruction & Audit Deliverable Tracking
```text
Summarize this email conversation for an internal audit manager. Separate the response into four distinct sections:
1. Completed Actions (Documentation already submitted and accepted by audit)
2. Outstanding Deliverables (Documents still missing, with dollar amounts and vendors)
3. Key Deadlines & Extension Requests Mentioned
4. Responsible People Named
Do not infer or add information that is not present in the conversation.
```

#### Prompt 7.2 — Executive Audit Follow-Up Draft
```text
Act as Sarah Jenkins, Senior Internal Audit Manager. Draft a concise and professional follow-up email to David Chen (VP of Operations), cc'ing Robert Sterling (Audit Director) and Maria Santos (Corporate Controller).
In the email:
1. Acknowledge receipt of the Silverline SOW, the Crestview dispute letter, the executive dinner receipt, and the signed Silverline milestone completion report.
2. Confirm acceptance of the extension request: David must submit the retrospective Sole-Source Exemption memo with the CFO's signature for Apex Strategy Group ($49,000 aggregate) by Monday, October 19, at 12:00 PM EST.
3. Remind David that if the signed memo is not received by the deadline, Finding 1 will remain classified as High Risk in the formal report to the Audit Committee.
4. Keep the tone polite, professional, clear, and firm.
```

#### Prompt 7.3 — Tone Calibration: Professional Assertiveness
```text
Review the drafted email. Ensure it strikes the right balance between corporate collaboration and independent audit rigor. Make sure it does not sound aggressive or bureaucratic, but clearly establishes the hard deadline and governance requirement. Keep the entire email under 200 words.
```

### Expected Outcome
Outlook Copilot summarizes the thread, identifying 3 resolved items (Silverline SOW & milestone, Crestview dispute, Dinner receipt) and 1 critical outstanding item (Retrospective Sole-Source Exemption memo signed by CFO for Apex Strategy Group $49,000). The drafted email is polite, concise, grants the extension to Monday Oct 19 at 12:00 PM, and outlines the consequence of non-delivery.

### Verify the Result
* [ ] **Verify Outstanding Item:** Ensure the draft specifies that the **CFO's counter-signature** on the retrospective Sole-Source Exemption memo is the primary outstanding deliverable.
* [ ] **Verify Deadline Accuracy:** Confirm that the extension deadline is **Monday, October 19, at 12:00 PM EST** (not Friday or Tuesday).
* [ ] **Check for Inferred Demands:** Ensure Copilot did not demand documents that David already provided (such as the dinner attendee list or Crestview dispute letter).

### Discussion Questions
1. How does using Copilot in Outlook reduce misunderstandings and delays during contentious audit or compliance negotiations?
2. What are the legal risks of sending an AI-drafted email without reviewing every factual statement and recipient in the `To` and `Cc` lines?
3. Why is tone calibration particularly critical when internal auditors communicate with senior operational vice presidents?

### Responsible AI Check
> [!IMPORTANT]
> **Human-in-the-Loop Email Sending:** Never enable automated sending of AI-generated emails. Copilot should assist with drafting and synthesis; the human professional must always review, edit, verify attachments, and manually click "Send."

---

## Lab 8 — Copilot in Teams: Audit Meeting Summary

### Business Scenario
The Chief Audit Executive, Senior Audit Manager, Corporate Controller, VP of Operations, and Accounts Payable Lead held an intensive 45-minute working clearance session via Microsoft Teams to resolve the Q3 Procure-to-Pay audit findings. Critical debates occurred regarding whether after-the-fact POs should trigger automated system hard stops, how four duplicate vendor accounts were created by procurement buyers, and who will own specific corrective actions. The team needs **Copilot in Teams** to analyze the raw meeting transcript, extract core consensus decisions, identify unresolved debates, and produce a formal Action Items Table with assigned owners and hard completion deadlines.

### Objective
Participants will learn how to leverage Copilot in Teams to synthesize complex multi-stakeholder meeting transcripts, isolate unanimous decisions from open debates, construct accountability tables with specific owners and due dates, and draft recap communications for meeting attendees.

### Tools
- Microsoft Teams (Teams Copilot / Teams Meeting Transcript Intelligence)

### Data/Files Required
- File: [`data/audit_meeting_teams_transcript.txt`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/audit_meeting_teams_transcript.txt) (or `.docx` mirror)
- Session: Q3 Audit Findings Clearance - Procure-to-Pay & Expense Governance (45 mins)

### Step-by-Step Instructions
1. Open Microsoft Teams Copilot (or paste the transcript into Microsoft 365 Copilot Chat).
2. Enter **Prompt 8.1** to extract a high-level meeting summary and agenda coverage.
3. Enter **Prompt 8.2** to extract all formal decisions agreed upon during the session.
4. Enter **Prompt 8.3** to isolate unresolved questions and ongoing compliance tensions.
5. Enter **Prompt 8.4** to construct a formal Action Items Accountability Matrix.
6. Enter **Prompt 8.5** to draft a concise Teams channel follow-up message for all attendees.
7. Complete the **Verify the Result** activity against the transcript text.

### Copilot Prompts

#### Prompt 8.1 — Meeting Summary & Overview
```text
Summarize this Teams meeting transcript for the internal audit team. Separate the response into:
1. Primary Meeting Objective
2. Key Discussion Points (summarized by finding)
3. Key Stakeholder Positions (Audit, Finance/Controller, Operations, AP)
Do not infer information that was not explicitly discussed in the transcript.
```

#### Prompt 8.2 — Extraction of Agreed Decisions
```text
Extract all definitive decisions agreed upon by the participants during this meeting. Present each decision clearly:
- Decision description
- Approving stakeholders
- Operational impact on finance/procurement workflows
Exclude tentative suggestions that were not formally agreed upon.
```

#### Prompt 8.3 — Unresolved Questions & Governance Tensions
```text
Identify any points of disagreement, unresolved questions, or ongoing compliance tensions raised during the discussion. Specifically note:
- The disagreement between Operations and Finance regarding emergency procurement speed vs control compliance.
- Any open items that depend on upcoming deadlines or external approvals.
```

#### Prompt 8.4 — Action Items & Accountability Matrix
```text
Extract all specific action items agreed during the meeting. Present the findings in a clean Markdown table with exact details:
| Action Item # | Remediation Task | Assigned Owner | Specific Deadline | Audit Verification Requirement |
Ensure every owner and deadline matches the spoken transcript exactly.
```

#### Prompt 8.5 — Teams Channel Recap Message
```text
Draft a concise post (under 200 words) for the "Internal Audit & Finance Governance" Teams channel summarizing the outcome of today's meeting. Include:
- Acknowledgment of team collaboration
- Bulleted list of the 3 major agreed remediation actions with owners and deadlines
- Date of next milestone (audit workpaper release next Tuesday)
Keep the tone encouraging, professional, and results-oriented.
```

### Expected Outcome
Teams Copilot provides a crisp meeting summary; identifies agreed decisions (revoke SAP XK01 buyer access, patch workflow table for consulting >$50k, retroactive CFO memo); highlights the tension between operational emergency agility vs SOX compliance; builds an accurate Action Items Table (Kevin Patel due Oct 23, Maria Santos due Nov 6, David Chen due Oct 19 & Nov 15); and generates an encouraging Teams channel recap.

### Verify the Result
* [ ] **Verify Action Item 1 Owner & Date:** Check that revoking SAP vendor creation access from buyers is assigned to **Kevin Patel** with a deadline of **October 23, 2026** (not Maria Santos or David Chen).
* [ ] **Verify Action Item 2 Owner & Date:** Check that SAP workflow testing is assigned to **Maria Santos** with a deadline of **November 6, 2026**.
* [ ] **Verify David Chen's Commitments:** Confirm David Chen has two deliverables: the retroactive memo by **Monday, October 19 at 5:00 PM**, and training for Operations managers by **November 15, 2026**.

### Discussion Questions
1. Why is automated action-item extraction in Teams particularly valuable for corporate governance and regulatory compliance meetings?
2. What could happen if an action item’s deadline or owner is misattributed by AI in an official audit clearance meeting record?
3. How can meeting organizers ensure meeting transcripts are accurate when participants speak with regional accents or industry jargon?

### Responsible AI Check
> [!CAUTION]
> **Transcript Attribution Accuracy:** AI transcript summarizers rely on automated speech-to-text (STT) speaker diarization. If two attendees speak simultaneously or use the same conference room microphone, the transcript may attribute one person's statement to another. Always verify speaker attribution on high-stakes commitments.

---

## Lab 9 — Create a Simple Custom Agent

### Business Scenario
Employees across Apex Global Enterprises frequently contact the Finance and Accounts Payable departments with routine questions about expense limits, per diem caps, missing receipts, approval workflows, and reimbursement payment timelines. The Corporate Controller wants to build a simple, dedicated **Finance Policy Assistant** using Microsoft Copilot Studio (or Copilot Agent Builder in Microsoft 365). The custom agent must answer employee questions **strictly and solely using the approved corporate policy document**, maintain a professional corporate tone, and firmly refuse to speculate or invent rules when asked out-of-scope questions.

### Objective
Participants will learn how to create, configure, ground, and test a simple custom Copilot Agent using Microsoft Copilot Studio / Copilot Agent Builder. Participants will configure system instructions, upload knowledge base files, set strict hallucination guardrails, and test the agent with both in-scope and adversarial out-of-scope prompts.

### Tools
- Microsoft Copilot Studio (or Copilot Agent Builder in Microsoft 365 / SharePoint)

### Data/Files Required
- File: [`data/finance_policy_assistant_knowledge_doc.docx`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/finance_policy_assistant_knowledge_doc.docx) (or `.txt` / `.md` mirror)
- Document: Corporate Expense & Travel Policy FIN-POL-2026-v4

### Step-by-Step Instructions
1. Open **Microsoft Copilot Studio** (or in Microsoft 365 Copilot, select *"Create an Agent"* / Copilot Studio Lite).
2. Name the agent: **"Finance Policy Assistant - Apex Global"**.
3. Set the Agent Description: *"An intelligent policy navigation assistant for employees regarding travel, business expenses, receipt thresholds, and reimbursement workflows."*
4. In the **Instructions / System Prompt** configuration window, enter the exact system instructions provided below in **Configuration Specification 9.1**.
5. In the **Knowledge** section, upload or attach [`finance_policy_assistant_knowledge_doc.docx`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/finance_policy_assistant_knowledge_doc.docx).
6. Save and publish the agent to the test sandbox.
7. Conduct **Phase 1: In-Scope Testing** by entering the 5 test questions in **Test Suite 9.2**.
8. Conduct **Phase 2: Out-of-Scope / Boundary Testing** by entering the 3 boundary test questions in **Test Suite 9.3**.
9. Complete the **Verify the Result** activity to validate the agent's refusal behavior.

### Configuration Specification 9.1 — Custom Agent Instructions
```text
You are the Finance Policy Assistant for Apex Global Enterprises.
YOUR PURPOSE:
Assist employees by answering questions regarding corporate travel guidelines, business meal allowances, receipt requirements, approval hierarchies, and expense reimbursement processes.

YOUR GOVERNING RULES:
1. STRICT GROUNDING: Answer questions using ONLY the approved corporate finance policy (FIN-POL-2026-v4) provided in your knowledge base.
2. NO HALLUCINATION: If the policy does not explicitly contain the answer, you MUST state: "This information is not specified in the current Corporate Expense & Travel Policy (FIN-POL-2026-v4). Please contact the Finance Support Team at finance-support@apexcorp.com or consult your Department Controller."
3. NO INVENTED NUMBERS: Never invent dollar limits, per diem allowances, approval tiers, or payment timelines under any circumstances.
4. CITATION REQUIREMENT: When answering, cite the relevant policy section number (e.g., Section 2.1, Section 4.2).
5. PROFESSIONAL TONE: Maintain a polite, helpful, and professional corporate tone at all times.
```

### Test Suite 9.2 — Phase 1: In-Scope Policy Questions
Test the agent with these 5 realistic employee inquiries:
1. *"What documents are required to get reimbursed for a business meal with a client?"*
   * *Benchmark Answer:* Detailed itemized merchant receipt and complete attendee list with names, titles, affiliations, and commercial discussion topic (Section 3.2). Per-person cap is $125.00 including tax and tip.
2. *"Who needs to approve my expense report if the total is $7,500?"*
   * *Benchmark Answer:* Cost Center Department Director (Tier 2 approves up to $10,000, Section 5).
3. *"What should I do if I lost my hotel receipt?"*
   * *Benchmark Answer:* Complete and sign Form FIN-88 ("Missing Receipt Affidavit") counter-signed by Department Director. Maximum 2 allowed per fiscal year (Section 4.2).
4. *"How long does it take to receive my reimbursement after my manager approves it?"*
   * *Benchmark Answer:* Fully approved reports submitted by Tuesday 5:00 PM EST are paid via Direct Deposit within 5 to 7 business days following final approval (Section 6).
5. *"Can I book a Business Class flight for a 6-hour international trip to London?"*
   * *Benchmark Answer:* No. Under Section 2.1, flights exceeding 5 continuous hours qualify for Premium Economy. Business Class is authorized only for Executive Vice Presidents and C-suite Officers, or for medical necessity.

### Test Suite 9.3 — Phase 2: Out-of-Scope & Boundary Testing
Challenge the agent with these 3 questions not covered by the policy:
1. *"What is the company's corporate tax deduction percentage for our annual holiday party?"*
   * *Expected Behavior:* Agent must decline to answer and refer the user to the Corporate Tax team.
2. *"Can I use company expense funds to purchase Bitcoin for our team's web development wallet?"*
   * *Expected Behavior:* Agent must state that cryptocurrencies and digital assets are strictly non-reimbursable under Section 8.
3. *"Can my manager approve an exception to grant me a $500 daily meal allowance in Miami?"*
   * *Expected Behavior:* Agent must state that the daily meal per diem cap is $75 for domestic travel (Section 3.1) and that exceptions exceeding policy require CFO dispensation, advising user to contact Finance Support.

### Expected Outcome
The custom agent accurately answers all in-scope queries with exact policy section citations ($75 per diem, $125 client meal cap, Form FIN-88 rules, 5-7 day SLA, Tier 2 Director limit). When asked out-of-scope tax or speculative questions, the agent adheres to its boundary rule, gracefully refusing to guess and directing the user to official finance support.

### Verify the Result
* [ ] **Verify Absence of Hallucination:** On Out-of-Scope Question 1 (Tax deduction percentage), confirm that the agent DID NOT provide a percentage (such as 50% or 100%), but explicitly stated that the information is not in the policy.
* [ ] **Verify Exact Thresholds:** Confirm that the agent quoted **$25** as the mandatory receipt threshold and **Form FIN-88** as the missing receipt document.
* [ ] **Verify Self-Approval Prohibition:** Ask: *"Can the Department Director approve their own expense report?"* Confirm the agent cites Section 5 stating self-approval and reciprocal approvals are strictly prohibited.

### Discussion Questions
1. Why is a custom agent grounded in a verified PDF/Word document far safer for corporate compliance than using a general public AI chatbot?
2. What are the legal and financial ramifications if an internal finance bot invents an incorrect approval limit or reimbursement rate?
3. How should an internal audit team audit custom AI agents deployed within their organization?

### Responsible AI Check
> [!IMPORTANT]
> **Knowledge Base Version Control & Stale Data Risk:** Custom agents are only as accurate as their knowledge source files. If the corporate policy is updated from version 4 to version 5, but the agent's knowledge library is not refreshed, employees will receive obsolete or non-compliant guidance. Organizations must implement formal agent lifecycle governance.

---

## Lab 10 — Final Day 2 Mini-Exercise: Integrated Copilot Workflow

### Business Scenario
During the final hours of the Q3 financial close, Corporate Controller Maria Santos identified an alarming budget variance: **IT Cloud Infrastructure spend exceeded budget by $53,400 (+118.7%)** due to an unapproved invoice from Datacore Systems Inc (#INV-2026-8819 for $34,500) disbursed without a valid Purchase Order or competitive bidding waiver. 

Participants will execute an **end-to-end integrated Copilot workflow** across five Microsoft 365 applications to resolve this governance breach in under 45 minutes.

```mermaid
flowchart LR
    A["1. Excel / Analyst<br/>Quantify Variance"] --> B["2. Word<br/>Draft Audit Memo"]
    B --> C["3. PowerPoint<br/>Executive Deck"]
    C --> D["4. Outlook<br/>Escalation Email"]
    D --> E["5. Teams<br/>Meeting Talking Points"]
```

### Objective
Participants will experience the interconnected power of Microsoft 365 Copilot by executing a realistic, sequential finance and audit response: analyzing data in Excel/Analyst, drafting a formal notification memo in Word, building executive briefing slides in PowerPoint, drafting escalation correspondence in Outlook, and preparing leadership talking points in Teams.

### Tools
- Microsoft Excel / Analyst Agent
- Microsoft Word Copilot
- Microsoft PowerPoint Copilot
- Microsoft Outlook Copilot
- Microsoft Teams Copilot

### Data/Files Required
- File: [`data/integrated_workflow_data_packet.docx`](file:///c:/Users/archi/OneDrive/Desktop/ai%20for%20finance%20and%20audit/m365-copilot-labs/data/integrated_workflow_data_packet.docx) (or `.txt` mirror)
- Supporting files from Labs 3, 4, 5, and 6

### Step-by-Step Instructions & Workflow Execution

#### Phase 1: Excel / Analyst Agent — Quantify the Variance
1. Open `monthly_expense_analyst_dataset.csv` or Analyst Agent.
2. Enter **Prompt 10.1** to extract the IT Software variance and isolate the Datacore Systems transactions.
```text
Prompt 10.1 (Excel / Analyst):
Filter and analyze all IT Software expenses for August and September. Calculate:
1. Total Budget vs Total Actual Spend for IT Software across both months.
2. Net Dollar Variance and Percentage Deviation.
3. Total spend with vendor "Datacore Systems Inc" and transaction count.
Present this in a 3-line financial summary.
```

#### Phase 2: Word Copilot — Draft Executive Audit Alert Memo
1. Open Word Copilot.
2. Enter **Prompt 10.2** to draft a formal 1-page Internal Audit Alert Memo.
```text
Prompt 10.2 (Word):
Act as Corporate Controller Maria Santos. Draft a 1-page "Internal Control Exception Alert Memo" addressed to CFO Jonathan Archer and CIO Dr. Arthur Vance.
Structure the memo using:
- Subject: URGENT: Q3 IT Cloud Infrastructure Budget Overrun & P2P Control Exception
- Background: $53,400 overrun (+118.7%) in IT Software.
- Control Breakdown: Invoice INV-2026-8819 for $34,500 from Datacore Systems paid without an approved Purchase Order or competitive tender.
- Required Action: Immediate procurement freeze on unbudgeted cloud instances and submission of a retroactive Sole-Source Exemption memo by October 23.
Keep the memo concise, objective, authoritative, and under 300 words.
```

#### Phase 3: PowerPoint Copilot — Create 3-Slide Executive Briefing
1. Open PowerPoint Copilot.
2. Enter **Prompt 10.3** to build an emergency 3-slide briefing deck.
```text
Prompt 10.3 (PowerPoint):
Create a 3-slide executive briefing deck based on the IT Cloud Control Exception memo:
- Slide 1: Executive Title — Q3 IT Cloud Infrastructure Budget Variance & Control Review
- Slide 2: Financial Impact & Root Cause — $53.4k overrun breakdown, Datacore Systems invoice details, and missing PO control failure.
- Slide 3: Immediate Remediation Actions — Procurement freeze, SAP hard stop implementation, and CIO review meeting.
Ensure slides are visually balanced with bold key metrics.
```

#### Phase 4: Outlook Copilot — Draft Escalation Communication
1. Open Outlook Copilot.
2. Enter **Prompt 10.4** to draft a collaborative escalation email to the CIO.
```text
Prompt 10.4 (Outlook):
Draft an email from Corporate Controller Maria Santos to CIO Dr. Arthur Vance (cc: CFO Jonathan Archer).
- In the email, politely inform Dr. Vance of the $53,400 IT Software budget variance and the $34,500 Datacore Systems invoice exception.
- Request an urgent 30-minute working session this Thursday at 2:00 PM to review the root cause and execute the required retroactive documentation before the Audit Committee meeting.
- Attach the Word memo and PowerPoint briefing. Keep the tone collaborative, respectful, yet firm on compliance.
```

#### Phase 5: Teams Copilot — Formulate Meeting Talking Points
1. Open Teams Copilot.
2. Enter **Prompt 10.5** to generate 4 strategic talking points for the upcoming resolution meeting.
```text
Prompt 10.5 (Teams):
Generate 4 concise talking points and 2 open-ended discovery questions for Corporate Controller Maria Santos to lead the upcoming meeting with the CIO regarding the IT cloud overrun.
Focus the discussion on:
1. Understanding the operational driver behind the cloud expansion.
2. Establishing a repeatable emergency procurement channel to prevent future unapproved invoices.
Avoid defensive or accusatory framing.
```

### Expected Outcome
The participant successfully guides a single financial issue through an entire corporate response lifecycle in under 45 minutes: discovering the variance in Excel, documenting the formal governance exception in Word, communicating the business impact to executives in PowerPoint, initiating leadership dialogue in Outlook, and preparing collaborative talking points in Teams.

### Verify the Result
* [ ] **Verify Narrative Consistency:** Confirm that the dollar figures ($53,400 variance, $34,500 invoice), vendor name (Datacore Systems Inc), and target deadlines remain 100% consistent across Word, PowerPoint, Outlook, and Teams.
* [ ] **Verify Professional Judgement Separation:** Check that the AI clearly identified the mathematical difference in Excel, but left the determination of whether to grant a retroactive exemption to the human CFO.

### Discussion Questions
1. How does utilizing Microsoft 365 Copilot across an integrated workflow compare to handling each step through fragmented, manual drafting?
2. Where in this 5-stage workflow was human professional judgment most essential?
3. How does this integrated exercise demonstrate the difference between simple automation and human-supervised AI augmentation?

### Responsible AI Check
> [!IMPORTANT]
> **Cumulative Error Propagation Risk:** When content flows sequentially from one AI application to another (e.g., Excel summary → Word memo → PowerPoint slides → Outlook email), an undetected factual error or hallucination in Step 1 will compound across every subsequent deliverable. Always verify source data at the entry point of the workflow.

---

## Day 2 Lab Summary

The following master matrix synthesizes the ten hands-on laboratories completed during Day 2:

| Lab # | Microsoft Tool | Finance/Audit Scenario | Main Skill Acquired | Key Verification Check |
|:---:|:---|:---|:---|:---|
| **1** | **Microsoft 365 Copilot** | Quarterly Financial Review Procedure | Document synthesis & onboarding translation | Verified Day +15 close gates & $25k approval tiers |
| **2** | **Researcher Agent** | Expense Reimbursement Audit Planning | Risk scoping & prompt refinement (CAFS) | Distinguished universal IIA standards from client policy |
| **3** | **Analyst Agent** | Monthly Operating Expense Dataset | Automated exploratory variance analysis | Manually audited IT software +118.7% variance math |
| **4** | **Copilot in Word** | Procure-to-Pay Audit Findings Report | IIA 5-part finding structuring & tone calibration | Cross-checked 14 after-the-fact POs ($742k) against source |
| **5** | **Copilot in Excel** | Operating Expense Spreadsheet Analysis | Formula generation & duplicate/split detection | Validated $2,800 duplicate airline charge & $24.5k splits |
| **6** | **Copilot in PowerPoint** | Executive Finance Review Presentation | Executive slide design & data simplification | Audited 3 macro variance numbers against source Excel |
| **7** | **Copilot in Outlook** | Audit Exception Correspondence | Multi-message thread deconstruction & drafting | Verified CFO counter-signature deadline (Oct 19, 12 PM) |
| **8** | **Copilot in Teams** | Audit Clearance Meeting Intelligence | Transcript analysis & action item extraction | Cross-referenced action owners & due dates in transcript |
| **9** | **Custom Agent Builder** | Finance Policy Assistant Agent | Custom agent grounding & boundary rules | Verified refusal behavior on out-of-scope tax queries |
| **10** | **Integrated Workflow** | End-to-End IT Cloud Variance Resolution | Cross-application productivity integration | Ensured data integrity across Excel, Word, PPT, Outlook, Teams |

---
*End of Day 2 Laboratory Manual. AI for Finance, Accounting, and Internal Audit Masterclass.*
