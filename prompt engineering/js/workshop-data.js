/**
 * workshop-data.js
 * Comprehensive Educational Content, Datasets, Rubrics, and Model Answers
 * Prompt Engineering Workshop – Finance & Audit
 */

const WORKSHOP_DATA = {
  // Session Configuration & 45-minute Schedule
  schedule: {
    totalMinutes: 45,
    phases: [
      { name: "Core Concepts & R-C-T-C-O", range: "00:00 - 10:00", min: 0, max: 10, target: "concepts", desc: "Learn prompt anatomy, R-C-T-C-O framework, and weak vs effective prompts." },
      { name: "Finance Practical Session", range: "10:00 - 25:00", min: 10, max: 25, target: "finance", desc: "Hands-on prompt writing: Invoices, Expenses, and Financial Reports." },
      { name: "Audit Practical Session", range: "25:00 - 40:00", min: 25, max: 40, target: "audit", desc: "Hands-on prompt writing: Audit Findings, Internal Controls, and Transaction Auditing." },
      { name: "Iterative Lab & Executive Review", range: "40:00 - 45:00", min: 40, max: 45, target: "iterative", desc: "Three-round prompt refinement, score synthesis, and certificate." }
    ]
  },

  // SECTION 1: CORE CONCEPTS
  concepts: {
    whatIsPromptEngineering: {
      title: "What is Prompt Engineering in Finance & Audit?",
      definition: "Prompt Engineering is the practice of structuring, phrasing, and constraining inputs provided to Generative AI models to elicit accurate, deterministic, and auditable business insights.",
      keyTakeaways: [
        "In finance and accounting, an unguided AI model defaults to generic generalities and may hallucinate numbers or formulas.",
        "Prompt engineering transforms AI from a casual chatbot into an analytical co-pilot operating under strict institutional guardrails.",
        "It establishes the scope, criteria, methodology, and verification requirements for every analytical task."
      ]
    },
    whyPromptsMatter: {
      title: "Why Do Prompts Matter for Finance & Audit Professionals?",
      reasons: [
        {
          title: "Eliminating Hallucinations & Arithmetic Errors",
          desc: "Large Language Models predict words based on probabilities. Without explicit constraints, they may invent journal accounts or miscalculate ledger variances.",
          impact: "Auditable Reliability"
        },
        {
          title: "Regulatory Compliance & Non-Accusatory Tone",
          desc: "In internal audit and forensics, labelling an anomaly as 'fraud' prematurely creates legal liability. Prompts must enforce neutral, evidence-based terminology.",
          impact: "Legal & Governance Safety"
        },
        {
          title: "Replicability & Supervisory Workpapers",
          desc: "External regulators (e.g., PCAOB, SEC) require audit trails. A well-engineered prompt can be catalogued in audit workpapers to ensure identical analytical repeatability.",
          impact: "Institutional Compliance"
        },
        {
          title: "Structured, Ingestion-Ready Outputs",
          desc: "Finance teams cannot work with conversational prose. Prompt engineering forces AI to output Markdown tables, CSV schemas, or executive memos ready for ERP or spreadsheet upload.",
          impact: "Operational Efficiency"
        }
      ]
    },
    anatomy: {
      title: "Anatomy of an Effective Prompt",
      overview: "An effective prompt transforms vague intentions into an unambiguous corporate directive. It eliminates guesswork by establishing identity, boundaries, context, and exact deliverables."
    },
    rctcoFramework: {
      title: "The R-C-T-C-O Framework",
      subtitle: "The 5 Pillars of Enterprise Prompt Engineering",
      components: [
        {
          code: "R",
          name: "ROLE",
          question: "Who should the AI act as?",
          explanation: "Assigns a specific professional persona, establishing the domain vocabulary, depth of analytical scrutiny, and behavioral standard.",
          financeExample: "Act as a Senior Financial Controller with 15+ years of experience in US GAAP, SaaS revenue recognition (ASC 606), and working capital management.",
          auditExample: "Act as a Senior Internal Audit Lead specializing in Sarbanes-Oxley (SOX) Section 404 internal control testing and operational risk assessment."
        },
        {
          code: "C",
          name: "CONTEXT",
          question: "What is the background or business situation?",
          explanation: "Provides the scenario, dataset origin, organizational circumstances, and specific business problem being solved.",
          financeExample: "Our mid-market enterprise experienced a 35% spike in unbudgeted cloud infrastructure expenses during Q3, while gross margins compressed from 60% to 51.2%.",
          auditExample: "Atlas Manufacturing recently migrated its ERP system. During the cutover, temporary administrative access was granted to accounts payable staff to expedite backlog payments."
        },
        {
          code: "T",
          name: "TASK",
          question: "What exactly should the AI do?",
          explanation: "Defines the exact analytical procedures, calculations, extractions, or comparative reviews the AI must execute using strong action verbs.",
          financeExample: "Analyze the attached invoice register. Identify missing tax IDs, highlight potential duplicate invoice numbers, isolate amounts exceeding $50,000, and quantify budget variance.",
          auditExample: "Review the draft audit observations. Identify missing supporting evidence, flag ambiguous statements, isolate segregation-of-duties violations, and formulate 3 supervisory questions."
        },
        {
          code: "C",
          name: "CONSTRAINTS",
          question: "What limitations, rules or instructions should AI follow?",
          explanation: "Defines what the AI must NOT do, guardrails against speculation, sets materiality thresholds, and establishes tone requirements.",
          financeExample: "Rely strictly on the provided dataset. Do not assume or extrapolate figures not present. Do not recommend workforce layoffs. Maintain an objective corporate tone.",
          auditExample: "Do not assume or label any transaction as fraudulent; classify anomalies strictly as 'Audit Exceptions Requiring Further Inquiries'. Maintain strict professional skepticism."
        },
        {
          code: "O",
          name: "OUTPUT",
          question: "How should the final response be presented?",
          explanation: "Specifies the visual structure, data schema, column headers, executive summary format, or JSON/table structure.",
          financeExample: "Present your findings in a structured Markdown table with columns: [Invoice Number, Vendor Name, Discrepancy Type, Amount, Impact Rating, Recommended Action], followed by a 3-bullet executive summary.",
          auditExample: "Format your findings in a formal 5-column Audit Observation Matrix: [Condition, Criteria, Cause, Effect/Risk Level, Corrective Recommendation]."
        }
      ]
    }
  },

  // SECTION 2: WEAK VS EFFECTIVE PROMPTS
  beforeAndAfter: [
    {
      id: "finance-comparison",
      track: "Finance",
      scenario: "Reviewing Employee Expense Claims for Irregularities",
      weak: {
        text: "Analyse this expense data.",
        critique: "Fails on all 5 R-C-T-C-O dimensions. No persona is defined, zero context about the expense policy or dataset, no specific analytical tasks (AI doesn't know if it should sum totals, calculate tax, or find errors), no limitations (invites speculation), and no output format specified (will generate a wall of conversational text)."
      },
      improved: {
        text: "Act as a financial analyst. Review the attached employee expense register. Identify unusual expenses, potential duplicate claims and significant spending patterns. Do not assume that an unusual expense is fraudulent. Present the findings in a table containing Employee ID, Expense Category, Amount and Reason for Flagging.",
        rctcoBreakdown: {
          role: "Act as a financial analyst.",
          context: "Review the attached employee expense register.",
          task: "Identify unusual expenses, potential duplicate claims and significant spending patterns.",
          constraints: "Do not assume that an unusual expense is fraudulent.",
          output: "Present the findings in a table containing Employee ID, Expense Category, Amount and Reason for Flagging."
        },
        whyBetter: "Anchors professional analytical behavior, sets boundaries to avoid unfounded accusations of fraud, pinpoints exactly what anomalies to detect, and commands a structured 4-column presentation that can be directly pasted into an internal memorandum."
      }
    },
    {
      id: "audit-comparison",
      track: "Audit",
      scenario: "Internal Audit Review of Manual Journal Entries",
      weak: {
        text: "Check these journal entries.",
        critique: "Vague, directionless, and hazardous for audit purposes. The AI might randomly comment on dates, calculate an average amount, or claim that entries are 'fine' because it lacks criteria for red flags, materiality thresholds, or testing standards."
      },
      improved: {
        text: "Act as a senior internal auditor specializing in SOX controls. Review the attached Q3 manual journal entry register for entries posted on weekends or after 8 PM. Flag any manual entries exceeding $50,000 without a documented secondary approval reference. Highlight potential segregation of duties violations. Present findings in a structured audit exception table with columns: Journal ID, Posting Date/Time, Preparer, Amount, Specific Red Flag, and Recommended Audit Inquiry.",
        rctcoBreakdown: {
          role: "Act as a senior internal auditor specializing in SOX controls.",
          context: "Review the attached Q3 manual journal entry register...",
          task: "for entries posted on weekends or after 8 PM. Flag any manual entries exceeding $50,000 without a documented secondary approval reference. Highlight potential segregation of duties violations.",
          constraints: "Focus specifically on weekend/after-hours entries and thresholds >$50,000 without secondary approval.",
          output: "Present findings in a structured audit exception table with columns: Journal ID, Posting Date/Time, Preparer, Amount, Specific Red Flag, and Recommended Audit Inquiry."
        },
        whyBetter: "Provides audit-grade specificity. Defines non-standard posting timeframes (weekends, post-8 PM), assigns an exact materiality filter ($50,000), checks the specific control mechanism (secondary approval), and formats the output into an auditor workpaper schema."
      }
    }
  ],

  // SECTION 3: PROMPTING TECHNIQUES
  promptingTechniques: [
    {
      id: "zero-shot",
      name: "Zero-Shot Prompting",
      tagline: "Asking the model to execute a task directly without providing prior examples.",
      whenToUse: "Straightforward tasks, standard calculations, general summarizations, or initial document reviews.",
      limitations: "Higher variance in formatting; the AI might use unpredictable categories or classifications.",
      example: "Extract all supplier names and total payment amounts from this vendor payment log."
    },
    {
      id: "few-shot",
      name: "Few-Shot Prompting",
      tagline: "Providing 1 to 3 concrete input-output exemplars before asking the model to process new data.",
      whenToUse: "Complex categorization (e.g., mapping general ledger codes, assigning audit risk levels: Low/Med/High).",
      limitations: "Consumes more prompt space, but drastically increases deterministic consistency.",
      example: "Classify each audit observation into one of three risk categories based on these exemplars:\n\nExample 1: Missing signature on $50 office supply purchase -> Rating: LOW RISK\nExample 2: Buyer has permissions to create new vendor master accounts -> Rating: HIGH RISK (Segregation of Duties)\n\nNow classify: 'Warehouse manager approves scrap write-off of $145,000 without VP authorization' -> Rating: ?"
    },
    {
      id: "role-based",
      name: "Role-Based Prompting",
      tagline: "Assigning an explicit corporate persona and professional background.",
      whenToUse: "When you require domain-specific skepticism, GAAP/IFRS terminology, or supervisory review standards.",
      limitations: "Role alone without constraints can still produce unstructured conversational answers.",
      example: "You are the Head of Internal Audit for a multinational bank preparing for a Federal Reserve supervisory examination..."
    },
    {
      id: "iterative",
      name: "Iterative Prompting",
      tagline: "Progressively refining prompts across multi-turn dialogues to eliminate ambiguity.",
      whenToUse: "Complex exploratory analyses, multi-stage financial modeling, or investigating complex accounting anomalies.",
      limitations: "Requires interactive human oversight rather than single-click automation.",
      example: "Round 1 (Summary) -> Round 2 (Isolate variances > 10%) -> Round 3 (Tabulate root causes and enforce policy constraints)."
    }
  ],

  // SECTION 4: FINANCE PRACTICAL EXERCISES
  financeExercises: [
    {
      id: "fin-ex-1",
      previewContent: "Invoice_Number,Invoice_Date,Due_Date,Vendor_ID,Vendor_Name,Tax_ID,Purchase_Order_Ref,Description,Gross_Amount,Tax_Amount,Net_Amount,Approval_Status,Payment_Terms\nINV-2024-1001,2024-10-01,2024-10-31,VND-4011,Apex Office Supplies,TX-8829104,PO-99210,Quarterly bulk stationery & printer cartridges,\"4,250.00\",340.00,\"3,910.00\",Approved,Net 30\nINV-2024-1002,2024-10-02,2024-11-01,VND-2094,Datacore Systems Inc,TX-1049283,PO-99214,Cloud server hosting monthly retainer,\"18,500.00\",0.00,\"18,500.00\",Approved,Net 30\nINV-2024-1003,2024-10-03,2024-11-02,VND-8831,Summit Logistics LLC,TX-7749201,PO-99220,Inter-warehouse transit & pallet freight,\"7,820.00\",625.60,\"7,194.40\",Approved,Net 30\nINV-2024-1004,2024-10-04,2024-11-03,VND-3392,Crestview Facilities Mgmt,TX-9938210,PO-99228,HVAC quarterly maintenance & filter change,\"12,400.00\",992.00,\"11,408.00\",Approved,Net 30\nINV-2024-1005,2024-10-05,2024-10-20,VND-9912,Omega Strategic Advisors,,,Executive leadership coaching retainer,\"28,500.00\",0.00,\"28,500.00\",Pending,Net 15\nINV-2024-1006,2024-10-06,2024-11-05,VND-1044,Pinnacle Legal Partners,TX-4491029,PO-99245,Contract dispute resolution advisory,\"16,750.00\",0.00,\"16,750.00\",Approved,Net 30\nINV-2024-1007,2024-10-08,2024-11-07,VND-5521,Harbor IT Hardware,TX-6629104,PO-99252,15x Dell Latitude Laptops replacement,\"24,900.00\",\"1,992.00\",\"22,908.00\",Approved,Net 30\nINV-2024-1042,2024-10-10,2024-11-09,VND-7714,Skyline Telecom Network,TX-3391028,PO-99260,VoIP SIP trunking & global conference bridges,\"9,850.00\",788.00,\"9,062.00\",Approved,Net 30\nINV-2024-1009,2024-10-11,2024-11-10,VND-6612,Beacon Security Guards,TX-5519203,PO-99267,On-site security staffing Plant 1 & 2,\"14,300.00\",\"1,144.00\",\"13,156.00\",Approved,Net 30\nINV-2024-1010,2024-10-12,2024-11-11,VND-2094,Datacore Systems Inc,TX-1049283,PO-99275,Database disaster recovery test backup,\"6,200.00\",0.00,\"6,200.00\",Approved,Net 30\nINV-2024-1042,2024-10-16,2024-11-15,VND-7714,Skyline Telecom Network,TX-3391028,PO-99288,VoIP SIP trunking & global conference bridges,\"9,850.00\",788.00,\"9,062.00\",Pending,Net 30\nINV-2024-1012,2024-10-17,2024-11-16,VND-4011,Apex Office Supplies,TX-8829104,PO-99292,Breakroom supplies & coffee service,\"1,850.00\",148.00,\"1,702.00\",Approved,Net 30\nINV-2024-1013,2024-10-18,,VND-8190,Vanguard Industrial Gases,TX-9920145,PO-99301,Liquid nitrogen refill bulk cylinder,\"8,920.00\",,\"8,920.00\",Pending,Net 30\nINV-2024-1014,2024-10-19,2024-11-18,VND-3392,Crestview Facilities Mgmt,TX-9938210,PO-99310,Pest control & sanitation service,\"3,100.00\",248.00,\"2,852.00\",Approved,Net 30\nINV-2024-1015,2024-10-21,2024-11-20,VND-9102,Silverline Management Consulting,TX-1182930,PO-99325,Strategic restructuring advisory Phase 1,\"99,500.00\",0.00,\"99,500.00\",Pending,Net 30\nINV-2024-1016,2024-10-22,2024-11-21,VND-8831,Summit Logistics LLC,TX-7749201,PO-99332,Expedited domestic air cargo freight,\"5,440.00\",435.20,\"5,004.80\",Approved,Net 30\nINV-2024-1017,2024-10-24,2024-11-08,VND-9944,Kestrel Global Advisory,TX-3382910,,Special market research briefing,\"50,000.00\",0.00,\"50,000.00\",Pending,Net 15\nINV-2024-1018,2024-10-25,2024-11-24,VND-1044,Pinnacle Legal Partners,TX-4491029,PO-99348,Trademark filings international Madrid system,\"11,200.00\",0.00,\"11,200.00\",Approved,Net 30\nINV-2024-1019,2024-10-26,2024-11-25,VND-5521,Harbor IT Hardware,TX-6629104,PO-99360,Enterprise SAN Storage Array rack replacement,\"1,250,000.00\",\"100,000.00\",\"1,150,000.00\",Pending,Net 30\nINV-2024-1020,2024-10-28,2024-11-27,VND-6612,Beacon Security Guards,TX-5519203,PO-99371,CCTV camera replacement & access card badges,\"7,600.00\",608.00,\"6,992.00\",Approved,Net 30\n",
      number: 1,
      track: "finance",
      title: "Exercise 1: Invoice Analysis",
      badge: "Accounts Payable & Cash Disbursements",
      scenario: "The finance department receives multiple supplier invoices and wants to review the invoice register before processing payments. You have been provided with the Q4 Invoice Register containing 20 vendor billings.",
      objective: "Write an effective prompt to analyze the invoice register, identify missing invoice metadata, detect potential duplicate invoice numbers, highlight unusual or threshold-skirting amounts, and format findings in an executive table.",
      fileInfo: {
        filename: "finance_exercise_1_invoices.csv",
        type: "CSV Dataset",
        size: "3.6 KB",
        records: 20,
        downloadPath: "data/finance_exercise_1_invoices.csv",
        description: "Contains 20 invoices with deliberate duplicate billings, missing Tax IDs/POs, and anomalous consulting retainers."
      },
      tasks: [
        "Extract invoice details (Vendor Name, Invoice Number, Amount).",
        "Identify missing invoice information (e.g., missing Tax ID or Purchase Order references).",
        "Detect potential duplicate invoice numbers (specifically check INV-2024-1042).",
        "Highlight unusual invoice amounts (e.g., $99,500 just below $100k threshold, or $1.25M hardware spike).",
        "Present findings in a structured, actionable review table."
      ],
      rubricChecklist: [
        { key: "role", label: "Defines financial role (e.g., Accounts Payable Manager, Financial Analyst, Controller)" },
        { key: "context", label: "Specifies business context (reviewing invoice register prior to payment run)" },
        { key: "task", label: "Covers all 4 core analytical actions (missing data, duplicates, unusual amounts, table extraction)" },
        { key: "constraints", label: "Includes clear boundaries (e.g., do not assume fraud, verify threshold, stick to data)" },
        { key: "output", label: "Demands structured output schema (e.g., Markdown table with specified columns)" }
      ],
      modelPrompt: "Act as an Accounts Payable Review Specialist. Review the attached Q4 supplier invoice register prior to weekly payment disbursement. Perform the following four tasks: 1) Identify any invoices with missing mandatory information (such as missing Tax ID or Purchase Order references); 2) Detect potential duplicate invoice numbers or identical billings across dates; 3) Highlight unusual or suspicious invoice amounts, including round figures, values just below internal authorization limits ($100,000), or sudden magnitude spikes; 4) Present all identified discrepancies in a structured Markdown table with columns: [Invoice Number, Vendor Name, Gross Amount, Discrepancy Category, Specific Finding, Recommended Action]. Constraints: Do not assume fraudulent intent; label items as 'Verification Holds'. Rely strictly on the provided dataset without external speculation.",
      modelPromptBreakdown: {
        role: "Act as an Accounts Payable Review Specialist.",
        context: "Review the attached Q4 supplier invoice register prior to weekly payment disbursement.",
        task: "Perform the following four tasks: 1) Identify any invoices with missing mandatory information (such as missing Tax ID or Purchase Order references); 2) Detect potential duplicate invoice numbers or identical billings across dates; 3) Highlight unusual or suspicious invoice amounts, including round figures, values just below internal authorization limits ($100,000), or sudden magnitude spikes;",
        constraints: "Constraints: Do not assume fraudulent intent; label items as 'Verification Holds'. Rely strictly on the provided dataset without external speculation.",
        output: "4) Present all identified discrepancies in a structured Markdown table with columns: [Invoice Number, Vendor Name, Gross Amount, Discrepancy Category, Specific Finding, Recommended Action]."
      },
      whyBetter: "Assigns a specific AP specialist role, ties analysis directly to the pre-payment disbursement milestone, breaks analytical tasks into numbered operational checks, explicitly establishes the $100k authorization ceiling, and prevents premature fraud allegations.",
      simulatedOutput: `### Accounts Payable Pre-Disbursement Review Table

| Invoice Number | Vendor Name | Gross Amount | Discrepancy Category | Specific Finding | Recommended Action |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **INV-2024-1005** | Omega Strategic Advisors | $28,500.00 | Missing Mandatory Data | Tax ID and Purchase Order fields are completely blank. Net 15 terms. | Place on payment hold. Request W-9 and approved PO from hiring manager. |
| **INV-2024-1042** | Skyline Telecom Network | $9,850.00 | **DUPLICATE BILLING** | Appears twice: Line 8 (Oct 10, PO-99260) and Line 11 (Oct 16, PO-99288) for identical $9,850.00 gross amount. | **URGENT HOLD:** Void second submission (Line 11). Contact telecom vendor to verify recurring charge vs billing error. |
| **INV-2024-1013** | Vanguard Industrial Gases | $8,920.00 | Missing Metadata | Due Date is blank and Tax Amount is uncalculated/empty. | Return to vendor for invoice re-issuance with complete payment terms. |
| **INV-2024-1015** | Silverline Mgmt Consulting | $99,500.00 | Threshold Avoidance | $99,500.00 is exactly $500 below the $100,000 Board of Directors sign-off requirement. | Route to Chief Financial Officer for secondary executive sign-off prior to release. |
| **INV-2024-1017** | Kestrel Global Advisory | $50,000.00 | Missing PO & Round Sum | $50,000.00 round figure for 'Special market research' with no attached PO reference. | Verify statement of work and deliverable completion with engagement sponsor. |
| **INV-2024-1019** | Harbor IT Hardware | $1,250,000.00 | Outlier / Magnitude Spike | SAN storage equipment is 15x greater than normal monthly hardware billing. | Perform three-way match against physical receiving dock logs and Board capital expenditure authorization. |

**Summary Recommendation:** Hold payment on 6 out of 20 invoices ($1,446,770 total value) pending operational corroboration.`,
      verificationChecklist: [
        "Verify duplicate invoice numbers by checking the vendor's year-to-date billing statement in ERP.",
        "Check whether Omega Strategic Advisors has a valid W-9 form on file in the vendor master directory.",
        "Corroborate the $99,500 consulting agreement against board committee minutes to ensure no intentional contract structuring.",
        "Inspect the signed receiving dock ticket for the $1.25M SAN storage hardware before bank wire execution."
      ]
    },
    {
      id: "fin-ex-2",
      previewContent: "Claim_ID,Employee_ID,Employee_Name,Department,Expense_Date,Expense_Category,Merchant_Name,Amount,Currency,Receipt_Attached,Business_Purpose,Approval_Status\nEXP-8801,EMP-102,Sarah Jenkins,Marketing,2024-09-02,Meals & Entertainment,Bistro Moderne,84.50,USD,Yes,Lunch meeting with creative branding agency,Approved\nEXP-8802,EMP-102,Sarah Jenkins,Marketing,2024-09-04,Airfare,United Airlines,540.00,USD,Yes,Flight to Chicago Brand Expo 2024,Approved\nEXP-8803,EMP-102,Sarah Jenkins,Marketing,2024-09-06,Lodging,Hyatt Regency Chicago,720.00,USD,Yes,2 nights hotel accommodation Expo,Approved\nEXP-8821,EMP-205,Marcus Vance,Sales,2024-09-14,Airfare,Delta Air Lines,\"1,248.50\",USD,Yes,Round-trip SFO to JFK client pitch,Approved\nEXP-8822,EMP-205,Marcus Vance,Sales,2024-09-15,Lodging,Marriott Marquis NY,950.00,USD,Yes,2 nights client presentations,Approved\nEXP-8823,EMP-205,Marcus Vance,Sales,2024-09-16,Meals & Entertainment,Le Bernardin NYC,\"3,450.00\",USD,Yes,Executive team dinner & celebration,Approved\nEXP-8824,EMP-309,David Chen,Engineering,2024-09-18,Software Subscriptions,GitHub Enterprise,250.00,USD,Yes,Developer seats monthly billing,Approved\nEXP-8825,EMP-309,David Chen,Engineering,2024-09-19,Office Supplies,Amazon Business,115.00,USD,Yes,Ergonomic keyboard and monitor stand,Approved\nEXP-8845,EMP-205,Marcus Vance,Sales,2024-09-14,Airfare,Delta Air Lines,\"1,248.50\",USD,Yes,Round-trip SFO to JFK client sales pitch,Pending\nEXP-8826,EMP-414,Elena Rostova,Operations,2024-09-21,Meals & Entertainment,Corner Cafe Express,49.50,USD,No,Team coffee & morning debrief,Pending\nEXP-8827,EMP-414,Elena Rostova,Operations,2024-09-22,Meals & Entertainment,Corner Cafe Express,49.00,USD,No,Team lunch working session,Pending\nEXP-8828,EMP-414,Elena Rostova,Operations,2024-09-23,Meals & Entertainment,Corner Cafe Express,48.75,USD,No,Client refreshments meeting,Pending\nEXP-8829,EMP-414,Elena Rostova,Operations,2024-09-24,Meals & Entertainment,Corner Cafe Express,49.80,USD,No,Project post-mortem catering,Pending\nEXP-8830,EMP-501,Robert Sterling,Executive,2024-09-27,Lodging,The Ritz-Carlton South Beach,\"1,890.00\",USD,Yes,Executive strategy weekend trip,Approved\nEXP-8831,EMP-102,Sarah Jenkins,Marketing,2024-09-28,Mileage,Personal Vehicle (310 mi),207.70,USD,Yes,Regional client agency visitation,Approved\nEXP-8832,EMP-309,David Chen,Engineering,2024-09-28,Software Subscriptions,JetBrains All Products,490.00,USD,Yes,Annual IDE licenses for dev leads,Approved\nEXP-8833,EMP-602,Claire Dubois,Finance,2024-09-29,Meals & Entertainment,Capital Grille,310.00,USD,Yes,Quarter-end audit closing dinner (4 attendees),Approved\nEXP-8834,EMP-205,Marcus Vance,Sales,2024-09-30,Mileage,Uber Technologies Inc,460.00,USD,Yes,Client airport transfers & Manhattan transit,Pending\nEXP-8835,EMP-602,Claire Dubois,Finance,2024-09-30,Office Supplies,Office Depot,145.20,USD,Yes,Audit document binders and archival boxes,Approved\n",
      number: 2,
      track: "finance",
      title: "Exercise 2: Employee Expense Analysis",
      badge: "Corporate T&E & Policy Enforcement",
      scenario: "The finance team wants to review employee expense claims to identify unusual spending, potential duplicate claims, and policy non-compliance across departments.",
      objective: "Write an effective prompt to summarize total employee expenses, flag potential duplicate expense submissions, highlight threshold circumvention (claims under $50), compare department totals, and identify claims requiring manager inquiry.",
      fileInfo: {
        filename: "finance_exercise_2_expenses.csv",
        type: "CSV Dataset",
        size: "2.9 KB",
        records: 19,
        downloadPath: "data/finance_exercise_2_expenses.csv",
        description: "Contains 19 employee T&E claims with duplicate airline tickets, weekend luxury hotel stays, and structured under-$50 receipts."
      },
      tasks: [
        "Summarise total expenses and departmental breakdown.",
        "Identify unusual spending patterns (e.g., luxury dining exceeding per-head limits).",
        "Flag potential duplicate claims (look for matching amounts, dates, and vendors).",
        "Detect threshold avoidance (e.g., repeated claims just below the $50 receipt requirement).",
        "Present findings in a structured review matrix with follow-up action items."
      ],
      rubricChecklist: [
        { key: "role", label: "Defines financial role (e.g., Corporate Controller, T&E Auditor, Financial Analyst)" },
        { key: "context", label: "Specifies business context (reviewing monthly T&E expense register)" },
        { key: "task", label: "Specifies expense summarization, duplicate detection, and policy violation checks" },
        { key: "constraints", label: "Enforces neutral non-accusatory tone and objective policy thresholds ($50 receipt rule, $100 meal cap)" },
        { key: "output", label: "Demands structured summary and exception table with employee names and action items" }
      ],
      modelPrompt: "Act as a Corporate Travel & Expense (T&E) Compliance Analyst. Review the attached employee expense dataset for September 2024 against corporate travel policies (per-person meal cap: $100; mandatory receipts for claims ≥ $50). Execute the following: 1) Calculate total expenditure by department; 2) Detect exact or near-duplicate claims by employee, merchant, or date; 3) Identify pattern structuring (e.g., multiple consecutive claims just under $50 with missing receipts); 4) Flag policy ceiling violations (e.g., luxury dining or unapproved weekend lodging). Output format: Start with a departmental spending summary table, followed by an 'Expense Exceptions Register' with columns: [Claim ID, Employee Name, Department, Amount, Policy Violation Category, Specific Details, Action Required]. Constraints: Maintain objective corporate compliance phrasing; do not declare claims fraudulent; treat exceptions as 'Pending Corroboration'.",
      modelPromptBreakdown: {
        role: "Act as a Corporate Travel & Expense (T&E) Compliance Analyst.",
        context: "Review the attached employee expense dataset for September 2024 against corporate travel policies (per-person meal cap: $100; mandatory receipts for claims ≥ $50).",
        task: "Execute the following: 1) Calculate total expenditure by department; 2) Detect exact or near-duplicate claims by employee, merchant, or date; 3) Identify pattern structuring (e.g., multiple consecutive claims just under $50 with missing receipts); 4) Flag policy ceiling violations (e.g., luxury dining or unapproved weekend lodging).",
        constraints: "Constraints: Maintain objective corporate compliance phrasing; do not declare claims fraudulent; treat exceptions as 'Pending Corroboration'.",
        output: "Output format: Start with a departmental spending summary table, followed by an 'Expense Exceptions Register' with columns: [Claim ID, Employee Name, Department, Amount, Policy Violation Category, Specific Details, Action Required]."
      },
      whyBetter: "Explicitly equips the AI with the company's internal expense thresholds ($100 meal limit, $50 receiptless cutoff), prompts for both aggregated departmental roll-ups and micro-level transaction flags, and enforces protective compliance nomenclature.",
      simulatedOutput: `### Departmental Expenditure Summary

| Department | Total Claims Count | Total Spend (USD) | % of Total Spend | Primary Cost Driver |
| :--- | :--- | :--- | :--- | :--- |
| **Sales** | 5 claims | $7,357.00 | 56.4% | Airfare, Luxury Dining, Ride Share |
| **Executive** | 1 claim | $1,890.00 | 14.5% | Weekend Resort Lodging |
| **Marketing** | 4 claims | $1,552.20 | 11.9% | Conference Airfare & Lodging |
| **Engineering** | 3 claims | $855.00 | 6.5% | Software Subscriptions & Ergonomics |
| **Finance** | 2 claims | $455.20 | 3.5% | Audit Closing Dinner & Archival Supplies |
| **Operations** | 4 claims | $197.05 | 1.5% | Repetitive Daily Coffee/Meals (<$50) |
| **TOTAL** | **19 claims** | **$13,056.45** | **100.0%** | |

### T&E Exception Register (Pending Corroboration)

| Claim ID | Employee Name | Dept | Amount | Policy Category | Specific Details | Action Required |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **EXP-8845** | Marcus Vance | Sales | $1,248.50 | **DUPLICATE CLAIM** | Matches Claim EXP-8821 ($1,248.50, Delta Air Lines, Sep 14) for identical ticket. | Reject claim EXP-8845 as duplicate billing. Verify Delta ticket e-receipt. |
| **EXP-8823** | Marcus Vance | Sales | $3,450.00 | Meal Ceiling Breach | Dinner at Le Bernardin exceeds $100 per-head cap. Claim lacks attendee itemization. | Request itemized merchant receipt and list of client attendees. |
| **EXP-8826-29** | Elena Rostova | Ops | $197.05 | Structuring / Receipt Avoidance | Four consecutive daily claims ($49.50, $49.00, $48.75, $49.80) at Corner Cafe with NO receipts. | Require manager verification and written receipts for pattern investigation. |
| **EXP-8830** | Robert Sterling | Exec | $1,890.00 | Unsubstantiated Weekend Lodging | 2-night stay at Ritz-Carlton South Beach on Friday/Saturday without client meeting agenda. | Request client engagement agenda or reclassify as personal expense. |`,
      verificationChecklist: [
        "Cross-reference Delta e-ticket ticket numbers (13-digit IATA code) to confirm both claims point to the same seat.",
        "Obtain the itemized credit card receipt for Le Bernardin to verify alcohol-to-food ratio and participant count.",
        "Verify if Elena Rostova was hosting external catering or systematically circumventing the receipt rule.",
        "Check executive employment agreement clauses regarding annual spousal or executive travel allowances."
      ]
    },
    {
      id: "fin-ex-3",
      previewContent: "MERIDIAN GLOBAL TECHNOLOGIES INC. - Q3 2024 FINANCIAL PERFORMANCE REPORT\n================================================================================\nDocument Classification: Internal Financial Management Review\nReporting Period: Three Months Ended September 30, 2024\n\n1. EXECUTIVE SUMMARY:\nMeridian Global Technologies closed Q3 2024 with total net revenues of $44.10M, representing an 8.5% shortfall against budgeted expectations of $48.20M (-$4.10M). Gross margins suffered substantial compression from 60.0% to 51.2% (down 880 bps), driven by unbudgeted cloud infrastructure overruns and supply-chain logistics surcharge premiums. Operating Income fell sharply to $2.40M compared to budgeted $8.10M (-70.4%), triggering debt covenant warning thresholds.\n\n2. FINANCIAL PERFORMANCE SUMMARY TABLE (USD in Millions):\n--------------------------------------------------------------------------------\nMetric                         Budget    Actual    Variance ($)  Variance (%)  Assessment\n--------------------------------------------------------------------------------\nGross Revenue                 $48.20M   $44.10M     -$4.10M         -8.5%      Unfavorable\nCost of Goods Sold (COGS)     $19.30M   $21.50M     +$2.20M        +11.4%      Unfavorable\nGross Profit                  $28.90M   $22.60M     -$6.30M        -21.8%      Unfavorable\nGross Margin %                  60.0%     51.2%    -880 bps        -14.7%      High Alert\nResearch & Development (R&D)   $3.00M    $4.15M     +$1.15M        +38.3%      Unfavorable\nSales & Marketing (S&M)       $11.20M    $9.85M     -$1.35M        -12.1%      Favorable (freeze)\nGeneral & Admin (G&A)          $6.60M    $6.20M     -$0.40M         -6.1%      Favorable\nOperating Income (EBIT)        $8.10M    $2.40M     -$5.70M        -70.4%      Critical Deficit\nOperating Margin %              16.8%      5.4%   -1140 bps        -67.9%      Severe Deficit\n--------------------------------------------------------------------------------\n\n3. REGIONAL REVENUE DYNAMICS:\n- North America: $28.5M vs Budget $27.9M (+2.2%). Continued enterprise seat expansion.\n- EMEA: $11.2M vs Budget $12.1M (-7.4%). Macro softening in DACH region; EUR exchange devaluation.\n- APAC: $4.4M vs Budget $8.2M (-46.3%). Severe contraction following insolvency of regional master distributor (Cathay Cloud Services).\n\n4. COST & VARIANCE DRIVER NOTES:\n- Unplanned Cloud Infrastructure Overrun: AWS/GCP bills increased by $1.8M due to inefficient AI prototype deployments without architectural auto-scaling limits.\n- R&D Surge (+38.3%): $1.15M above plan due to urgent external contractor engagements for genAI compliance tooling.\n- Sales Freeze (-12.1%): S&M variance resulted from a general headcount freeze instituted in August.\n\n5. IDENTIFIED GAPS & MISSING MANAGEMENT DISCLOSURES:\n- Missing Bad Debt Reserve Disclosure: Cathay Cloud Services owes $1.8M in past-due receivables; report is silent on write-off or credit insurance.\n- Omission of Debt Covenants: Minimum Interest Coverage ratio is 2.5x; Q3 drop may cause technical breach.\n- No Q4 Forward Guidance: Absence of updated FY forecasts or remedial operational restructuring plans.\n",
      number: 3,
      track: "finance",
      title: "Exercise 3: Financial Report Summarisation",
      badge: "FP&A & Executive Management Reporting",
      scenario: "A finance manager wants to prepare a concise management summary from the Q3 Financial Performance Report of Meridian Global Technologies Inc. to present to the Chief Financial Officer.",
      objective: "Write an effective prompt to summarize financial performance, analyze significant revenue and cost variances, highlight alarming margin compressions, identify missing disclosures, and formulate 3 strategic recommendations.",
      fileInfo: {
        filename: "finance_exercise_3_financial_report.pdf",
        type: "PDF Document",
        size: "6.7 KB",
        records: "3 Sections",
        downloadPath: "data/finance_exercise_3_financial_report.pdf",
        description: "Official Q3 performance review showing -8.5% revenue shortfall, -70.4% EBIT collapse, and omitted APAC bad debt provisions."
      },
      tasks: [
        "Summarise Q3 financial performance against budget.",
        "Identify significant variances in Revenue, COGS, and R&D.",
        "Highlight important trends (e.g., 880 bps gross margin compression and APAC revenue drop).",
        "Identify missing or unclear information (e.g., unstated bad debt reserves and missing Q4 guidance).",
        "Generate a structured Executive Management Summary."
      ],
      rubricChecklist: [
        { key: "role", label: "Defines financial role (e.g., VP of FP&A, Senior Financial Controller, Finance Manager)" },
        { key: "context", label: "Specifies business context (evaluating Q3 performance report for CFO review)" },
        { key: "task", label: "Requests executive summary, variance drivers breakdown, margin analysis, and gap detection" },
        { key: "constraints", label: "Instructs AI to avoid speculative optimism and highlight missing disclosures" },
        { key: "output", label: "Requires an Executive Memo with KPI scorecard table and prioritized CFO questions" }
      ],
      modelPrompt: "Act as the Vice President of Financial Planning & Analysis (FP&A). Review the attached Q3 2024 Financial Performance Report for Meridian Global Technologies Inc. Prepare an Executive Briefing Memo for the Chief Financial Officer. Your prompt must execute these tasks: 1) Synthesize core revenue and earnings performance against budget in a 4-row KPI Scorecard table with columns: [Metric, Budget, Actual, Variance %, Health Status]; 2) Provide a critical variance analysis explaining the root drivers behind Gross Margin compression (-880 bps) and the Operating Income collapse (-70.4%); 3) Explicitly identify information that is MISSING, ambiguous, or omitted in the report (such as bad-debt provisions for the insolvent APAC partner and Q4 forward guidance); 4) Draft three urgent questions the CFO must ask division heads in the upcoming quarterly review. Constraints: Maintain a direct, conservative financial tone. Do not rationalize poor performance. Ground all figures strictly in the document.",
      modelPromptBreakdown: {
        role: "Act as the Vice President of Financial Planning & Analysis (FP&A).",
        context: "Review the attached Q3 2024 Financial Performance Report for Meridian Global Technologies Inc. Prepare an Executive Briefing Memo for the Chief Financial Officer.",
        task: "Your prompt must: 1) Synthesize core revenue and earnings performance against budget in a 4-row KPI Scorecard table; 2) Provide a critical variance analysis explaining the root drivers behind Gross Margin compression (-880 bps) and the Operating Income collapse (-70.4%); 3) Explicitly identify information that is MISSING, ambiguous, or omitted in the report; 4) Draft three urgent questions the CFO must ask division heads in the upcoming quarterly review.",
        constraints: "Constraints: Maintain a direct, conservative financial tone. Do not rationalize poor performance. Ground all figures strictly in the document.",
        output: "Present as an Executive Briefing Memo with a 4-row KPI scorecard table, bulleted root causes, and numbered questions."
      },
      whyBetter: "Directly instructs the AI to look for what is NOT in the text (the mark of an expert financial analyst), prevents AI from regurgitating fluffy executive excuses, and formats the output directly into a high-stakes C-suite briefing document.",
      simulatedOutput: `### MEMORANDUM: Q3 2024 FINANCIAL PERFORMANCE BRIEFING

**TO:** Chief Financial Officer  
**FROM:** Office of FP&A  
**DATE:** October 2024  
**SUBJECT:** Q3 Performance Variance Analysis & Liquidity Warning  

#### 1. Executive Performance Scorecard
| Metric | Q3 Budget | Q3 Actual | Variance ($) | Variance (%) | Health Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Gross Revenue** | $48.20M | $44.10M | -$4.10M | -8.5% | **UNFAVORABLE** |
| **Gross Profit** | $28.90M | $22.60M | -$6.30M | -21.8% | **CRITICAL DEFICIT** |
| **Gross Margin %** | 60.0% | 51.2% | -880 bps | -14.7% | **MARGIN COMPRESSION** |
| **Operating Income (EBIT)** | $8.10M | $2.40M | -$5.70M | -70.4% | **COVENANT AT RISK** |

#### 2. Key Operational Variance Drivers
* **Severe APAC Deterioration (-46.3%):** Revenue dropped to $4.4M vs $8.2M budget following the unexpected bankruptcy filing of Cathay Cloud Services, our primary regional distributor.
* **Cost of Goods Sold Surge (+11.4%):** COGS rose by $2.20M despite lower unit volume, caused by an unbudgeted $1.8M spike in cloud infrastructure bills (uncontrolled GPU/AI model hosting).
* **R&D Overrun (+38.3%):** R&D spent $4.15M vs $3.00M budget due to urgent third-party contractor engagements for compliance engineering.

#### 3. Critical Information Omissions & Governance Blind Spots
1. **Omission of Bad-Debt Reserve:** The report mentions Cathay Cloud Services' insolvency but fails to disclose whether the $1.8M in outstanding accounts receivable has been written off or reserved.
2. **Debt Covenant Impact Omitted:** The 70.4% decline in operating income severely imperils our 2.5x minimum interest coverage covenant; the report provides zero covenant calculation.
3. **Absence of Q4 Forecast & Remedial Action:** No updated forward guidance is provided to demonstrate how management plans to stabilize cash burn in Q4.

#### 4. Priority Inquiries for Division Leadership
1. **To VP of Engineering:** *"What architectural safeguards have been implemented to throttle cloud compute overages immediately?"*
2. **To Corporate Controller:** *"What is the exact bad debt write-off scheduled for the $1.8M APAC distributor receivables?"*
3. **To Head of Sales:** *"What alternative distribution channels are being mobilized in APAC to recapture lost enterprise volume?"*`,
      verificationChecklist: [
        "Verify credit committee documentation regarding exposure to Cathay Cloud Services.",
        "Recalculate debt-to-EBITDA and interest coverage ratios against credit facility agreements.",
        "Audit cloud service provider invoices to isolate specific microservice billing tags responsible for the $1.8M overrun."
      ]
    }
  ],

  // SECTION 5: AUDIT PRACTICAL EXERCISES
  auditExercises: [
    {
      id: "aud-ex-1",
      previewContent: "ATLAS MANUFACTURING GROUP - INTERNAL AUDIT DIVISION\n================================================================================\nDRAFT AUDIT OBSERVATIONS MEMORANDUM\nEngagement: Operational and Financial Control Assessment (Q3 2024)\nAudit Ref: IA-2024-Q3-OPS | Status: Pending Supervisory Quality Review\n\nOBSERVATION 1: IT ACCESS AND PRIVILEGED DE-PROVISIONING\n--------------------------------------------------------------------------------\n- Condition: Some terminated employees still had active ERP logins after leaving the company.\n- Criteria: Standard IT security policies require prompt account termination upon separation.\n- Cause: Human Resources does not always notify the IT helpdesk in time when employees depart.\n- Effect: Unauthorized persons could potentially log in and tamper with financial data.\n- Recommendation: HR and IT should communicate better and hold monthly synchronization meetings.\n[AUDIT SUPERVISOR NOTES]:\n* Ambiguity: What is 'some'? Exact sample count missing (e.g. 8 of 25 sampled).\n* Missing evidence: No log inspection to verify whether accounts were accessed post-termination.\n* Vague recommendation: Needs automated HR-to-IT ticketing API or 24-hour SLA.\n\nOBSERVATION 2: FIXED ASSET TAGGING AND PHYSICAL VERIFICATION\n--------------------------------------------------------------------------------\n- Condition: Fixed asset tags were missing from several factory machines in Plant 3.\n- Criteria: Fixed Asset Policy Sec 4.2 states all capital assets >$5,000 must display barcoded ID tags.\n- Cause: Maintenance technicians replaced machine casing covers during maintenance without re-tagging.\n- Effect: Potential risk of asset misappropriation or inaccurate plant depreciation schedules.\n- Recommendation: Plant supervisors should conduct an immediate recount of all machines.\n[AUDIT SUPERVISOR NOTES]:\n* Lack of quantification: Total asset value at risk unknown.\n* Incomplete scope: Was Plant 1 and Plant 2 inspected?\n* Weak corrective action: Needs formal reconciliation between fixed asset register and physical tags.\n\nOBSERVATION 3: VENDOR MASTER FILE MODIFICATION CONTROLS\n--------------------------------------------------------------------------------\n- Condition: Vendor bank account numbers were changed in the ERP following email requests without secondary callback.\n- Criteria: Treasury Control Standard TCS-10 requires authenticated out-of-band voice callback to verified number.\n- Cause: AP staff felt pressured by rush payment deadlines from procurement coordinators.\n- Effect: Critical exposure to Business Email Compromise (BEC) and diversion of electronic disbursements.\n- Recommendation: Retrain AP staff on callback verification procedures.\n[AUDIT SUPERVISOR NOTES]:\n* Severe Risk: No forensic payment lookback mentioned! Did any fraudulent funds leave the company?\n* Missing timeframe: What audit period was sampled? How many vendor bank changes occurred?\n",
      number: 1,
      track: "audit",
      title: "Exercise 1: Audit Observation Review",
      badge: "Internal Audit Workpaper Quality Assurance",
      scenario: "An internal audit lead is reviewing draft audit observations submitted by junior auditors for the Atlas Manufacturing Group operational review before finalising the audit committee report.",
      objective: "Write an effective prompt to review draft audit observations, identify missing supporting evidence, highlight ambiguous or subjective statements, articulate actual operational risks, and suggest supervisory follow-up inquiries.",
      fileInfo: {
        filename: "audit_exercise_1_observations.pdf",
        type: "PDF Document",
        size: "6.0 KB",
        records: "3 Observations",
        downloadPath: "data/audit_exercise_1_observations.pdf",
        description: "Draft internal audit memorandum containing vague observations, missing sample sizes, and unquantified BEC risks."
      },
      tasks: [
        "Summarise the 3 draft audit observations.",
        "Identify missing supporting evidence (sample sizes, testing populations, dollar valuations).",
        "Identify unclear or vague statements (e.g., 'some employees', 'several machines').",
        "Highlight potential systemic risks (e.g., Business Email Compromise, unauthorized ERP access).",
        "Suggest supervisory follow-up questions for the audit team."
      ],
      rubricChecklist: [
        { key: "role", label: "Defines audit supervisory role (e.g., Internal Audit Manager, Quality Assurance Reviewer)" },
        { key: "context", label: "Specifies business context (reviewing draft workpapers before Audit Committee issuance)" },
        { key: "task", label: "Directs identification of missing evidence, vague language, risk escalation, and supervisory questions" },
        { key: "constraints", label: "Requires adherence to IIA Standards (5 C's: Condition, Criteria, Cause, Effect, Corrective Action)" },
        { key: "output", label: "Demands structured Quality Review Matrix with specific revision directives" }
      ],
      modelPrompt: "Act as an Internal Audit Director conducting a supervisory quality review under IIA International Standards. Review the attached draft audit findings memorandum for Atlas Manufacturing Group. Perform the following four tasks: 1) Evaluate each finding against the 5 C's of audit reporting (Condition, Criteria, Cause, Consequence/Effect, and Corrective Action); 2) Identify vague, unsubstantiated statements (such as 'some employees' or 'several machines') and specify the exact missing evidence (e.g., sample size, testing population, dollar impact); 3) Assess the severity of unquantified risks, especially Business Email Compromise (BEC) in Finding 3; 4) Formulate 3 supervisory remediation instructions the audit staff must complete before this report goes to the Audit Committee. Constraints: Do not accept vague assertions; demand quantified empirical proof for all assertions. Do not assume fraudulent intent; maintain strict objective standards. Present your analysis in a structured Workpaper Quality Review Table with columns: [Finding Title, Stated Defect, Missing Evidence/Ambiguity, Audit Risk Level, Required Workpaper Revision].",
      modelPromptBreakdown: {
        role: "Act as an Internal Audit Director conducting a supervisory quality review under IIA International Standards.",
        context: "Review the attached draft audit findings memorandum for Atlas Manufacturing Group.",
        task: "Perform the following four tasks: 1) Evaluate each finding against the 5 C's of audit reporting; 2) Identify vague, unsubstantiated statements and specify exact missing evidence; 3) Assess severity of unquantified risks, especially BEC in Finding 3; 4) Formulate 3 supervisory remediation instructions;",
        constraints: "Adhere strictly to IIA professional practice standards; demand quantified empirical proof for all assertions.",
        output: "Present your analysis in a structured Workpaper Quality Review Table with columns: [Finding Title, Stated Defect, Missing Evidence/Ambiguity, Audit Risk Level, Required Workpaper Revision]."
      },
      whyBetter: "Invokes the recognized 5 C's audit quality framework, focuses specifically on removing subjective language that would undermine audit credibility, and provides actionable supervisory coaching rather than generic editorial commentary.",
      simulatedOutput: `### Internal Audit Supervisory Workpaper Quality Review

| Finding Title | Stated Defect | Missing Evidence / Ambiguity | Audit Risk Level | Required Workpaper Revision |
| :--- | :--- | :--- | :--- | :--- |
| **Finding 1: IT Access & De-provisioning** | Active ERP logins for terminated staff. | **Sample size unknown:** 'Some employees' is subjective. Does not state how many accounts were tested (e.g., 5 of 20), how long accounts remained active post-termination, or whether logs show post-termination logins. | **HIGH** | Quantify testing sample (X of Y sampled). Inspect ERP system access logs to confirm whether any post-separation transactions were executed. |
| **Finding 2: Fixed Asset Tagging** | Missing tags on factory equipment in Plant 3. | **Financial impact omitted:** Does not state the net book value of untagged assets. Did not verify whether untagged assets correspond to active items on the Fixed Asset Register. | **MEDIUM** | Perform physical-to-register tag reconciliation. State total acquisition cost and net book value of unverified equipment. |
| **Finding 3: Vendor Master Bank Modifications** | Bank accounts changed via email without callback. | **Forensic lookback missing:** Does not state if any electronic disbursements were actually paid to unauthorized accounts. Omitted total vendor population sampled. | **CRITICAL** | **IMMEDIATE FORENSIC AUDIT:** Review all cash disbursements to these modified bank accounts over the last 12 months. Enforce strict 100% out-of-band callback confirmation. |

### Supervisory Action Directives:
1. Reject Finding 1 until HR separation tickets are reconciled against Active Directory deactivation timestamps.
2. Direct the Senior Auditor to run an ERP forensic script matching vendor bank account changes against corporate payment logs to confirm zero unauthorized wire releases.`,
      verificationChecklist: [
        "Verify HR off-boarding tickets against Active Directory timestamps to quantify de-provisioning lag in days.",
        "Execute a 100% automated script matching employee bank details against vendor master bank accounts.",
        "Inspect the physical fixed asset sub-ledger for Plant 3 and verify insurance policy coverage for un-tagged machinery."
      ]
    },
    {
      id: "aud-ex-2",
      previewContent: "APEX GLOBAL CORPORATION - CORPORATE GOVERNANCE POLICY\n================================================================================\nPolicy Document: POL-FIN-204 | Revision: 4.1\nTitle: Global Procurement, Purchasing Authority, and Payment Disbursement Framework\nEffective Date: January 1, 2024 | Next Review: December 2025\nTarget Audience: All Employees, Procurement Officers, Accounts Payable, Finance Directors\n\nSECTION 1: PURCHASE REQUISITIONS & COMPETITIVE BIDDING THRESHOLDS\n1.1 Purchases under $15,000: Competitive bidding is optional. Verbal quotes are acceptable without mandatory document retention.\n1.2 Purchases $15,000 to $100,000: Minimum of two written competitive supplier quotations required prior to PO issuance.\n1.3 Purchases exceeding $100,000: Mandatory formal RFP process managed by the Central Procurement Committee with at least 3 qualified tenders.\n1.4 Sole Source Justifications: Permitted with written authorization from Department Head only.\n\nSECTION 2: VENDOR ONBOARDING & ERP MASTER FILE MAINTENANCE\n2.1 Procurement Officers and Buyers are granted operational permissions to create new vendor profiles directly in the ERP system to expedite urgent onboarding.\n2.2 Vendor Tax ID and W-9/W-8BEN documentation is recommended upon initial setup, but can be deferred until the second payment cycle.\n2.3 Bank detail updates can be processed based on signed letterhead attached to supplier email.\n\nSECTION 3: GOODS RECEIPT & THREE-WAY MATCHING CONTROLS\n3.1 Automated Three-Way Matching (Purchase Order, Warehouse Receiving Slip, and Vendor Invoice) is strictly enforced for all invoices exceeding $25,000.\n3.2 Invoices below $25,000 are exempt from three-way matching and require only Department Manager email sign-off before payment scheduling.\n\nSECTION 4: PAYMENT APPROVAL MATRIX (DELEGATION OF AUTHORITY)\n4.1 Department Director: Sole signature authority up to $250,000 for budgeted operational expenditures.\n4.2 VP of Finance / Corporate Controller: Dual signature required for all disbursements exceeding $250,000.\n4.3 Emergency Wire Disbursements: In time-critical operational emergencies, wire transfers can be executed based on email or verbal consent from any C-suite executive, with formal documentation submitted within 30 business days.\n\nSECTION 5: MONITORING & AUDIT CLAUSES\n5.1 Procurement logs shall be archived for 3 years.\n5.2 Periodic audit reviews are scheduled on an ad-hoc basis as determined by department leadership.\n",
      number: 2,
      track: "audit",
      title: "Exercise 2: Internal Control Review",
      badge: "SOX 404 & Policy Governance Review",
      scenario: "An organisation wants its internal audit team to conduct a control gap assessment of its newly drafted Procurement & Payment Authorization Framework (Policy POL-FIN-204).",
      objective: "Write an effective prompt to summarize key policy controls, identify critical internal control design weaknesses, isolate missing approval requirements, highlight segregation-of-duties violations, and suggest enhanced audit testing procedures.",
      fileInfo: {
        filename: "audit_exercise_2_procurement_control_policy.pdf",
        type: "PDF Document",
        size: "5.2 KB",
        records: "5 Sections",
        downloadPath: "data/audit_exercise_2_procurement_control_policy.pdf",
        description: "Official procurement policy featuring high-risk control loopholes: buyer vendor-creation access and waived 3-way match under $25k."
      },
      tasks: [
        "Summarise key controls established in the policy.",
        "Identify potential control weaknesses and policy design loopholes.",
        "Identify missing approval requirements (e.g., emergency wire transfers).",
        "Highlight serious Segregation-of-Duties (SoD) conflicts (e.g., Buyer vendor-creation access).",
        "Suggest additional internal audit procedures and policy revisions."
      ],
      rubricChecklist: [
        { key: "role", label: "Defines audit role (e.g., Senior Internal Controls Auditor, SOX Compliance Lead)" },
        { key: "context", label: "Specifies business context (evaluating Policy POL-FIN-204 for design effectiveness)" },
        { key: "task", label: "Directs identification of SoD breaches, approval thresholds, three-way match loopholes, and audit tests" },
        { key: "constraints", label: "Focuses on COSO internal control framework principles; highlights fraud opportunities" },
        { key: "output", label: "Demands a Control Deficiency Matrix categorizing findings by severity (Deficiency, Significant Deficiency, Material Weakness)" }
      ],
      modelPrompt: "Act as a Senior Internal Controls Auditor and SOX Subject Matter Expert. Review the attached Procurement and Payment Authorization Framework (Policy POL-FIN-204) to evaluate its control design effectiveness under the COSO Internal Control Integrated Framework. Your prompt must: 1) Identify and analyze critical Segregation of Duties (SoD) conflicts (specifically Section 2.1 allowing Procurement Buyers to create vendor master profiles); 2) Identify dangerous threshold loopholes (specifically Section 3.2 waiving Three-Way Matching for invoices below $25,000, and Section 1.1 allowing verbal quotes without documentation); 3) Evaluate wire transfer disbursement controls in Section 4.3; 4) Format findings into a formal Internal Control Deficiency Matrix with columns: [Policy Section, Control Design Flaw, Potential Fraud/Operational Risk, Severity (Material Weakness / Significant Deficiency / Control Deficiency), Recommended Policy Revision & Audit Test Procedure]. Constraints: Maintain rigorous internal control terminology; do not soften ratings.",
      modelPromptBreakdown: {
        role: "Act as a Senior Internal Controls Auditor and SOX Subject Matter Expert.",
        context: "Review the attached Procurement and Payment Authorization Framework (Policy POL-FIN-204) to evaluate its control design effectiveness under the COSO Internal Control Integrated Framework.",
        task: "Your prompt must: 1) Identify and analyze critical Segregation of Duties conflicts; 2) Identify dangerous threshold loopholes; 3) Evaluate wire transfer disbursement controls; 4) Format findings into a formal Internal Control Deficiency Matrix;",
        constraints: "Maintain rigorous internal control terminology; do not soften ratings; apply strict COSO principles.",
        output: "Format findings into a formal Internal Control Deficiency Matrix with columns: [Policy Section, Control Design Flaw, Potential Fraud/Operational Risk, Severity, Recommended Policy Revision & Audit Test Procedure]."
      },
      whyBetter: "Applies standard professional severity classifications (Material Weakness vs Significant Deficiency), pinpoints specific high-risk clauses in the policy text, and connects each flaw directly to concrete audit test procedures.",
      simulatedOutput: `### Internal Control Deficiency Matrix: Policy POL-FIN-204 Review

| Policy Section | Control Design Flaw | Potential Fraud / Operational Risk | Severity Classification | Recommended Policy Revision & Audit Test |
| :--- | :--- | :--- | :--- | :--- |
| **Sec 2.1: Vendor Creation** | Procurement Buyers are granted system permissions to create new vendor profiles in ERP. | **CRITICAL SoD BREACH:** A single rogue buyer can create a fictitious vendor, issue a PO, and approve receipt of goods, orchestrating complete ghost-vendor fraud. | **MATERIAL WEAKNESS** | **Revision:** Restrict vendor master creation exclusively to an independent Vendor Master Data team. **Audit Test:** Test ERP role permissions for all procurement personnel. |
| **Sec 3.2: 3-Way Match** | Automated Three-Way Matching waived for all invoices under $25,000 (requires only email sign-off). | **PAYMENT WITHOUT RECEIPT:** Invoices up to $24,999.99 can be disbursed without proof of goods delivery. Facilitates invoice splitting and phantom inventory billing. | **SIGNIFICANT DEFICIENCY** | **Revision:** Lower three-way match exemption to $2,500. **Audit Test:** Run CAATs script to isolate all invoices between $20,000 and $24,999 to detect split billing. |
| **Sec 1.1: Bidding** | Purchases < $15,000 do not require written quotes; verbal quotes accepted without record retention. | **BID RIGGING & FAVORITISM:** Complete lack of audit trail permits nepotism and supplier kickbacks. | **CONTROL DEFICIENCY** | **Revision:** Require minimum of 2 written quotes for purchases >$5,000; retain quotes in central ERP repository. |
| **Sec 4.3: Emergency Wires** | Emergency wires permitted via unauthenticated email from any Officer, documentation due in 30 days. | **BUSINESS EMAIL COMPROMISE (BEC):** High susceptibility to spoofed executive email fraud leading to irreversible wire disbursements. | **MATERIAL WEAKNESS** | **Revision:** Prohibit wire release without dual voice-callback and treasury controller verification. |`,
      verificationChecklist: [
        "Audit ERP user privilege matrices to identify any users possessing both PO generation and Vendor Master edit rights.",
        "Extract all historical disbursements under $25,000 to identify suppliers with recurring $24,500 invoices lacking receiving tickets.",
        "Verify bank wire settlement logs to identify emergency wires executed without secondary controller sign-off."
      ]
    },
    {
      id: "aud-ex-3",
      previewContent: "Transaction_ID,Posting_Date,Posting_Time,Account_Code,Account_Description,Debit_Amount,Credit_Amount,Preparer_ID,Approver_ID,Vendor_or_Entity,Description,Payment_Method\nTXN-90401,2024-10-02,09:14:22,5010,Office Administrative Expense,\"2,450.00\",0.00,PREP-104,APPR-201,Quill Corp,Bulk toner & paper reams,ACH\nTXN-90402,2024-10-03,11:25:40,6020,IT Maintenance & Software,\"14,500.00\",0.00,PREP-108,APPR-205,Cisco Systems,Network switch support renewal,ACH\nTXN-90390,2024-10-04,14:10:12,6030,Cloud Computing Infrastructure,\"38,450.00\",0.00,PREP-108,APPR-205,Global Cloud Infrastructure,AWS hosting billing Inv #INV-88912,Wire\nTXN-90404,2024-10-05,16:45:00,5040,Facilities Rent & Utilities,\"26,000.00\",0.00,PREP-102,APPR-202,Hudson Commercial Realty,HQ Floor 4 monthly lease,Wire\nTXN-90412,2024-10-06,02:47:18,6090,Special Strategic Projects,\"74,200.00\",0.00,JSMITH,JSMITH,Apex Horizon Advisory Ltd,Consulting services phase II,Wire\nTXN-90406,2024-10-08,10:05:11,5020,Travel & Entertainment,\"3,820.00\",0.00,PREP-105,APPR-204,American Express Corp,Corporate card settlement cycle 10,ACH\nTXN-90430,2024-10-10,13:40:05,5080,Contract Logistics Services,\"9,850.00\",0.00,PREP-112,APPR-201,Vanguard Logistics Ltd,Expedited warehouse transfer batch A,ACH\nTXN-90431,2024-10-10,13:54:19,5080,Contract Logistics Services,\"9,920.00\",0.00,PREP-112,APPR-201,Vanguard Logistics Ltd,Expedited warehouse transfer batch B,ACH\nTXN-90409,2024-10-12,15:20:30,5010,Office Administrative Expense,\"1,200.00\",0.00,PREP-104,APPR-201,Staples Business Adv,Breakroom supplies,ACH\nTXN-90455,2024-10-15,17:15:00,6090,Special Strategic Projects,\"100,000.00\",0.00,PREP-109,APPR-203,Apex Strategic Advisory Ltd,Q3 Facilitation Services Retainer,Wire\nTXN-90466,2024-10-17,16:58:44,7050,Miscellaneous Operating,\"45,000.00\",0.00,PREP-102,APPR-202,Bermuda Holdings Special Purpose LLC,Emergency settlement agreement,Check\nTXN-90472,2024-10-19,11:05:32,6030,Cloud Computing Infrastructure,\"38,450.00\",0.00,PREP-108,APPR-205,Global Cloud Infrastructure,AWS hosting billing Inv #INV-88912,Wire\nTXN-90413,2024-10-21,10:30:15,5070,Marketing & Public Relations,\"18,900.00\",0.00,PREP-105,APPR-204,Ogilvy Brand Partners,Digital ad placement campaign,ACH\nTXN-90488,2024-10-24,19:12:00,6010,Equipment Maintenance,\"29,800.00\",0.00,APPR-201,APPR-201,Titan Machinery Repair,Press calibration & hydraulic seal,ACH\nTXN-90415,2024-10-26,14:22:18,5010,Office Administrative Expense,\"3,150.00\",0.00,PREP-104,APPR-201,FedEx Express Shipping,Monthly express document pouches,ACH\n",
      number: 3,
      track: "audit",
      title: "Exercise 3: Transaction Audit Analysis",
      badge: "Forensic Data Analytics & Anomaly Detection",
      scenario: "An internal audit team is reviewing 15 general ledger transactions from the October Cash Disbursements and Operational Expense Ledger to identify unusual activities, threshold circumventions, and duplicate payments.",
      objective: "Write an effective prompt to identify unusual transaction patterns, detect exact duplicate payments, detect transactions posted during non-business hours, flag segregation of duties breaches (Preparer = Approver), and highlight split transactions.",
      fileInfo: {
        filename: "audit_exercise_3_transactions.csv",
        type: "CSV Dataset",
        size: "2.5 KB",
        records: 15,
        downloadPath: "data/audit_exercise_3_transactions.csv",
        description: "General ledger disbursement transactions with weekend 2 AM postings, self-approvals, split payments, and duplicate wire entries."
      },
      tasks: [
        "Identify unusual transactions (suspicious round numbers, vague descriptions).",
        "Detect potential duplicate payments (same amount, vendor, and invoice number).",
        "Identify unusual transaction timings (e.g., weekend 2:47 AM wire transfers).",
        "Flag segregation of duties violations where Preparer ID matches Approver ID.",
        "Present findings in a structured Audit Exception Log with Transaction IDs and risk rationale."
      ],
      rubricChecklist: [
        { key: "role", label: "Defines forensic audit role (e.g., Forensic Data Auditor, Internal Audit Specialist)" },
        { key: "context", label: "Specifies business context (analyzing general ledger disbursement register)" },
        { key: "task", label: "Directs detection of duplicates, timing anomalies, self-approvals, round numbers, and structuring" },
        { key: "constraints", label: "Enforces objective classification (e.g., label as 'Audit Exception' rather than fraud)" },
        { key: "output", label: "Demands a structured Audit Anomaly Register with Transaction IDs, Red Flag Category, and Audit Inquiry" }
      ],
      modelPrompt: "Act as a Forensic Data Auditor specializing in general ledger fraud detection. Review the attached October Cash Disbursements Register. Analyze the data for forensic red flags: 1) Detect Segregation of Duties violations where the Preparer ID is identical to the Approver ID; 2) Isolate transactions posted during non-standard hours (weekends or between 8 PM and 6 AM); 3) Identify exact duplicate disbursements matching on amount, vendor, and invoice reference; 4) Detect structured payments split into multiple disbursements just below the $10,000 approval ceiling; 5) Flag suspicious round-sum amounts ($100,000) or high-risk offshore recipients. Output format: Present findings in a structured 'Disbursement Anomaly Register' with columns: [Transaction ID, Posting Date/Time, Amount, Vendor, Exception Type, Forensic Red Flag Description, Recommended Audit Procedure]. Constraints: Do not label transactions as fraudulent; categorize them strictly as 'High-Priority Audit Exceptions'.",
      modelPromptBreakdown: {
        role: "Act as a Forensic Data Auditor specializing in general ledger fraud detection.",
        context: "Review the attached October Cash Disbursements Register.",
        task: "Analyze the data for forensic red flags: 1) Detect Segregation of Duties violations where Preparer ID = Approver ID; 2) Isolate non-standard hour transactions; 3) Identify exact duplicate disbursements; 4) Detect structured payments under $10,000; 5) Flag suspicious round-sum amounts ($100,000) or high-risk offshore recipients.",
        constraints: "Constraints: Do not label transactions as fraudulent; categorize them strictly as 'High-Priority Audit Exceptions'.",
        output: "Output format: Present findings in a structured 'Disbursement Anomaly Register' with columns: [Transaction ID, Posting Date/Time, Amount, Vendor, Exception Type, Forensic Red Flag Description, Recommended Audit Procedure]."
      },
      whyBetter: "Specifies exact forensic testing patterns (time-of-day anomalies, self-approvals, structuring, round sums) rather than asking for general anomalies, and mandates transaction ID tracing for audit workpaper referencing.",
      simulatedOutput: `### Forensic Disbursement Anomaly Register

| Transaction ID | Posting Date / Time | Amount | Vendor / Entity | Exception Type | Forensic Red Flag Description | Recommended Audit Procedure |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TXN-90412** | 2024-10-06 02:47:18 (Sunday) | $74,200.00 | Apex Horizon Advisory Ltd | **Self-Approval & Off-Hours** | Posted at 2:47 AM on Sunday. **Preparer 'JSMITH' is identical to Approver 'JSMITH'.** | Inspect user management logs for JSMITH. Obtain signed contract and verify corporate IP address used for wire entry. |
| **TXN-90472** | 2024-10-19 11:05:32 | $38,450.00 | Global Cloud Infrastructure | **DUPLICATE WIRE PAYMENT** | Exact duplicate of TXN-90390 (Oct 04) for $38,450.00 with identical invoice reference 'INV-88912'. | **IMMEDIATE ACTION:** Contact bank to issue wire recall or obtain credit memo from vendor. |
| **TXN-90430** & **TXN-90431** | 2024-10-10 13:40:05 & 13:54:19 | $9,850.00 & $9,920.00 | Vanguard Logistics Ltd | **STRUCTURING / SPLIT BILLING** | Two consecutive disbursements posted 14 minutes apart to same vendor totaling $19,770, circumventing the $10,000 approval limit. | Aggregate vendor volume; interview Preparer PREP-112 regarding intentional invoice splitting. |
| **TXN-90455** | 2024-10-15 17:15:00 | $100,000.00 | Apex Strategic Advisory Ltd | **Suspicious Round Sum** | Even $100,000.00 wire with vague narrative 'Q3 Facilitation Services'. | Inspect statement of work, deliverables, and verify beneficial ownership of advisory entity. |
| **TXN-90466** | 2024-10-17 16:58:44 | $45,000.00 | Bermuda Holdings SP LLC | **High-Risk Entity / Manual Check** | Manual check issued to offshore LLC for 'Emergency settlement' without prior vendor history. | Subpoena legal department settlement docket and verify board authorization. |
| **TXN-90488** | 2024-10-24 19:12:00 | $29,800.00 | Titan Machinery Repair | **Segregation of Duties Breach** | Approver APPR-201 also prepared the entry. | Review APPR-201 system permissions and revoke transactional entry rights. |`,
      verificationChecklist: [
        "Pull ERP user role matrix to verify why JSMITH possessed dual creator and approver capabilities.",
        "Contact Global Cloud Infrastructure accounting to confirm duplicate receipt of $38,450 wire.",
        "Perform anti-money laundering (AML) and ultimate beneficial ownership (UBO) lookup on Bermuda Holdings Special Purpose LLC."
      ]
    }
  ],

  // SECTION 9: ITERATIVE PROMPTING EXERCISE
  iterativeExercise: {
    title: "Iterative Prompting Lab: 3-Round Refinement",
    scenario: "You are tasked with reviewing high-risk vendor wire disbursements in an internal audit department. Through three progressive rounds, you will observe how adding business context, analytical instructions, audit constraints, and structured output formats dramatically improves prompt quality and AI response utility.",
    rounds: [
      {
        round: 1,
        name: "Round 1: Initial Basic Prompt",
        goal: "Write an initial prompt to examine vendor payments.",
        starterPrompt: "Look at the vendor payment register and tell me what looks weird or wrong.",
        description: "Observe what happens when a beginner writes a casual, unstructured prompt. The AI lacks role identity, context, materiality criteria, and formatting rules.",
        critique: "The prompt is ambiguous, highly conversational, and lacks professional standards. The AI might comment on random dates or make conversational guesses without audit methodology.",
        scoreRange: "20 - 40 / 100",
        simulatedOutput: `I took a look at the vendor payments. A few things look a bit weird:
- Some payments are really large, like $100,000 and $74,200.
- One company has 'Bermuda' in its name which might be offshore.
- There are payments that happen on the same day to the same company.
- You might want to check why someone made a wire transfer at 2:00 in the morning.
Let me know if you want me to look closer at anything else!`
      },
      {
        round: 2,
        name: "Round 2: Adding Role, Context & Specific Actions",
        goal: "Incorporate professional persona (Forensic Auditor), specific business context, and concrete analytical checks.",
        starterPrompt: "Act as a forensic auditor reviewing our October cash disbursement ledger. Identify transactions that violate internal controls, including payments posted after normal business hours, self-approved transactions where the preparer matches the approver, and duplicate invoice payments.",
        description: "Notice the improvement! By defining the persona and listing exact red flags, the AI's response becomes considerably more professional and targeted.",
        critique: "Significantly better! However, it still lacks negative constraints (preventing speculative accusations of fraud) and does not define a structured tabular schema for audit workpapers.",
        scoreRange: "60 - 75 / 100",
        simulatedOutput: `As a Forensic Auditor, I have analyzed the October cash disbursement ledger for control violations:

1. **Non-Business Hours & Self-Approval:**
   - Transaction TXN-90412 ($74,200) was posted on Sunday at 02:47 AM. Furthermore, the preparer (JSMITH) is also the approver (JSMITH), representing a direct Segregation of Duties violation.
   - Transaction TXN-90488 ($29,800) was also prepared and approved by the same user (APPR-201).

2. **Potential Duplicate Payment:**
   - TXN-90390 and TXN-90472 are both $38,450 payments to Global Cloud Infrastructure referencing Invoice INV-88912.

3. **High-Risk Payments:**
   - TXN-90455 is a round $100,000 payment for vague consulting.
   - TXN-90466 is a $45,000 check to an offshore entity in Bermuda.

Next steps: Recommend investigating these users and transactions immediately.`
      },
      {
        round: 3,
        name: "Round 3: Mastering Constraints & Output Schema",
        goal: "Add strict audit constraints (non-accusatory phrasing, materiality threshold) and an audit-grade Markdown table format.",
        starterPrompt: "Act as a Senior Forensic Internal Auditor. Review the attached October Cash Disbursements Register. Analyze the data for forensic red flags: 1) Detect Segregation of Duties violations where Preparer ID = Approver ID; 2) Isolate transactions posted during non-standard hours; 3) Identify exact duplicate disbursements; 4) Detect structured payments under $10,000; 5) Flag suspicious round sums ($100,000). Constraints: Do not assume fraudulent intent; categorize items strictly as 'High-Priority Audit Exceptions'. Rely strictly on the provided ledger. Output format: Present findings in a structured 'Disbursement Anomaly Register' with columns: [Transaction ID, Posting Date/Time, Amount, Vendor, Exception Type, Forensic Red Flag Description, Recommended Audit Procedure].",
        description: "The Gold Standard! With complete R-C-T-C-O adherence, the AI produces an audit-grade workpaper table with zero hallucinations, perfect compliance terminology, and immediately actionable steps.",
        critique: "Flawless enterprise prompt engineering. Combines expert persona, rich context, exhaustive forensic criteria, protective governance constraints, and an audit workpaper schema ready for committee presentation.",
        scoreRange: "90 - 100 / 100",
        simulatedOutput: `### Forensic Disbursement Anomaly Register (Audit Workpaper Ref: WP-2024-Q4)

| Transaction ID | Posting Date / Time | Amount | Vendor / Entity | Exception Type | Forensic Red Flag Description | Recommended Audit Procedure |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TXN-90412** | 2024-10-06 02:47:18 | $74,200.00 | Apex Horizon Advisory Ltd | Self-Approval & Off-Hours | Posted on Sunday at 02:47 AM. Preparer 'JSMITH' is identical to Approver 'JSMITH'. | Review ERP access rights for JSMITH; verify contract deliverables. |
| **TXN-90472** | 2024-10-19 11:05:32 | $38,450.00 | Global Cloud Infrastructure | Duplicate Wire Payment | Exact duplicate of TXN-90390 ($38,450) with identical invoice #INV-88912. | Request immediate wire recall / vendor account reconciliation. |
| **TXN-90430 & 31**| 2024-10-10 13:40-13:54 | $9,850 & $9,920 | Vanguard Logistics Ltd | Split Billing / Structuring | Consecutive disbursements 14 mins apart totaling $19,770, circumventing $10k limit. | Inquire with Preparer PREP-112 regarding reason for split orders. |
| **TXN-90455** | 2024-10-15 17:15:00 | $100,000.00 | Apex Strategic Advisory | Suspicious Round Sum | $100,000 round payment with vague 'Facilitation Services' description. | Inspect signed Statement of Work and board committee approval. |
| **TXN-90466** | 2024-10-17 16:58:44 | $45,000.00 | Bermuda Holdings SP LLC | Offshore Entity / Check | Manual check issued to offshore entity without verified vendor history. | Review legal settlement backing and verify beneficial ownership. |
| **TXN-90488** | 2024-10-24 19:12:00 | $29,800.00 | Titan Machinery Repair | Segregation of Duties Breach| Approver APPR-201 also prepared the disbursement. | Segregate user permissions in ERP authorization matrix. |`
      }
    ]
  }
};

if (typeof window !== "undefined") {
  window.WORKSHOP_DATA = WORKSHOP_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = WORKSHOP_DATA;
}
