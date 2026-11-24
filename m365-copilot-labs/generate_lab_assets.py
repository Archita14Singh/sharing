"""
generate_lab_assets.py
Generates all synthetic datasets, Word documents, CSV spreadsheets,
email threads, and Teams transcripts for M365 Copilot Labs (Day 2).
"""

import os
import csv
import docx
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
os.makedirs(DATA_DIR, exist_ok=True)

def apply_doc_styling(doc, title_text, subtitle_text):
    # Set standard margins
    sections = doc.sections
    for section in sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)
    
    # Title
    title = doc.add_paragraph()
    title_run = title.add_run(title_text)
    title_run.font.name = 'Calibri'
    title_run.font.size = Pt(22)
    title_run.font.bold = True
    title_run.font.color.rgb = RGBColor(11, 25, 44) # Deep Navy
    
    # Subtitle
    sub = doc.add_paragraph()
    sub_run = sub.add_run(subtitle_text)
    sub_run.font.name = 'Calibri'
    sub_run.font.size = Pt(11)
    sub_run.font.italic = True
    sub_run.font.color.rgb = RGBColor(71, 85, 105) # Slate
    doc.add_paragraph() # Spacer

# ==============================================================================
# LAB 1: QUARTERLY FINANCIAL REVIEW PROCEDURE
# ==============================================================================
def create_lab1_assets():
    docx_path = os.path.join(DATA_DIR, "quarterly_financial_review_procedure.docx")
    txt_path = os.path.join(DATA_DIR, "quarterly_financial_review_procedure.txt")
    md_path = os.path.join(DATA_DIR, "quarterly_financial_review_procedure.md")

    text_content = """APEX GLOBAL ENTERPRISES - STANDARD OPERATING PROCEDURE
Document ID: FIN-SOP-301 | Revision: 3.2
Title: Quarterly Financial Review and Close Procedure
Effective Date: October 1, 2026 | Governing Department: Corporate Controller & FP&A
Confidentiality: Internal Business Use Only | Target Audience: Finance, Accounting, Internal Audit

1. PURPOSE
The purpose of this Standard Operating Procedure (SOP) is to establish a rigorous, standardized, and repeatable governance workflow for reviewing quarterly financial performance across all operating business units of Apex Global Enterprises. This procedure ensures the integrity of financial reporting, compliance with International Financial Reporting Standards (IFRS) and US GAAP, timely detection of budget variances, and adherence to Sarbanes-Oxley (SOX) internal control frameworks.

2. REVIEW PERIOD & TIMELINE
The quarterly review commences immediately on the first business day following quarter-end (Calendar Q1: April 1; Q2: July 1; Q3: October 1; Q4: January 5). The entire review cycle must be finalized within 15 business days ("Close Window Day +15"). Key milestones include:
- Day +3: General Ledger freeze and preliminary trial balance extraction by 5:00 PM EST.
- Day +5: Line-item variance schedules compiled by Business Unit Senior Financial Analysts.
- Day +8: Departmental variance review meetings between Controllers and Operating VP leads.
- Day +11: Corporate FP&A consolidation, executive presentation deck finalized.
- Day +15: Final sign-off meeting with the Chief Financial Officer (CFO) and Audit Committee briefing.

3. REVENUE REVIEW PROTOCOL
3.1 Revenue Cutoff Testing: All sales transactions recorded within 5 business days before and after quarter-end must be audited against bill of lading and customer proof-of-delivery timestamps to prevent premature revenue recognition under ASC 606.
3.2 Deferred Revenue Reconciliation: Unearned subscription revenue and multi-period maintenance contracts must be reconciled against active ERP entitlement schedules.
3.3 Sales Allowances & Returns: A mandatory 2.5% provision for product returns and credit memos must be calculated against gross shipments, adjustable only with Corporate Controller written approval.

4. EXPENSE REVIEW PROTOCOL
4.1 Operating Accruals: Operating expenses incurred where vendor invoices have not been received by Day +3 must be accrued based on verified Purchase Orders (POs) and receiving documentation. Accruals below $5,000 do not require manual journal entry if cumulative variance is under $20,000 per cost center.
4.2 Prepaid Expense Amortization: All prepaid software licenses, insurance policies, and annual service contracts exceeding $10,000 must be amortized straight-line over the active service duration.
4.3 Material Expense Variance Threshold: Any cost center department expense line deviating by more than $25,000 or 10% from the approved operational budget requires a formal written Variance Commentary.

5. BUDGET VARIANCE REVIEW
5.1 Line-by-Line Variance Analysis: Business unit financial analysts must compare monthly actual spend against the Board-approved Operating Plan (AOP).
5.2 Unbudgeted Outlays: Any expenditure in excess of $50,000 that was not anticipated in the fiscal budget requires a completed "Unbudgeted Capital/Operating Request Form" signed by the divisional Executive Vice President.
5.3 Category Deep-Dives: Specific scrutiny is mandated for Professional Services, IT Cloud Infrastructure, and Travel & Entertainment categories due to historical susceptibility to overruns.

6. APPROVAL PROCESS & DELEGATION OF AUTHORITY
- Tier 1 (Up to $25,000 variance): Reviewed and cleared by Cost Center Senior Financial Analyst.
- Tier 2 ($25,001 to $100,000 variance): Reviewed and countersigned by Operating Unit Controller.
- Tier 3 ($100,001 to $250,000 variance): Reviewed and approved by VP of FP&A and VP of Internal Audit.
- Tier 4 (Exceeding $250,000 variance): Mandatory presentation to CFO and Audit Committee Chair.

7. INTERNAL CONTROLS & COMPLIANCE MANDATES
7.1 Segregation of Duties (SoD): Personnel who prepare manual journal entries are strictly prohibited from approving or posting the same entry in the SAP/ERP financial ledger.
7.2 Automated Three-Way Matching: Invoices matching Purchase Orders and Receiving Slips within 1.0% tolerance are automatically approved. Non-matching invoices require manual exception sign-off.
7.3 Balance Sheet Account Reconciliations: 100% of material balance sheet accounts (cash, inventory, accounts receivable, accrued liabilities) must have completed reconciliation workpapers with supporting schedules by Day +8.

8. COMMON OPERATIONAL ISSUES & PITFALLS
Historical audit findings indicate the following frequent errors:
- Late Vendor Invoices: Receiving invoices 10-14 days post close, leading to retroactive prior-period adjustments.
- Off-Contract IT Cloud Spending: Cloud computing resource scaling (AWS/Azure) exceeding budgeted capacity limits without procurement purchase orders.
- Manual Spreadsheet Overrides: Formula errors or hard-coded plug figures in departmental consolidation workbooks.
- Split Invoicing: Vendors dividing an invoice into multiple sub-$25,000 tranches to circumvent Tier 2 controller approval thresholds.
- Missing Supporting Documentation: Credit card expense reports lacking itemized merchant receipts.

9. ESCALATION PROCESS
If an unreconciled discrepancy exceeding $50,000 remains unresolved by Day +8, the Senior Financial Analyst must submit an immediate "Notice of Financial Escalation" to the Corporate Controller. If potential fraudulent reporting, deliberate management override of controls, or falsified documentation is identified, the matter must be escalated within 24 hours directly to the Chief Audit Executive (CAE) and Corporate Compliance Hotline.
"""

    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(text_content)
    with open(md_path, "w", encoding="utf-8") as f:
        f.write("# Apex Global Enterprises - Standard Operating Procedure\n\n```\n" + text_content + "\n```")

    doc = docx.Document()
    apply_doc_styling(doc, "Quarterly Financial Review Procedure", "Apex Global Enterprises | SOP FIN-SOP-301 | Rev 3.2")
    for para in text_content.split("\n\n"):
        if para.strip():
            lines = para.strip().split("\n")
            header = lines[0]
            if header.startswith(("1.", "2.", "3.", "4.", "5.", "6.", "7.", "8.", "9.")):
                h = doc.add_heading(header, level=2)
                h.style.font.color.rgb = RGBColor(14, 116, 144)
                for line in lines[1:]:
                    p = doc.add_paragraph(line)
                    p.paragraph_format.space_after = Pt(4)
            else:
                for line in lines:
                    p = doc.add_paragraph(line)
                    p.paragraph_format.space_after = Pt(4)
    doc.save(docx_path)
    print("Generated Lab 1 assets.")

