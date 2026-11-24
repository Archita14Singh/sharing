# Procure-to-Pay Audit Findings Report

```
APEX GLOBAL ENTERPRISES - INTERNAL AUDIT REPORT FINDINGS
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

```