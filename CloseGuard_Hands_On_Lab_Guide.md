# CloseGuard – AI-Powered Finance & Internal Audit Assistant
## Complete Hands-On Lab Guide for Microsoft Copilot Studio & Power Automate

| Document Metadata | Details |
| :--- | :--- |
| **Solution Name** | CloseGuard – AI-Powered Finance & Internal Audit Assistant |
| **Target Platforms** | Microsoft Copilot Studio, Power Automate, Microsoft 365 (OneDrive for Business, Word Online, Excel Online) |
| **Audience** | Finance Professionals, Internal Auditors, Citizen Developers, Power Platform Beginners |
| **Trainer Delivery Format** | Instructor-Led Workshop or Self-Paced Independent Lab Manual |
| **Core Working Labs** | Lab 1 – Lab 6 (**Topic 2**, **Topic 3**, and **Flow 2**) |
| **Optional Extension** | Part 6 (**Topic 1** and **Flow 1** — currently blocked by Excel Graph HTTP 429 issue) |
| **Last Updated** | November 2026 |

---

### How to Read Status Badges in This Manual

Because this manual documents an existing CloseGuard implementation while also giving you every detail needed to build it from scratch, each configuration element is clearly labelled:

- **`[CONFIRMED]`** — Verified directly from the implemented CloseGuard design (for example: flow names, confirmed flow inputs/outputs, known errors, and the `Global.GeneratedAuditAnswer` variable fix).
- **`[RECOMMENDED CONFIGURATION]`** — Complete, copy-paste-ready build configuration (trigger phrases, node text, Adaptive Card JSON, prompts, and Power Automate internal actions) supplied so you can build CloseGuard independently where tenant-specific screenshots were not provided.
- **`[TO BE CONFIRMED]`** — Specific tenant values (such as exact folder paths, Word Content Control tag names, or internal variable names) that should be verified against screenshots of the original CloseGuard environment if you are matching an existing deployment.

> [!IMPORTANT]
> **Audit Governance & Responsible AI Notice**
> CloseGuard is an **audit assistance tool**, not an autonomous decision-maker. AI-generated explanations, risk assessments, and draft audit narratives are preliminary working drafts. Every finding, evidence reference, and conclusion **must be reviewed and validated by a qualified internal auditor or finance professional** before formal sign-off or issuance.

---

## Table of Contents