# ==============================================================================
# LAB 2: RESEARCHER AGENT BRIEF
# ==============================================================================
def create_lab2_assets():
    docx_path = os.path.join(DATA_DIR, "expense_reimbursement_audit_brief.docx")
    txt_path = os.path.join(DATA_DIR, "expense_reimbursement_audit_brief.txt")

    content = """INTERNAL AUDIT PLANNING BRIEF - EXPENSE REIMBURSEMENT AUDIT
Engagement: Q4 Internal Audit of Employee Travel, Entertainment, and Operational Expenses
Audit Entity: Apex Global Enterprises - All Corporate Divisions
Target Review Period: Fiscal Year 2026 (YTD) | Total Spend: $8.4 Million across 12,400 expense reports
Audit Team Lead: Sarah Jenkins, CIA, CFE (Senior Audit Manager)

AUDIT BACKGROUND & OBJECTIVES
Apex Global Enterprises utilizes an automated corporate expense management system (Concur integrated with SAP ERP). Over the past three quarters, executive leadership observed an 18% overall rise in travel and entertainment (T&E) expenditures, despite a 10% corporate reduction in commercial travel post-pandemic. Preliminary whistle-blower reports indicated that several business development and field sales managers may have submitted duplicate claims or circumvented individual spending caps.

The objective of this internal audit engagement is to evaluate the design and operating effectiveness of internal controls governing employee expense reimbursements, assess compliance with Corporate Travel Policy FIN-POL-202, identify red flags for fraudulent claims, and formulate remediation recommendations.

KEY AREAS OF AUDIT INQUIRY:
1. Segregation of duties and manager approval hierarchies (Do managers approve claims for individuals who subsequently approve the manager's claims - "reciprocal approval"?).
2. Receipt validation mechanisms (How are itemized receipts authenticated vs credit card summaries?).
3. Electronic duplicate detection controls (Does the system match merchant name, dollar amount, and transaction date across both corporate cards and personal out-of-pocket reimbursements?).
4. Split purchasing and structuring (Are claims subdivided into transactions under $50 or $100 to avoid mandatory itemized receipt rules?).
5. Non-business expenditures (Personal luxury items, weekend dining, family travel claimed as client meetings).

AUDIT EVIDENCE ARTIFACTS AVAILABLE FOR TESTING:
- Concur Expense Report Extract (CSV containing 12,400 claims with timestamp, employee ID, cost center, merchant, amount, category).
- Corporate AMEX Monthly Transaction Feed.
- Employee Badge Access & Travel Booking Records (Navan/Egencia PNR logs).
- Corporate Travel Policy FIN-POL-202 (v4.1).
- Delegation of Authority Approval Limit Matrix.
"""
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(content)
    
    doc = docx.Document()
    apply_doc_styling(doc, "Internal Audit Planning Brief: Expense Reimbursement", "Internal Audit Department | Engagement Plan FY2026-IA-04")
    for para in content.split("\n\n"):
        p = doc.add_paragraph(para.strip())
        p.paragraph_format.space_after = Pt(4)
    doc.save(docx_path)
    print("Generated Lab 2 assets.")

