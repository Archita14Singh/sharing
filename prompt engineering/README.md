# Prompt Engineering Workshop – Finance & Audit
**Instructor-Led Practical Session & Self-Paced Learning Platform**

A modern corporate educational web application designed to teach finance, accounting, and internal audit professionals how to engineer effective, deterministic, and auditable prompts for Generative AI using the **R-C-T-C-O Framework** (*Role, Context, Task, Constraints, Output*).

---

## 🌐 Live Interactive Platform & PDF Manual

* 🔗 **Live Web Application (GitHub Pages):** [https://archita14singh.github.io/prompt-engineering-workshop/](https://archita14singh.github.io/prompt-engineering-workshop/)
* 📑 **Official 16-Page Workshop PDF Manual:** [`Prompt_Engineering_Workshop.pdf`](Prompt_Engineering_Workshop.pdf)
* 🤖 **Lab 2: AI Model Training Lab:** [https://archita14singh.github.io/genai-model-training-lab/](https://archita14singh.github.io/genai-model-training-lab/)
* 🏢 **Lab 3: Real-World AI Scenarios:** [https://archita14singh.github.io/real-life-scenarios-finance-audit/](https://archita14singh.github.io/real-life-scenarios-finance-audit/)

---

## 🚀 Quick Launch

Open the application directly in any modern web browser:
- **Online (Recommended):** Open the [Live Web Application](https://archita14singh.github.io/prompt-engineering-workshop/).
- **Direct file access:** Double-click [`index.html`](index.html) in this directory.

---

## ⏱ 45-Minute Instructor-Led Session Flow

| Time Window | Module / Section | Focus & Learning Milestones |
| :--- | :--- | :--- |
| **00:00 – 10:00** | **Section 1, 2, 3: Concept Hub** | • What is Prompt Engineering in corporate finance & audit?<br>• The R-C-T-C-O Framework breakdown.<br>• Weak vs Effective prompt deconstruction.<br>• Interactive 4-level Prompt Evolution Simulator. |
| **10:00 – 25:00** | **Section 4: Finance Practical Lab** | **Exercise 1:** Invoice Analysis (AP pre-payment review, duplicate invoices, missing tax IDs).<br>**Exercise 2:** Employee Expense Analysis (T&E review, flight duplicates, luxury caps).<br>**Exercise 3:** Financial Report Summarisation (Gross margin compression, missing bad debt reserves). |
| **25:00 – 40:00** | **Section 5: Audit Practical Lab** | **Exercise 1:** Audit Observation Review (Draft findings quality, vague assertions, BEC risk).<br>**Exercise 2:** Internal Control Review (Procurement policy POL-FIN-204, SoD buyer conflicts).<br>**Exercise 3:** Transaction Audit Analysis (General ledger, 2 AM weekend wires, self-approvals). |
| **40:00 – 45:00** | **Section 9 & 10: Iterative Lab & Wrap-Up** | • 3-Round Iterative Prompting progression (Raw → Contextual → Master Schema).<br>• Executive Progress Dashboard review & R-C-T-C-O mastery radar.<br>• Downloadable/Printable Workshop Completion Certificate. |

---

## 📂 Project Architecture

```
prompt-engineering-workshop/
├── index.html                   # Complete single-page application dashboard
├── README.md                    # Workshop guide & documentation
├── generate_assets.py           # Asset generator script for CSV and PDF datasets
├── css/
│   └── workshop.css             # Corporate navy/light-blue design system & responsive layout
├── js/
│   ├── workshop-data.js         # Comprehensive curriculum, datasets, rubrics & model answers
│   ├── evaluation-engine.js     # Rule-based R-C-T-C-O prompt scoring & feedback engine
│   └── app.js                   # Application controller, session timer, workspaces & state
└── data/
    ├── finance_exercise_1_invoices.csv                # 20 supplier invoices with duplicates
    ├── finance_exercise_2_expenses.csv                # 19 T&E expense claims with policy breaches
    ├── finance_exercise_3_financial_report.pdf        # Fictional Q3 performance report (-880 bps margin)
    ├── finance_exercise_3_financial_report.txt        # Text mirror for instant in-browser modal preview
    ├── audit_exercise_1_observations.pdf              # Draft internal audit observations memorandum
    ├── audit_exercise_1_observations.txt              # Text mirror for instant in-browser modal preview
    ├── audit_exercise_2_procurement_control_policy.pdf# Governance procurement policy POL-FIN-204
    ├── audit_exercise_2_procurement_control_policy.txt# Text mirror for instant in-browser modal preview
    └── audit_exercise_3_transactions.csv              # 15 general ledger entries with timing & SoD flaws
```

---

## 🛡️ Core Educational Principles

1. **R-C-T-C-O Framework:**
   - **R – Role:** Who should the AI act as? (Domain persona & scrutiny level)
   - **C – Context:** What is the background scenario or document origin?
   - **T – Task:** What specific, itemized analytical procedures must the AI execute?
   - **C – Constraints:** What negative boundaries, materiality limits, and non-accusatory governance rules apply?
   - **O – Output:** How should findings be structured? (Markdown table schemas, column headers, executive memos)

2. **Locked Model Answer Standard:**
   - Model answers remain strictly hidden until participants write and submit their own attempt.
   - Once submitted, the interface unlocks the gold-standard prompt, breaks down its R-C-T-C-O anatomy, provides pedagogical rationale, and displays the simulated AI output derived from the actual fictional dataset.

3. **Mandatory Human-in-the-Loop Audit Disclaimer:**
   - The evaluation engine explicitly instructs participants:
     > *"Notice: High prompt scores indicate adherence to structural and contextual best practices (R-C-T-C-O). A well-engineered prompt does not guarantee factually true AI output. In Finance & Audit, all AI-generated findings must be independently validated against original source documentation."*
