# Power BI in the Browser — Finance & Internal Audit Hands-On Lab Guide

> **Beginner-Friendly, 100% Browser-Based Workshop (`app.powerbi.com`)**  
> **Inspired by Microsoft's *Dashboard in a Day (DIAD)* and grounded in official Microsoft Learn documentation.**

| Lab Guide Metadata | Details |
| :--- | :--- |
| **Target Audience** | Finance Professionals, Accountants, Internal Auditors, Risk & Compliance Teams (Beginner Level — no prior Power BI experience required) |
| **Platform** | **Power BI Service** in a web browser (`https://app.powerbi.com`) — no Power BI Desktop installation required |
| **Estimated Duration** | 90 – 120 minutes (6 phased hands-on exercises + reading foundations) |
| **Business Scenario** | Q1–Q2 2026 Accounts Payable (AP) Subledger & Vendor Risk Audit Review |
| **Included Dataset Files** | [`AP_Invoice_Transactions_Raw.csv`](data/AP_Invoice_Transactions_Raw.csv), [`Vendor_Master_Risk.csv`](data/Vendor_Master_Risk.csv), and [`AP_Invoice_Transactions_Clean.csv`](data/AP_Invoice_Transactions_Clean.csv) |
| **Primary References** | [Microsoft Learn — Power BI Documentation](https://learn.microsoft.com/en-us/power-bi/) & [Dashboard in a Day](https://learn.microsoft.com/en-us/learn/paths/dashboard-in-a-day/) |

---

## Table of Contents

- [PART 1 — READ FIRST: POWER BI FOUNDATIONS (MICROSOFT LEARN SUMMARY)](#part-1--read-first-power-bi-foundations-microsoft-learn-summary)
  - [1.1 What Is Power BI?](#11-what-is-power-bi)
  - [1.2 Why Use Power BI in Finance and Internal Audit?](#12-why-use-power-bi-in-finance-and-internal-audit)
  - [1.3 Power BI Desktop vs. Power BI Service (Browser)](#13-power-bi-desktop-vs-power-bi-service-browser)
  - [1.4 Core Building Blocks of the Power BI Service](#14-core-building-blocks-of-the-power-bi-service)
  - [1.5 Licensing & Browser Prerequisites (Before You Begin)](#15-licensing--browser-prerequisites-before-you-begin)
  - [1.6 How This Lab Adapts "Dashboard in a Day" for the Browser](#16-how-this-lab-adapts-dashboard-in-a-day-for-the-browser)
- [PART 2 — AUDIT SCENARIO & DATASET GUIDE](#part-2--audit-scenario--dataset-guide)
  - [2.1 Business Background](#21-business-background)
  - [2.2 Dataset Files & Schema](#22-dataset-files--schema)
  - [2.3 Data Quality Issues You Will Clean (Phase 2)](#23-data-quality-issues-you-will-clean-phase-2)
  - [2.4 Real Audit Exceptions Hidden in the Data (Phases 4–5)](#24-real-audit-exceptions-hidden-in-the-data-phases-45)
- [PART 3 — HANDS-ON LAB EXERCISES (6 PHASES)](#part-3--hands-on-lab-exercises-6-phases)
  - [Phase 1: Sign In & Bring Data into Power BI (Browser)](#phase-1-sign-in--bring-data-into-power-bi-browser)
  - [Phase 2: Profile, Clean & Transform Data in Power Query Online](#phase-2-profile-clean--transform-data-in-power-query-online)
  - [Phase 3: Model Relationships & Audit DAX Measures in the Browser](#phase-3-model-relationships--audit-dax-measures-in-the-browser)
  - [Phase 4: Build Interactive Finance & Audit Report Visuals](#phase-4-build-interactive-finance--audit-report-visuals)
  - [Phase 5: Build an Executive Audit Dashboard & Set Data Alerts](#phase-5-build-an-executive-audit-dashboard--set-data-alerts)
  - [Phase 6: Export Audit Evidence, Sharing Rules & Refresh](#phase-6-export-audit-evidence-sharing-rules--refresh)
- [PART 4 — ANSWER KEY & VERIFICATION CHECKLIST](#part-4--answer-key--verification-checklist)
- [PART 5 — BEGINNER TROUBLESHOOTING GUIDE](#part-5--beginner-troubleshooting-guide)
- [PART 6 — OFFICIAL MICROSOFT LEARN REFERENCES](#part-6--official-microsoft-learn-references)

---

# PART 1 — READ FIRST: POWER BI FOUNDATIONS (MICROSOFT LEARN SUMMARY)

Before clicking anything in Power BI, take **10 minutes** to read this section. Every concept below comes directly from official **Microsoft Learn** documentation so you understand *why* each step exists before you perform it.

## 1.1 What Is Power BI?

According to Microsoft Learn (*What is Power BI?*), **Power BI** is Microsoft's business analytics and data visualization platform designed to turn unrelated sources of data into coherent, visually immersive, and interactive insights.

Power BI consists of three primary elements that work together:
1. **Power BI Desktop** — A free Windows desktop application used locally for deep data preparation, modeling, and report authoring.
2. **Power BI Service (`app.powerbi.com`)** — The cloud-based Software-as-a-Service (SaaS) platform accessed through a web browser. It is part of **Microsoft Fabric** (Microsoft's unified analytics platform) and integrates with Microsoft 365, Excel, and Teams.
3. **Power BI Mobile Apps** — Apps for Windows, iOS, and Android for viewing reports and dashboards on mobile devices.

> [!NOTE]
> **In this lab, you will work 100% in the Power BI Service (your web browser).** You do not need to install Power BI Desktop.

---

## 1.2 Why Use Power BI in Finance and Internal Audit?

Finance and internal audit teams traditionally rely on manual spreadsheet exports (`.csv` or `.xlsx`), VLOOKUPs, pivot tables, and copied screenshots. Power BI improves this workflow in four practical ways documented on Microsoft Learn:

1. **Non-Destructive Data Cleaning (Audit Trail):** When Power BI connects to a CSV or Excel file and applies cleaning steps in **Power Query**, it **never modifies the original source file**. Every cleaning action (removing blank rows, fixing text casing, removing duplicates) is recorded sequentially under **Applied Steps**—giving auditors a repeatable, transparent transformation trail.
2. **Connecting Multiple Tables Without Fragile Formulas:** Instead of writing nested `VLOOKUP` or `XLOOKUP` formulas across huge spreadsheets, Power BI lets you connect transaction tables (like Accounts Payable invoices) to master tables (like Vendor Risk Master) using **relationships** in a semantic model.
3. **Standardized Audit Calculations (DAX):** Metrics like *Unapproved Spend* or *High-Risk Vendor Spend %* are written once as reusable **measures** using **DAX (Data Analysis Expressions)**, ensuring everyone sees the same single source of truth.
4. **Interactive Exception Investigation:** Instead of reading static PDFs, auditors can click a bar chart (e.g., *High-Risk Vendors* or *Finance Department*), use **Slicers** and the **Filters pane**, and immediately isolate specific invoices for substantive testing.

---

## 1.3 Power BI Desktop vs. Power BI Service (Browser)

As a beginner, it helps to know what is traditionally done in Power BI Desktop versus what you can now do directly in the browser (**Power BI Service**):

| Task | Power BI Desktop (Windows App) | Power BI Service (Browser — `app.powerbi.com`) |
| :--- | :--- | :--- |
| **Where it runs** | Installed locally on a Windows PC | Any modern web browser (Windows or Mac) |
| **Connect & Clean Data (Power Query)** | Full Power Query Desktop editor | **Power Query Online** (via modern **Get data** semantic model creation, **Upload**, or **Dataflows**) |
| **Data Modeling & DAX** | Full modeling & DAX capabilities | **Web Semantic Model Editor** (`Open semantic model`): manage relationships, create DAX measures/columns, configure Row-Level Security (RLS) *(subject to admin/workspace settings)* |
| **Create Interactive Reports** | Full report canvas authoring | **Web Report Editor**: *Start from scratch* or *Auto-create* quick reports, add visuals, slicers, and filters |
| **Create Single-Page Dashboards** | ❌ Not available in Desktop | **Yes** — Dashboards (pinning tiles from reports & setting data alerts) exist **only** in the Power BI service |
| **Collaboration, Sharing & Refresh** | ❌ Local `.pbix` files only | **Yes** — Workspaces, Apps, sharing permissions, and scheduled refresh |

---

## 1.4 Core Building Blocks of the Power BI Service

Microsoft Learn (*Power BI service basics: key concepts and terms*) defines two user roles—**Designers** (creators who build models, reports, and dashboards) and **Consumers** (business users who view and interact with them)—along with five core building blocks:

1. **Workspace:** A container where you store and organize your Power BI items.
   - **My workspace** is your personal sandbox included for every user.
   - **Shared/Standard workspaces** are collaborative areas for teams (require paid licensing or qualifying capacity).
2. **Semantic Model** *(formerly called a Dataset)*: The underlying collection of data tables, relationships, and DAX calculations that powers your reports. A single semantic model can feed multiple reports.
3. **Report:** A multi-page interactive view of data built from **one** semantic model, containing charts, tables, cards, and slicers.
4. **Dashboard:** A **single-page canvas** unique to the Power BI service. You build a dashboard by **pinning** key visuals (called **tiles**) from one or more reports. Clicking a dashboard tile takes you back to the underlying report.
5. **App:** A packaged collection of dashboards and reports distributed by designers to a broader business audience.

> [!TIP]
> **Beginner Distinction — Report vs. Dashboard:**  
> In everyday conversation, people call any chart page a "dashboard." In Power BI terminology, a **Report** has multiple pages and interactive slicers from *one* semantic model, while a **Dashboard** is a *single-page* executive summary in the browser containing pinned tiles from one or more reports.

---

## 1.5 Licensing & Browser Prerequisites (Before You Begin)

Based on Microsoft Learn (*Feature availability for users with free licenses* and *Edit semantic models in the Power BI service*), check your environment before starting:

1. **Account & Browser:** Sign in at **`https://app.powerbi.com`** using a work or school Microsoft Entra ID account (personal Gmail/Outlook.com accounts cannot sign in to Power BI service directly).
2. **License Tiers:**
   - **Fabric (Free) license:** Lets you upload files, create semantic models, edit models in **My workspace**, build reports, and pin dashboards for **personal use** in **My workspace**. Free users cannot publish to or collaborate in shared team workspaces unless backed by qualifying capacity (e.g., Fabric F64+ / Premium capacity, and creators still need Pro/PPU to publish there).
   - **Power BI Pro / Premium Per User (PPU) / Fabric Trial:** Required to collaborate in shared workspaces, create **Dataflows**, or share content with colleagues.
3. **Web Semantic Model Editing Setting:** To create/edit DAX measures and relationships in the browser (`Open semantic model`), your Power BI administrator must have the tenant setting **"Users can edit semantic models in the Power BI service"** enabled (it is on by default in `My workspace` when enabled at the tenant level).
4. **Local File Upload Behavior in Power Query Online:** When you use the **Upload** option inside Power Query Online (`Get data`), Microsoft Learn notes that the uploaded file is automatically stored in your **OneDrive for work or school**, and Power Query reads from that OneDrive copy (using **Organizational account** authentication).

> [!IMPORTANT]
> **What if your IT admin disabled Power Query Online (`Get data`) or OneDrive upload?**  
> Don't worry! Phase 1 includes a **Quick-Start Fallback Path** (`Upload / Text/CSV` or `Paste or manually enter data` using the included clean CSV) so every participant can still complete Phases 3–6 without getting blocked.

---

## 1.6 How This Lab Adapts "Dashboard in a Day" for the Browser

Microsoft's official **Dashboard in a Day (DIAD)** workshop teaches Power BI in 8 structured modules using Power BI Desktop + Power BI Service. This lab follows the exact same learning arc, adapted for **100% browser-only execution**:

| Dashboard in a Day (DIAD) Module | Browser Lab Phase in This Guide | What You Will Do |
| :--- | :--- | :--- |
| Module 1: Introduction & Prerequisites | **Part 1** | Understand Power BI Service concepts, workspaces, and licensing |
| Module 2: Connect to Data | **Phase 1** | Bring raw AP Transactions and Vendor Risk Master CSVs into Power BI Service |
| Module 3: Prepare Data | **Phase 2** | Profile data quality and clean raw AP data in **Power Query Online** |
| Module 4: Create a Data Model | **Phase 3 (Part A)** | Link `Vendor_Master_Risk` to `AP_Invoice_Transactions` (`1:*`) in the browser |
| Module 5: Create Calculations with DAX | **Phase 3 (Part B)** | Write 5 Finance & Audit DAX measures (`SUM`, `COUNTROWS`, `CALCULATE`, `DIVIDE`) |
| Module 6: Create Visualizations | **Phase 4** | Build a 2-page Finance & Audit interactive report with Cards, Charts, Slicers, and Filters |
| Module 7: Build Dashboards | **Phase 5** | Pin key tiles to an **Audit Control Tower** dashboard and configure a **Data Alert** |
| Module 8: Publish and Share | **Phase 6** | Export audit evidence to Excel/CSV and review governance, refresh, and sharing rules |

---

# PART 2 — AUDIT SCENARIO & DATASET GUIDE

## 2.1 Business Background

You are an **Internal Audit & Finance Analyst** reviewing **Q1–Q2 2026 Accounts Payable (AP) vendor invoice transactions** (January 5, 2026 – June 28, 2026). Management has asked your team to:
1. Clean a messy ERP export of AP invoice transactions without altering the raw file.
2. Enrich transactions with vendor risk tiers and approved-vendor status from Procurement's Vendor Master table.
3. Build an interactive audit report and executive dashboard in the browser to quantify **total spend**, **unapproved spend**, **high-risk vendor exposure**, and **potential control exceptions** (such as duplicate invoices or unapproved high-value payments).

---

## 2.2 Dataset Files & Schema

Locate the three CSV files in the `data/` folder:

1. **`AP_Invoice_Transactions_Raw.csv`** *(125 lines: 2 ERP banner/blank rows + 1 header row + 122 data rows)*  
   Use this file in **Phases 1 & 2** to practice real-world data cleaning.
2. **`Vendor_Master_Risk.csv`** *(15 vendors)*  
   Procurement's master vendor risk and approval table.
3. **`AP_Invoice_Transactions_Clean.csv`** *(120 clean rows)*  
   Provided **only** as a backup/reference if your organization blocks Power Query Online file upload in Phase 1, or to verify your Phase 2 cleaning results.

### Table 1: `AP_Invoice_Transactions` (Fact Table — After Cleaning)

| Column Name | Data Type | Description |
| :--- | :--- | :--- |
| `Transaction_ID` | Text | Unique ERP posting ID (`TXN-1001` through `TXN-1120`) |
| `Invoice_Number` | Text | Vendor invoice reference number (`INV-2026-001`, etc.) |
| `Invoice_Date` | Date | Posting date of the invoice (`2026-01-05` to `2026-06-28`) |
| `Vendor_ID` | Text | Foreign key linking to `Vendor_Master_Risk` (`V-101` to `V-115`) |
| `Cost_Center_ID` | Text | Cost center code split from `CostCenter_Code` (e.g., `CC101`) |
| `Department` | Text | Standardized department name (`Finance`, `Procurement`, `Technology`, `Operations`, `Legal`, `Human Resources`) |
| `Expense_Category` | Text | Spend category (e.g., `Cloud & Software`, `Audit & Advisory`) |
| `Invoice_Amount` | Decimal Number / Currency | Gross invoice amount in USD |
| `Tax_Amount` | Decimal Number | Tax portion in USD |
| `Approval_Status` | Text | `"Approved"` or `"Pending / Missing"` (after cleaning blanks) |
| `Approver_Name` | Text | Name and title of approver (blank if unapproved) |
| `Payment_Method` | Text | `ACH`, `Wire`, `Corporate Card`, or `Check` |

### Table 2: `Vendor_Master_Risk` (Dimension Table)

| Column Name | Data Type | Description |
| :--- | :--- | :--- |
| `Vendor_ID` | Text | Primary key (`V-101` to `V-115`) |
| `Vendor_Name` | Text | Legal vendor name |
| `Vendor_Category` | Text | Primary service category |
| `Country` | Text | Vendor jurisdiction (`USA`, `UK`, `Germany`, `Canada`, `Singapore`, `Cayman Islands`) |
| `Risk_Tier` | Text | Inherent vendor risk rating: `Low`, `Medium`, or `High` |
| `Payment_Terms_Days` | Whole Number | Contracted payment terms (`7`, `15`, `30`, `45`, or `60` days) |
| `Approved_Vendor_Flag` | Text | Whether vendor passed onboarding due diligence (`Yes` or `No`) |

---

## 2.3 Data Quality Issues You Will Clean (Phase 2)

Just like real ERP exports, `AP_Invoice_Transactions_Raw.csv` contains **6 intentional data quality issues** that you will clean step-by-step in Power Query Online:

1. **Top Banner & Blank Row:** Rows 1–2 contain an ERP export banner and a blank separator row, pushing the real headers down to Row 3.
2. **Unneeded Scratch Column:** `Internal_Temp_Note` contains temporary ERP flags (`ERP_TMP_CHECK`) and mostly blank cells that do not belong in an executive report.
3. **Technical Export Duplicates (2 extra rows):** `TXN-1005` and `TXN-1042` appear **twice** identically (122 rows instead of 120) due to a simulated ERP export glitch.
4. **Currency Text Formatting:** `Invoice_Amount` contains `$` signs and commas (e.g., `"$4,868.37"`), causing it to load as **Text** instead of a numeric amount that can be summed.
5. **Combined & Messy Cost Center Column:** `CostCenter_Code` combines code + department with leading/trailing spaces and inconsistent casing (e.g., `"  CC305-technology "`, `"CC501-LEGAL"`, `"CC501-Legal"`). Without cleaning, Power BI would treat `"LEGAL"` and `"Legal"` as separate departments!
6. **Blank Approval Status:** 8 unapproved transactions have empty/null cells in `Approval_Status`, which look confusing in charts unless replaced with `"Pending / Missing"`.

---

## 2.4 Real Audit Exceptions Hidden in the Data (Phases 4–5)

Once the data is clean, **do not delete** real business anomalies! Your report and dashboard will uncover three genuine control findings:
- **Unapproved Spend:** **8 invoices** totaling **\$65,530.65** have `Approval_Status = "Pending / Missing"` (including **7 invoices over \$5,000**).
- **Unapproved & High-Risk Offshore Vendors:** Two vendors—`V-114` (**ShadowPeak Holdings**, Cayman Islands, `High` risk, `Approved_Vendor_Flag = No`) and `V-110` (**Orion Offshore Consulting**, Singapore, `High` risk, `Approved_Vendor_Flag = No`)—received **7 unapproved wire transfers** totaling **\$61,280.26**.
- **Potential Duplicate Vendor Invoice:** `TXN-1088` and `TXN-1089` have **different** `Transaction_ID`s, **different** dates (`2026-05-11` and `2026-05-12`), and **different** approvers, yet share the **exact same `Invoice_Number` (`INV-2026-088`)**, vendor (`V-109` Cascade Event Studios), and amount (**\$2,161.29**)!

---

# PART 3 — HANDS-ON LAB EXERCISES (6 PHASES)

## Phase 1: Sign In & Bring Data into Power BI (Browser)

**Goal:** Sign in to the Power BI service (`app.powerbi.com`), open your workspace, and launch Power Query Online to bring in both CSV files.

### Step 1.1 — Open Power BI Service and Select Your Workspace
1. Open a modern web browser (Microsoft Edge or Google Chrome) and go to **`https://app.powerbi.com`**.
2. Sign in with your organizational Microsoft 365 account.
3. In the left navigation pane, select **Workspaces** > **My workspace**.
   - *Why `My workspace`?* Per Microsoft Learn, every user (including **Fabric Free** license holders) can create personal semantic models, reports, and dashboards inside **My workspace**. *(If your trainer created a dedicated shared training workspace and you have a Pro/PPU license or Fabric capacity, select that workspace instead.)*

### Step 1.2 — Launch Semantic Model Creation ("Get Data")
1. Inside **My workspace**, select **+ New item** (or **New** in the top menu bar).
2. In the **New item** pane, select **Semantic model**.
3. Choose **Get data** (or the **Power Query / Get data** option) to launch the browser-based Power Query experience.
   - *Note:* Depending on your tenant's UI layout, you can also reach this from **Create** in the left navigation pane > **Get data**.

### Step 1.3 — Upload `AP_Invoice_Transactions_Raw.csv`
1. In the **Choose data source** screen, select **Upload file** (or **Text/CSV** > **Upload file**).
2. Drag and drop **`AP_Invoice_Transactions_Raw.csv`** (or click **Browse** to select it from your computer).
3. Wait for the upload progress bar to complete.
   - *What just happened? (MS Learn fact):* Power Query Online automatically saves an uploaded copy to your **OneDrive for work or school** account and connects the query to that cloud copy.
4. When prompted for connection credentials:
   - Set **Authentication kind** to **Organizational account**.
   - Click **Sign in** if prompted, confirm your account, and select **Next**.
5. In the file preview window, verify **File origin**, **Delimiter = Comma**, and click **Transform data** (or **Create** / **Next** to enter the Power Query Online editor).

> [!TIP]
> **Quick-Start Fallback Path (If `Get data` / Upload is restricted in your tenant):**  
> If your organization has disabled Power Query Online file upload or web model editing:
> 1. In **My workspace**, select **+ New item** > **Semantic model** > **CSV** (or **Paste or manually enter data**).
> 2. Note from Microsoft Learn: **Paste or manually enter data** supports up to **512 KB** per paste, table names up to **80 characters**, column names up to **512 characters**, and does not support scheduled refresh later.
> 3. If using the fallback path, load **`AP_Invoice_Transactions_Clean.csv`** and **`Vendor_Master_Risk.csv`** directly, read through Phase 2 so you understand every cleaning concept, and jump straight to **Phase 3** (or **Phase 4** if web modeling is also disabled).

### Step 1.4 — Add the Second Table (`Vendor_Master_Risk.csv`) Inside Power Query Online
We want **both** tables inside the **same semantic model** so we can link them in Phase 3!
1. Inside the Power Query Online editor, on the **Home** tab of the ribbon, select **Get data** > **Upload file** (or **Text/CSV**).
2. Upload **`Vendor_Master_Risk.csv`** following the same **Organizational account** authentication prompt.
3. Click **Next** / **Create** to load it into the **Queries** pane on the left.
4. Confirm you now see **two queries** in the left **Queries** pane:
   - `AP_Invoice_Transactions_Raw`
   - `Vendor_Master_Risk`
5. Rename `AP_Invoice_Transactions_Raw` to **`AP_Invoice_Transactions`** (right-click the query name > **Rename**, or edit **Name** in the Query Settings pane on the right).

---

## Phase 2: Profile, Clean & Transform Data in Power Query Online

**Goal:** Inspect data quality using Power Query Online's profiling tools and clean all 6 intentional issues in `AP_Invoice_Transactions` while building a repeatable audit trail under **Applied Steps**.

### Step 2.1 — Enable Data Profiling Tools (Best Practice)
Before changing anything, turn on Power Query Online's built-in inspection tools (Microsoft Learn: *Using the data profiling tools*):
1. Select the **`AP_Invoice_Transactions`** query in the left pane.
2. Go to the **View** tab on the top ribbon.
3. Select **Data view** and turn ON all three profiling options:
   - **Column quality** (shows % **Valid**, **Error**, **Empty** under each column header)
   - **Column distribution** (shows histogram + **Distinct** vs. **Unique** counts)
   - **Column profile** (shows detailed min/max/value distribution at the bottom when you click a column)
4. **Important MS Learn Tip:** Look at the bottom-left corner of the Power Query window. By default it says **`Column profiling based on top 1000 rows`**. Our dataset has 122 rows (under 1,000), but on real audit datasets with tens of thousands of rows, click that status bar message and switch to **`Column profiling based on entire data set`** so you don't miss anomalies below row 1,000!

### Step 2.2 — Remove ERP Top Banner Rows & Promote Headers
Look at Row 1 and Row 2 of `AP_Invoice_Transactions`: Row 1 has `"ERP Export - Accounts Payable Subledger..."`, Row 2 is blank, and Row 3 has the real column names (`Transaction_ID`, `Invoice_Number`, etc.).
1. On the **Home** tab, select **Remove rows** > **Remove top rows**.
2. Enter **`2`** and click **OK**.
   - Now `Transaction_ID`, `Invoice_Number`, etc., sit in Row 1!
3. On the **Home** tab (or **Transform** tab), select **Use first row as headers**.
4. Check the **Applied steps** pane on the right—you should see `Removed top rows` and `Promoted headers` (and possibly an auto-generated `Changed column type`).

### Step 2.3 — Remove the Unneeded Clutter Column
1. Scroll to the right end of the table and click the **`Internal_Temp_Note`** column header.
2. Notice in **Column quality** that most rows are Empty/Null and the rest just say `ERP_TMP_CHECK`.
3. Right-click the `Internal_Temp_Note` header and select **Remove columns** (or click **Remove columns** on the **Home** ribbon).

### Step 2.4 — Detect and Remove Technical Export Duplicates
1. Click the **`Transaction_ID`** column header.
2. Look at the **Column distribution** bar directly under `Transaction_ID`:
   - You will see **120 distinct** values, **118 unique** values (meaning 2 values appear more than once!).
   - Look at the **Column profile** pane at the bottom—`TXN-1005` and `TXN-1042` each have a count of `2`.
3. Verify `TXN-1005` and `TXN-1042` are exact export duplicates, then right-click the **`Transaction_ID`** column header and choose **Remove duplicates**.
4. Confirm **Column distribution** under `Transaction_ID` now shows **120 distinct, 120 unique**!

> [!WARNING]
> **Audit Judgment Note:** Only remove duplicates on a unique posting key (`Transaction_ID`) when you have confirmed they are identical technical export duplicates. **Never** blindly click *Remove duplicates* on `Invoice_Number`—otherwise you would accidentally hide `INV-2026-088` (`TXN-1088` and `TXN-1089`), which is a genuine double-payment audit exception!

### Step 2.5 — Clean Currency Symbols and Fix Data Types
1. Click the **`Invoice_Amount`** column header. Look at its data type icon (`ABC` = Text) because of the `$` sign.
2. Go to the **Transform** tab (or right-click the column header) > **Replace values**:
   - **Value to find:** `$`
   - **Replace with:** *(leave completely blank)*
   - Click **OK**.
3. Repeat **Replace values** on `Invoice_Amount` to remove commas if any remain (or test changing type directly):
   - **Value to find:** `,`
   - **Replace with:** *(leave completely blank)*
   - Click **OK**. *(Removing both `$` and `,` ensures Decimal Number conversion works cleanly in any regional locale!)*
4. Click the `ABC` icon on the **`Invoice_Amount`** column header and change the data type to **Decimal number** (or **Currency**).
5. Check **`Tax_Amount`**: click its header icon and set data type to **Decimal number**.
6. Check **`Invoice_Date`**: click its header icon and set data type to **Date**.
7. Check **Column quality** for all three columns: confirm **100% Valid, 0% Error, 0% Empty**.

### Step 2.6 — Standardize Text and Split `CostCenter_Code`
1. Click the **`CostCenter_Code`** column header. Notice messy spaces and inconsistent casing (`"  CC305-technology "`, `"CC501-LEGAL"`, `"CC501-Legal"`).
2. Right-click `CostCenter_Code` > **Transform** > **Trim** (removes leading and trailing spaces).
3. Right-click `CostCenter_Code` > **Split column** > **By delimiter**:
   - **Select or enter delimiter:** Custom or Hyphen (`-`)
   - **Split at:** Each occurrence of the delimiter
   - Click **OK**.
   - You now have `CostCenter_Code.1` and `CostCenter_Code.2`.
4. Rename `CostCenter_Code.1` to **`Cost_Center_ID`** (double-click the header or right-click > **Rename**).
   - Optional: Right-click `Cost_Center_ID` > **Transform** > **Uppercase** to guarantee `CC101`–`CC601` are uppercase.
5. Rename `CostCenter_Code.2` to **`Department`**.
6. Right-click **`Department`** > **Transform** > **Capitalize each word**.
   - Check **Column distribution** under `Department`: it should now show **exactly 6 distinct values** (`Finance`, `Human Resources`, `Legal`, `Operations`, `Procurement`, `Technology`).

### Step 2.7 — Replace Blank/Null Values in `Approval_Status`
1. Click the **`Approval_Status`** column header. Look at **Column quality**: you should see ~93% Valid and ~7% Empty (8 rows).
2. Right-click `Approval_Status` > **Replace values**:
   - **Value to find:** `null` *(or leave blank if shown as empty string—in Power Query Online CSV imports, empty text cells are either `""` or `null`; check the grid: if cells say `null` in italics, type `null`; if they look blank, leave **Value to find** empty)*.
   - **Replace with:** `Pending / Missing`
   - Click **OK**.
3. Check **Column quality** under `Approval_Status`: confirm **100% Valid, 0% Empty**, and **Column distribution** shows **2 distinct values** (`Approved` and `Pending / Missing`).

### Step 2.8 — Verify `Vendor_Master_Risk` Types
1. In the **Queries** pane on the left, click **`Vendor_Master_Risk`**.
2. Verify there are **15 rows** and **7 columns**.
3. Check that **`Payment_Terms_Days`** has a **Whole number** (`123`) data type and all other columns are **Text** (`ABC`).
4. Click back on `AP_Invoice_Transactions` and admire your **Applied steps** list on the right—every step you took is documented and replayable on future monthly exports!

### Step 2.9 — Save as Semantic Model Only (So We Can Model in Phase 3)
1. In the bottom-right corner of Power Query Online, look for the save/next options (per Microsoft Learn *Edit semantic models in the Power BI service*):
   - Select **Create a semantic model only** (rather than *Create a report* immediately).
2. Name your semantic model **`FinAudit_AP_Control_Model`** and save it to **My workspace**.
3. Wait a few seconds while Power BI creates the semantic model and opens the browser model editor (or returns to your workspace).

---

## Phase 3: Model Relationships & Audit DAX Measures in the Browser

**Goal:** Connect your Fact and Dimension tables into a clean Star Schema and write 5 reusable Finance & Audit DAX measures directly in the web model editor.

### Step 3.1 — Open the Semantic Model Editor
1. If you are in **My workspace** instead of the model editor, locate **`FinAudit_AP_Control_Model`**, click **More options (`...`)** > **Open semantic model** (or **Open data model**).
2. In the top-right or top ribbon, confirm you are in **Editing** mode (switch from *Viewing* to *Editing* if needed).

### Step 3.2 — Create / Verify the Star Schema Relationship
In a **Star Schema** (taught in DIAD Module 4), a Dimension table (`Vendor_Master_Risk` — one row per vendor) filters a Fact table (`AP_Invoice_Transactions` — many invoices per vendor).
1. On the top **Home** ribbon, select **Manage relationships** (or view the relationship diagram directly on the canvas).
2. Check if Power BI auto-detected a relationship between `Vendor_Master_Risk` and `AP_Invoice_Transactions` on `Vendor_ID`.
   - **If not present**, click **+ New relationship**:
     - **From table:** `Vendor_Master_Risk` > select column **`Vendor_ID`**
     - **To table:** `AP_Invoice_Transactions` > select column **`Vendor_ID`**
     - **Cardinality:** **One to many (`1:*`)**
     - **Cross-filter direction:** **Single**
     - **Make this relationship active:** Checked (`Yes`)
     - Click **Save** > **Close**.
   - **If already present**, click **Edit** to confirm Cardinality is **One to many (`1:*`)** from `Vendor_Master_Risk[Vendor_ID]` to `AP_Invoice_Transactions[Vendor_ID]` with **Single** cross-filter direction.

### Step 3.3 — Create 5 Audit & Finance DAX Measures
In the **Data pane** on the right, click **`AP_Invoice_Transactions`** to highlight it, then click **New measure** on the **Home** ribbon. Type each DAX formula below into the formula bar (Power BI web modeling includes DAX IntelliSense autocomplete!) and press **Enter** after each one.

#### Measure 1: `Total Spend`
```dax
Total Spend = SUM(AP_Invoice_Transactions[Invoice_Amount])
```
- **Formatting:** In the **Properties** pane (or **Measure tools** ribbon), set Format = **Currency** (`$`) with **2** decimal places.

#### Measure 2: `Invoice Count`
```dax
Invoice Count = COUNTROWS(AP_Invoice_Transactions)
```
- **Formatting:** Set Format = **Whole number** with thousand separator (`,`).

#### Measure 3: `Unapproved Spend`
*(Uses `CALCULATE` to evaluate `[Total Spend]` in a modified filter context—MS Learn DAX reference)*
```dax
Unapproved Spend = 
CALCULATE(
    [Total Spend],
    AP_Invoice_Transactions[Approval_Status] = "Pending / Missing"
)
```
- **Formatting:** Format = **Currency** (`$`), **2** decimal places.

#### Measure 4: `High Risk Vendor Spend`
*(Notice how `CALCULATE` filters across the `1:*` relationship from `Vendor_Master_Risk`!)*
```dax
High Risk Vendor Spend = 
CALCULATE(
    [Total Spend],
    Vendor_Master_Risk[Risk_Tier] = "High"
)
```
- **Formatting:** Format = **Currency** (`$`), **2** decimal places.

#### Measure 5: `High Risk Spend %`
*(Uses `DIVIDE` per MS Learn best practice to safely handle division by zero without errors)*
```dax
High Risk Spend % = DIVIDE([High Risk Vendor Spend], [Total Spend], 0)
```
- **Formatting:** Format = **Percentage** (`%`), **2** decimal places.

> [!NOTE]
> **MS Learn Best Practice:** Always prefer `DIVIDE(numerator, denominator, 0)` over `/` when the denominator is a measure that could evaluate to `0` or `BLANK()` under tight user filters (e.g., filtering to a department with no spend).

---

## Phase 4: Build Interactive Finance & Audit Report Visuals

**Goal:** Create a multi-page interactive report directly in the browser, featuring executive KPIs, trend analysis, cross-filtering, and an audit exception workbench.

### Step 4.1 — Launch the Report Editor from Your Semantic Model
1. From the **Home** ribbon inside the semantic model editor, select **New report** (or from **My workspace**, click **`...`** next to `FinAudit_AP_Control_Model` > **Create report** > **Start from scratch**).
   - *Optional curiosity check:* Notice Power BI Service also offers **Auto-create** for instant exploratory visuals, though **Start from scratch** gives you full design control for audit reporting.

### Step 4.2 — Build Page 1: `Executive Spend & Risk Overview`
Double-click **`Page 1`** at the bottom tab and rename it **`Executive Spend & Risk Overview`**.

Add the following visuals from the **Visualizations** pane onto the canvas:

1. **Row of 4 KPI Cards (Top of Page):**
   - Click an empty spot on the canvas > select **Card** icon > drag **`Total Spend`** into **Fields**.
   - Repeat to create three more Cards side by side for:
     - **`Invoice Count`**
     - **`Unapproved Spend`**
     - **`High Risk Spend %`**
   - *Verification check:* Your 4 Cards should read **`$445,854.66`** (`$445.85K` if Display Units = Auto; change *Callout value > Display units = None* in **Format your visual** to see exact cents!), **`120`**, **`$65,530.65`**, and **`16.22%`**.

2. **Clustered Bar Chart — Spend by Department (Middle-Left):**
   - Select **Clustered bar chart**.
   - **Y-axis:** `AP_Invoice_Transactions[Department]`
   - **X-axis:** `[Total Spend]`
   - Rename title to **Total Spend by Department**.

3. **Donut Chart — Spend by Vendor Risk Tier (Middle-Right):**
   - Select **Donut chart** (or **Stacked bar chart**).
   - **Legend:** `Vendor_Master_Risk[Risk_Tier]`
   - **Values:** `[Total Spend]`
   - Rename title to **Total Spend by Vendor Risk Tier**.

4. **Line Chart — Monthly Spend Trend (Bottom):**
   - Select **Line chart**.
   - **X-axis:** `AP_Invoice_Transactions[Invoice_Date]` (expand hierarchy if needed and keep **Month** or **Year > Month**).
   - **Y-axis:** `[Total Spend]`
   - Rename title to **Monthly AP Spend Trend (Jan–Jun 2026)**.

5. **Two Interactive Slicers (Top-Left or Left Sidebar):**
   - Select **Slicer** > drag `AP_Invoice_Transactions[Department]` into **Field**.
   - Select **Slicer** > drag `Vendor_Master_Risk[Approved_Vendor_Flag]` into **Field**.

**Interactive Test:** Click **`No`** on the `Approved_Vendor_Flag` slicer. Watch all 4 KPI cards and charts dynamically recalculate: **`Total Spend`** drops to **`$61,280.26`** across **`7`** invoices—and notice **100% of those 7 invoices are both `High` risk and `Pending / Missing` approval!** Clear the slicer filter when done.

### Step 4.3 — Build Page 2: `Audit Exception Workbench`
Click the **`+`** button at the bottom tab bar to add a second page and rename it **`Audit Exception Workbench`**.

1. **Detailed Exception Table:**
   - Select the **Table** visual and resize it to fill most of the page.
   - Drag these fields into **Columns**:
     - `Transaction_ID`
     - `Invoice_Number`
     - `Invoice_Date`
     - `Vendor_Master_Risk[Vendor_Name]`
     - `Vendor_Master_Risk[Risk_Tier]`
     - `Vendor_Master_Risk[Approved_Vendor_Flag]`
     - `Department`
     - `Invoice_Amount` *(set aggregation to **Sum** or **Don't summarize**)*
     - `Approval_Status`
     - `Payment_Method`

2. **Configure the Filters Pane (MS Learn: Visual, Page, and Report Filters):**
   - Make sure the **Filters** pane on the right is expanded.
   - Drag `AP_Invoice_Transactions[Approval_Status]` into **Filters on this page** and check **`Pending / Missing`**.
   - Drag `AP_Invoice_Transactions[Invoice_Amount]` into **Filters on this visual** > set **Show items when the value** `is greater than` **`5000`** > click **Apply filter**.
   - *Audit Result:* You should immediately isolate the **7 high-value unapproved invoices (> \$5,000)**!
   - Clear the `Approval_Status` and `Invoice_Amount` filters, then add a **Slicer** on **`Invoice_Number`** (or sort the Table by `Invoice_Number`) to spot **`INV-2026-088`**, which appears **twice** (`TXN-1088` and `TXN-1089`) for **Cascade Event Studios** (**\$2,161.29** each)!

### Step 4.4 — Save Your Report
1. Select **File** > **Save** (or **Save** icon on the top-right).
2. Name the report **`FinAudit Spend & Control Report`** and save it to **My workspace**.

---

## Phase 5: Build an Executive Audit Dashboard & Set Data Alerts

**Goal:** Experience the Power BI Service–exclusive **Dashboard** feature by pinning key visuals and configuring automated threshold alerts.

### Step 5.1 — Pin Visuals to a New Dashboard
1. Open **`FinAudit Spend & Control Report`** and make sure you are on **Page 1 (`Executive Spend & Risk Overview`)**.
2. If you are in Reading view, select **Edit** from the top menu bar (Microsoft Learn: *Create a Power BI dashboard from a report*).
3. Hover over your **`Total Spend`** Card visual and click the **Pin** icon (`📌`) in the visual's top toolbar.
4. In the **Pin to dashboard** dialog:
   - Select **New dashboard**.
   - Dashboard name: **`Audit Control Tower`**.
   - Click **Pin**.
5. Repeat Step 3–4 to pin three more visuals to **Existing dashboard** > **`Audit Control Tower`**:
   - **`Unapproved Spend`** Card
   - **Total Spend by Department** Bar Chart
   - **Total Spend by Vendor Risk Tier** Donut Chart
6. Click **Go to dashboard** from the top-right confirmation toast (or open **`Audit Control Tower`** from **My workspace**).

### Step 5.2 — Arrange Tiles and Set a Data Alert
1. Drag and resize the four tiles on **`Audit Control Tower`** into a clean executive layout (two KPI Cards across the top, two charts underneath).
2. Hover over the **`Unapproved Spend`** Card tile > click **More options (`...`)** > select **Manage alerts**.
   - *MS Learn Fact:* Data alerts can **only** be set on single-value tiles pinned from report visuals (**cards, gauges, and KPIs**), and only **you** can see the alerts you configure.
3. Click **+ Add alert rule**:
   - **Active:** `On`
   - **Alert title:** `Unapproved AP Spend Exceeds $50,000`
   - **Condition:** `Above`
   - **Threshold:** `50000`
   - **Notification frequency:** `At most once an hour` (or `At most once every 24 hours`)
   - Click **Save and close**.
   - *How it triggers:* Whenever the underlying semantic model refreshes and crosses `$50,000`, Power BI sends a notification in the Notification Center (and email/Teams if enabled).

### Step 5.3 — Run Quick Insights on Your Semantic Model
1. Return to **My workspace**.
2. Locate **`FinAudit_AP_Control_Model`**, click **More options (`...`)** > **Get quick insights**.
3. Wait a few seconds and click **View insights** to see automated statistical outliers and trends detected by Power BI.
4. *(MS Learn Note on Natural Language Q&A:)* While dashboards include an *"Ask a question about your data"* Q&A bar in some environments, Microsoft Learn notes that **legacy Q&A experiences are scheduled for deprecation in February 2027**, with **Copilot for Power BI** serving as the modern natural-language experience.

---

## Phase 6: Export Audit Evidence, Sharing Rules & Refresh

**Goal:** Package findings for audit workpapers and understand enterprise governance in the Power BI service.

### Step 6.1 — Export Exception Table for Audit Workpapers
1. Reopen **`FinAudit Spend & Control Report`** > go to **Page 2 (`Audit Exception Workbench`)**.
2. Filter the table to `Approval_Status = "Pending / Missing"`.
3. Hover over the Table visual > click **More options (`...`)** > **Export data**.
4. Choose **Summarized data** (`.xlsx` or `.csv`) and click **Export** to download a point-in-time audit evidence workpaper!

### Step 6.2 — Understand Browser Sharing & Data Refresh Rules (MS Learn)
Before sharing with your CFO, Audit Committee, or client team, remember these Microsoft Learn rules:
- **Free vs. Pro Sharing:** Content in **My workspace** is personal. To collaborate in a shared workspace or share reports/apps with colleagues, designers need **Power BI Pro** or **PPU**, and viewers either need **Pro** (or the workspace must sit on **Fabric F64+ / Premium capacity** so Free viewers can consume it).
- **Keeping Data Up to Date:**
  - If your CSV/Excel files are stored in **OneDrive for work or school** or **SharePoint** and connected directly, Power BI can automatically sync or run scheduled refreshes.
  - If you used **Paste or manually enter data**, Microsoft Learn notes there is **no scheduled refresh link**—you would repeat the workflow when new period data arrives.

---

# PART 4 — ANSWER KEY & VERIFICATION CHECKLIST

Use these exact calculated values from the provided dataset to verify your work at every phase:

### 1. Core KPI & DAX Measure Results (All 120 Clean Transactions)

| Metric / Measure | Exact Expected Value |
| :--- | :--- |
| **Raw Rows Before Cleaning** | `122` data rows (+ 2 top banner/blank rows) |
| **`Invoice Count`** (After removing 2 export duplicates) | **`120`** |
| **`Total Spend`** | **`$445,854.66`** |
| **`Unapproved Spend`** (`Pending / Missing`) | **`$65,530.65`** (`8` invoices) |
| **`High Risk Vendor Spend`** (`Risk_Tier = High`) | **`$72,296.38`** (`13` invoices) |
| **`High Risk Spend %`** | **`16.22%`** |
| **Unapproved Vendor Spend** (`Approved_Vendor_Flag = No`) | **`$61,280.26`** (`7` invoices — all with `V-110` & `V-114`) |

### 2. Breakdown by Department

| Department | Exact `Total Spend` |
| :--- | :--- |
| **Human Resources** | `$97,521.68` |
| **Operations** | `$82,287.36` |
| **Legal** | `$80,948.23` |
| **Technology** | `$77,443.21` |
| **Finance** | `$67,539.34` |
| **Procurement** | `$40,114.84` |
| **Total** | **`$445,854.66`** |

### 3. Breakdown by Vendor Risk Tier & Month

| Risk Tier | Exact `Total Spend` | | Month | Exact `Total Spend` |
| :--- | :--- | :--- | :--- | :--- |
| **Low** | `$310,618.04` | | **2026-01 (Jan)** | `$72,941.95` |
| **High** | `$72,296.38` | | **2026-02 (Feb)** | `$74,343.49` |
| **Medium** | `$62,940.24` | | **2026-03 (Mar)** | `$88,678.05` |
| | | | **2026-04 (Apr)** | `$75,352.28` |
| | | | **2026-05 (May)** | `$66,440.23` |
| | | | **2026-06 (Jun)** | `$68,098.66` |

### 4. Exact Audit Exceptions to Flag

1. **7 High-Value Unapproved Invoices (> \$5,000):**
   - `TXN-1018` (`INV-2026-018`) — ShadowPeak Holdings (`V-114`) — Human Resources — **`$11,856.17`**
   - `TXN-1027` (`INV-2026-027`) — Orion Offshore Consulting (`V-110`) — Operations — **`$7,456.54`**
   - `TXN-1034` (`INV-2026-034`) — Apex Cloud Solutions (`V-101`) — Operations — **`$5,438.67`** *(also posted on Saturday `2026-02-21`)*
   - `TXN-1052` (`INV-2026-052`) — ShadowPeak Holdings (`V-114`) — Finance — **`$12,037.62`**
   - `TXN-1063` (`INV-2026-063`) — Orion Offshore Consulting (`V-110`) — Operations — **`$7,922.10`**
   - `TXN-1079` (`INV-2026-079`) — Silverline Hardware Corp (`V-107`) — Human Resources — **`$7,612.34`**
   - `TXN-1095` (`INV-2026-095`) — ShadowPeak Holdings (`V-114`) — Technology — **`$8,470.60`**
   *(Plus 1 unapproved invoice under \$5,000: `TXN-1112` — Orion Offshore Consulting (`V-110`) — Legal — **`$4,736.61`**.)*
2. **Duplicate Vendor Invoice Number (Potential Double Payment):**
   - **`INV-2026-088`** appears under **`TXN-1088`** (`2026-05-11`, approved by Elena Rostova) AND **`TXN-1089`** (`2026-05-12`, approved by David Thorne) — Cascade Event Studios (`V-109`), Legal, **`$2,161.29`** each.

---

# PART 5 — BEGINNER TROUBLESHOOTING GUIDE

| Issue You Might See in the Browser | Why It Happens (MS Learn) | How to Fix It |
| :--- | :--- | :--- |
| **"Open semantic model" is grayed out or missing** | Your Power BI admin hasn't enabled *"Users can edit semantic models in the Power BI service"*, or you are in a shared workspace without write permissions. | Switch to **My workspace**, or ask your tenant admin to enable web semantic model editing. |
| **Cannot upload a local Excel `.xlsx` workbook** | Excel data is not formatted as an official Excel Table (`Ctrl + T`). | Open in Excel, select the range, press `Ctrl + T` (*Format as Table*), save, and re-upload—or use our `.csv` files directly. |
| **"Paste or manually enter data" rejects data** | Pasted data exceeds **512 KB**, or table/column names exceed **80 / 512 characters** or contain `.` or `"`. | Use `AP_Invoice_Transactions_Clean.csv` (~13 KB, well within 512 KB) and ensure clean headers. |
| **Conversion to Decimal Number shows `Error` in `Invoice_Amount`** | Your browser/tenant regional locale expects `,` instead of `.` or rejects `$` during direct type conversion. | Run **Replace values** for `$` -> blank and `,` -> blank **before** changing data type to **Decimal number**. |
| **"Manage alerts" option is missing on a dashboard tile** | Alerts are only supported on **Card, Gauge, and KPI** tiles pinned from reports (not bar charts, tables, or custom streaming tiles). | Pin the `Unapproved Spend` **Card** visual and set the alert on that tile. |
| **Cannot create a Dataflow in `My workspace`** | Standard Dataflows (Gen1) are not available in `My workspace` and require Pro, PPU, or Premium/Fabric capacity. | Use **New item > Semantic model > Get data** in `My workspace` (which launches Power Query Online directly for semantic models). |

---

# PART 6 — OFFICIAL MICROSOFT LEARN REFERENCES

All concepts, workflows, and limitations in this lab guide are aligned with these official Microsoft Learn pages:

- [What is Power BI?](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview)
- [Power BI service basics: key concepts and terms](https://learn.microsoft.com/en-us/power-bi/fundamentals/service-basic-concepts)
- [Dashboard in a Day — Online Workshop (Learning Path)](https://learn.microsoft.com/en-us/learn/paths/dashboard-in-a-day/)
- [Create a report from an Excel file in the Power BI service](https://learn.microsoft.com/en-us/power-bi/create-reports/service-create-new-report)
- [Create quick reports in the Power BI service](https://learn.microsoft.com/en-us/power-bi/create-reports/service-quick-create-report)
- [Edit semantic models in the Power BI service](https://learn.microsoft.com/en-us/power-bi/transform-model/service-edit-data-models)
- [Creating a dataflow (Power Query Online)](https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-create-use)
- [Create a Power BI dashboard from a report](https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-create)
- [Set data alerts in the Power BI service](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-set-data-alerts)
- [Generate data insights on your semantic model automatically (Quick Insights)](https://learn.microsoft.com/en-us/power-bi/create-reports/service-insights)
- [Q&A tutorial for Power BI dashboards](https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-tutorial)
- [DIVIDE function (DAX)](https://learn.microsoft.com/en-us/dax/divide-function-dax) & [CALCULATE function (DAX)](https://learn.microsoft.com/en-us/dax/calculate-function-dax)