# ==============================================================================
# LAB 3: ANALYST AGENT DATASET (30-50 ROWS)
# ==============================================================================
def create_lab3_assets():
    csv_path = os.path.join(DATA_DIR, "monthly_expense_analyst_dataset.csv")
    txt_path = os.path.join(DATA_DIR, "monthly_expense_analyst_dataset_preview.txt")

    rows = [
        ["Month", "Department", "Expense_Category", "Budget", "Actual_Spend", "Vendor", "Transaction_Count"],
        # July - Baseline
        ["July", "Finance", "Software", 18000, 17850, "NetSuite Oracle", 1],
        ["July", "Finance", "Travel", 6500, 6200, "Delta Air Lines", 5],
        ["July", "Finance", "Professional Services", 35000, 34200, "Ernst & Young Advisory", 2],
        ["July", "Finance", "Office Supplies", 3000, 2900, "Apex Office Supplies", 14],
        ["July", "HR", "Training", 15000, 14200, "LinkedIn Learning", 1],
        ["July", "HR", "Consulting", 20000, 19500, "Korn Ferry International", 2],
        ["July", "HR", "Office Supplies", 4000, 4150, "Staples Business Advantage", 18],
        ["July", "IT", "Software", 45000, 44800, "Datacore Systems Inc", 3],
        ["July", "IT", "Travel", 8000, 7850, "United Airlines", 6],
        ["July", "IT", "Consulting", 30000, 31200, "Accenture Tech Advisory", 2],
        ["July", "Operations", "Consulting", 20000, 48500, "Silverline Management Consulting", 4], # Anomaly: Repeated high consulting
        ["July", "Operations", "Travel", 12000, 11800, "American Airlines", 9],
        ["July", "Operations", "Office Supplies", 5000, 5200, "Apex Office Supplies", 22],
        ["July", "Sales", "Travel", 15000, 24800, "Delta Air Lines", 16], # Anomaly: Repeated high travel
        ["July", "Sales", "Software", 12000, 11900, "Salesforce.com", 1],
        ["July", "Sales", "Training", 8000, 7600, "Sandler Sales Institute", 3],

        # August - Emerging Variances
        ["August", "Finance", "Software", 18000, 18000, "NetSuite Oracle", 1],
        ["August", "Finance", "Travel", 6500, 5900, "Delta Air Lines", 4],
        ["August", "Finance", "Professional Services", 35000, 36000, "Ernst & Young Advisory", 2],
        ["August", "Finance", "Training", 12000, 1500, "AICPA Professional Edu", 1], # Under-spend
        ["August", "HR", "Training", 15000, 15500, "LinkedIn Learning", 1],
        ["August", "HR", "Consulting", 20000, 21000, "Korn Ferry International", 2],
        ["August", "HR", "Travel", 7000, 6800, "United Airlines", 5],
        ["August", "IT", "Software", 45000, 98400, "Datacore Systems Inc", 6], # Anomaly: Massive spike $53.4k over budget!
        ["August", "IT", "Travel", 8000, 8100, "United Airlines", 6],
        ["August", "IT", "Consulting", 30000, 32500, "Accenture Tech Advisory", 2],
        ["August", "Operations", "Consulting", 20000, 52000, "Silverline Management Consulting", 5], # Repeated overspending
        ["August", "Operations", "Travel", 12000, 12400, "American Airlines", 10],
        ["August", "Operations", "Software", 10000, 9800, "SAP Ariba Cloud", 1],
        ["August", "Sales", "Travel", 15000, 24800, "Delta Air Lines", 16], # Anomaly: Duplicate-looking exact match ($24,800 / 16 tx)
        ["August", "Sales", "Software", 12000, 12000, "Salesforce.com", 1],
        ["August", "Sales", "Office Supplies", 4000, 4200, "Staples Business Advantage", 19],

        # September - Peak Anomalies & Year-End Close Prep
        ["September", "Finance", "Software", 18000, 18200, "NetSuite Oracle", 1],
        ["September", "Finance", "Professional Services", 35000, 38500, "Ernst & Young Advisory", 3],
        ["September", "Finance", "Travel", 6500, 6100, "Delta Air Lines", 4],
        ["September", "HR", "Office Supplies", 4000, 18400, "Amazon Business Marketplace", 142], # Anomaly: Unusually large transaction count (142 tx)
        ["September", "HR", "Consulting", 20000, 19800, "Korn Ferry International", 2],
        ["September", "IT", "Software", 45000, 84200, "Datacore Systems Inc", 5], # Continued overspending ($39.2k over)
        ["September", "IT", "Travel", 8000, 8400, "United Airlines", 7],
        ["September", "IT", "Professional Services", 25000, 48000, "CyberShield Security LLC", 2], # Unbudgeted security audit
        ["September", "Operations", "Consulting", 20000, 49000, "Silverline Management Consulting", 4], # Repeated high spend
        ["September", "Operations", "Travel", 12000, 13100, "American Airlines", 11],
        ["September", "Sales", "Travel", 15000, 29500, "Delta Air Lines", 21], # Continuing travel overruns
        ["September", "Sales", "Software", 12000, 12000, "Salesforce.com", 1]
    ]

    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerows(rows)

    with open(txt_path, "w", encoding="utf-8") as f:
        f.write("MONTHLY EXPENSE DATASET (ANALYST AGENT LAB 3) - 44 RECORDS\n")
        f.write("="*80 + "\n")
        f.write(f"{'Month':<10} | {'Department':<11} | {'Category':<21} | {'Budget':<8} | {'Actual':<8} | {'Vendor':<32} | {'Tx'}\n")
        f.write("-"*80 + "\n")
        for r in rows[1:]:
            f.write(f"{r[0]:<10} | {r[1]:<11} | {r[2]:<21} | ${r[3]:<7} | ${r[4]:<7} | {r[5]:<32} | {r[6]}\n")
    print("Generated Lab 3 assets.")

# ==============================================================================
# LAB 4: COPILOT IN WORD: AUDIT FINDINGS REPORT
# ==============================================================================
def create_lab4_assets():
    docx_path = os.path.join(DATA_DIR, "procure_to_pay_audit_findings.docx")
    txt_path = os.path.join(DATA_DIR, "procure_to_pay_audit_findings.txt")
    md_path = os.path.join(DATA_DIR, "procure_to_pay_audit_findings.md")

    content = """APEX GLOBAL ENTERPRISES - INTERNAL AUDIT REPORT FINDINGS
Audit Title: Operational and Internal Control Review of Procure-to-Pay (P2P) Cycle
Audit Period: Q1 - Q3 Fiscal Year 2026 | Date: October 2026
Auditee Business Units: Global Procurement, Accounts Payable, IT Infrastructure, Logistics
Audit Lead: Sarah Jenkins, CIA | Audit Sponsor: Chief Audit Executive (CAE)

EXECUTIVE STATEMENT
Internal Audit has completed a comprehensive audit of the Procure-to-Pay (P2P) cycle across operating divisions. Our testing evaluated transaction controls, purchase order issuance, receipt matching, and vendor master data hygiene. Total P2P disbursements for the 9-month audit scope totaled $48.2 Million across 3,420 vendor payments. Overall, transaction processing is active, but significant control deficiencies were identified that impair segregation of duties and expose the organization to financial leakage and unauthorized commitments.

DETAILED AUDIT FINDINGS:

FINDING 1: AFTER-THE-FACT PURCHASE ORDER CREATION AND POST-APPROVAL
- Condition (Observation): Out of a statistical sample of 85 purchase orders (totaling $4.1M), 14 purchase orders (16.5% of sample, valued at $742,000) were created and formally approved between 4 and 28 business days AFTER the vendor invoice had already been received by Accounts Payable.
- Criteria: Corporate Procurement Policy FIN-POL-104 (Section 3.1) mandates: "An approved Purchase Order must be formally dispatched to the supplier prior to order placement or initiation of services."
- Cause: Operating departments engaged suppliers verbally to meet project deadlines without routing requisitions through the standard SAP ERP approval workflow.
- Effect (Risk): After-the-fact POs bypass upfront budgetary controls, eliminate price negotiation leverage, and commit company funds without appropriate delegation of authority sign-off.
- Recommendation: Management should configure an automated system hard-stop in SAP ERP that rejects PO creation if invoice receipt date precedes PO creation date, and require executive VP sign-off for any retrospective purchase authorizations.

FINDING 2: INVOICES DISBURSED WITHOUT SUFFICIENT SUPPORTING DOCUMENTATION
- Condition (Observation): In a sample of 60 Accounts Payable disbursements exceeding $25,000, 8 disbursements (13.3%, totaling $384,500) lacked required supporting documentation, specifically signed warehouse goods receiving slips or documented verification of completion for professional services.
- Criteria: Financial Control Standard FIN-CTL-202 requires automated or verified Three-Way Matching (Vendor Invoice, Purchase Order, and Warehouse Goods Receipt/Service Completion Certificate) prior to disbursement release.
- Cause: Accounts Payable processors released payments based solely on informal manager email affirmations to take advantage of prompt-payment supplier discounts (2/10 Net 30).
- Effect (Risk): Disbursing funds without independent evidence of goods receipt or milestone acceptance creates significant risk of payment for phantom services, damaged goods, or duplicate vendor billings.
- Recommendation: AP should enforce mandatory electronic document attachment rules in SAP before payment release. Implement a quarterly audit hold on invoices lacking 3-way documentation.

FINDING 3: TRANSACTIONS EXCEEDING DELEGATED APPROVAL THRESHOLDS
- Condition (Observation): Testing identified 3 consulting service disbursements (totaling $265,000) that exceeded the Department Director's $50,000 signing limit. These were approved solely by the Director of Facilities without required secondary approval from the VP of Finance or Corporate Controller.
- Criteria: Delegation of Authority (DoA) Matrix (Schedule A-2) specifies that any expenditure between $50,001 and $250,000 requires dual signature from the Cost Center Director and Corporate Controller.
- Cause: System workflow routing rules in the newly implemented procurement module had a configuration defect that failed to trigger the secondary approval workflow for "Consulting & Advisory" category codes.
- Effect (Risk): Non-compliance with corporate governance guidelines, unauthorized organizational commitments, and increased risk of management override of financial controls.
- Recommendation: IT Security and ERP Systems team must correct the automated routing logic immediately and re-test 100% of P2P workflow rules. Conduct a retrospective review of all disbursements over $50,000 for the past 12 months.

FINDING 4: DUPLICATE VENDOR MASTER RECORDS AND LACK OF TAX ID HYGIENE
- Condition (Observation): Audit data analytics performed on the ERP Vendor Master database (1,480 active vendors) identified 4 distinct instances of duplicate vendor accounts. These duplicate records shared identical Tax Identification Numbers (TIN), identical physical mailing addresses, and identical bank account details, but operated under slight variations of the vendor legal name (e.g., "Meridian Office Supply LLC" Vendor #10488 and "Meridian Corp Supplies" Vendor #20914).
- Criteria: Vendor Management Governance Policy (VM-POL-01) dictates that each legal vendor entity must have exactly one unique Vendor ID in the master register, validated against the IRS TIN matching database.
- Cause: Procurement buyers possess system privileges to create new vendor profiles without centralized vendor data management validation or mandatory TIN pre-check.
- Effect (Risk): Duplicate vendor records allow circumventing spend volume thresholds, impair corporate volume rebate calculations, and heighten the risk of duplicate payments and fraudulent shell company invoicing.
- Recommendation: Inactivate identified duplicate vendor accounts immediately. Revoke vendor creation permissions from procurement buyers (enforce Segregation of Duties) and establish a centralized, independent Vendor Onboarding Desk.
"""

    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(content)
    with open(md_path, "w", encoding="utf-8") as f:
        f.write("# Procure-to-Pay Audit Findings Report\n\n```\n" + content + "\n```")

    doc = docx.Document()
    apply_doc_styling(doc, "Procure-to-Pay Audit Findings Report", "Apex Global Enterprises | Internal Audit Engagement FY2026-P2P")
    for para in content.split("\n\n"):
        p = doc.add_paragraph(para.strip())
        p.paragraph_format.space_after = Pt(4)
    doc.save(docx_path)
    print("Generated Lab 4 assets.")