- [PART 1 – BUSINESS SCENARIO AND SOLUTION OVERVIEW](#part-1--business-scenario-and-solution-overview)
  - [1.1 Business Background](#11-business-background)
  - [1.2 Proposed Solution – CloseGuard](#12-proposed-solution--closeguard)
  - [1.3 Responsibilities by Platform and Service](#13-responsibilities-by-platform-and-service)
  - [1.4 How the CloseGuard Topics Work Together](#14-how-the-closeguard-topics-work-together)
  - [1.5 Solution Architecture Diagram](#15-solution-architecture-diagram)
  - [1.6 Working Functionality vs. Optional Functionality](#16-working-functionality-vs-optional-functionality)
  - [1.7 Prerequisites and Microsoft 365 Licensing Notes](#17-prerequisites-and-microsoft-365-licensing-notes)
- [PART 2 – AGENT STRUCTURE AND TOPICS](#part-2--agent-structure-and-topics)
  - [2.1 CloseGuard Agent Blueprint](#21-closeguard-agent-blueprint)
  - [2.2 Topic 2 – Exception Investigation & Evidence Tracking (Main Working Topic)](#22-topic-2--exception-investigation--evidence-tracking-main-working-topic)
  - [2.3 Topic 3 – Audit Report & Workpaper Generation (Main Working Topic)](#23-topic-3--audit-report--workpaper-generation-main-working-topic)
  - [2.4 Important Troubleshooting Lesson: Raw Input vs. AI-Generated Narrative](#24-important-troubleshooting-lesson-raw-input-vs-ai-generated-narrative)
  - [2.5 Topic 1 – Journal Entry Review (Overview of Optional Extension)](#25-topic-1--journal-entry-review-overview-of-optional-extension)
- [PART 3 – COMPLETE HANDS-ON LAB GUIDE](#part-3--complete-hands-on-lab-guide)
  - [Lab 1 – Understand the CloseGuard Business Scenario & Prepare Assets](#lab-1--understand-the-closeguard-business-scenario--prepare-assets)
  - [Lab 2 – Create and Configure the CloseGuard Agent](#lab-2--create-and-configure-the-closeguard-agent)
  - [Lab 3 – Configure Topic 2: Exception Investigation & Evidence Tracking](#lab-3--configure-topic-2-exception-investigation--evidence-tracking)
  - [Lab 4 – Configure Topic 3: Audit Report & Workpaper Generation](#lab-4--configure-topic-3-audit-report--workpaper-generation)
  - [Lab 5 – Create and Connect Flow 2 (`CG - Audit Workpaper Generation`)](#lab-5--create-and-connect-flow-2-cg---audit-workpaper-generation)
  - [Lab 6 – End-to-End Testing and Verification](#lab-6--end-to-end-testing-and-verification)
- [PART 4 – TECHNICAL EXPLANATIONS (BEGINNER REFERENCE)](#part-4--technical-explanations-beginner-reference)
- [PART 5 – TROUBLESHOOTING GUIDE](#part-5--troubleshooting-guide)
- [PART 6 – OPTIONAL EXTENSION: TOPIC 1 AND FLOW 1 (`CG - Journal Entry Analysis`)](#part-6--optional-extension-topic-1-and-flow-1-cg---journal-entry-analysis)
- [PART 7 – FINAL VALIDATION CHECKLIST, CONCLUSION, AND REFERENCES](#part-7--final-validation-checklist-conclusion-and-references)

---

# PART 1 – BUSINESS SCENARIO AND SOLUTION OVERVIEW

## 1.1 Business Background

During month-end close, quarter-end close, and periodic internal audit reviews, finance and internal audit teams perform recurring, documentation-heavy control activities:

- Reviewing manual and automated journal entries for anomalies or policy breaches.
- Investigating financial control exceptions (such as missing invoices, unapproved postings, or segregation-of-duties conflicts).
- Identifying and tracking supporting audit evidence.
- Documenting clear, factual audit findings.
- Assessing financial and operational control risks.
- Drafting formal audit reports and structured audit workpapers.
- Recommending practical corrective actions.
- Recording management responses and remediation commitments.

In most organizations, these tasks rely on scattered spreadsheets, email threads, ad-hoc Word templates, and repetitive manual drafting. Auditors spend significant time formatting narratives instead of applying professional judgment to high-risk items.

To reduce manual documentation effort while keeping human auditors firmly in control of audit conclusions, the organization designed **CloseGuard** — an AI-powered assistant built on Microsoft Copilot Studio and Power Automate.

---

## 1.2 Proposed Solution – CloseGuard

### What Is CloseGuard?
**CloseGuard – AI-Powered Finance & Internal Audit Assistant** `[CONFIRMED]` is a conversational AI agent built in **Microsoft Copilot Studio** and connected to **Power Automate** cloud/agent flows and **Microsoft 365** storage (**OneDrive for Business**, **Word**, and optionally **Excel**).

### Who Will Use It?
- **Internal Auditors** conducting control testing, exception follow-ups, and workpaper preparation.
- **Finance Controllers and Accounting Managers** reviewing close exceptions and preparing management responses.
- **Risk & Compliance Analysts** standardizing control documentation and corrective-action tracking.

### What Business Problems Does It Address?
1. **Slow exception triage:** Turning raw exception symptoms (for example, a missing invoice or pending approval) into structured investigation plans takes time and consistency.
2. **Inconsistent audit narratives:** Different reviewers write workpapers in different formats and levels of detail.
3. **Manual copy-paste workpaper creation:** Copying notes from chat or email into formatted Word templates is repetitive and error-prone.

### How It Helps Finance and Internal Audit Teams
- Guides auditors step by step through **exception investigation** and **evidence identification** using structured conversational AI (Topic 2).
- Collects standardized audit details via an interactive **Adaptive Card** form (Topic 3).
- Synthesizes the auditor's factual inputs into a **polished, 10-section audit narrative** using generative AI without inventing facts (Topic 3).
- Automatically generates and saves a formatted **Word workpaper in OneDrive** and returns a clickable link directly in chat (Flow 2).

---

## 1.3 Responsibilities by Platform and Service

| Technology | Role in CloseGuard | Specific Tasks Performed |
| :--- | :--- | :--- |
| **Microsoft Copilot Studio** | Front-end conversational agent & orchestrator | Hosts the CloseGuard agent, matches user messages to Topics, renders the Adaptive Card form, stores user inputs in variables, runs the `Create generative answers` node to draft narratives, invokes Power Automate flows, and displays final links and guidance to the user. |
| **Power Automate** | Back-end workflow automation engine | Executes **Flow 2 (`CG - Audit Workpaper Generation`)** `[CONFIRMED]` to populate a Word template and save the workpaper in OneDrive, returning `DocumentLink`. Also hosts optional **Flow 1 (`CG - Journal Entry Analysis`)** `[CONFIRMED]`. |
| **OneDrive for Business** | Cloud file storage & sharing | Stores the blank Word workpaper template, stores generated Word workpapers created by Flow 2, and provides the shareable `DocumentLink` back to CloseGuard. (In optional Flow 1, also stores the uploaded Excel file.) |
| **Word Online / Word Template** | Formatted audit deliverable | Provides the structured `.docx` workpaper layout populated with the audit title, audit period, and AI-generated audit narrative. |
| **Excel Online (Business)** *(Optional Extension Only)* | Structured journal-entry data source | Used only in optional Topic 1 / Flow 1 to read rows from the `JournalEntries` table `[CONFIRMED]`. **Not required** for the main working labs (Topic 2 and Topic 3). |

---

## 1.4 How the CloseGuard Topics Work Together

In a typical end-to-end audit workflow, CloseGuard supports three stages — with **Stage 2 (Topic 2)** and **Stage 3 (Topic 3)** forming the confirmed, working core solution:

1. **Stage 1 – Journal Entry Screening *(Optional / Currently Limited)*** — **Topic 1 + Flow 1**: Intended to ingest an uploaded Excel file (`JournalEntries` table) and flag anomalies such as missing documents or pending approvals. *(Currently blocked by an HTTP 429 Microsoft Graph throttling error; documented in Part 6 as an optional extension.)*
2. **Stage 2 – Exception Investigation & Evidence Tracking *(Main Working Core)*** — **Topic 2**: Once an auditor identifies an exception (from an ERP export, manual review, or spreadsheet), they ask CloseGuard to analyze it. CloseGuard walks through the exception summary, possible causes, risks, required evidence, investigation steps, corrective actions, and tracks evidence/management responses conversationally.
3. **Stage 3 – Audit Report & Workpaper Generation *(Main Working Core)*** — **Topic 3 + Flow 2**: When the investigation is complete, the auditor triggers Topic 3, fills in the 10-field Adaptive Card with the confirmed findings, evidence, and management response, lets Copilot Studio draft a structured 10-section audit narrative, and automatically creates a saved Word workpaper in OneDrive via Flow 2.

---

## 1.5 Solution Architecture Diagram

```mermaid
flowchart LR
    U["User<br/>(Auditor / Finance Reviewer)"] -->|1. Chat Message / Form Input| CG["CloseGuard Agent<br/>(Microsoft Copilot Studio)"]
    CG -->|Optional / Limited| T1["Topic 1: Journal Entry Review<br/>(Optional Extension)"]
    CG -->|Main Lab| T2["Topic 2: Exception Investigation<br/>& Evidence Tracking"]
    CG -->|Main Lab| T3["Topic 3: Audit Report &<br/>Workpaper Generation"]

    T2 -->|Conversational Guidance| AI2["Copilot Studio Generative AI<br/>(No Flow Required)"]
    AI2 -->|Investigation Plan & Evidence Guidance| U

    T3 -->|10-Field Adaptive Card| V1["Topic Variables &<br/>AuditPrompt Construction"]
    V1 -->|Create Generative Answers| G1["Global.GeneratedAuditAnswer<br/>(10-Section Audit Narrative)"]
    G1 -->|AuditTitle, AuditPeriod,<br/>AuditContent| F2["Power Automate Flow 2:<br/>CG - Audit Workpaper Generation"]
    F2 -->|Populate Word Template & Save| OD["OneDrive for Business<br/>(.docx Workpaper)"]
    OD -->|DocumentLink| F2
    F2 -->|Return DocumentLink| T3
    T3 -->|Display Link & Summary| U

    T1 -.->|Intended Flow 1:<br/>CG - Journal Entry Analysis| F1["Power Automate Flow 1<br/>(HTTP 429 GetTable Issue)"]
    F1 -.->|Create File / List Rows| EX["OneDrive & Excel Online<br/>(Table: JournalEntries)"]
```

**ASCII Architecture Summary (for plain-text/offline reference):**

```text
User ──▶ CloseGuard Agent (Copilot Studio)
            ├── [WORKING] Topic 2: Exception Investigation ──▶ Conversational AI ──▶ Guidance to User
            ├── [WORKING] Topic 3: Audit Report & Workpaper
            │      └── Adaptive Card (10 fields) ──▶ AuditPrompt ──▶ Create generative answers
            │             ──▶ Global.GeneratedAuditAnswer ──▶ Flow 2 (CG - Audit Workpaper Generation)
            │             ──▶ Word Template + OneDrive (.docx) ──▶ DocumentLink ──▶ Response to User
            └── [OPTIONAL / BLOCKED] Topic 1: Journal Entry Review
                   └── Flow 1 (CG - Journal Entry Analysis) ──▶ OneDrive + Excel (JournalEntries)
                         [Blocked at Graph GetTable: HTTP 429 TooManyRequests]
```

---

## 1.6 Working Functionality vs. Optional Functionality

| Capability | Components | Current Status | Included in Main Lab? |
| :--- | :--- | :--- | :--- |
| **Exception Investigation & Evidence Tracking** | Topic 2 (Conversational Copilot Studio topic, no flow) | **Working / Main Solution** `[CONFIRMED]` | **Yes (Lab 3 & Lab 6)** |
| **Audit Narrative Drafting & Workpaper Generation** | Topic 3 + Flow 2 (`CG - Audit Workpaper Generation`) | **Working / Independently & End-to-End Tested** `[CONFIRMED]` | **Yes (Labs 4, 5 & 6)** |
| **Automated Excel Journal Entry Screening** | Topic 1 + Flow 1 (`CG - Journal Entry Analysis`) | **Optional / Affected by Excel Connector HTTP 429 (`GetTable`)** `[CONFIRMED]` | **No — Optional Extension Only (Part 6)** |

---

## 1.7 Prerequisites and Microsoft 365 Licensing Notes

Before starting the hands-on labs, ensure each learner has:

1. **Microsoft 365 Account** with access to **OneDrive for Business** and **Microsoft Word** (desktop Word is required to insert Content Controls into a `.docx` template, because the Developer tab is not available in Word for the web).
2. **Microsoft Copilot Studio Access** (maker permissions in a Power Platform environment that supports generative AI features / generative answers).
3. **Power Automate Access** in the **same Power Platform environment** as the Copilot Studio agent.
4. **Connector Licensing Awareness:**
   - **Word Online (Business)** (`Populate a Microsoft Word template`) is classified by Microsoft as a **Premium connector** in Power Automate.
   - **Copilot Studio** and **Power Automate** capabilities vary across Microsoft 365 and Power Platform subscription tiers (for example, trial plans, Copilot Studio standalone capacity, Power Automate Premium, or M365 Copilot add-ons).
   - *Important:* Do not assume every learner's Microsoft 365 tenant has identical connectors or generative AI settings enabled. If your training tenant does not include the Premium Word Online (Business) connector, check with your Power Platform administrator for a trial or dev environment before Lab 5.
5. **Interface Variation Note:** Microsoft Copilot Studio and Power Automate update their user interfaces periodically. Menu names such as **Actions** vs. **Tools**, **Call an action** vs. **Add a tool**, or **Agent flows** vs. **Power Automate flows** may appear slightly differently depending on your environment version. This manual notes common variations where they occur.

---

# PART 2 – AGENT STRUCTURE AND TOPICS

## 2.1 CloseGuard Agent Blueprint

| Agent Property | Value / Guidance | Status |
| :--- | :--- | :--- |
| **Agent Name** | `CloseGuard – AI-Powered Finance & Internal Audit Assistant` | `[CONFIRMED]` |
| **Primary Users** | Finance Teams & Internal Auditors | `[CONFIRMED]` |
| **Core Working Topics** | Topic 2 (Exception Investigation), Topic 3 (Audit Report & Workpaper Generation) | `[CONFIRMED]` |
| **Optional Topic** | Topic 1 (Journal Entry Review) | `[CONFIRMED]` |
| **Agent Instructions** | Instructs CloseGuard to act as a factual, structured Finance & Internal Audit Assistant that never fabricates audit evidence and reminds users that AI outputs require auditor validation. | `[RECOMMENDED CONFIGURATION]` |

---

## 2.2 Topic 2 – Exception Investigation & Evidence Tracking (Main Working Topic)

### Business Purpose
An auditor has already spotted a potential exception — for example, a journal entry with a missing supporting invoice, a pending approval, or the same employee listed as both preparer and approver — and needs structured help investigating it, evaluating control risk, identifying evidence to request, and tracking management's response.

### Expected Capabilities `[CONFIRMED]`
CloseGuard helps the user:
1. Understand the identified exception.
2. Investigate possible reasons behind it.
3. Identify the audit evidence required.
4. Recommend follow-up investigation steps.
5. Explain potential financial and internal control risks.
6. Suggest practical corrective actions.
7. Track supporting evidence and management responses through conversation.

### Implementation Status
- Topic 2 is a **conversational Copilot Studio topic** `[CONFIRMED]`.
- **No separate Power Automate flow** is required in the current design `[CONFIRMED]`.
- Exact node text, trigger phrases, and topic settings in the original environment are **`[TO BE CONFIRMED]`** (provide screenshots of the Topic 2 authoring canvas in Copilot Studio to confirm). Complete **`[RECOMMENDED CONFIGURATION]`** is provided in **Lab 3** so learners can build and run Topic 2 immediately.

### Practical Test Example `[CONFIRMED]`
> *"Journal entry JE-1025 has no supporting invoice, and the approval status is pending. Help me investigate this exception."*

### Expected Response Structure `[CONFIRMED]`
A well-configured Topic 2 response should contain six clear sections:
1. **Exception Summary** — Restates the known facts (`JE-1025`, missing invoice, pending approval) without adding unverified details.
2. **Possible Explanation** — Neutral hypotheses (e.g., accrual posted before vendor invoice arrived, workflow stalled in approver queue, premature posting).
3. **Risk Assessment** — Financial misstatement risk (unsupported expense/liability) and control risk (bypassed review/authorization control).
4. **Evidence Required** — Specific documents to obtain (vendor invoice, PO/contract, goods receipt, approval workflow audit log, preparer explanation).
5. **Investigation Steps** — Concrete next steps for the auditor (check ERP attachment log, verify approver queue timestamp, confirm cut-off period).
6. **Recommended Corrective Action** — Controls/remediation (obtain retro-approval or reverse entry if unsupported, enforce hard system block on unapproved postings).

Plus a clear governance reminder: **AI-generated suggestions are preliminary guidance, not final audit conclusions, and must be validated by an auditor.** `[CONFIRMED]`

---

## 2.3 Topic 3 – Audit Report & Workpaper Generation (Main Working Topic)

### Business Purpose
Once an audit review or investigation is complete, the auditor needs a structured, audit-ready narrative and a formal Word workpaper saved in OneDrive.

### Expected 8-Step Architecture `[CONFIRMED]`
1. **Adaptive Card** (`Ask with Adaptive Card` node) collects 10 audit inputs.
2. **Variables** store each submitted field.
3. **Set variable / prompt construction** assembles the raw inputs into an audit prompt variable.
4. **Create generative answers** generates a structured 10-section audit narrative from the prompt.
5. **Global variable** stores the generated narrative (`Global.GeneratedAuditAnswer` `[CONFIRMED intended target]` — verify exact name in environment).
6. **Power Automate flow** (`CG - Audit Workpaper Generation`) is called with `AuditTitle`, `AuditPeriod`, and `AuditContent`.
7. **Word document** is populated from a template and saved in **OneDrive**.
8. **Document link** (`DocumentLink`) is returned to the agent and displayed to the user.

### Adaptive Card Inputs `[CONFIRMED fields]`
| # | Card Field Label | Purpose | Output Variable (`[RECOMMENDED]`) |
| :---: | :--- | :--- | :--- |
| 1 | **Audit Title** | Identifies the audit engagement or review name (also passed to Flow 2 as `AuditTitle`). | `Topic.AuditTitle` |
| 2 | **Audit Period** | Defines the accounting or review period covered (also passed to Flow 2 as `AuditPeriod`). | `Topic.AuditPeriod` |
| 3 | **Department** | Specifies the business unit or process owner under review. | `Topic.Department` |
| 4 | **Journal IDs** | Lists the specific journal entry numbers tested (e.g., `JE-1025`). | `Topic.JournalIds` |
| 5 | **Exception IDs** | Lists tracking IDs for identified control exceptions (e.g., `EXC-001`). | `Topic.ExceptionIds` |
| 6 | **Findings** | Captures the factual audit observations and control failures. | `Topic.Findings` |
| 7 | **Risk Level** | Records severity rating (e.g., High, Medium, Low). | `Topic.RiskLevel` |
| 8 | **Supporting Evidence** | Summarizes documents reviewed or requested as audit evidence. | `Topic.SupportingEvidence` |
| 9 | **Recommendations** | Captures proposed remediation and control improvements. | `Topic.Recommendations` |
| 10 | **Management Response** | Records management's agreement, action owner, and target date. | `Topic.ManagementResponse` |

> [!NOTE]
> Exact Adaptive Card JSON (`id` names, layout styling, and input constraints) from the original build is **`[TO BE CONFIRMED]`** because no Adaptive Card JSON export or screenshot was supplied. A complete, valid, copy-paste-ready Adaptive Card v1.5 JSON is provided as **`[RECOMMENDED CONFIGURATION]`** in **Lab 4**.

### Generative AI Narrative Requirements `[CONFIRMED]`
The `Create generative answers` node must produce a professional, factual, evidence-based narrative containing these **10 sections**:
1. Executive summary
2. Audit background
3. Scope and period
4. Identified exceptions
5. Audit findings
6. Supporting evidence
7. Risk assessment
8. Recommendations
9. Management response
10. Conclusion

It **must not invent** audit evidence, journal IDs, amounts, dates, or management statements not present in the submitted inputs.

### Power Automate Flow 2 – `CG - Audit Workpaper Generation` `[CONFIRMED]`
- **Status:** Independently tested successfully, and successfully triggered by Topic 3 to generate a Word document `[CONFIRMED]`.
- **Trigger:** `When an agent calls the flow` `[CONFIRMED]`.
- **Confirmed Inputs:** `AuditTitle`, `AuditPeriod`, `AuditContent` `[CONFIRMED]`.
- **Confirmed Output:** `DocumentLink` `[CONFIRMED]`.
- **Confirmed Storage & Format:** Uses a Word template and saves the generated workpaper in OneDrive `[CONFIRMED]`.
- **Internal Action Configuration:** Exact connector action versions, OneDrive folder path, Word Content Control names, file naming expressions, and share-link settings in the original flow are **`[TO BE CONFIRMED]`** against screenshots of Flow 2 in Power Automate. A complete working build procedure is provided in **Lab 5** under `[RECOMMENDED CONFIGURATION]`.

---

## 2.4 Important Troubleshooting Lesson: Raw Input vs. AI-Generated Narrative

During implementation, a critical mapping bug occurred and was resolved `[CONFIRMED]`:

- **Symptom:** The generated Word workpaper contained **raw Adaptive Card field values / raw prompt text** instead of the polished 10-section AI-generated audit narrative.
- **Root Cause:** Topic 3 originally passed the raw prompt variable (`AuditPrompt`) into Flow 2's `AuditContent` input parameter.
- **Resolution:** Capture the output of the `Create generative answers` node inside a global variable (`Global.GeneratedAuditAnswer` — verify exact name in your environment) and pass **`Global.GeneratedAuditAnswer`** into Flow 2's **`AuditContent`** input.

### Before-and-After Mapping Diagram

```text
BEFORE (Incorrect — Produced Raw Input in Word Document):
  [Adaptive Card] ──▶ [Set Variable: AuditPrompt] ──────────────────────────┐
                            │                                               ▼
                            └──▶ [Create generative answers]    [Flow 2: AuditContent]
                                    (Output ignored!)           (Receives raw AuditPrompt!)

AFTER (Corrected — Produces Polished AI Narrative in Word Document):
  [Adaptive Card] ──▶ [Set Variable: AuditPrompt]
                            │
                            ▼
                      [Create generative answers]
                            │
                            ▼
                      [Global.GeneratedAuditAnswer] ──▶ [Flow 2: AuditContent]
                                                        (Receives 10-section narrative!)
```

---

## 2.5 Topic 1 – Journal Entry Review (Overview of Optional Extension)

- **Business Purpose:** Screen uploaded Excel journal entry workbooks (table name: `JournalEntries` `[CONFIRMED]`) for anomalies such as missing documents, pending/rejected approvals, same preparer and approver, high-value entries, and duplicate references.
- **Flow 1 (`CG - Journal Entry Analysis`) Known Actions `[CONFIRMED]`:**
  1. `When an agent calls the flow`
  2. `Create file` (OneDrive for Business)
  3. `List rows present in a table` (Excel Online Business)
  4. `Filter array`
  5. `Respond to the agent`
- **Current Limitation `[CONFIRMED]`:** The Excel Online (Business) connector returned **`HTTP 429 – TooManyRequests`** during the **`GetTable`** operation via Microsoft Graph, preventing the Excel read step from completing.
- **Lab Guidance:** Topic 1 and Flow 1 are **NOT working end-to-end**, are **NOT a prerequisite** for Labs 1–6, and are documented separately in **Part 6** as an optional extension.

---

# PART 3 – COMPLETE HANDS-ON LAB GUIDE

> [!TIP]
> **How to Follow These Labs**
> Every configuration step uses five standard prompts so you can work independently:
> - **Where to navigate**
> - **What to select**
> - **What value to enter**
> - **Why it is required**
> - **What you should see**
>
> **UI Variation Note:** Copilot Studio evolves frequently. Depending on your tenant release ring, you may see **Agents** instead of **Copilots**, **Tools** instead of **Actions**, or **Agent flows** alongside **Power Automate**. Where menus differ, look for the closest equivalent label noted in parentheses.

---

## Lab 1 – Understand the CloseGuard Business Scenario & Prepare Assets

**Estimated Time:** 15–20 minutes | **Status:** Core Prerequisite Lab

### Objectives
By the end of Lab 1, you will:
1. Understand the business problem CloseGuard solves and how Topic 2, Topic 3, and Flow 2 fit together.
2. Prepare the OneDrive folders and formatted Word template (`.docx`) needed by Flow 2.

### 1.1 Business & Architecture Review
Review **Part 1** carefully before opening the tools. Keep these four design principles in mind:
- **Topic 2** handles conversational **exception investigation and evidence tracking** with no Power Automate flow required.
- **Topic 3** collects structured audit inputs via an **Adaptive Card**, constructs a prompt, uses **Create generative answers** to draft a 10-section audit narrative into **`Global.GeneratedAuditAnswer`**, and calls **Flow 2**.
- **Flow 2 (`CG - Audit Workpaper Generation`)** populates a Word template with `AuditTitle`, `AuditPeriod`, and `AuditContent`, saves the `.docx` workpaper in OneDrive, and returns `DocumentLink`.
- **Topic 1 / Flow 1** is optional and covered only in **Part 6**.

### 1.2 Step-by-Step: Create OneDrive Folders `[RECOMMENDED CONFIGURATION]`
> `[TO BE CONFIRMED]`: Confirm the exact OneDrive folder path used in your trainer's tenant. The sample path below (`/CloseGuard/Templates` and `/CloseGuard/Workpapers`) lets you build cleanly from scratch.

1. **Where to navigate:** Open your browser and go to `https://www.office.com` → App Launcher (9-dot grid) → **OneDrive**.
2. **What to select:** Click **+ Add new** (or **+ New**) → **Folder**.
3. **What value to enter:** Name the root folder `CloseGuard`, then click **Create**.
4. **Inside `CloseGuard`:** Create two subfolders:
   - `Templates` (stores the blank Word workpaper template)
   - `Workpapers` (stores the generated Word audit workpapers)
5. **Why it is required:** Power Automate's Word Online (Business) and OneDrive for Business connectors require cloud-hosted folders in OneDrive or SharePoint to read templates and write generated documents.
6. **What you should see:** A folder structure `/CloseGuard/Templates` and `/CloseGuard/Workpapers` in your OneDrive **My files** list.

*[Screenshot Placeholder: OneDrive for Business showing the `/CloseGuard/Templates` and `/CloseGuard/Workpapers` folder hierarchy]*

### 1.3 Step-by-Step: Build and Upload the Word Workpaper Template `[RECOMMENDED CONFIGURATION]`
> `[TO BE CONFIRMED]`: Confirm the exact template filename and Content Control titles/tags used in the original Flow 2 deployment. Using `AuditTitle`, `AuditPeriod`, and `AuditContent` below matches Flow 2's confirmed input names.

> [!IMPORTANT]
> You **must** create Content Controls in the **Microsoft Word desktop app** (Windows or macOS). Word for the web does not display the **Developer** tab needed to insert Content Controls.

1. **Where to navigate:** Open **Microsoft Word** (desktop application) and create a **Blank document**.
2. **Enable the Developer tab** (skip if already visible):
   - **Windows:** Go to **File** → **Options** → **Customize Ribbon** → in the right-hand **Main Tabs** list, check **Developer** → click **OK**.
   - **macOS:** Go to **Word** → **Preferences** → **Ribbon & Toolbar** → check **Developer** → **Save**.
3. **What value to enter (Document Layout):** Design a clean audit workpaper layout with headings and labels as shown below:

   ```text
   CLOSEGUARD INTERNAL AUDIT WORKPAPER
   ============================================================
   Audit Title:   [Insert Content Control: AuditTitle]
   Audit Period:  [Insert Content Control: AuditPeriod]
   Generated By:  CloseGuard – AI-Powered Finance & Internal Audit Assistant
   Review Status: Draft – Requires Auditor Validation
   ------------------------------------------------------------

   AUDIT NARRATIVE & WORKPAPER DOCUMENTATION
   [Insert Content Control: AuditContent]
   ```

4. **Insert the three Plain Text Content Controls:**
   - Place your cursor next to `Audit Title:`, go to the **Developer** tab → **Controls** group → click **Plain Text Content Control** (`Aa` icon).
   - With the control selected, click **Properties** (in the **Developer** tab).
   - Set **Title** to `AuditTitle` and **Tag** to `AuditTitle`. Click **OK**.
   - Repeat for `Audit Period:` → **Plain Text Content Control** → **Properties** → **Title**: `AuditPeriod`, **Tag**: `AuditPeriod`.
   - Repeat under `AUDIT NARRATIVE & WORKPAPER DOCUMENTATION` → **Plain Text Content Control** → **Properties** → **Title**: `AuditContent`, **Tag**: `AuditContent`.
   - *Important:* Only use **Plain Text Content Control** (do **not** use Rich Text Content Control, because Power Automate's `Populate a Microsoft Word template` action does not support Rich Text controls).
5. **Save and upload:**
   - Save the file locally as **`CloseGuard_Workpaper_Template.docx`** (must be `.docx`, **not** `.dotx` or `.docm`).
   - Upload `CloseGuard_Workpaper_Template.docx` into OneDrive under **`/CloseGuard/Templates/`**.
6. **Why it is required:** Power Automate maps dynamic content into each Content Control by its Title/Tag name.
7. **What you should see:** `CloseGuard_Workpaper_Template.docx` stored inside `/CloseGuard/Templates/` in OneDrive, with three named Plain Text Content Controls (`AuditTitle`, `AuditPeriod`, `AuditContent`).

*[Screenshot Placeholder: Microsoft Word Desktop showing the Developer tab, Content Control Properties dialog with Title/Tag set to `AuditContent`, and the template uploaded in OneDrive `/CloseGuard/Templates`]*

---

## Lab 2 – Create and Configure the CloseGuard Agent

**Estimated Time:** 15 minutes | **Status:** Core Lab

### Objectives
By the end of Lab 2, you will create the CloseGuard agent in Copilot Studio, configure its identity and system instructions, and verify how Topics and Orchestration behave.

### 2.1 Create the Agent
1. **Where to navigate:** Open `https://copilotstudio.microsoft.com` and verify the correct **Environment** is selected in the top-right corner (it must match the Power Automate environment you will use in Lab 5).
2. **What to select:** Click **Create** (left navigation) → **New agent** (or **Agents** → **+ New agent**). If a natural-language setup wizard opens, click **Skip to configure** (or **Configure** directly) so you can enter exact fields.
3. **What value to enter:**
   - **Name `[CONFIRMED]`:**
     ```text
     CloseGuard – AI-Powered Finance & Internal Audit Assistant
     ```
   - **Description `[RECOMMENDED CONFIGURATION]`** *(copy-paste ready)*:
     ```text
     CloseGuard is an AI-powered Finance and Internal Audit Assistant that helps auditors and finance teams investigate journal-entry exceptions, track required audit evidence and management responses, and generate structured audit narratives and formatted Word workpapers.
     ```
   - **Instructions `[RECOMMENDED CONFIGURATION]`** *(copy-paste ready)*:
     ```text
     You are CloseGuard, an AI-powered Finance and Internal Audit Assistant.
     Your role is to support internal auditors and finance professionals with exception investigation, evidence tracking, and audit workpaper drafting.

     Core operating rules:
     1. Maintain a professional, objective, audit-ready tone at all times.
     2. Base every finding, risk note, and narrative strictly on facts provided by the user. Never fabricate journal IDs, monetary amounts, invoice numbers, dates, evidence, or management statements.
     3. When details are missing, explicitly state what information or evidence is still required.
     4. Always remind users that AI-generated suggestions and draft workpapers are preliminary and must be reviewed and validated by a qualified auditor before final approval.
     ```
     > `[TO BE CONFIRMED]`: Confirm the exact agent description and system instructions configured in the original tenant's **Overview** page.
4. **What to select:** Click **Create** (top right). Wait 15–30 seconds for Copilot Studio to provision the agent.
5. **Why it is required:** Creating the agent provisions the workspace, system topics, and orchestration engine. Clear instructions enforce factual discipline across all topics.
6. **What you should see:** The agent **Overview** page displaying `CloseGuard – AI-Powered Finance & Internal Audit Assistant`, its Description, Instructions, and a **Test your agent** chat pane on the right.

*[Screenshot Placeholder: Copilot Studio Agent Overview page showing CloseGuard's Name, Description, and Instructions]*

### 2.2 Review Generative AI & Topic Settings
1. **Where to navigate:** In the CloseGuard agent, click **Settings** (top right) → **Generative AI**.
2. **What to select:**
   - Review the **Orchestration** mode:
     - **Classic** mode routes user messages using explicit **Trigger phrases** on each Topic (predictable and easiest for beginners to test).
     - **Generative (preview / orchestration)** mode uses topic names and **Descriptions** alongside trigger phrases to route requests.
   - *Recommendation for this lab:* Keep **Classic** orchestration if you want deterministic trigger-phrase matching during training, OR if **Generative orchestration** is enabled in your environment, ensure every Topic has a clear **Description** (provided in Labs 3 and 4).
   - Check **Knowledge** settings: Do **not** enable unrestricted public web search unless required; CloseGuard's Topic 3 relies on the auditor's own submitted inputs rather than external websites.
3. **Click Save** if you changed any settings, then close Settings.
4. **Why it is required:** Understanding whether your agent is in Classic or Generative orchestration explains why Topic descriptions and trigger phrases both matter.
5. **What you should see:** Saved agent settings and a clean **Topics** list under the **Topics** tab (containing default System topics such as *Greeting*, *Fallback*, *Escalate*, etc.).

*[Screenshot Placeholder: Copilot Studio Settings -> Generative AI screen showing Orchestration mode and Knowledge settings]*

---

## Lab 3 – Configure Topic 2: Exception Investigation & Evidence Tracking

**Estimated Time:** 25 minutes | **Status:** Main Working Solution `[CONFIRMED]`

### Business Scenario
An internal auditor discovers a control exception (for example, `JE-1025` has no supporting invoice and approval is pending). They ask CloseGuard for help investigating the exception, assessing risk, listing required evidence, recommending corrective actions, and tracking follow-up updates. No Power Automate flow is needed.

### Configuration Status Note
- **Confirmed:** Topic 2 is a conversational Copilot Studio topic with no separate Power Automate flow; it supports investigating exceptions, explaining risks, identifying evidence, recommending actions, and tracking evidence/management responses.
- **Recommended / To Be Confirmed:** The exact Topic name, trigger phrases, node sequence, and prompt text below are **`[RECOMMENDED CONFIGURATION]`** designed to reproduce the documented Topic 2 behavior cleanly. Exact tenant screenshots are **`[TO BE CONFIRMED]`**.

### 3.1 Create Topic 2 and Configure Trigger
1. **Where to navigate:** Open the **Topics** tab in CloseGuard → click **+ Add a topic** → **From blank**.
2. **Name the topic:** Click the title (`Untitled`) at the top left and enter:
   ```text
   Exception Investigation & Evidence Tracking
   ```
3. **Configure the Trigger node:**
   - Click **Edit** (or click the **Trigger** card on the canvas).
   - *(If Generative orchestration is active)* In **Describe what the topic does**, enter:
     ```text
     Helps internal auditors investigate financial control and journal entry exceptions (such as missing invoices, pending approvals, or segregation of duties issues), assess risk, identify required audit evidence, recommend follow-up steps and corrective actions, and track evidence and management responses conversationally.
     ```
   - In **Trigger phrases** (add each line as a separate phrase):
     - `Investigate exception`
     - `Investigate journal entry exception`
     - `Help me investigate this exception`
     - `Journal entry has no supporting invoice`
     - `Approval status is pending`
     - `Same preparer and approver`
     - `Track audit evidence`
     - `Record management response for exception`
4. **Why it is required:** Trigger phrases (and the topic description in generative mode) tell Copilot Studio when to route the user's message into Topic 2.
5. **What you should see:** The **Trigger** node at the top of the canvas listing your trigger phrases.

### 3.2 Build the Topic 2 Node Sequence `[RECOMMENDED CONFIGURATION]`

Follow these exact steps on the canvas:

1. **Node 1 – Message (Acknowledge & Frame Governance):**
   - Click **+** below Trigger → **Send a message**.
   - **What value to enter:**
     ```text
     I can help you investigate this control exception, assess potential risks, identify required audit evidence, and track follow-up actions. Please note that AI-generated analysis is preliminary guidance and must be validated by an auditor.
     ```
   - **Why it is required:** Sets clear expectations and embeds the mandatory audit validation reminder upfront.

2. **Node 2 – Question (Capture or Confirm Exception Details):**
   - Click **+** below the Message node → **Ask a question**.
   - **What value to enter (Question text):**
     ```text
     Please describe the exception you want to investigate (for example: Journal ID, issue observed, approval status, preparer/approver details, or any evidence/management update you want to track):
     ```
   - **Identify:** Select **User's entire response**.
   - **Save user response as:** Click the variable pill (e.g., `Var1`) → rename it to **`Topic.ExceptionDetails`** (Type: **String**).
   - **Why it is required:** Ensures the auditor supplies full context (even if they started with a short trigger like *"Investigate exception"*). *Tip: If you want the agent to skip re-asking when the user already wrote a detailed prompt like `JE-1025...`, open Question **Properties** → **Question behavior** and check **Skip question** if already filled, or simply paste details when prompted.*

3. **Node 3 – Create generative answers (Analyze Exception & Track Evidence):**
   - Click **+** below the Question node → **Advanced** → **Generative answers** (labeled **Create generative answers**).
   - **Input:** Click the **Input** box → select **`{x}`** → **`Topic.ExceptionDetails`**.
   - **Data sources & Custom instructions:** Click **Edit** under **Data sources** (or node **…** → **Properties** → **Data source**):
     - Under **Classic data** / **Knowledge**, leave public websites empty so the model reasons purely as an audit assistant without pulling unverified web claims (note: in tenants where *Create generative answers* requires general knowledge enabled, toggle **Allow the AI to use its own general knowledge** to **On**).
     - Locate **Custom instructions** (or **Prompt modification**) and paste the exact instructions below:

     ```text
     You are CloseGuard, an AI-powered Finance and Internal Audit Assistant helping an auditor investigate a financial control exception or track evidence/management responses.

     Analyze the user's input strictly based on the facts provided. Do NOT invent journal amounts, dates, vendor names, invoice numbers, employee names, or approval logs that were not stated by the user.

     Structure your response using these exact six headings:
     1. Exception Summary
     2. Possible Explanation
     3. Risk Assessment (Financial Risk and Internal Control Risk)
     4. Evidence Required
     5. Investigation Steps
     6. Recommended Corrective Action

     If the user is providing an update on collected evidence or a management response, summarize the current evidence status, identify any remaining gaps, and update the next investigation steps accordingly.

     End every response with:
     "Validation Note: These observations are AI-generated investigation guidance and are not final audit conclusions. Please validate all findings against primary audit evidence."
     ```
   - **Save model response as:** Expand **Advanced** (or **Save bot response as** in the node properties) → create/select **`Topic.InvestigationResponse`** (Type: **String**).
   - **Send a message toggle:** Keep **Send a message** enabled (checked) so the generated investigation plan is displayed automatically.

4. **Node 4 – Question (Conversational Evidence & Follow-Up Tracking Loop):**
   - Click **+** below the Generative answers node → **Ask a question**.
   - **What value to enter:**
     ```text
     Would you like to provide additional evidence details, record a management response, or investigate another detail for this exception?
     ```
   - **Identify:** Select **Multiple choice options** → add two options:
     - `Yes – add update or ask follow-up`
     - `No – investigation complete`
   - **Save user response as:** Rename variable to **`Topic.ContinueInvestigation`** (Type: **Choice**).

5. **Node 5 – Condition (Loop or End Investigation):**
   - Copilot Studio automatically creates branches for the multiple-choice options:
   - **Branch 1 (`Topic.ContinueInvestigation = Yes – add update or ask follow-up`):**
     - Click **+** → **Topic management** → **Go to step** (or drag connector arrow) back to **Node 2 (`Ask a question` for `Topic.ExceptionDetails`)** so the user can enter newly obtained evidence or management responses for follow-up analysis!
   - **Branch 2 (`Topic.ContinueInvestigation = No – investigation complete`):**
     - Click **+** → **Send a message**:
       ```text
       Investigation session noted. When you are ready to document your validated findings into a formal Word workpaper, say "Generate audit workpaper".
       ```
     - Click **+** → **Topic management** → **End current topic**.

6. **Save Topic 2:** Click **Save** (top right of the Topic canvas).
7. **What you should see:** A vertical flow from Trigger → Message → Question (`Topic.ExceptionDetails`) → Create generative answers → Follow-up Question (`Topic.ContinueInvestigation`) → Loop back or End.

> [!NOTE]
> **Copilot Studio Version Note on Generative Answers:** In some Copilot Studio environments, the **Create generative answers** node requires **Allow the AI to use its own general knowledge** to be toggled **On** (under **Settings** → **Generative AI** or inside the node's **Data source** pane) when no SharePoint/uploaded files are attached. If the node returns blank because no external knowledge source is linked, check that toggle.

*[Screenshot Placeholder: Topic 2 Authoring Canvas showing Trigger, Message, Question, Create generative answers, and Follow-up Loop nodes]*

### 3.3 Quick Test of Topic 2
1. Open **Test your agent** on the right side of Copilot Studio.
2. Enter:
   ```text
   Journal entry JE-1025 has no supporting invoice, and the approval status is pending. Help me investigate this exception.
   ```
3. If prompted by Node 2, paste the same text again (or enter `JE-1025 has no supporting invoice and approval status is pending`).
4. **Expected Result:** CloseGuard responds with all 6 structured sections (Exception Summary, Possible Explanation, Risk Assessment, Evidence Required, Investigation Steps, Recommended Corrective Action) plus the Validation Note, and asks if you want to record follow-up evidence or management responses.

---

## Lab 4 – Configure Topic 3: Audit Report & Workpaper Generation

**Estimated Time:** 35–40 minutes | **Status:** Main Working Solution `[CONFIRMED]`

### Business Scenario
After investigating exceptions, the auditor needs a structured 10-section audit narrative and a saved Word workpaper in OneDrive. Topic 3 presents a 10-field Adaptive Card, stores the inputs, constructs an `AuditPrompt`, generates the narrative into `Global.GeneratedAuditAnswer`, and prepares to call Flow 2 (`CG - Audit Workpaper Generation`).

*(You will create and connect Flow 2 in **Lab 5**, then return to Node 5 of Topic 3 to bind the inputs and outputs.)*

### 4.1 Create Topic 3 and Configure Trigger `[RECOMMENDED CONFIGURATION]`
1. **Where to navigate:** **Topics** → **+ Add a topic** → **From blank**.
2. **Name the topic:**
   ```text
   Audit Report & Workpaper Generation
   ```
3. **Configure the Trigger node:**
   - **Description** *(for Generative orchestration)*:
     ```text
     Collects structured audit engagement details via an Adaptive Card, drafts a professional 10-section audit narrative using generative AI, and generates a formatted Word audit workpaper saved in OneDrive.
     ```
   - **Trigger phrases:**
     - `Generate audit workpaper`
     - `Create audit report`
     - `Prepare audit workpaper`
     - `Document audit findings`
     - `Generate workpaper`
     - `Create audit narrative and Word document`
4. **Click Save**.

### 4.2 Node 1 – Message (Introduce the Workpaper Form) `[RECOMMENDED CONFIGURATION]`
1. Click **+** below **Trigger** → **Send a message**.
2. **What value to enter:**
   ```text
   Let's prepare your CloseGuard audit workpaper. Please complete the audit details form below with factual, verified information. CloseGuard will generate a structured audit narrative and create a Word workpaper in OneDrive.
   ```

### 4.3 Node 2 – Ask with Adaptive Card (Collect 10 Audit Inputs) `[RECOMMENDED CONFIGURATION]`
> `[TO BE CONFIRMED]`: Exact Adaptive Card JSON layout and field IDs from the original environment were not provided. The JSON below is a complete, validated **Adaptive Card v1.5** example containing all 10 confirmed fields.

1. Click **+** below the Message node → **Ask with Adaptive Card**.
2. Click the Adaptive Card placeholder on the node (or click **…** → **Properties** → **Edit adaptive card**).
3. Switch to the **Card payload editor** (JSON editor), delete the sample JSON, and paste the exact JSON below:

```json
{
  "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
  "type": "AdaptiveCard",
  "version": "1.5",
  "body": [
    {
      "type": "TextBlock",
      "text": "CloseGuard – Audit Workpaper Intake Form",
      "weight": "Bolder",
      "size": "Large",
      "wrap": true
    },
    {
      "type": "TextBlock",
      "text": "Enter verified audit facts only. Do not leave required fields blank.",
      "isSubtle": true,
      "wrap": true
    },
    {
      "type": "Input.Text",
      "id": "auditTitle",
      "label": "1. Audit Title",
      "placeholder": "e.g., Q4 Month-End Journal Entry & AP Controls Review",
      "isRequired": true,
      "errorMessage": "Audit Title is required."
    },
    {
      "type": "Input.Text",
      "id": "auditPeriod",
      "label": "2. Audit Period",
      "placeholder": "e.g., Q4 2026 (Oct 1 – Dec 31, 2026)",
      "isRequired": true,
      "errorMessage": "Audit Period is required."
    },
    {
      "type": "Input.Text",
      "id": "department",
      "label": "3. Department",
      "placeholder": "e.g., Finance & Accounts Payable",
      "isRequired": true,
      "errorMessage": "Department is required."
    },
    {
      "type": "Input.Text",
      "id": "journalIds",
      "label": "4. Journal IDs",
      "placeholder": "e.g., JE-1025, JE-1031",
      "isRequired": true,
      "errorMessage": "Journal IDs are required."
    },
    {
      "type": "Input.Text",
      "id": "exceptionIds",
      "label": "5. Exception IDs",
      "placeholder": "e.g., EXC-2026-014",
      "isRequired": true,
      "errorMessage": "Exception IDs are required."
    },
    {
      "type": "Input.Text",
      "id": "findings",
      "label": "6. Findings",
      "placeholder": "Summarize the factual audit observations and control exceptions.",
      "isMultiline": true,
      "isRequired": true,
      "errorMessage": "Findings are required."
    },
    {
      "type": "Input.ChoiceSet",
      "id": "riskLevel",
      "label": "7. Risk Level",
      "style": "compact",
      "value": "High",
      "isRequired": true,
      "choices": [
        { "title": "Critical", "value": "Critical" },
        { "title": "High", "value": "High" },
        { "title": "Medium", "value": "Medium" },
        { "title": "Low", "value": "Low" }
      ]
    },
    {
      "type": "Input.Text",
      "id": "supportingEvidence",
      "label": "8. Supporting Evidence",
      "placeholder": "List documents reviewed or missing (e.g., GL extract, workflow log, missing vendor invoice).",
      "isMultiline": true,
      "isRequired": true,
      "errorMessage": "Supporting Evidence is required."
    },
    {
      "type": "Input.Text",
      "id": "recommendations",
      "label": "9. Recommendations",
      "placeholder": "State recommended corrective actions and control improvements.",
      "isMultiline": true,
      "isRequired": true,
      "errorMessage": "Recommendations are required."
    },
    {
      "type": "Input.Text",
      "id": "managementResponse",
      "label": "10. Management Response",
      "placeholder": "Record management's response, action owner, and target remediation date.",
      "isMultiline": true,
      "isRequired": true,
      "errorMessage": "Management Response is required."
    }
  ],
  "actions": [
    {
      "type": "Action.Submit",
      "title": "Generate Audit Narrative & Workpaper",
      "style": "positive"
    }
  ]
}
```

4. **Save the Adaptive Card** and close the card editor.
5. **Verify Output Variables on the Node:**
   Copilot Studio automatically creates one output variable for every `id` in the JSON. Click each output variable pill on the **Ask with Adaptive Card** node and rename them cleanly (if not already named as below):

   | Card JSON `id` | Copilot Studio Variable Name (`[RECOMMENDED]`) | Data Type |
   | :--- | :--- | :--- |
   | `auditTitle` | `Topic.AuditTitle` | String |
   | `auditPeriod` | `Topic.AuditPeriod` | String |
   | `department` | `Topic.Department` | String |
   | `journalIds` | `Topic.JournalIds` | String |
   | `exceptionIds` | `Topic.ExceptionIds` | String |
   | `findings` | `Topic.Findings` | String |
   | `riskLevel` | `Topic.RiskLevel` | String |
   | `supportingEvidence` | `Topic.SupportingEvidence` | String |
   | `recommendations` | `Topic.Recommendations` | String |
   | `managementResponse` | `Topic.ManagementResponse` | String |

6. **Why it is required:** Each `id` in the Adaptive Card becomes a structured Copilot Studio variable so we can combine all 10 inputs into a single prompt and pass `Topic.AuditTitle` and `Topic.AuditPeriod` separately into Flow 2.
7. **What you should see:** The Adaptive Card preview showing all 10 fields and the **Generate Audit Narrative & Workpaper** submit button, plus 10 output variables listed at the bottom of the node.

*[Screenshot Placeholder: Adaptive Card Designer with JSON payload editor and the 10 output variables mapped on the Copilot Studio node]*

### 4.4 Node 3 – Set Variable Value (Construct `Topic.AuditPrompt`) `[RECOMMENDED CONFIGURATION]`
1. Click **+** below the Adaptive Card node → **Variable management** → **Set a variable value**.
2. **Set variable:** Click **Select a variable** → **Create a new variable** → rename it to **`Topic.AuditPrompt`** (Scope: **Topic**, Type: **String**).
3. **To value:** Switch the input mode to **Formula** and paste this Power Fx `Concatenate` expression *(exact variable names must match Step 4.3)*:

```powerfx
Concatenate(
  "Draft a formal internal audit workpaper narrative using ONLY the factual information provided below. Do not invent any evidence, journal numbers, amounts, dates, or management statements.", Char(10), Char(10),
  "Audit Title: ", Topic.AuditTitle, Char(10),
  "Audit Period: ", Topic.AuditPeriod, Char(10),
  "Department: ", Topic.Department, Char(10),
  "Journal IDs: ", Topic.JournalIds, Char(10),
  "Exception IDs: ", Topic.ExceptionIds, Char(10),
  "Risk Level: ", Topic.RiskLevel, Char(10),
  "Audit Findings: ", Topic.Findings, Char(10),
  "Supporting Evidence: ", Topic.SupportingEvidence, Char(10),
  "Recommendations: ", Topic.Recommendations, Char(10),
  "Management Response: ", Topic.ManagementResponse
)
```

4. **Why it is required:** The `Create generative answers` node accepts a single input query/prompt. Combining all 10 Adaptive Card variables into `Topic.AuditPrompt` ensures the AI sees every piece of audit evidence together.
5. **What you should see:** A **Set variable value** node assigning the assembled text to `Topic.AuditPrompt`.

### 4.5 Node 4 – Create Generative Answers & Save to Global Variable `[CONFIRMED Pattern]`

1. Click **+** below **Set a variable value** → **Advanced** → **Generative answers** (`Create generative answers`).
2. **Configure Input:**
   - Click the **Input** box → select **`{x}`** → **`Topic.AuditPrompt`**.
3. **Configure Custom Instructions (Prompt Modification):**
   - Click **Edit** under **Data sources** (or **…** → **Properties** → **Data source**).
   - Ensure **Allow the AI to use its own general knowledge** is configured as required by your tenant if no external files are attached, and paste the following exact instructions into **Custom instructions** `[RECOMMENDED CONFIGURATION]`:

   ```text
   You are CloseGuard, an AI-powered Finance and Internal Audit Assistant.
   Generate a formal, factual, audit-ready workpaper narrative based strictly on the audit data supplied in the input prompt.

   Strict Grounding Rules:
   - Use ONLY the facts, IDs, findings, evidence, risk level, recommendations, and management response provided.
   - Do NOT invent, assume, or fabricate journal entries, dollar amounts, invoice numbers, dates, evidence items, or management commitments.
   - If any detail is not provided, state "Not specified in submitted audit inputs."

   Format the output clearly with these exact 10 numbered sections in plain professional headings (suitable for insertion into a Microsoft Word workpaper):
   1. Executive Summary
   2. Audit Background
   3. Scope and Period
   4. Identified Exceptions
   5. Audit Findings
   6. Supporting Evidence
   7. Risk Assessment
   8. Recommendations
   9. Management Response
   10. Conclusion
   ```

4. **Save the Generated Output to a Global Variable `[CONFIRMED Requirement]`:**
   - In the **Create generative answers** node properties (under **Save bot response as** / **Output**):
   - Create a new variable named **`GeneratedAuditAnswer`**.
   - Click the variable name → open **Variable properties** → change **Usage / Scope** from **Topic** to **Global (any topic can access)**.
   - Its full identifier will become **`Global.GeneratedAuditAnswer`** (or `bot.GeneratedAuditAnswer` in older displays — confirm exact syntax in your environment).
   - *Optional Display Setting:* Leave **Send a message** checked if you want the auditor to preview the 10-section narrative immediately in chat before opening the Word link.

> [!CAUTION]
> **Critical Check (Prevent the Raw-Input Bug!):**
> Make sure the output of **Create generative answers** is stored in **`Global.GeneratedAuditAnswer`** — and in Lab 5 you will map **`Global.GeneratedAuditAnswer`** (NOT `Topic.AuditPrompt`) to Flow 2's **`AuditContent`** input!

5. **What you should see:** A **Create generative answers** node taking `Topic.AuditPrompt` as input and outputting **`Global.GeneratedAuditAnswer`**.

*[Screenshot Placeholder: Create generative answers node properties showing Input = `Topic.AuditPrompt`, Custom Instructions pasted, and Output saved to `Global.GeneratedAuditAnswer`]*

### 4.6 Node 5 – Condition Check (Guard Against Empty Narrative) `[RECOMMENDED CONFIGURATION]`
1. Click **+** below **Create generative answers** → **Add a condition**.
2. **Condition:** Select **`Global.GeneratedAuditAnswer`** → **is not blank**.
3. **Under the `Else` (All other conditions) branch:**
   - Click **+** → **Send a message**:
     ```text
     CloseGuard could not generate an audit narrative from the submitted details. Please check your Generative AI settings or try submitting the form again with complete information.
     ```
   - Click **+** → **Topic management** → **End current topic**.
4. **Under the `If Global.GeneratedAuditAnswer is not blank` branch:**
   - Leave this branch ready for **Lab 5**, where you will create **Flow 2 (`CG - Audit Workpaper Generation`)**, connect it right here, map its inputs/outputs, and display **`DocumentLink`**.

5. **Click Save** on Topic 3.

---
## Lab 5 – Create and Connect Flow 2 (`CG - Audit Workpaper Generation`)

**Estimated Time:** 30–40 minutes | **Status:** Main Working Solution `[CONFIRMED]`

### Objectives
By the end of Lab 5, you will:
1. Build Power Automate **Flow 2 (`CG - Audit Workpaper Generation`)** inside the same environment as CloseGuard.
2. Configure the confirmed trigger inputs (`AuditTitle`, `AuditPeriod`, `AuditContent`) and confirmed output (`DocumentLink`).
3. Populate the Word template created in Lab 1, save the generated workpaper to OneDrive, and return a shareable link.
4. Connect Flow 2 to Topic 3 using the **corrected mapping** (`Global.GeneratedAuditAnswer` → `AuditContent`).

### Flow 2 Architecture Diagram

```mermaid
flowchart TD
    T["Trigger: When an agent calls the flow<br/>[CONFIRMED Inputs: AuditTitle, AuditPeriod, AuditContent]"] --> A1["Action 1: Populate a Microsoft Word template<br/>(Word Online Business)<br/>[RECOMMENDED / TO BE CONFIRMED]"]
    A1 --> A2["Action 2: Create file<br/>(OneDrive for Business)<br/>[RECOMMENDED / TO BE CONFIRMED]"]
    A2 --> A3["Action 3: Create share link<br/>(OneDrive for Business)<br/>[RECOMMENDED / TO BE CONFIRMED]"]
    A3 --> R["Action 4: Respond to the agent<br/>[CONFIRMED Output: DocumentLink]"]
```

> [!NOTE]
> **Confirmed vs. To-Be-Confirmed Details in Flow 2**
> - **Confirmed:** Flow name (`CG - Audit Workpaper Generation`), trigger (`When an agent calls the flow`), inputs (`AuditTitle`, `AuditPeriod`, `AuditContent`), output (`DocumentLink`), Word template usage, OneDrive storage, and successful independent + Topic 3 execution.
> - **Recommended / To Be Confirmed:** The exact intermediate connector action names, template path, output folder path (`/CloseGuard/Workpapers`), filename expression, and share-link scope below are **`[RECOMMENDED CONFIGURATION]`** (`[TO BE CONFIRMED]` against screenshots of the original Flow 2 in Power Automate).

### 5.1 Create Flow 2 in Power Automate (Solution-Aware)
> **Important:** Copilot Studio requires agent-triggered flows to reside in the **same Power Platform environment** and inside a **Solution** (if creating from Power Automate directly). Creating the flow directly from Copilot Studio's **Tools / Actions** or **Topic canvas** automatically places it in the default solution, or you can create it in `make.powerautomate.com` inside a Solution.

1. **Where to navigate:** Open `https://make.powerautomate.com` → verify the **Environment** in the top-right matches your CloseGuard agent's environment.
2. **What to select:** In the left menu, click **Solutions** → open your training solution (or **Default Solution** / click **+ New solution** named `CloseGuard_Solution`). Inside the solution, click **+ New** → **Automation** → **Cloud flow** → **Instant**.
   - *(If an Instant cloud flow modal opens, click **Skip** or choose **When an agent calls the flow** directly if listed.)*
3. **Name the flow `[CONFIRMED]`:** Click the flow title at the top left and enter:
   ```text
   CG - Audit Workpaper Generation
   ```

### 5.2 Configure the Trigger and Input Parameters `[CONFIRMED]`
1. **Add Trigger:** In the designer, click **Add a trigger** → search for **`Microsoft Copilot Studio`** → select **When an agent calls the flow** (or **When Copilot Studio calls a flow** in older UI).
2. **Add the 3 Confirmed Text Inputs:** Click **+ Add an input** → choose **Text** three times and create:
   - Input 1: **`AuditTitle`** (Description: `Title of the audit engagement`)
   - Input 2: **`AuditPeriod`** (Description: `Audit review period`)
   - Input 3: **`AuditContent`** (Description: `AI-generated 10-section audit narrative`)
3. **Why it is required:** These exact input names become the parameters Copilot Studio passes into Flow 2.
4. **What you should see:** Trigger `When an agent calls the flow` showing `AuditTitle`, `AuditPeriod`, and `AuditContent` as Text inputs.

*[Screenshot Placeholder: Power Automate trigger `When an agent calls the flow` showing inputs `AuditTitle`, `AuditPeriod`, and `AuditContent`]*

### 5.3 Action 1 – Populate a Microsoft Word Template `[RECOMMENDED CONFIGURATION]`
> `[TO BE CONFIRMED]`: Confirm the exact Word template connector action and Content Control mapping used in the original Flow 2.

1. **What to select:** Click **+ New step** (or **+**) below the trigger → search for **`Word Online (Business)`** → select **Populate a Microsoft Word template**. *(Sign in with your M365 account if prompted; note this is a Premium connector.)*
2. **What values to enter:**
   - **Location:** `OneDrive for Business`
   - **Document Library:** `OneDrive`
   - **File:** Browse to `/CloseGuard/Templates/CloseGuard_Workpaper_Template.docx`
3. **Map Dynamic Content:** Once you select the `.docx` file, Power Automate reads the Content Controls you added in Lab 1 and displays three fields. Map them as follows:
   - **`AuditTitle`** → select Dynamic Content **`AuditTitle`** (from *When an agent calls the flow*)
   - **`AuditPeriod`** → select Dynamic Content **`AuditPeriod`** (from *When an agent calls the flow*)
   - **`AuditContent`** → select Dynamic Content **`AuditContent`** (from *When an agent calls the flow*)
4. **Why it is required:** Inserts the audit title, period, and AI-generated narrative into the structured Word `.docx` template without altering its formatting.
5. **What you should see:** All three Content Controls mapped to the trigger's Dynamic Content pills.

### 5.4 Action 2 – Create File in OneDrive for Business `[RECOMMENDED CONFIGURATION]`
> `[TO BE CONFIRMED]`: Confirm the exact OneDrive destination folder path and file naming expression used in the original Flow 2.

1. **What to select:** Click **+** below *Populate a Microsoft Word template* → search for **`OneDrive for Business`** → select **Create file**.
2. **What values to enter:**
   - **Folder Path:** Click the folder icon → select **`/CloseGuard/Workpapers`**.
   - **File Name:** Switch to **Expression** (or combine Dynamic Content + text) to ensure each workpaper has a unique `.docx` filename and no invalid filename characters:
     ```text
     concat('CloseGuard_Workpaper_', replace(replace(replace(triggerBody()?['text'], '/', '-'), ':', '-'), ' ', '_'), '_', utcNow('yyyyMMdd_HHmmss'), '.docx')
     ```
     *(Simpler beginner alternative if your `AuditTitle` has no special characters like `/` or `:` — select Dynamic Content `AuditTitle`, type `_`, add Expression `utcNow('yyyyMMdd_HHmmss')`, and type `.docx` at the end. Note: In standard Copilot Studio triggers, verify the dynamic token name by clicking `AuditTitle` from Dynamic Content first, or simply use `CloseGuard_Workpaper_` + `utcNow('yyyyMMdd_HHmmss')` + `.docx` to avoid special-character errors!)*
     > **Safe Copy-Paste Beginner Expression for File Name:**
     > ```text
     > concat('CloseGuard_Workpaper_', utcNow('yyyyMMdd_HHmmss'), '.docx')
     > ```
   - **File Content:** Click inside **File Content** → select Dynamic Content **`Microsoft Word document`** (output from *Populate a Microsoft Word template*).
3. **Why it is required:** *Populate a Microsoft Word template* generates the populated file binary in memory only; **Create file** actually writes the `.docx` file to OneDrive.
4. **What you should see:** A **Create file** action saving a `.docx` file into `/CloseGuard/Workpapers`.

### 5.5 Action 3 – Create Share Link in OneDrive for Business `[RECOMMENDED CONFIGURATION]`
> `[TO BE CONFIRMED]`: Confirm whether the original Flow 2 uses `Create share link`, `Create share link by path`, or constructs a direct link from `Create file` properties.

1. **What to select:** Click **+** below *Create file* → search for **`OneDrive for Business`** → select **Create share link**.
2. **What values to enter:**
   - **File:** Select Dynamic Content **`Id`** (output from *Create file*).
   - **Link type:** Select **`Edit`** (or **`View`** if auditors should only read, though **`Edit`** allows the auditor to refine and sign off on the draft workpaper).
   - **Link scope:** Select **`Organization`** (keeps audit workpapers restricted to authenticated users in your tenant — never use `Anonymous` for confidential audit files).
3. **Why it is required:** Produces a clean, clickable **`Web URL`** that the auditor can open directly from Copilot Studio chat.
4. **What you should see:** A **Create share link** action referencing `Id` from *Create file*.

### 5.6 Action 4 – Respond to the Agent `[CONFIRMED]`
1. **What to select:** Click **+** below *Create share link* → search for **`Microsoft Copilot Studio`** → select **Respond to the agent** (or **Respond to a flow call** / **Respond to Power Virtual Agents** depending on connector version).
2. **Add Output Parameter `[CONFIRMED]`:**
   - Click **+ Add an output** → select **Text**.
   - **Name:** `DocumentLink`
   - **Value:** Select Dynamic Content **`Web URL`** (output from *Create share link*).
3. **Verify Synchronous Execution Setting:**
   - Click **Respond to the agent** → **Settings** (or `...` → **Settings**) → ensure **Asynchronous response** is **Off** so Copilot Studio waits for the link in real time (standard timeout is 100 seconds; Word template generation normally completes in 3–8 seconds).
4. **Save and Publish Flow 2:**
   - Click **Save** (top right), wait for "Your flow is ready to go," and ensure it is **Turned On / Published**.

*[Screenshot Placeholder: Complete Flow 2 (`CG - Audit Workpaper Generation`) showing all 5 blocks: Trigger -> Populate Word Template -> Create file -> Create share link -> Respond to the agent]*

### 5.7 Independently Test Flow 2 Before Connecting to Copilot Studio `[CONFIRMED Practice]`
1. In Power Automate (`CG - Audit Workpaper Generation`), click **Test** (top right) → **Manually** → **Test**.
2. Enter sample values:
   - `AuditTitle`: `Test Q4 Journal Entry Workpaper`
   - `AuditPeriod`: `Q4 2026`
   - `AuditContent`: `1. Executive Summary: Independent flow validation test.`
3. Click **Run flow** → **Done**.
4. **What you should see:** Green checkmarks on every action, a valid `DocumentLink` URL in the output of **Respond to the agent**, and a `.docx` file inside OneDrive `/CloseGuard/Workpapers/` containing your test text.

### 5.8 Connect Flow 2 to Topic 3 in Copilot Studio
1. **Where to navigate:** Return to `https://copilotstudio.microsoft.com` → open **CloseGuard – AI-Powered Finance & Internal Audit Assistant** → **Topics** → **Audit Report & Workpaper Generation** (Topic 3).
2. **Add the Flow Action inside the `If Global.GeneratedAuditAnswer is not blank` branch (from Lab 4, Step 4.6):**
   - Click **+** inside the `If` branch → **Call an action** (or **Add a tool** → **Flow** / **Basic actions** depending on your UI).
   - Select **`CG - Audit Workpaper Generation`** from the list of published flows in your environment. *(If you don't see it, refresh the browser or verify the flow is Published inside a Solution in the same environment.)*
3. **Configure Input Variable Mappings `[CONFIRMED Critical Fix]`:**
   On the **CG - Audit Workpaper Generation** action card, map the three inputs **exactly** as follows:

   | Flow 2 Input Parameter | Map To Variable | Why |
   | :--- | :--- | :--- |
   | **`AuditTitle`** | **`Topic.AuditTitle`** | Passes the Engagement Title from the Adaptive Card. |
   | **`AuditPeriod`** | **`Topic.AuditPeriod`** | Passes the Audit Period from the Adaptive Card. |
   | **`AuditContent`** | **`Global.GeneratedAuditAnswer`** | **CRITICAL:** Passes the AI-generated 10-section audit narrative — **NOT** `Topic.AuditPrompt`! |

4. **Configure Output Variable Mapping `[CONFIRMED]`:**
   - Under **Outputs** on the action card, **`DocumentLink`** is returned automatically.
   - Click its output pill and name/confirm it as **`Topic.DocumentLink`** (Type: **String**).
5. **Add Final Message Node (Display Link & Governance Reminder):**
   - Click **+** directly below the Flow 2 action node → **Send a message**.
   - **What value to enter** *(using `{x}` variable pills)*:
     ```text
     Your CloseGuard audit workpaper has been generated and saved to OneDrive.

     Audit Title: {Topic.AuditTitle}
     Audit Period: {Topic.AuditPeriod}
     Workpaper Link: {Topic.DocumentLink}

     Reminder: Please open the Word document, review every section against primary audit evidence, and complete formal auditor sign-off before issuing.
     ```
6. **Add End Node:**
   - Click **+** below the final Message node → **Topic management** → **End current topic**.
7. **Save Topic 3:** Click **Save** (top right).
8. **What you should see:** Topic 3 ending with `Create generative answers` (`Global.GeneratedAuditAnswer`) → `Condition (is not blank)` → `CG - Audit Workpaper Generation` (`AuditContent` ← `Global.GeneratedAuditAnswer`) → `Message ({Topic.DocumentLink})` → `End current topic`.

*[Screenshot Placeholder: Topic 3 Flow Action Node showing `AuditTitle` = `Topic.AuditTitle`, `AuditPeriod` = `Topic.AuditPeriod`, `AuditContent` = `Global.GeneratedAuditAnswer`, and Output = `Topic.DocumentLink`]*

---

## Lab 6 – End-to-End Testing and Verification

**Estimated Time:** 20–25 minutes | **Status:** Core Validation Lab

### Objectives
Validate both main working topics end-to-end using realistic audit scenarios and verify the generated Word workpaper in OneDrive.

---

### Test Scenario A – Topic 2: Journal Entry Exception Investigation & Evidence Tracking

#### 1. Exact Sample User Prompt `[CONFIRMED]`
In the **Test your agent** pane of Copilot Studio, start a new test session (click the **Refresh** icon at the top of the test chat) and send:

```text
Journal entry JE-1025 has no supporting invoice, and the approval status is pending. Help me investigate this exception.
```
*(If Node 2 prompts you to enter/confirm exception details, paste the same message again.)*

#### 2. Expected Agent Response (6 Required Sections + Validation Note)
Verify that CloseGuard's reply includes all of the following without inventing fake invoice numbers or dollar amounts:
1. **Exception Summary:** Identifies `JE-1025`, missing supporting invoice, and pending approval status.
2. **Possible Explanation:** Notes potential reasons (e.g., month-end accrual posted prior to invoice receipt, attachment omitted during entry creation, workflow bottleneck in approver queue).
3. **Risk Assessment:** Highlights financial misstatement risk (unsupported balance/expense) and control risk (circumvention of preventive authorization control).
4. **Evidence Required:** Lists vendor invoice, purchase order / contract, goods or service receipt confirmation, ERP workflow approval history, and preparer rationale.
5. **Investigation Steps:** Recommends checking ERP attachment logs, verifying approver queue status and cut-off date, and contacting the preparer.
6. **Recommended Corrective Action:** Recommends obtaining valid invoice & formal approval or reversing the entry before close, plus strengthening ERP workflow controls.
7. **Validation Note:** Explicitly reminds the user that AI suggestions must be validated by an auditor.

#### 3. Follow-Up Test (Evidence & Management Response Tracking)
When CloseGuard asks *"Would you like to provide additional evidence details, record a management response, or investigate another detail for this exception?"*, select **`Yes – add update or ask follow-up`** and send:

```text
Update on JE-1025: The preparer confirmed this was a $18,500 consulting accrual for December IT advisory services. Management response from the Controller: We will obtain the signed SOW and vendor statement by Friday and complete approval in the ERP.
```

**Expected Follow-Up Behavior:** CloseGuard summarizes the newly captured details (`$18,500`, consulting accrual, signed SOW + vendor statement commitment), notes any remaining evidence gap (missing final invoice / completed ERP approval), and updates the follow-up verification steps. Then select **`No – investigation complete`** to close Topic 2 cleanly.

---

### Test Scenario B – Topic 3 + Flow 2: Audit Workpaper Generation

#### 1. Exact Sample User Prompt
Start a fresh test session (or continue after Topic 2 suggests `"Generate audit workpaper"`) and send:

```text
Generate audit workpaper
```

#### 2. Sample Information to Enter into the 10-Field Adaptive Card
Copy and paste these exact realistic audit values into the Adaptive Card fields:

| Adaptive Card Field | Sample Value to Enter |
| :--- | :--- |
| **1. Audit Title** | `Q4 Month-End Journal Entry & AP Controls Review` |
| **2. Audit Period** | `Q4 2026 (Oct 1 – Dec 31, 2026)` |
| **3. Department** | `Finance & Accounts Payable` |
| **4. Journal IDs** | `JE-1025` |
| **5. Exception IDs** | `EXC-2026-014` |
| **6. Findings** | `Manual accrual journal entry JE-1025 ($18,500 for December IT advisory services) was recorded without an attached vendor invoice and remained in Pending Approval status at close.` |
| **7. Risk Level** | `High` |
| **8. Supporting Evidence** | `General Ledger manual journal export, ERP approval workflow log showing Pending status, preparer email confirmation; vendor invoice not yet provided.` |
| **9. Recommendations** | `Obtain signed SOW, vendor statement, or invoice prior to final sign-off; require system-enforced approval before manual accruals post to the General Ledger.` |
| **10. Management Response** | `Controller agreed to collect the signed SOW and vendor invoice and complete ERP approval before Jan 10, 2027.` |

Click **Generate Audit Narrative & Workpaper**.

#### 3. Expected Agent Outputs
1. **In Chat (if Send a message is enabled on Generative answers):** A structured **10-section audit narrative** covering:
   - `1. Executive Summary`
   - `2. Audit Background`
   - `3. Scope and Period`
   - `4. Identified Exceptions`
   - `5. Audit Findings`
   - `6. Supporting Evidence`
   - `7. Risk Assessment`
   - `8. Recommendations`
   - `9. Management Response`
   - `10. Conclusion`
   *(Confirm no fabricated IDs, dates, or evidence appear.)*
2. **Workpaper Confirmation Message:** Displays `Audit Title`, `Audit Period`, and a clickable **`DocumentLink`** URL pointing to OneDrive, plus the auditor validation reminder.

#### 4. How to Verify the Generated Word Document in OneDrive
1. Click the **`DocumentLink`** returned in the chat (or open OneDrive → `/CloseGuard/Workpapers/`).
2. Open the newly created `.docx` file in **Word Online** or **Word Desktop**.
3. **Verify all three Content Controls:**
   - **Audit Title** shows `Q4 Month-End Journal Entry & AP Controls Review`.
   - **Audit Period** shows `Q4 2026 (Oct 1 – Dec 31, 2026)`.
   - **Audit Content** shows the **polished 10-section AI-generated audit narrative** — **NOT** raw `Audit Title: ...` / `Department: ...` prompt lines!
4. *(Optional Verification in Flow Run History):* Open `https://make.powerautomate.com` → `CG - Audit Workpaper Generation` → **28-day run history** → click the latest **Succeeded** run and inspect the trigger's `AuditContent` input to confirm it received the generated narrative from `Global.GeneratedAuditAnswer`.

*[Screenshot Placeholder: Generated `.docx` workpaper opened in Word showing the populated Audit Title, Audit Period, and 10-section Audit Narrative]*

---
# PART 4 – TECHNICAL EXPLANATIONS (BEGINNER REFERENCE)

This reference explains all **21 technical components** used across CloseGuard in plain, beginner-friendly language.

---

### 1. Microsoft Copilot Studio
- **What it is:** A low-code Microsoft platform for building, testing, and publishing conversational AI agents.
- **Why we use it:** It provides a visual drag-and-drop canvas so finance and audit teams can design structured workflows, forms, and AI prompts without writing backend web code.
- **Where it appears in CloseGuard:** Hosts the entire **CloseGuard – AI-Powered Finance & Internal Audit Assistant** agent, its Topics, variables, Adaptive Card, and Generative Answers nodes.
- **Simple real-world example:** Think of Copilot Studio as the customer-service desk and script book for a bank—it greets visitors, asks the right form questions, and dispatches paperwork to the back office.
- **What happens if configured incorrectly:** If created in the wrong Power Platform environment, CloseGuard cannot see or trigger your Power Automate flows.

### 2. Agents
- **What it is:** A specialized conversational assistant configured with a name, description, instructions, topics, and connected tools/flows.
- **Why we use it:** Bundles all finance and audit capabilities into one consistent assistant with shared rules (like "never invent evidence").
- **Where it appears in CloseGuard:** **CloseGuard – AI-Powered Finance & Internal Audit Assistant** created in Lab 2.
- **Simple real-world example:** Like hiring a dedicated Junior Audit Assistant who follows a specific audit manual and knows which forms and templates to use.
- **What happens if configured incorrectly:** Weak or missing agent instructions can cause off-topic answers, inconsistent tone, or speculative claims.

### 3. Topics
- **What it is:** Modular conversation flows inside an agent, each focused on one specific job.
- **Why we use it:** Keeps complex tasks separate and easy to maintain instead of putting every conversation into one giant flowchart.
- **Where it appears in CloseGuard:** Topic 2 (*Exception Investigation & Evidence Tracking*), Topic 3 (*Audit Report & Workpaper Generation*), and optional Topic 1 (*Journal Entry Review*).
- **Simple real-world example:** Like individual chapters in an audit procedures binder—one chapter for exception follow-up, another chapter for drafting the workpaper.
- **What happens if configured incorrectly:** Overlapping or unclear topics cause the agent to launch the wrong workflow when a user types a request.

### 4. Trigger Phrases
- **What it is:** Sample sentences or keywords attached to a Topic's Trigger node that tell the agent when to start that Topic.
- **Why it is required / Why we use it:** Helps Copilot Studio recognize user intent (for example, matching *"Create audit report"* to Topic 3).
- **Where it appears in CloseGuard:** The top **Trigger** node of Topic 2 and Topic 3.
- **Simple real-world example:** Like shortcuts or spoken commands such as *"Hey desk, I need an expense form"* that immediately route you to the right process.
- **What happens if configured incorrectly:** Too few phrases, or phrases shared between two topics, can cause the agent to hit the Fallback topic or trigger the wrong topic.

### 5. Message Nodes
- **What it is:** A canvas node (`Send a message`) that displays static text and/or dynamic variable values back to the user in chat.
- **Why we use it:** Gives clear instructions, governance disclaimers, and final confirmations (such as the OneDrive `DocumentLink`).
- **Where it appears in CloseGuard:** Opening guidance in Topic 2, form introduction in Topic 3, and the final workpaper confirmation message in Topic 3.
- **Simple real-world example:** Like an automated receipt printed at a counter confirming *"Your form was submitted; here is your reference number."*
- **What happens if configured incorrectly:** Omitting variable pills (like `{Topic.DocumentLink}`) leaves the user without the link to their generated file.

### 6. Adaptive Cards
- **What it is:** Interactive JSON-based mini-forms rendered directly inside chat (with text boxes, dropdowns, and submit buttons).
- **Why we use it:** Collects 10 structured audit fields cleanly in one step instead of asking 10 tedious back-and-forth chat questions.
- **Where it appears in CloseGuard:** Node 2 (`Ask with Adaptive Card`) in Topic 3.
- **Simple real-world example:** Like filling out an online check-in form on your phone instead of answering 10 separate text messages one by one.
- **What happens if configured incorrectly:** Invalid JSON syntax or an unsupported schema version (> 1.5/1.6 depending on channel) prevents the card from displaying or submitting.

### 7. Variables
- **What it is:** Named containers that temporarily hold data (text, choices, links) during a conversation.
- **Why we use it:** Lets the agent remember what the auditor typed in one node and reuse it in later nodes or flows.
- **Where it appears in CloseGuard:** `Topic.ExceptionDetails`, the 10 Adaptive Card output variables (`Topic.AuditTitle`, `Topic.AuditPeriod`, etc.), `Topic.AuditPrompt`, and `Topic.DocumentLink`.
- **Simple real-world example:** Like labeled folders on your desk (*"Audit Title"*, *"Findings"*) holding sticky notes while you prepare a report.
- **What happens if configured incorrectly:** Misspelled variable names or mismatched types cause blank fields in prompts or broken flow inputs.

### 8. Global Variables
- **What it is:** Variables whose scope is set to **Global** (`Global.*` / `bot.*`), making their value accessible across any Topic in the same user session.
- **Why we use it:** Preserves critical outputs (like the generated audit narrative) across topic boundaries and makes them easy to reference reliably in downstream nodes or follow-up topics.
- **Where it appears in CloseGuard:** **`Global.GeneratedAuditAnswer`** in Topic 3, storing the 10-section audit narrative returned by `Create generative answers`.
- **Simple real-world example:** Like a shared whiteboard in an audit room that everyone working on the engagement can read, rather than a private sticky note inside one drawer.
- **What happens if configured incorrectly:** Leaving a variable as Topic-only prevents other topics from reading it; forgetting to map the Global variable to Flow 2 causes the flow to receive stale or wrong data.

### 9. Set Variable Nodes
- **What it is:** A canvas action (`Set a variable value`) that creates or updates a variable using fixed text, other variables, or a Power Fx formula.
- **Why we use it:** Assembles multiple separate inputs into one clean, structured text block.
- **Where it appears in CloseGuard:** Node 3 of Topic 3, which combines the 10 Adaptive Card variables into **`Topic.AuditPrompt`**.
- **Simple real-world example:** Like merging separate fields from an intake slip (*Name, Date, Issue*) into one standardized cover memo before handing it to a writer.
- **What happens if configured incorrectly:** Missing a field or mistyping a variable name inside the `Concatenate` formula drops that audit detail from the AI-generated narrative.

### 10. Generative Answers
- **What it is:** A Copilot Studio AI node (`Create generative answers`) that uses a Large Language Model (LLM) to draft grounded responses based on input text, custom instructions, and configured knowledge sources.
- **Why we use it:** Transforms raw, bullet-point auditor notes into structured investigation plans (Topic 2) and polished 10-section audit narratives (Topic 3).
- **Where it appears in CloseGuard:** Node 3 of Topic 2 and Node 4 of Topic 3.
- **Simple real-world example:** Like giving a structured briefing packet and style guide to a senior technical writer and asking them to draft a formal 10-section memo without adding any outside assumptions.
- **What happens if configured incorrectly:** Missing custom instructions produce generic or poorly formatted prose; missing anti-fabrication rules risk the AI guessing details; forgetting to capture its output variable loses the generated text.

### 11. Prompt Construction
- **What it is:** The deliberate assembly of context, raw user facts, formatting rules, and guardrails into clear text sent to an AI model.
- **Why we use it:** AI output quality depends directly on how clearly inputs and constraints are structured.
- **Where it appears in CloseGuard:** Topic 3's `Topic.AuditPrompt` construction + the Custom Instructions inside `Create generative answers`.
- **Simple real-world example:** Like giving a junior analyst a checklist (*"Include these 10 headings, use only these facts, do not guess numbers"*) instead of just saying *"Write a report."*
- **What happens if configured incorrectly:** Vague prompts cause inconsistent section headings, missing sections, or hallucinated audit details.

### 12. Power Automate
- **What it is:** Microsoft's cloud workflow automation platform that connects apps and services (OneDrive, Word, Excel, Copilot Studio) using triggers and actions.
- **Why we use it:** Copilot Studio handles conversation and AI reasoning, while Power Automate handles file creation, Word template population, and cloud storage operations.
- **Where it appears in CloseGuard:** Hosts **Flow 2 (`CG - Audit Workpaper Generation`)** and optional **Flow 1 (`CG - Journal Entry Analysis`)**.
- **Simple real-world example:** If Copilot Studio is the receptionist talking to the auditor, Power Automate is the back-office clerk taking the approved text, typing it into the official Word letterhead, saving it in the filing cabinet, and handing back the file link.
- **What happens if configured incorrectly:** Unsaved, unpublished, or misconfigured flows fail when Copilot Studio tries to call them.

### 13. Cloud Flows
- **What it is:** Automated, instant, or scheduled workflows running in the Power Automate cloud service (as opposed to desktop UI automation).
- **Why we use it:** Runs reliably in the cloud whenever any auditor uses CloseGuard, without needing a local PC turned on.
- **Where it appears in CloseGuard:** Both Flow 2 and optional Flow 1 are Power Automate cloud flows (and can also be built/viewed as Agent flows in Copilot Studio).
- **Simple real-world example:** An automatic cloud print-and-file service available 24/7 from any browser.
- **What happens if configured incorrectly:** Turning off a cloud flow or leaving it outside a Solution (when required) makes it invisible or uncallable from Copilot Studio.

### 14. Agent-Triggered Flows
- **What it is:** A cloud flow whose trigger is **`When an agent calls the flow`** and whose final step is **`Respond to the agent`**.
- **Why we use it:** Allows Copilot Studio to pause briefly, send input variables to Power Automate, wait for Power Automate to finish creating a file, and receive output variables back inside the same chat turn.
- **Where it appears in CloseGuard:** Flow 2 (`CG - Audit Workpaper Generation`) and Flow 1 (`CG - Journal Entry Analysis`).
- **Simple real-world example:** Like placing an order at a counter and waiting a few seconds for the kitchen to pass the finished dish back through the pickup window.
- **What happens if configured incorrectly:** Using the wrong trigger (like *Manually trigger a flow*) prevents Copilot Studio from calling it; omitting *Respond to the agent* prevents `DocumentLink` from returning to chat; exceeding the 100-second synchronous limit causes a timeout.

### 15. Flow Inputs and Outputs
- **What it is:** Named parameters defined on the flow trigger (Inputs) and on the *Respond to the agent* action (Outputs).
- **Why we use it:** Defines the exact "contract" between Copilot Studio and Power Automate.
- **Where it appears in CloseGuard:** Flow 2 Inputs = `AuditTitle`, `AuditPeriod`, `AuditContent`; Flow 2 Output = `DocumentLink`.
- **Simple real-world example:** Like the labeled fields on a courier shipping slip (*To, From, Contents*) and the tracking number stamped back on the receipt (*TrackingLink*).
- **What happens if configured incorrectly:** Mapping the wrong variable to an input (such as mapping raw `AuditPrompt` to `AuditContent` instead of `Global.GeneratedAuditAnswer`) produces wrong contents in the final Word file.

### 16. Excel Online (Business) Connector
- **What it is:** A Power Automate connector that reads, filters, adds, or updates rows inside structured Excel tables stored in OneDrive or SharePoint via Microsoft Graph.
- **Why we use it:** Intended in optional Topic 1 / Flow 1 to read rows from the `JournalEntries` Excel table.
- **Where it appears in CloseGuard:** Optional Flow 1 (`CG - Journal Entry Analysis`) — **not** used in the main working labs (Topic 2 and Topic 3).
- **Simple real-world example:** Like an automated data clerk opening a cloud Excel sheet and copying out rows marked *"Pending Approval"*.
- **What happens if configured incorrectly (or throttled):** Calling `GetTable` / `List rows` too rapidly—or immediately after uploading a brand-new workbook via `Create file`—can trigger **`HTTP 429 – TooManyRequests`** throttling from Microsoft Graph, blocking the flow.

### 17. OneDrive for Business
- **What it is:** Microsoft 365's personal/work cloud document storage service.
- **Why we use it:** Stores the Word workpaper template, stores generated `.docx` workpapers, and generates tenant-scoped sharing links (`Web URL`).
- **Where it appears in CloseGuard:** Stores `/CloseGuard/Templates/CloseGuard_Workpaper_Template.docx` and `/CloseGuard/Workpapers/*.docx` in Labs 1 & 5 (and uploaded Excel files in optional Flow 1).
- **Simple real-world example:** Your secure corporate filing cabinet in the cloud where official audit drafts live.
- **What happens if configured incorrectly:** Moving, renaming, or deleting the template path breaks Flow 2's *Populate a Microsoft Word template* action; setting share links to *Anonymous* violates audit confidentiality.

### 18. Word Templates
- **What it is:** A standard `.docx` Word document containing named **Plain Text Content Controls** created via Word Desktop's **Developer** tab.
- **Why we use it:** Separates visual formatting (headers, layout, disclaimers) from dynamic text injected by Power Automate.
- **Where it appears in CloseGuard:** `CloseGuard_Workpaper_Template.docx` created in Lab 1 and populated by Flow 2 in Lab 5.
- **Simple real-world example:** Like a pre-printed company audit letterhead with labeled fill-in boxes (`AuditTitle`, `AuditPeriod`, `AuditContent`).
- **What happens if configured incorrectly:** Saving as `.dotx`, using Rich Text Content Controls instead of Plain Text, or misnaming Content Control Tags causes Power Automate to fail or omit fields.

### 19. Dynamic Content
- **What it is:** Clickable data tokens in Power Automate representing outputs from earlier triggers or actions (such as `AuditTitle` from the trigger or `Microsoft Word document` from the Word action).
- **Why we use it:** Passes live runtime values from one step to the next without hardcoding static text.
- **Where it appears in CloseGuard:** Mapping trigger inputs into *Populate a Microsoft Word template*, mapping the populated document binary into *Create file*, and mapping `Web URL` into *Respond to the agent*.
- **Simple real-world example:** Like mail-merge fields (`<<FirstName>>`) that automatically swap in each person's real name when letters are generated.
- **What happens if configured incorrectly:** Typing literal text instead of picking the Dynamic Content token puts the word `"Web URL"` in the chat instead of the actual clickable link.

### 20. Data Mapping
- **What it is:** The act of connecting each source variable or Dynamic Content token to its matching destination field across components.
- **Why we use it:** Ensures data flows accurately from Adaptive Card → Topic Variables → `Topic.AuditPrompt` → `Global.GeneratedAuditAnswer` → Flow 2 (`AuditContent`) → Word Content Controls → `DocumentLink`.
- **Where it appears in CloseGuard:** Adaptive Card output bindings (Lab 4), Set Variable formula (Lab 4), Flow 2 action input/output mappings in Topic 3 (Lab 5), and Word template Content Control mappings in Flow 2 (Lab 5).
- **Simple real-world example:** Like wiring labeled cables (*Video Out → Video In*, *Audio Out → Audio In*)—plugging the wrong cable into the right port still delivers a signal, just the wrong content!
- **What happens if configured incorrectly:** As happened in CloseGuard's initial build, mapping `Topic.AuditPrompt` instead of `Global.GeneratedAuditAnswer` to `AuditContent` caused the Word workpaper to display raw form inputs instead of the AI narrative.

### 21. JSON and Adaptive Card Schemas
- **What it is:** **JSON** (JavaScript Object Notation) is a structured text format using key-value pairs (`"id": "auditTitle"`). The **Adaptive Card schema** defines the valid element types (`TextBlock`, `Input.Text`, `Input.ChoiceSet`, `Action.Submit`) and version rules (`1.5`).
- **Why we use it:** Copilot Studio renders the interactive form in Topic 3 by reading the Adaptive Card JSON definition.
- **Where it appears in CloseGuard:** The Card Payload Editor inside Topic 3's **Ask with Adaptive Card** node (Lab 4).
- **Simple real-world example:** Like an architectural blueprint written in strict notation—every bracket, comma, and label tells the builder exactly where each input box goes.
- **What happens if configured incorrectly:** One missing comma, unclosed quote, duplicate `id`, or missing `Action.Submit` button breaks the card or prevents users from submitting inputs.

---
# PART 5 – TROUBLESHOOTING GUIDE

This section covers all **11 key issues** learners or trainers may encounter when building or testing CloseGuard. Confirmed issues observed in the CloseGuard build are clearly distinguished from general possible causes.

---

### Issue 1: Topic Not Triggering
- **Status:** Potential Configuration Issue.
- **Possible Causes:**
  1. Topic status toggle is **Off** (disabled).
  2. Unsaved changes in the Topic canvas.
  3. User's test message does not match trigger phrases (in Classic mode) or Topic description is blank/vague (in Generative orchestration mode).
  4. Duplicate/overlapping trigger phrases across two topics.
- **How to Identify It:** The agent replies with the **Fallback** topic (*"I'm sorry, I'm not sure how to help with that"*) or opens the wrong topic. Turn on **Topic tracing / Activity map** in the **Test your agent** pane to see which topic matched.
- **Recommended Fix:** Ensure the topic is **Turned On** and **Saved**, add distinct trigger phrases (e.g., `"Generate audit workpaper"` for Topic 3; `"Investigate exception"` for Topic 2), and complete the Topic **Description**.
- **How to Verify the Fix:** Refresh the **Test your agent** pane and send an exact trigger phrase; confirm the Activity map enters the expected topic.

### Issue 2: Adaptive Card Not Displaying
- **Status:** Potential Configuration Issue.
- **Possible Causes:**
  1. Invalid JSON syntax (trailing comma, missing quote, mismatched braces `{}`).
  2. Unsupported Adaptive Card schema version (e.g., `1.6` used in a Teams/channel surface that supports up to `1.5`, or `Action.Execute` used instead of `Action.Submit`).
  3. Empty `body` array or missing `Action.Submit`.
- **How to Identify It:** The Card Payload Editor shows a red syntax error, or in the test chat the node skips/throws a card rendering error.
- **Recommended Fix:** Replace the payload with the validated **version `1.5`** JSON from Lab 4 (Step 4.3), ensure `"type": "Action.Submit"` is present, and confirm there are no red squiggles in the Card Payload Editor.
- **How to Verify the Fix:** Re-save Topic 3, refresh **Test your agent**, type `"Generate audit workpaper"`, and confirm all 10 fields and the submit button render cleanly.

### Issue 3: Card Values Not Being Captured Correctly
- **Status:** Potential Configuration Issue.
- **Possible Causes:**
  1. Duplicate `"id"` attributes inside the Adaptive Card JSON (e.g., two fields both named `id: "findings"`).
  2. Missing `"id"` on an input control.
  3. Output variables on the **Ask with Adaptive Card** node were deleted or mismatched after editing JSON.
- **How to Identify It:** Clicking **Generate Audit Narrative & Workpaper** fails, or inspecting variables in the test pane's **Variables** watcher shows missing/wrong values.
- **Recommended Fix:** Verify every input element in the JSON has a unique `id` (`auditTitle`, `auditPeriod`, `department`, `journalIds`, `exceptionIds`, `findings`, `riskLevel`, `supportingEvidence`, `recommendations`, `managementResponse`), re-save the card, and verify all 10 output variables appear at the bottom of the node.
- **How to Verify the Fix:** Submit Test Scenario B and inspect the **Variables** panel in Copilot Studio's test pane to confirm all 10 variables hold your entered values.

### Issue 4: Variables Showing Blank Values
- **Status:** Potential Configuration Issue.
- **Possible Causes:**
  1. The `Set a variable value` node (`Topic.AuditPrompt`) references old or wrong variable names.
  2. Variable scope mismatch (referencing a variable before it is assigned).
  3. Plain text typed instead of clicking the `{x}` variable picker (e.g., typing literal `"Topic.AuditTitle"`).
- **How to Identify It:** Open the **Variables** debug view in the test pane after submitting the card; `Topic.AuditPrompt` is blank or contains literal variable names instead of values.
- **Recommended Fix:** Open Node 3 (`Set a variable value`), switch to **Formula** mode, and paste the exact `Concatenate(...)` expression from Lab 4 (Step 4.4) matching your exact variable names.
- **How to Verify the Fix:** Re-run Topic 3 and check `Topic.AuditPrompt` in the Variables debugger to verify it contains all 10 populated lines.

### Issue 5: Generative Answers Producing Unexpected Output
- **Status:** Potential Configuration Issue.
- **Possible Causes:**
  1. **Input** box on `Create generative answers` is still pointing to `System.Activity.Text` (the user's original `"Generate audit workpaper"` message) instead of `Topic.AuditPrompt` (or `Topic.ExceptionDetails` in Topic 2).
  2. **Allow the AI to use its own general knowledge** is turned **Off** while no external knowledge source is attached, causing an empty/fallback answer.
  3. **Custom instructions** are missing or lack the 10-section structure and anti-fabrication guardrails.
- **How to Identify It:** The AI says *"I couldn't find an answer"*, summarizes the wrong text, or omits the 10 sections / invents details.
- **Recommended Fix:** Set **Input** to `Topic.AuditPrompt` (Topic 3) or `Topic.ExceptionDetails` (Topic 2), paste the exact Custom Instructions from Labs 3 and 4, and verify general knowledge / model settings allow reasoning on the supplied prompt text.
- **How to Verify the Fix:** Re-run the test scenario and confirm the output displays all 6 sections (Topic 2) or all 10 sections (Topic 3) grounded strictly in your test inputs.

### Issue 6: Global Variable Not Receiving Generated Content
- **Status:** Potential Configuration Issue.
- **Possible Causes:**
  1. The output variable on `Create generative answers` was left blank or saved to a different local variable (`Topic.Var1`), while downstream nodes read `Global.GeneratedAuditAnswer`.
  2. Variable scope was left as **Topic** instead of **Global**.
  3. `Create generative answers` returned no answer (see Issue 5), leaving `Global.GeneratedAuditAnswer` empty and triggering the `Else` branch.
- **How to Identify It:** The Condition node (`Global.GeneratedAuditAnswer is not blank`) always takes the `Else` branch, or the Variables debugger shows `Global.GeneratedAuditAnswer` as `Blank`.
- **Recommended Fix:** Open the **Create generative answers** node properties → **Save bot response as** → bind explicitly to **`Global.GeneratedAuditAnswer`**, and verify its Usage/Scope is **Global**.
- **How to Verify the Fix:** Run Topic 3 and verify in the Variables debugger that `Global.GeneratedAuditAnswer` holds the full 10-section narrative before Flow 2 runs.

### Issue 7: Incorrect Power Automate Input Mapping *(CONFIRMED Issue & Resolution)*
- **Status:** **Confirmed Issue Observed During Implementation.**
- **Symptom:** Flow 2 succeeds and creates a Word document, **but the Word document contains raw Adaptive Card inputs / prompt text** (e.g., `"Audit Title: ... Department: ..."`) instead of the polished 10-section AI-generated audit narrative.
- **Root Cause (Confirmed):** In the original configuration, Flow 2's **`AuditContent`** input was mapped to **`AuditPrompt`** (the raw constructed prompt) instead of the output from `Create generative answers`.
- **How to Identify It:** Open the generated `.docx` file in OneDrive or inspect the `AuditContent` input inside Power Automate's run history—if it shows the raw form fields instead of `1. Executive Summary ... 10. Conclusion`, the mapping is wrong.
- **Confirmed Fix:** In Topic 3's **CG - Audit Workpaper Generation** action node, change the **`AuditContent`** input mapping from `Topic.AuditPrompt` to **`Global.GeneratedAuditAnswer`** (verify exact global variable name in your environment).
- **How to Verify the Fix:** Save Topic 3, run Test Scenario B, open the newly generated `.docx` file in OneDrive, and confirm the body displays the polished 10-section AI narrative.

### Issue 8: Flow Failing to Trigger
- **Status:** Potential Configuration Issue.
- **Possible Causes:**
  1. Flow 2 is in a **different Power Platform environment** than the CloseGuard agent.
  2. Flow 2 was not created inside a **Solution** (if required by your tenant) or is currently **Turned Off / Draft** (not published).
  3. Missing or broken connection references (e.g., OneDrive or Word Online credentials expired).
  4. Flow execution exceeded the **100-second synchronous timeout** while *Asynchronous response* is Off.
- **How to Identify It:** Flow 2 does not appear in Copilot Studio's *Call an action* list, or the test chat returns an action execution error (*"FlowActionBadRequest"* / *"SystemError"*).
- **Recommended Fix:** Verify both agent and flow share the exact same **Environment**, ensure Flow 2 is **Saved and Turned On**, re-authenticate connections in Power Automate (**Connections**), and refresh the action schema in Copilot Studio.
- **How to Verify the Fix:** Run the manual test in Power Automate first (Lab 5, Step 5.7), then re-test from Topic 3 in Copilot Studio.

### Issue 9: Word Document Not Being Generated
- **Status:** Potential Configuration Issue.
- **Possible Causes:**
  1. Template saved as `.dotx` or `.docm` instead of **`.docx`**.
  2. Template uses **Rich Text Content Controls** instead of **Plain Text Content Controls**.
  3. Template file moved, renamed, or exceeds the **10 MB** limit.
  4. User lacks a Power Automate Premium license for **Word Online (Business)**.
  5. `Create file` action has an invalid filename character (such as `/`, `\`, `:`, `*`, `?`, `"`, `<`, `>`, `|`) inherited from `AuditTitle`.
- **How to Identify It:** Open Flow 2's **Run history** in Power Automate and click the failed run—the red X points directly to either *Populate a Microsoft Word template* or *Create file* with the exact error message.
- **Recommended Fix:** Ensure `CloseGuard_Workpaper_Template.docx` is `.docx` with Plain Text Content Controls, verify licensing, and use a safe filename expression like `concat('CloseGuard_Workpaper_', utcNow('yyyyMMdd_HHmmss'), '.docx')`.
- **How to Verify the Fix:** Re-run Flow 2 and verify both *Populate a Microsoft Word template* and *Create file* show green checkmarks and a `.docx` file appears in `/CloseGuard/Workpapers/`.

### Issue 10: Document Link Not Being Returned
- **Status:** Potential Configuration Issue.
- **Possible Causes:**
  1. Flow 2 is missing the **`Respond to the agent`** action, or the output parameter is not named `DocumentLink`.
  2. `Respond to the agent` was left with a blank value instead of mapping **`Web URL`** from *Create share link*.
  3. Topic 3's final **Message** node does not reference `{Topic.DocumentLink}`.
  4. Tenant sharing policy blocks the selected Link scope (e.g., trying to create an `Anonymous` link when org policy restricts sharing to `Organization` only).
- **How to Identify It:** The `.docx` file appears in OneDrive, but the chat message shows a blank link or Flow 2 fails at *Create share link* / *Respond to the agent*.
- **Recommended Fix:** Set *Create share link* **Link scope** to **`Organization`**, map **`Web URL`** to `DocumentLink` in *Respond to the agent*, save Flow 2, refresh the action in Copilot Studio, and insert `{Topic.DocumentLink}` in Topic 3's final Message node.
- **How to Verify the Fix:** Run Test Scenario B and verify a clickable OneDrive URL renders in chat and opens the new `.docx` file.

### Issue 11: Excel Online (Business) HTTP 429 – TooManyRequests / Microsoft Graph `GetTable` Issue *(CONFIRMED Limitation in Optional Flow 1)*
- **Status:** **Confirmed Limitation Affecting Optional Topic 1 / Flow 1 (`CG - Journal Entry Analysis`).**
- **Symptom:** Flow 1 fails at **List rows present in a table** with **`HTTP 429 – TooManyRequests`** during the **`GetTable`** operation through Microsoft Graph.
- **Confirmed & Possible Causes:**
  1. Microsoft Graph / Excel Online (Business) enforces strict per-user/per-file rate limits and throttling windows.
  2. Calling **`List rows present in a table`** immediately after **`Create file`** on a newly uploaded workbook can collide with OneDrive/SharePoint file indexing and Graph workbook session provisioning, triggering transient or repeated `429` throttling responses.
  3. High concurrent test runs or multiple connector calls against the same connection/file within a short window exacerbate Graph throttling.
- **How to Identify It:** In Power Automate run history for `CG - Journal Entry Analysis`, the **List rows present in a table** step fails with status code `429` (`TooManyRequests`) referencing `GetTable` on Microsoft Graph.
- **Recommended Mitigations (for Optional Extension Experimentation Only):**
  1. Insert a **Delay** action (e.g., 15–30 seconds) between `Create file` and `List rows present in a table` so Microsoft Graph finishes indexing the new file.
  2. Configure **Retry Policy** on `List rows present in a table` (e.g., Exponential interval, 4 retries) in Power Automate action **Settings**.
  3. Consider the **fixed-workbook alternative** described in Part 6 (using a pre-existing Excel file rather than dynamically creating a file per run), noting its concurrency trade-offs.
  4. Keep Topic 1 optional—do **not** block core audit labs (Topic 2 and Topic 3) on Excel Graph availability.
- **How to Verify the Fix (if testing in an eligible tenant):** Re-run Flow 1 with a small sample workbook (`JournalEntries` table) and inspect whether `List rows present in a table` completes with HTTP 200 instead of HTTP 429.

---
# PART 6 – OPTIONAL EXTENSION: TOPIC 1 AND FLOW 1 (`CG - Journal Entry Analysis`)

> [!WARNING]
> **Optional / Advanced Extension — Not Part of Core Working Labs**
> - **Implementation Status:** Topic 1 and Flow 1 (`CG - Journal Entry Analysis`) are **NOT fully working** in the documented environment `[CONFIRMED]`. During testing, the **Excel Online (Business)** connector returned **`HTTP 429 – TooManyRequests`** during the **`GetTable`** operation through Microsoft Graph, preventing the Excel-reading step from completing.
> - **Not a Prerequisite:** Learners **do not** need Topic 1 or Flow 1 to complete Labs 1–6 successfully. Attempt this section only as an optional advanced exploration if time, Microsoft 365 permissions, and connector throttling limits in your environment allow.

---

## 6.1 Business Scenario – Automated Journal Entry Review

Before an auditor investigates individual exceptions in Topic 2, finance and internal audit teams often start with a batch of period-end journal entries exported to Excel and want an assistant to flag potential control exceptions automatically, such as `[CONFIRMED]`:

1. **Missing supporting documents** (e.g., blank invoice/attachment reference).
2. **Pending or rejected approvals** (e.g., `ApprovalStatus` equals `Pending` or `Rejected`).
3. **Same preparer and approver** (segregation-of-duties conflict where `Preparer == Approver`).
4. **High-value journal entries** (e.g., amount exceeding a materiality or review threshold).
5. **Duplicate journal references** (repeated invoice or reference numbers across entries).

---

## 6.2 Excel Workbook Requirements (`JournalEntries` Table) `[CONFIRMED Table Name]`

For Power Automate's **Excel Online (Business)** connector to read rows, the uploaded `.xlsx` file **cannot** just contain plain cell ranges—the data **must** be formatted as an official Excel **Table** (`Ctrl + T` in Excel) named **`JournalEntries`** `[CONFIRMED]`.

- **Confirmed Table Name:** `JournalEntries`
- **Recommended Sample Columns** *(`[TO BE CONFIRMED]` against the exact workbook schema in your tenant)*:
  `JournalID`, `PostingDate`, `Department`, `Account`, `Amount`, `Preparer`, `Approver`, `ApprovalStatus`, `SupportingDocStatus`, `ReferenceNumber`

---

## 6.3 Flow 1 Architecture – `CG - Journal Entry Analysis`

### Confirmed Flow 1 Action Sequence `[CONFIRMED]`

```mermaid
flowchart TD
    F1T["1. When an agent calls the flow<br/>(Microsoft Copilot Studio Trigger)"] --> F1A1["2. Create file<br/>(OneDrive for Business)"]
    F1A1 --> F1A2["3. List rows present in a table<br/>(Excel Online Business - Table: JournalEntries)<br/>[BLOCKED: HTTP 429 TooManyRequests on GetTable]"]
    F1A2 --> F1A3["4. Filter array<br/>(Data Operation)"]
    F1A3 --> F1R["5. Respond to the agent<br/>(Microsoft Copilot Studio)"]
```

### Detailed Action Breakdown

| Step | Action Name (`[CONFIRMED]`) | Connector | Why It Was Included | What It Receives (`[TO BE CONFIRMED]` exact schema) | What It Returns / Outputs |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **`When an agent calls the flow`** | Microsoft Copilot Studio | Starts Flow 1 when Topic 1 passes uploaded workbook data or parameters from the agent. | Planned file content / base64 or file metadata / filter parameters from Topic 1 (`[TO BE CONFIRMED]`). | Trigger payload accessible via Dynamic Content. |
| **2** | **`Create file`** | OneDrive for Business | Writes the uploaded Excel workbook into a OneDrive folder so Excel Online (Business) can access it via Microsoft Graph. | Destination folder path, filename (`.xlsx`), and binary file content (`[TO BE CONFIRMED]`). | File **`Id`** and **`Path`** in OneDrive. |
| **3** | **`List rows present in a table`** | Excel Online (Business) | Connects to the newly created Excel file in OneDrive and reads rows from the **`JournalEntries`** table. *(Note: returns up to 256 rows by default unless Pagination is enabled.)* | File location (`OneDrive for Business`), Document Library, File (`Id`/`Path` from Step 2), and Table (`JournalEntries`). | JSON array (`value`) of journal entry row objects. *(Currently fails at `GetTable` with **HTTP 429**.)* |
| **4** | **`Filter array`** | Built-in Data Operation | Isolates only rows meeting exception criteria (e.g., missing supporting doc, `Pending`/`Rejected` approval, `Preparer` equals `Approver`, high amount) so Topic 1 receives anomalies rather than the entire ledger. | **`value`** array from Step 3 + filter condition expression (`[TO BE CONFIRMED]`). | Filtered JSON array (`Body`) of exception rows. |
| **5** | **`Respond to the agent`** | Microsoft Copilot Studio | Sends the filtered exception summary/JSON string back to Topic 1 so CloseGuard can present flagged entries to the auditor. | Output parameter(s) containing filtered exceptions / count (`[TO BE CONFIRMED]`). | Text/JSON output consumed by Topic 1 in Copilot Studio. |

---

## 6.4 How Topic 1 Is Intended to Use Flow 1 `[RECOMMENDED / TO BE CONFIRMED]`

1. **Trigger:** User asks CloseGuard to review journal entries (e.g., *"Review uploaded journal entries for exceptions"*).
2. **File Capture:** Topic 1 receives or prompts for the Excel workbook upload (note: file upload handling inside Copilot Studio chat vs. passing file content to Power Automate varies by channel and Copilot Studio version — **`[TO BE CONFIRMED]`**).
3. **Call Flow 1 (`CG - Journal Entry Analysis`):** Passes the uploaded file into Flow 1, which saves it to OneDrive, reads `JournalEntries`, filters exceptions, and returns the flagged exception list.
4. **Display & Hand-off to Topic 2:** Topic 1 presents the flagged journal entries (for example, `JE-1025`) to the auditor, who can then immediately invoke **Topic 2** to investigate any flagged entry in depth.

---

## 6.5 Understanding the HTTP 429 – `TooManyRequests` (`GetTable`) Issue `[CONFIRMED]`

During testing, **Flow 1 failed at Step 3 (`List rows present in a table`)** with **`HTTP 429 – TooManyRequests`** during the **`GetTable`** Microsoft Graph call `[CONFIRMED]`.

### Why This Happens
- **Microsoft Graph Throttling:** The Excel Online (Business) connector translates actions into Microsoft Graph REST calls (`/workbook/tables/...`). Microsoft Graph enforces strict request-rate and concurrency limits per user, file, and tenant.
- **Dynamic File Provisioning Collision:** When Flow 1 dynamically uploads a brand-new workbook via `Create file` (Step 2) and immediately calls `List rows present in a table` (Step 3) milliseconds later, OneDrive/SharePoint indexing and Excel Graph workbook-session initialization may still be in progress, or repeated retries exhaust the connector's rate quota—resulting in `HTTP 429 – TooManyRequests` on `GetTable`.
- **Environment Sensitivity:** Different Microsoft 365 tenants, service plans, connector throttling buckets, and SharePoint/OneDrive indexing speeds can cause this pattern to succeed in one tenant and fail in another.

---

## 6.6 Alternative Fixed-Workbook Design and Its Trade-Offs

If learners want to experiment with Topic 1 / Flow 1 in an environment where dynamic `Create file` + `GetTable` hits HTTP 429, an alternative pattern is the **Fixed-Workbook Design**:

- **How It Works:** Instead of uploading a new workbook inside Flow 1 (`Create file`), maintain **one pre-existing, permanently stored Excel workbook** in OneDrive/SharePoint (already containing the `JournalEntries` table). The auditor pastes or updates rows in that fixed workbook (or an external ingestion process replaces rows in the existing table), and Flow 1 runs `List rows present in a table` directly against that known file ID—skipping Step 2 (`Create file`).
- **Trade-Offs to Understand:**
  - **Pros:** Eliminates dynamic file creation timing collisions on `GetTable`; avoids dynamic file-ID/table-metadata lookup issues in Excel Online (Business); faster setup for single-user demos.
  - **Cons:** **Concurrency conflict** (two auditors testing simultaneously overwrite each other's data); **manual step** required to replace rows in OneDrive before chatting with CloseGuard; stale data risk if an auditor forgets to refresh the fixed workbook; still subject to Microsoft Graph 429 limits if the same file is queried rapidly in loops or parallel runs.

---

# PART 7 – FINAL VALIDATION CHECKLIST, CONCLUSION, AND REFERENCES

## 7.1 Final Validation Checklist

Before concluding the workshop or signing off on your CloseGuard build, verify every item below:

| Category | Check Item | Expected Result | Status |
| :--- | :--- | :--- | :---: |
| **Environment & Assets** | CloseGuard agent and Flow 2 are in the **same Power Platform environment**. | Flow 2 is visible inside Topic 3's *Call an action / Tools* list. | ☐ |
| **Environment & Assets** | `CloseGuard_Workpaper_Template.docx` is saved as `.docx` in OneDrive `/CloseGuard/Templates/` with 3 **Plain Text Content Controls** (`AuditTitle`, `AuditPeriod`, `AuditContent`). | Template opens cleanly in Word and maps all 3 fields in Flow 2. | ☐ |
| **Agent Setup** | Agent named **`CloseGuard – AI-Powered Finance & Internal Audit Assistant`** with factual, anti-fabrication instructions. | Saved and visible on Agent Overview page. | ☐ |
| **Topic 2 (Main)** | **Exception Investigation & Evidence Tracking** is Saved, Turned On, and needs **no Power Automate flow**. | Triggers on `JE-1025` prompt and returns all 6 sections + validation note. | ☐ |
| **Topic 2 (Main)** | Follow-up loop captures evidence updates and management responses. | Selecting *Yes* allows follow-up updates; *No* ends cleanly. | ☐ |
| **Topic 3 (Main)** | **Audit Report & Workpaper Generation** renders the 10-field Adaptive Card (`v1.5`). | All 10 inputs capture into Topic variables on Submit. | ☐ |
| **Topic 3 (Main)** | `Set variable value` constructs `Topic.AuditPrompt`; `Create generative answers` outputs 10-section narrative to **`Global.GeneratedAuditAnswer`**. | Variables debugger confirms non-blank 10-section narrative in `Global.GeneratedAuditAnswer`. | ☐ |
| **Flow 2 (Main)** | **`CG - Audit Workpaper Generation`** is Saved, Published/On, and passes standalone manual test. | Returns valid `DocumentLink` and saves `.docx` in OneDrive. | ☐ |
| **Critical Mapping** | Topic 3 passes **`Global.GeneratedAuditAnswer`** (NOT `Topic.AuditPrompt`) to Flow 2's **`AuditContent`** input. | Generated Word document contains the polished 10-section narrative, not raw form fields. | ☐ |
| **End-to-End Test** | Scenario A (Topic 2) and Scenario B (Topic 3 + Flow 2) run end-to-end without errors. | Clickable `DocumentLink` opens the populated Word workpaper in OneDrive. | ☐ |
| **Optional Scope** | Topic 1 & Flow 1 (`CG - Journal Entry Analysis`) clearly treated as optional and excluded from core pass/fail criteria. | Learners understand the HTTP 429 `GetTable` limitation. | ☐ |

---

## 7.2 "To Be Confirmed" Inventory (For Matching an Existing Deployment)

If you are auditing or documenting a specific existing tenant deployment of CloseGuard rather than building fresh from the recommended defaults in this manual, capture screenshots/exports of these items to replace `[TO BE CONFIRMED]` placeholders:

1. **Agent Overview Screenshot:** Exact Agent Description and System Instructions text, plus Orchestration mode (Classic vs. Generative).
2. **Topic 2 Authoring Canvas Screenshot:** Exact Topic 2 display name, trigger phrases, and node-by-node configuration.
3. **Topic 3 Adaptive Card JSON & Canvas Screenshots:** Exact Adaptive Card JSON payload, exact variable names for the 10 inputs, exact `AuditPrompt` assembly expression, exact Custom Instructions in `Create generative answers`, and verification of the exact global variable name (`Global.GeneratedAuditAnswer` or equivalent).
4. **Flow 2 (`CG - Audit Workpaper Generation`) Screenshots:** Exact actions between `When an agent calls the flow` and `Respond to the agent`, exact OneDrive template path, exact output folder path, exact filename expression, and exact share-link configuration.
5. **Optional Flow 1 (`CG - Journal Entry Analysis`) Screenshots:** Exact trigger inputs, `Create file` folder path, `Filter array` expression, and `Respond to the agent` outputs.

---

## 7.3 Conclusion and Learning Outcomes

By completing this hands-on lab guide, learners can independently:

- **Articulate the CloseGuard business case** and explain how Copilot Studio, Power Automate, Word templates, and OneDrive divide responsibilities in an internal audit workflow.
- **Design responsible AI audit assistants** using strict grounding instructions, anti-fabrication rules, and human-in-the-loop validation disclaimers.
- **Build conversational investigation workflows (Topic 2)** that structure exception triage, risk assessment, evidence collection, and management response tracking without custom code.
- **Build structured document-automation workflows (Topic 3 + Flow 2)** using Adaptive Cards, variable assembly, `Create generative answers`, global variables, and agent-triggered Power Automate flows.
- **Diagnose and prevent real-world data-mapping and connector issues**, including the critical `AuditPrompt` vs. `Global.GeneratedAuditAnswer` mapping bug and Microsoft Graph `HTTP 429 – TooManyRequests` throttling on Excel Online (`GetTable`).

---

## 7.4 Official Microsoft Learn References

- **Work with variables (Microsoft Copilot Studio):** https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-variables
- **Add a generative answers node (Microsoft Copilot Studio):** https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-answers
- **Use Adaptive Cards in Copilot Studio:** https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-adaptive-cards
- **Ask questions with Adaptive Cards:** https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-adaptive-cards-ask
- **Agent flows overview (Microsoft Copilot Studio):** https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-flow
- **Use agent flows with your agent:** https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/agent-flows-overview
- **Call an agent flow from an agent:** https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-flow-call
- **Word Online (Business) Connector Reference:** https://learn.microsoft.com/en-us/connectors/wordonlinebusiness/
- **OneDrive for Business Connector Reference:** https://learn.microsoft.com/en-us/connectors/onedriveforbusiness/
- **Excel Online (Business) Connector Reference:** https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/