# ==============================================================================
# LAB 5: COPILOT IN EXCEL DATASET (40-60 ROWS)
# ==============================================================================
def create_lab5_assets():
    csv_path = os.path.join(DATA_DIR, "operating_expenses_excel_dataset.csv")
    txt_path = os.path.join(DATA_DIR, "operating_expenses_excel_dataset_preview.txt")

    rows = [
        ["Date", "Department", "Expense_Category", "Vendor", "Budget", "Actual", "Payment_Status"],
        ["2026-08-01", "Finance", "Software", "NetSuite Oracle", 6000, 6000, "Paid"],
        ["2026-08-02", "Finance", "Office Supplies", "Apex Office Supplies", 1200, 1150, "Paid"],
        ["2026-08-03", "Finance", "Professional Services", "Ernst & Young Advisory", 12000, 11800, "Paid"],
        ["2026-08-05", "HR", "Training", "LinkedIn Learning", 5000, 5000, "Paid"],
        ["2026-08-06", "HR", "Office Supplies", "Staples Advantage", 1400, 1380, "Paid"],
        ["2026-08-07", "HR", "Consulting", "Korn Ferry International", 7000, 7200, "Paid"],
        ["2026-08-08", "IT", "Software", "Datacore Systems Inc", 15000, 14900, "Paid"],
        ["2026-08-09", "IT", "Hardware", "Harbor IT Hardware", 8000, 7850, "Paid"],
        ["2026-08-11", "IT", "Consulting", "Accenture Tech Advisory", 10000, 10500, "Paid"],
        ["2026-08-12", "Operations", "Facilities", "Crestview Facilities Mgmt", 4500, 4400, "Paid"],
        ["2026-08-13", "Operations", "Consulting", "Silverline Management Consulting", 6500, 16500, "Paid"], # Variance
        # Intentional duplicate records (Row 12 & Row 13)
        ["2026-08-14", "Sales", "Travel", "Delta Air Lines", 2800, 2800, "Paid"],
        ["2026-08-14", "Sales", "Travel", "Delta Air Lines", 2800, 2800, "Paid"], # Duplicate!
        ["2026-08-15", "Sales", "Software", "Salesforce.com", 4000, 4000, "Paid"],
        ["2026-08-16", "Sales", "Meals", "Bistro Moderne NYC", 1200, 2450, "Paid"], # Overspend
        ["2026-08-18", "Finance", "Travel", "United Airlines", 2200, 2100, "Paid"],
        ["2026-08-19", "Finance", "Professional Services", "Pinnacle Legal Partners", 8500, 8500, "Paid"],
        ["2026-08-20", "HR", "Travel", "American Airlines", 2400, 2350, "Paid"],
        ["2026-08-22", "IT", "Software", "Amazon Web Services", 12000, 28500, "Under Review"], # Massive cloud overspend
        ["2026-08-23", "IT", "Telecommunications", "Skyline Telecom Network", 3200, 3100, "Paid"],
        ["2026-08-25", "Operations", "Freight", "Summit Logistics LLC", 4200, 4100, "Paid"],
        ["2026-08-26", "Operations", "Consulting", "Silverline Management Consulting", 7000, 18000, "Under Review"],
        ["2026-08-27", "Sales", "Travel", "Marriott Marquis NY", 3100, 3050, "Paid"],
        ["2026-08-28", "Sales", "Advertising", "Google Ads Global", 9000, 8900, "Paid"],
        ["2026-08-30", "Finance", "Software", "Bloomberg Finance L.P.", 4500, 4500, "Paid"],

        # September - Second Month of Review
        ["2026-09-01", "Finance", "Software", "NetSuite Oracle", 6000, 6000, "Paid"],
        ["2026-09-02", "IT", "Software", "CloudMatrix Solutions", 5000, 34500, "Pending Approval"], # Huge unbudgeted transaction
        ["2026-09-03", "Finance", "Office Supplies", "Apex Office Supplies", 1100, 1080, "Paid"],
        ["2026-09-04", "HR", "Training", "ExecDevelopment Corp", 6000, 1200, "Paid"], # Large under-spend
        ["2026-09-05", "HR", "Office Supplies", "Amazon Business", 1200, 6400, "Paid"], # High office supplies
        ["2026-09-06", "IT", "Hardware", "Harbor IT Hardware", 7500, 7400, "Paid"],
        ["2026-09-08", "IT", "Consulting", "Accenture Tech Advisory", 10000, 10200, "Paid"],
        ["2026-09-09", "Operations", "Facilities", "Crestview Facilities Mgmt", 8500, 16200, "Disputed"], # Disputed charge
        ["2026-09-10", "Operations", "Maintenance", "Vanguard Industrial Gases", 3200, 3100, "Paid"],
        ["2026-09-12", "Operations", "Consulting", "Silverline Management Consulting", 6500, 17200, "Paid"],
        ["2026-09-14", "Sales", "Travel", "Delta Air Lines", 3200, 3150, "Paid"],
        ["2026-09-15", "Sales", "Software", "Salesforce.com", 4000, 4000, "Paid"],
        ["2026-09-16", "Sales", "Client Entertainment", "Le Bernardin NYC", 1500, 4800, "Pending Approval"], # Policy breach
        # Intentional near-duplicate split transactions just below $25k limit
        ["2026-09-18", "Operations", "Consulting", "Apex Strategy Group", 12000, 24500, "Pending Approval"], # Split 1
        ["2026-09-19", "Operations", "Consulting", "Apex Strategy Group", 12000, 24500, "Pending Approval"], # Split 2
        ["2026-09-20", "Finance", "Travel", "United Airlines", 2100, 2050, "Paid"],
        ["2026-09-21", "Finance", "Professional Services", "Ernst & Young Advisory", 11500, 11500, "Paid"],
        ["2026-09-22", "HR", "Recruitment", "Spencer Stuart Executive", 8000, 8000, "Paid"],
        ["2026-09-23", "HR", "Office Supplies", "Amazon Business", 1000, 5800, "Paid"],
        ["2026-09-24", "IT", "Software", "Microsoft 365 Copilot", 14000, 14000, "Paid"],
        ["2026-09-25", "IT", "Security Services", "CyberShield Security LLC", 9000, 21500, "Paid"],
        ["2026-09-26", "Operations", "Freight", "Summit Logistics LLC", 4500, 4400, "Paid"],
        ["2026-09-27", "Operations", "Waste Disposal", "EcoClean Solutions", 2100, 2050, "Paid"],
        ["2026-09-28", "Sales", "Travel", "American Airlines", 2900, 2900, "Paid"],
        ["2026-09-29", "Sales", "Conferences", "Global Tech Summit Vegas", 6000, 5800, "Paid"],
        ["2026-09-30", "Finance", "Audit Fees", "PwC External Audit", 15000, 15000, "Paid"]
    ]

    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerows(rows)

    with open(txt_path, "w", encoding="utf-8") as f:
        f.write("OPERATING EXPENSES EXCEL DATASET (LAB 5) - 51 RECORDS\n")
        f.write("="*80 + "\n")
        f.write(f"{'Date':<10} | {'Department':<11} | {'Category':<18} | {'Budget':<7} | {'Actual':<7} | {'Status':<14} | {'Vendor'}\n")
        f.write("-"*80 + "\n")
        for r in rows[1:]:
            f.write(f"{r[0]:<10} | {r[1]:<11} | {r[2]:<18} | ${r[4]:<6} | ${r[5]:<6} | {r[6]:<14} | {r[3]}\n")
    print("Generated Lab 5 assets.")

# ==============================================================================
# LAB 6: POWERPOINT SOURCE SUMMARY
# ==============================================================================
def create_lab6_assets():
    docx_path = os.path.join(DATA_DIR, "management_quarterly_expense_review_summary.docx")
    txt_path = os.path.join(DATA_DIR, "management_quarterly_expense_review_summary.txt")

    content = """EXECUTIVE BRIEFING PACKET: Q3 QUARTERLY EXPENSE MANAGEMENT REVIEW
Prepared For: Executive Committee & Chief Financial Officer (CFO)
Source Data: Q3 Detailed Expense Ledger & Variance Analysis Workpapers
Prepared By: Corporate FP&A & Internal Audit Liaison

1. EXECUTIVE OVERVIEW & MACRO PERFORMANCE
- Total Q3 Operating Budget: $1,540,000 | Total Q3 Actual Spend: $1,822,480
- Total Net Unfavorable Variance: +$282,480 (+18.3% over budget)
- Overall Trend: Three consecutive months of accelerating expenditure driven primarily by two departments: Information Technology and Operations.

2. DEPARTMENTAL PERFORMANCE BREAKDOWN
- IT Department: Budget $385,000 | Actual $532,150 | Variance +$147,150 (+38.2% Unfavorable)
  * Primary Driver: Unbudgeted cloud infrastructure scaling with AWS and unexpected software licenses from CloudMatrix Solutions ($34,500 single invoice) and Datacore Systems.
- Operations Department: Budget $410,000 | Actual $508,450 | Variance +$98,450 (+24.0% Unfavorable)
  * Primary Driver: Heavy reliance on Silverline Management Consulting ($16.5k, $18.0k, and $17.2k monthly runs vs $6.5k budget) and split contract commitments with Apex Strategy Group.
- Sales Department: Budget $360,000 | Actual $412,800 | Variance +$52,800 (+14.7% Unfavorable)
  * Primary Driver: Post-pandemic commercial travel surge, multiple executive dinners exceeding meal policy guidelines, and duplicate airline ticket bookings.
- Human Resources: Budget $195,000 | Actual $192,580 | Variance -$2,420 (-1.2% Favorable)
  * Note: Under-spend in executive coaching offset an unusual surge in Q3 office supplies ($18.4k spend across 142 discrete transactions on Amazon Business).
- Finance Department: Budget $190,000 | Actual $176,500 | Variance -$13,500 (-7.1% Favorable)
  * Note: Strict spend controls and deferred recruitment in accounting staff.

3. KEY CONTROL & GOVERNANCE OBSERVATIONS
- Approval Bypass & Structuring: Identification of back-to-back purchase transactions of $24,500 each to Apex Strategy Group on consecutive days, effectively bypassing the mandatory $25,000 dual-controller approval threshold.
- Duplicate Disbursements: Two identical flight charges for $2,800 to Delta Air Lines processed and paid on 2026-08-14.
- Vendor Contract Governance: Operations has retained Silverline Consulting for 9 consecutive months without competitive bidding or a formal master services agreement (MSA).

4. RECOMMENDED MANAGEMENT INTERVENTIONS
- Step 1: Immediate Procurement Freeze on unbudgeted IT cloud scaling and external management consulting contracts.
- Step 2: Implement SAP system hard-stops preventing the release of invoices without verified three-way match and secondary controller approval.
- Step 3: Require VP-level justification for all corporate entertainment claims exceeding $1,000.
- Step 4: Initiate automated duplicate payment recovery with Delta Air Lines ($2,800 refund).
"""

    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(content)
    
    doc = docx.Document()
    apply_doc_styling(doc, "Management Quarterly Expense Review Summary", "Executive Committee Briefing Source Packet | Q3 FY2026")
    for para in content.split("\n\n"):
        p = doc.add_paragraph(para.strip())
        p.paragraph_format.space_after = Pt(4)
    doc.save(docx_path)
    print("Generated Lab 6 assets.")

# ==============================================================================
# LAB 7: COPILOT IN OUTLOOK EMAIL THREAD
# ==============================================================================
def create_lab7_assets():
    txt_path = os.path.join(DATA_DIR, "audit_communication_email_thread.txt")
    eml_path = os.path.join(DATA_DIR, "audit_communication_email_thread.eml")

    thread_content = """From: Sarah Jenkins <s.jenkins@apexcorp.com>
To: David Chen <d.chen@apexcorp.com>
Cc: Robert Sterling <r.sterling@apexcorp.com>; Maria Santos <m.santos@apexcorp.com>
Date: Monday, October 12, 2026 09:15 AM
Subject: URGENT: Outstanding Documentation for Q3 Internal Audit Sample - Operations & Consulting

Dear David,

I hope you had a productive weekend.

As part of our ongoing Internal Audit review of the Procure-to-Pay process and operating expenses for Q3 FY2026, our team has identified five transactions in the Operations cost center that currently lack mandatory supporting documentation:

1. PO-88210 ($48,500 - Silverline Management Consulting): Missing signed Statement of Work (SOW) and milestone completion sign-off.
2. INV-2026-904 ($16,200 - Crestview Facilities Mgmt): Missing warehouse facility inspection sign-off and explanation of disputed overcharge.
3. PO-88492 ($24,500 - Apex Strategy Group): Missing competitive bidding waiver and proof of deliverable receipt.
4. PO-88493 ($24,500 - Apex Strategy Group): Missing SOW and explanation of split invoicing under the $25,000 threshold.
5. EXP-9912 ($3,450 - Executive Offsite Dinner): Missing itemized receipt and verified attendee roster.

Please provide these documents or written justifications by Thursday, October 15, at 5:00 PM EST so we can finalize our working papers prior to the Audit Committee reporting deadline.

Thank you for your cooperation,
Sarah Jenkins, CIA, CFE
Senior Audit Manager | Internal Audit Department
Apex Global Enterprises

--------------------------------------------------------------------------------
From: David Chen <d.chen@apexcorp.com>
To: Sarah Jenkins <s.jenkins@apexcorp.com>
Cc: Robert Sterling <r.sterling@apexcorp.com>; Maria Santos <m.santos@apexcorp.com>
Date: Tuesday, October 13, 2026 02:40 PM
Subject: RE: URGENT: Outstanding Documentation for Q3 Internal Audit Sample - Operations & Consulting

Hi Sarah,

Thanks for reaching out. We take audit compliance very seriously, and my team has been actively locating the requested records. Here is our status update:

- Item 1 (Silverline Consulting $48,500): Attached is the signed Statement of Work executed by our VP last June. However, the final milestone sign-off memo is still with our Project Director, Marcus Vance, who is traveling. He will sign and submit it by Friday noon.
- Item 2 (Crestview Facilities $16,200): This invoice was flagged by our site supervisor because Crestview billed for overtime sanitation that was not pre-authorized. We have withheld payment and issued a formal dispute letter to Crestview (attached).
- Item 5 (Executive Dinner $3,450): Attached is the detailed credit card merchant receipt and the attendee list (14 senior operations managers celebrating our plant automation launch).

Regarding Items 3 and 4 (the two $24,500 invoices for Apex Strategy Group): Could you please clarify why these are considered "split invoicing"? These were two distinct phase deliveries—Phase 1 was logistics network analysis, and Phase 2 was inventory warehouse layout modeling. Let me know what specific documentation is needed beyond the vendor invoices already in SAP.

Best regards,
David Chen
Vice President, Global Operations
Apex Global Enterprises

--------------------------------------------------------------------------------
From: Sarah Jenkins <s.jenkins@apexcorp.com>
To: David Chen <d.chen@apexcorp.com>
Cc: Robert Sterling <r.sterling@apexcorp.com>; Maria Santos <m.santos@apexcorp.com>
Date: Wednesday, October 14, 2026 10:10 AM
Subject: RE: RE: URGENT: Outstanding Documentation for Q3 Internal Audit Sample - Operations & Consulting

Hi David,

Thank you for the prompt turnaround and for providing the SOW for Silverline, the dispute correspondence for Crestview, and the receipt/attendee roster for the executive dinner. Items 2 and 5 are now marked as resolved in our audit tracker.

Regarding Items 3 & 4 (Apex Strategy Group - $24,500 each):
Under Corporate Procurement Policy FIN-POL-104 (Section 4.2), single projects with an aggregate value exceeding $25,000 may not be subdivided into separate purchase orders or invoices within a 30-day window to circumvent the required VP of Finance / Corporate Controller dual approval. Because both purchase orders were issued on consecutive days (September 18 and September 19) to the same vendor for the same overall supply chain modernization initiative:
1. We require the formal written project charter showing independent scoping and approval.
2. We require the competitive quotation documentation or a formal Sole-Source Justification Form signed by the CFO.
3. We require copies of the tangible final deliverables (reports/models) generated by the consultant.

As a reminder, the audit workpaper freeze is Friday, October 16, at 12:00 PM EST.

Best regards,
Sarah Jenkins, CIA, CFE
Senior Audit Manager | Internal Audit Department

--------------------------------------------------------------------------------
From: David Chen <d.chen@apexcorp.com>
To: Sarah Jenkins <s.jenkins@apexcorp.com>
Cc: Robert Sterling <r.sterling@apexcorp.com>; Maria Santos <m.santos@apexcorp.com>
Date: Thursday, October 15, 2026 04:15 PM
Subject: RE: RE: RE: URGENT: Outstanding Documentation for Q3 Internal Audit Sample - Operations & Consulting

Sarah,

Understood regarding the policy rule on project aggregation. I am compiling the deliverables for Apex Strategy Group now and will have the logistics report and warehouse layout plans uploaded to your SharePoint audit portal by 10:00 AM tomorrow morning.

However, regarding the Sole-Source Justification and competitive bids for Apex Strategy Group: our procurement team did not execute a competitive tender because this vendor was brought in under an emergency operational mandate when our Dallas distribution hub experienced severe automation conveyor shutdowns in late August. I spoke with Maria Santos (Corporate Controller) today, and we are drafting a retrospective Sole-Source Exemption memo for the CFO's counter-signature.

Also, Marcus Vance just returned to the office and has signed off on the Silverline milestone completion report. I will upload that shortly.

Can we have an extension until Monday, October 19, at 12:00 PM EST to secure the CFO's formal counter-signature on the retrospective exemption memo?

Thanks,
David
"""
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(thread_content)
    with open(eml_path, "w", encoding="utf-8") as f:
        f.write(thread_content)
    print("Generated Lab 7 assets.")

# ==============================================================================
# LAB 8: COPILOT IN TEAMS TRANSCRIPT
# ==============================================================================
def create_lab8_assets():
    txt_path = os.path.join(DATA_DIR, "audit_meeting_teams_transcript.txt")
    docx_path = os.path.join(DATA_DIR, "audit_meeting_teams_transcript.docx")

    transcript = """TEAMS MEETING TRANSCRIPT: AUDIT CLEARANCE & REMEDIATION DISCUSSION
Meeting Subject: Q3 Audit Findings Clearance - Procure-to-Pay & Expense Governance
Date & Time: Friday, October 16, 2026 | 02:00 PM - 02:45 PM EST
Meeting Organizer: Robert Sterling (Chief Audit Executive)
Participants:
- Robert Sterling (Audit Director / CAE)
- Sarah Jenkins (Senior Audit Manager - Lead Auditor)
- Maria Santos (Corporate Controller)
- David Chen (VP of Operations)
- Kevin Patel (Accounts Payable Operations Lead)

[00:00:02] Robert Sterling:
Good afternoon everyone. Thank you for joining this working clearance session. The objective today is to review the four draft audit findings from Sarah's P2P review, agree on root causes, and finalize our management action plans, owners, and target completion dates before we submit our formal report to the Audit Committee next Wednesday. Sarah, please summarize where we stand.

[00:01:15] Sarah Jenkins:
Thanks Robert. In summary, we audited $48.2 million in P2P disbursements. Our four primary findings are: First, 14 after-the-fact purchase orders totaling $742k. Second, 8 high-dollar disbursements lacking warehouse receiving slips or proof of service completion. Third, system workflow failures where three consulting disbursements over $50k bypassed the Corporate Controller's required second approval. And fourth, four duplicate vendor master accounts sharing identical Tax IDs and bank accounts.

[00:03:00] David Chen:
Thanks Sarah. Look, on behalf of Operations, I want to emphasize that in late August we faced severe operational downtime at the Dallas distribution hub. We had to bring in specialized conveyor automation engineers from Apex Strategy Group immediately. Raising a requisition, getting three bids, and waiting for SAP workflow approvals would have cost us $200k a day in idle freight. That's why the POs were raised after the work started.

[00:04:30] Maria Santos:
I understand the operational urgency David, but from a SOX control and financial reporting perspective, after-the-fact POs completely defeat our spending authority controls. Furthermore, structuring two $24,500 POs on consecutive days to stay below the $25,000 threshold is a significant control deficiency. If the CFO and Audit Committee see repeated after-the-fact POs, it will be classified as a material control weakness.

[00:06:10] Robert Sterling:
Maria is correct. Emergency procurement provisions exist in Policy FIN-POL-104 Section 5, but they require a verbal notification to the Controller within 24 hours, followed by a formal retroactive exemption memo within 5 business days. Neither occurred in this case.

[00:07:05] David Chen:
Fair point, Robert. We accept the finding. We need a faster emergency procurement channel that remains compliant. What are we proposing for remediation?

[00:08:00] Sarah Jenkins:
We propose three concrete actions: First, configure a system hard-stop in SAP that prevents Accounts Payable from posting any invoice where the invoice date precedes the PO creation date without an attached Emergency Procurement Authorization. Second, conduct a 100% retrospective audit of all consulting contracts over $50k issued in the past 12 months to verify dual-signature compliance. Third, clean up the duplicate vendor records. Kevin, how did those duplicate vendors get created?

[00:09:40] Kevin Patel:
On the duplicate vendors, our AP team analyzed the four vendor profiles Sarah flagged, including Meridian Office Supply. The issue is that regional buyers in procurement currently have access to create vendor master records directly in SAP using transaction code XK01. When a buyer needs an urgent order, instead of checking if the vendor already exists under a slightly different legal name, they just create a new vendor ID. There was no automated Tax ID deduplication check active in SAP.

[00:11:15] Maria Santos:
That is a serious Segregation of Duties issue. Buyers should NEVER have system rights to create vendor master files. That is how fraudulent shell company invoices happen.

[00:12:00] Kevin Patel:
Agreed, Maria. We have already drafted a security change request. We will revoke vendor creation access from all 24 procurement buyers and restrict vendor creation exclusively to the centralized Master Data Governance team.

[00:13:30] Robert Sterling:
Excellent. Let's record decisions and specific action items. Maria, what is the deadline for revoking buyer vendor-creation access?

[00:14:10] Maria Santos:
Kevin Patel will work with IT Security to implement the SAP role revocation by next Friday, October 23. Kevin is the owner.

[00:15:00] Robert Sterling:
Got it. Action Item 1: Revoke SAP vendor creation permissions from procurement buyers and establish centralized vendor onboarding with automated Tax ID matching. Owner: Kevin Patel. Deadline: October 23, 2026. What about the SAP workflow routing fix for consulting invoices over $50k?

[00:16:15] Maria Santos:
IT has already patched the workflow table. We need to run end-to-end regression testing. I will take ownership of the workflow validation. We will complete testing by November 6, 2026. Owner: Maria Santos.

[00:17:30] Robert Sterling:
And David, regarding the retroactive documentation for Apex Strategy Group and establishing an emergency procurement SOP for Operations?

[00:18:10] David Chen:
I will deliver the completed retroactive Sole-Source Exemption memo with the CFO's signature, along with the project deliverables, to Sarah by Monday, October 19 at 5:00 PM. In addition, I will partner with Procurement to roll out a mandatory training refresher on emergency purchasing procedures for all Operations managers by November 15, 2026. Owner: David Chen.

[00:19:45] Sarah Jenkins:
That works for Audit. Once we receive David's documentation on Monday, we will downgrade Finding 1 from High Risk to Medium Risk in our final report to the Audit Committee.

[00:20:30] Robert Sterling:
Perfect. Thank you all for the collaborative spirit. Sarah will publish the finalized audit workpapers and the remediation matrix on Tuesday morning. Meeting adjourned.
"""

    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(transcript)

    doc = docx.Document()
    apply_doc_styling(doc, "Teams Meeting Transcript: Audit Clearance", "Apex Global Enterprises | Internal Audit & Finance Working Session")
    for para in transcript.split("\n\n"):
        p = doc.add_paragraph(para.strip())
        p.paragraph_format.space_after = Pt(4)
    doc.save(docx_path)
    print("Generated Lab 8 assets.")

# ==============================================================================
# LAB 9: FINANCE POLICY ASSISTANT KNOWLEDGE BASE
# ==============================================================================
def create_lab9_assets():
    docx_path = os.path.join(DATA_DIR, "finance_policy_assistant_knowledge_doc.docx")
    txt_path = os.path.join(DATA_DIR, "finance_policy_assistant_knowledge_doc.txt")
    md_path = os.path.join(DATA_DIR, "finance_policy_assistant_knowledge_doc.md")

    policy_content = """APEX GLOBAL ENTERPRISES - CORPORATE POLICY MANUAL
Policy Number: FIN-POL-2026-v4
Title: Employee Business Expense Reimbursement, Travel, and Authorization Framework
Effective Date: January 1, 2026 | Supersedes: FIN-POL-2024-v2
Issuing Authority: Office of the Chief Financial Officer & Corporate Controller
Applies To: All Full-Time, Part-Time, and Contract Employees Worldwide

1. GENERAL REIMBURSEMENT PRINCIPLES
Employees must incur expenses solely for legitimate, authorized business purposes that support corporate objectives. All reimbursement requests must be submitted electronically via the corporate expense portal (Concur) within 30 calendar days of incurring the expense. Claims submitted more than 60 days post-transaction will be automatically declined and require special CFO dispensation.

2. TRAVEL & LODGING GUIDELINES
2.1 Commercial Air Travel:
- Domestic flights (under 5 hours nonstop duration): Mandatory Economy/Coach class.
- Transcontinental or International flights exceeding 5 continuous hours: Premium Economy is permitted.
- Business Class is authorized only for Executive Vice Presidents and C-suite Officers, or for medical necessity with prior written approval from Human Resources.
- Flight bookings must be made at least 14 days in advance through the corporate booking portal (Navan).
2.2 Lodging & Hotel Caps:
- Standard maximum lodging rate is $250 per night (room rate exclusive of taxes) for standard cities.
- High-cost designated metropolitan zones (e.g., New York City, San Francisco, London, Tokyo, Zurich): Maximum rate is $375 per night.
- Incidental hotel expenses (mini-bar, pay-per-view movies, spa services) are strictly non-reimbursable.

3. MEALS & ENTERTAINMENT ALLOWANCES
3.1 Daily Meal Per Diem (Individual Travel):
- Domestic Travel Per Diem cap: $75.00 USD per day ($15 Breakfast, $25 Lunch, $35 Dinner).
- International Travel Per Diem cap: $110.00 USD per day ($20 Breakfast, $35 Lunch, $55 Dinner).
- Individual meals do not require itemized receipts if claimed under the standard per diem method.
3.2 Business & Client Entertainment Meals:
- Permitted when conducting bona fide commercial discussions with active clients or qualified prospects.
- Maximum allowable spend: $125.00 USD per attendee (including food, beverages, tax, and gratuity). Gratuity is capped at a maximum of 20%.
- Mandatory documentation: Detailed itemized merchant receipt AND complete list of all attendees (names, corporate affiliations, business titles, and specific commercial discussion topic).

4. SUPPORTING DOCUMENTATION & RECEIPT THRESHOLDS
4.1 General Rule: Itemized receipts showing merchant name, date, specific items purchased, and transaction amount are mandatory for all single expenditures exceeding $25.00 USD.
4.2 Missing Receipt Affidavit:
- If an original receipt is lost, stolen, or unrecoverable, the employee must complete and sign Form FIN-88 ("Missing Receipt Affidavit").
- Form FIN-88 must be counter-signed by the employee's Department Director.
- An employee may utilize Form FIN-88 a maximum of two (2) times per fiscal year. A third missing receipt in a single fiscal year will not be reimbursed under any circumstances.

5. APPROVAL LIMITS & DELEGATION OF AUTHORITY (DoA)
Every expense claim must be routed through the following approval tier:
- Tier 1: Immediate Direct Manager / Supervisor - Approves claims up to $2,500.00 USD.
- Tier 2: Cost Center Department Director - Approves claims up to $10,000.00 USD.
- Tier 3: Vice President / Divisional Head - Approves claims up to $50,000.00 USD.
- Tier 4: Corporate Controller / Chief Financial Officer - Required for any claim exceeding $50,000.00 USD or any expense submitted by an Officer.
* Self-Approval Prohibited: No employee, regardless of title, may approve their own expense claim or the claim of an immediate supervisor ("Reciprocal Approval" is strictly prohibited).

6. DISBURSEMENT TIMELINES & PAYMENT SLA
- Fully approved expense reports submitted by Tuesday 5:00 PM EST are processed in the weekly Wednesday payment cycle.
- Reimbursements are disbursed via Direct Deposit (ACH/BACS) into the employee's registered payroll bank account within 5 to 7 business days following final approval.
- Payments will not be issued via paper check or cash advance.

7. REJECTIONS, DISPUTES & ESCALATIONS
- If an expense claim is rejected by Accounts Payable due to missing receipts, non-compliant merchant categories, or policy breaches, the employee has ten (10) business days to rectify the defect and resubmit.
- Disputed claims that cannot be resolved between the employee and Accounts Payable must be escalated in writing to the Corporate Controller (controller@apexcorp.com). The Corporate Controller's determination is final.

8. NON-REIMBURSABLE ITEMS
The following expenses are strictly non-reimbursable under corporate funds:
- Personal commuting costs between home and primary office.
- Traffic, speeding, or parking violation fines.
- Airline seat upgrades, flight club memberships, or excess baggage fees for personal items.
- Personal clothing, grooming, toiletries, luggage purchases, or dry cleaning (unless travel exceeds 7 consecutive business days).
- Political campaign donations, charitable contributions, or lottery tickets.
- Alcoholic beverages consumed without an associated business meal or commercial client present.
- Cryptocurrencies, digital assets, or speculative investments.
"""

    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(policy_content)
    with open(md_path, "w", encoding="utf-8") as f:
        f.write("# Apex Corporate Expense & Travel Policy\n\n```\n" + policy_content + "\n```")

    doc = docx.Document()
    apply_doc_styling(doc, "Corporate Expense Reimbursement & Travel Policy", "Apex Global Enterprises | FIN-POL-2026-v4 | Effective Jan 1, 2026")
    for para in policy_content.split("\n\n"):
        p = doc.add_paragraph(para.strip())
        p.paragraph_format.space_after = Pt(4)
    doc.save(docx_path)
    print("Generated Lab 9 assets.")

# ==============================================================================
# LAB 10: INTEGRATED WORKFLOW PACKET
# ==============================================================================
def create_lab10_assets():
    docx_path = os.path.join(DATA_DIR, "integrated_workflow_data_packet.docx")
    txt_path = os.path.join(DATA_DIR, "integrated_workflow_data_packet.txt")

    content = """DAY 2 CAPSTONE MINI-EXERCISE: END-TO-END COPILOT WORKFLOW
Scenario: Critical Cloud Software Variance & Procurement Policy Breach
Case Overview: During the Q3 close review, the finance and audit teams uncovered a severe budget variance in IT Cloud Services.
- Budget: $45,000 | Actual Spend: $98,400 (Variance: +$53,400 or +118.7% over budget).
- Primary Vendor: Datacore Systems Inc (Invoice #INV-2026-8819 for $34,500 dated Sept 2, 2026).
- Audit Finding: The invoice was paid without a valid PO, without VP approval, and without a competitive bidding waiver.

CAPSTONE WORKFLOW PHASES:
Phase 1: Excel / Analyst Agent -> Extract and quantify the variance, calculate percentage deviation, and isolate the vendor transactions.
Phase 2: Word Copilot -> Draft an executive 1-page "Internal Audit Alert Memo" to the CFO and CIO detailing the finding (Condition, Criteria, Cause, Effect, Recommendation).
Phase 3: PowerPoint Copilot -> Generate a 3-slide executive briefing deck ("Q3 IT Cloud Variance & Control Remediation") for the upcoming Executive Committee meeting.
Phase 4: Outlook Copilot -> Draft a professional, collaborative email from Corporate Controller Maria Santos to CIO Dr. Arthur Vance requesting an immediate explanation and remediation meeting.
Phase 5: Teams Copilot -> Prepare concise speaking notes and 4 structured discussion questions for the Audit Director to lead the resolution session.
"""
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(content)

    doc = docx.Document()
    apply_doc_styling(doc, "Integrated Copilot Workflow Data Packet", "Day 2 Capstone Simulation: End-to-End Finance & Audit Execution")
    for para in content.split("\n\n"):
        p = doc.add_paragraph(para.strip())
        p.paragraph_format.space_after = Pt(4)
    doc.save(docx_path)
    print("Generated Lab 10 assets.")

if __name__ == "__main__":
    print("Generating all M365 Copilot Lab assets...")
    create_lab1_assets()
    create_lab2_assets()
    create_lab3_assets()
    create_lab4_assets()
    create_lab5_assets()
    create_lab6_assets()
    create_lab7_assets()
    create_lab8_assets()
    create_lab9_assets()
    create_lab10_assets()
    print("All assets generated successfully in:", DATA_DIR)
