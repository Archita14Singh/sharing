/**
 * app.js
 * Primary Controller for Prompt Engineering Workshop – Finance & Audit
 * Handles navigation, timer, state persistence, workspaces, evaluations, and interactive demonstrations
 */

// Application State
const AppState = {
  activeTrack: "finance", // 'finance' | 'audit'
  activeTab: "concepts", // 'concepts' | 'before-after' | 'techniques' | 'finance-lab' | 'audit-lab' | 'iterative-lab' | 'dashboard'
  activeFinanceExId: "fin-ex-1",
  activeAuditExId: "aud-ex-1",
  activeComparisonTrack: "finance",
  techniqueLevel: 1, // 1: Zero-shot, 2: Role+Context, 3: Tasks+Constraints, 4: Master Output Schema
  
  // 45-Minute Timer
  timer: {
    durationSeconds: 45 * 60,
    remainingSeconds: 45 * 60,
    isRunning: false,
    intervalId: null
  },

  // User Submissions & Scores
  submissions: {
    "fin-ex-1": { prompt: "", draft: "", score: null, evalResult: null, submitted: false },
    "fin-ex-2": { prompt: "", draft: "", score: null, evalResult: null, submitted: false },
    "fin-ex-3": { prompt: "", draft: "", score: null, evalResult: null, submitted: false },
    "aud-ex-1": { prompt: "", draft: "", score: null, evalResult: null, submitted: false },
    "aud-ex-2": { prompt: "", draft: "", score: null, evalResult: null, submitted: false },
    "aud-ex-3": { prompt: "", draft: "", score: null, evalResult: null, submitted: false }
  },

  // Iterative Lab State
  iterativeRounds: {
    r1: { prompt: "", score: 35, submitted: false },
    r2: { prompt: "", score: 68, submitted: false },
    r3: { prompt: "", score: 95, submitted: false }
  }
};

// Storage Key
const STORAGE_KEY = "prompt_workshop_finance_audit_state_v1";

document.addEventListener("DOMContentLoaded", () => {
  loadPersistedState();
  initSessionTimer();
  initTrackSwitcher();
  initNavigationTabs();
  initConceptsModule();
  initBeforeAfterModule();
  initTechniquesModule();
  initWorkspaces();
  initIterativeLab();
  initDashboard();
  initModalListeners();

  // Restore active view
  renderCurrentView();
  updateHeaderProgress();
});

/* ==========================================================================
   STATE PERSISTENCE
   ========================================================================== */
function saveState() {
  try {
    const dataToSave = {
      activeTrack: AppState.activeTrack,
      submissions: AppState.submissions,
      iterativeRounds: AppState.iterativeRounds
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  } catch (e) {
    console.warn("LocalStorage save error:", e);
  }
}

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.activeTrack) AppState.activeTrack = parsed.activeTrack;
      if (parsed.submissions) {
        AppState.submissions = Object.assign(AppState.submissions, parsed.submissions);
      }
      if (parsed.iterativeRounds) {
        AppState.iterativeRounds = Object.assign(AppState.iterativeRounds, parsed.iterativeRounds);
      }
    }
  } catch (e) {
    console.warn("LocalStorage load error:", e);
  }
}

function resetAllWorkshopProgress() {
  if (confirm("Are you sure you want to reset all prompt submissions and progress? This cannot be undone.")) {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
}

/* ==========================================================================
   45-MINUTE SESSION TIMER
   ========================================================================== */
function initSessionTimer() {
  const display = document.getElementById("session-timer-display");
  const phaseLabel = document.getElementById("session-timer-phase");
  const playBtn = document.getElementById("timer-btn-toggle");
  const resetBtn = document.getElementById("timer-btn-reset");

  function updateTimerUI() {
    const totalSec = AppState.timer.remainingSeconds;
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    display.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    // Calculate current phase (elapsed time)
    const elapsedMins = (AppState.timer.durationSeconds - totalSec) / 60;
    const phases = WORKSHOP_DATA.schedule.phases;
    let currentPhase = phases[0];
    for (const p of phases) {
      if (elapsedMins >= p.min && elapsedMins < p.max) {
        currentPhase = p;
        break;
      }
    }
    if (elapsedMins >= 45) {
      currentPhase = { name: "Workshop Session Complete" };
    }
    phaseLabel.textContent = currentPhase.name;
  }

  playBtn.addEventListener("click", () => {
    if (AppState.timer.isRunning) {
      clearInterval(AppState.timer.intervalId);
      AppState.timer.isRunning = false;
      playBtn.textContent = "▶ Resume";
    } else {
      AppState.timer.isRunning = true;
      playBtn.textContent = "⏸ Pause";
      AppState.timer.intervalId = setInterval(() => {
        if (AppState.timer.remainingSeconds > 0) {
          AppState.timer.remainingSeconds--;
          updateTimerUI();
        } else {
          clearInterval(AppState.timer.intervalId);
          AppState.timer.isRunning = false;
          playBtn.textContent = "▶ Start";
        }
      }, 1000);
    }
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(AppState.timer.intervalId);
    AppState.timer.isRunning = false;
    AppState.timer.remainingSeconds = AppState.timer.durationSeconds;
    playBtn.textContent = "▶ Start";
    updateTimerUI();
  });

  updateTimerUI();
}

/* ==========================================================================
   TRACK SWITCHER & NAVIGATION
   ========================================================================== */
function initTrackSwitcher() {
  const btnFinance = document.getElementById("btn-track-finance");
  const btnAudit = document.getElementById("btn-track-audit");

  btnFinance.addEventListener("click", () => {
    switchTrack("finance");
  });

  btnAudit.addEventListener("click", () => {
    switchTrack("audit");
  });
}

function switchTrack(track) {
  AppState.activeTrack = track;
  document.getElementById("btn-track-finance").classList.toggle("active", track === "finance");
  document.getElementById("btn-track-audit").classList.toggle("active", track === "audit");

  // If currently in a practical lab tab, route to the corresponding track's lab
  if (AppState.activeTab === "finance-lab" || AppState.activeTab === "audit-lab") {
    switchTab(track === "finance" ? "finance-lab" : "audit-lab");
  } else {
    renderCurrentView();
  }
  saveState();
}

function initNavigationTabs() {
  const tabs = document.querySelectorAll(".nav-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.target;
      switchTab(target);
    });
  });

  // Header summary button
  document.getElementById("btn-header-summary").addEventListener("click", () => {
    switchTab("dashboard");
  });
}

function switchTab(tabId) {
  AppState.activeTab = tabId;

  // Update tabs active state
  document.querySelectorAll(".nav-tab").forEach(t => {
    t.classList.toggle("active", t.dataset.target === tabId);
  });

  // Show corresponding section
  document.querySelectorAll(".workshop-section").forEach(sec => {
    sec.classList.add("is-hidden");
  });

  const activeSection = document.getElementById(`section-${tabId}`);
  if (activeSection) {
    activeSection.classList.remove("is-hidden");
  }

  // Scroll to top of content
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (tabId === "dashboard") {
    renderDashboard();
  }
}

function renderCurrentView() {
  switchTab(AppState.activeTab);
  updateHeaderProgress();
}

function updateHeaderProgress() {
  const completedCount = Object.values(AppState.submissions).filter(s => s.submitted).length;
  const badge = document.getElementById("header-completed-badge");
  if (badge) {
    badge.textContent = `${completedCount} / 6 Completed`;
  }
}

/* ==========================================================================
   SECTION 1: CONCEPTS MODULE
   ========================================================================== */
function initConceptsModule() {
  const container = document.getElementById("rctco-cards-container");
  if (!container) return;

  const components = WORKSHOP_DATA.concepts.rctcoFramework.components;
  container.innerHTML = components.map(c => {
    const classKey = c.code.toLowerCase() === "c" ? (c.name.toLowerCase().includes("context") ? "context" : "constraints") : c.name.toLowerCase();
    return `
      <div class="card-corporate rctco-card ${classKey}">
        <div>
          <div class="rctco-header">
            <span class="rctco-letter ${classKey}">${c.code}</span>
            <span class="rctco-name">${c.name}</span>
          </div>
          <div class="rctco-question">${c.question}</div>
          <p class="rctco-explanation">${c.explanation}</p>
        </div>
        <div class="rctco-examples-box">
          <div class="rctco-example-item">
            <span class="ex-tag fin">Finance Example</span>
            <p>${c.financeExample}</p>
          </div>
          <div class="rctco-example-item">
            <span class="ex-tag aud">Audit Example</span>
            <p>${c.auditExample}</p>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

/* ==========================================================================
   SECTION 2: BEFORE & AFTER MODULE
   ========================================================================== */
function initBeforeAfterModule() {
  const switcherBtns = document.querySelectorAll(".btn-comp-track");
  switcherBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      switcherBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      AppState.activeComparisonTrack = btn.dataset.track;
      renderBeforeAfter();
    });
  });

  renderBeforeAfter();
}

function renderBeforeAfter() {
  const container = document.getElementById("before-after-display");
  if (!container) return;

  const item = WORKSHOP_DATA.beforeAndAfter.find(x => x.track.toLowerCase() === AppState.activeComparisonTrack.toLowerCase()) || WORKSHOP_DATA.beforeAndAfter[0];

  container.innerHTML = `
    <div class="card-corporate" style="margin-bottom: 20px;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
        <span class="section-category-tag">${item.track} Case Study</span>
        <span class="badge-corp">${item.scenario}</span>
      </div>
      <div class="comparison-container">
        <!-- Weak Prompt -->
        <div class="comparison-box weak">
          <div class="comp-header">
            <span class="comp-badge weak">❌ Weak Prompt</span>
            <span style="font-size: 0.72rem; color: #b91c1c; font-weight: 700;">Score: 10 / 100</span>
          </div>
          <div class="prompt-quote-box">"${item.weak.text}"</div>
          <p style="font-size: 0.8rem; color: #7f1d1d; line-height: 1.5;">${item.weak.critique}</p>
        </div>

        <!-- Improved Prompt -->
        <div class="comparison-box improved">
          <div class="comp-header">
            <span class="comp-badge improved">✅ Effective Prompt (R-C-T-C-O)</span>
            <span style="font-size: 0.72rem; color: #15803d; font-weight: 700;">Score: 98 / 100</span>
          </div>
          <div class="prompt-quote-box">"${item.improved.text}"</div>
          <div class="breakdown-tags">
            <div class="breakdown-row"><span class="chip-rctco role">R - ROLE</span> <span>${item.improved.rctcoBreakdown.role}</span></div>
            <div class="breakdown-row"><span class="chip-rctco context">C - CONTEXT</span> <span>${item.improved.rctcoBreakdown.context}</span></div>
            <div class="breakdown-row"><span class="chip-rctco task">T - TASK</span> <span>${item.improved.rctcoBreakdown.task}</span></div>
            <div class="breakdown-row"><span class="chip-rctco constraints">C - CONSTRAINTS</span> <span>${item.improved.rctcoBreakdown.constraints}</span></div>
            <div class="breakdown-row"><span class="chip-rctco output">O - OUTPUT</span> <span>${item.improved.rctcoBreakdown.output}</span></div>
          </div>
          <p style="font-size: 0.82rem; color: #166534; line-height: 1.5; margin-top: 14px; padding-top: 10px; border-top: 1px dashed #bbf7d0;">
            <strong>Why it's superior:</strong> ${item.improved.whyBetter}
          </p>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   SECTION 3: TECHNIQUES MODULE & SIMULATOR
   ========================================================================== */
function initTechniquesModule() {
  const container = document.getElementById("techniques-cards-container");
  if (container) {
    container.innerHTML = WORKSHOP_DATA.promptingTechniques.map(t => `
      <div class="card-corporate">
        <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--navy-primary); margin-bottom: 6px;">${t.name}</h4>
        <p style="font-size: 0.85rem; color: var(--slate-600); margin-bottom: 12px; font-weight: 500;">${t.tagline}</p>
        <div style="background: var(--slate-50); border: 1px solid var(--slate-200); border-radius: var(--radius-sm); padding: 10px; font-size: 0.78rem; margin-bottom: 10px;">
          <strong style="color: var(--slate-800);">When to use:</strong> ${t.whenToUse}
        </div>
        <div style="background: #f8fafc; border-left: 3px solid var(--blue-sky); padding: 8px 12px; font-size: 0.76rem; font-family: var(--font-mono); color: var(--slate-700);">
          ${t.example.replace(/\n/g, '<br>')}
        </div>
      </div>
    `).join("");
  }

  // Interactive Evolution Simulator
  const levelBtns = document.querySelectorAll(".sim-step-btn");
  levelBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      levelBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      AppState.techniqueLevel = parseInt(btn.dataset.level, 10);
      renderTechniqueSimulator();
    });
  });

  renderTechniqueSimulator();
}

function renderTechniqueSimulator() {
  const promptCodeEl = document.getElementById("sim-prompt-text");
  const outputTextEl = document.getElementById("sim-output-text");
  const badgeEl = document.getElementById("sim-level-badge");

  const level = AppState.techniqueLevel;

  const stages = {
    1: {
      badge: "Level 1: Zero-Shot (Raw Intent)",
      prompt: "Extract unusual supplier payments from this register.",
      output: `Here are some payments that might look unusual:
- Payment 1: $100,000 to Apex Advisory
- Payment 2: $74,200 to Apex Horizon
- Payment 3: $38,450 to Global Cloud
Some of these are large amounts or have similar names. Please let me know what else you need!`
    },
    2: {
      badge: "Level 2: Role + Business Context Added",
      prompt: `Act as an Accounts Payable Specialist. Review the attached supplier invoice register before our weekly payment disbursement. Focus on detecting supplier billing errors and unauthorized consulting fees.`,
      output: `As an Accounts Payable Specialist, I reviewed the register before the payment release:
- Invoice INV-2024-1005: Omega Strategic Advisors ($28,500) has no PO number or Tax ID.
- Invoice INV-2024-1015: Silverline Consulting is billed at $99,500, which is very high.
- Invoice INV-2024-1042: Appears twice for Skyline Telecom at $9,850.
These items should be paused before the payment run.`
    },
    3: {
      badge: "Level 3: Specific Tasks & Strict Constraints Added",
      prompt: `Act as an Accounts Payable Specialist. Review the attached supplier invoice register before weekly payment disbursement. Tasks: 1) Identify missing Tax IDs and POs; 2) Detect duplicate invoice numbers; 3) Flag amounts skirting the $100,000 Board approval threshold. Constraints: Do not assume fraudulent intent; categorize anomalies as 'Verification Holds'. Rely strictly on the provided table.`,
      output: `Review completed under verification hold guidelines:

1. Missing Information:
   - INV-2024-1005 (Omega Strategic Advisors, $28,500): Missing Tax ID & PO.

2. Duplicate Invoices:
   - INV-2024-1042 (Skyline Telecom, $9,850): Billed on both Oct 10 and Oct 16.

3. Threshold Skirting:
   - INV-2024-1015 (Silverline Consulting, $99,500): Skirts the $100,000 Board threshold by $500.

All 3 items are placed on Verification Hold without assuming fraud.`
    },
    4: {
      badge: "Level 4: Master Enterprise Prompt (R-C-T-C-O Schema)",
      prompt: `Act as an Accounts Payable Review Specialist. Review the attached Q4 supplier invoice register prior to weekly payment disbursement. Tasks: 1) Identify missing mandatory metadata; 2) Detect duplicate invoice numbers; 3) Highlight threshold-skirting amounts ($100k limit). Constraints: Do not assume fraud; label items as 'Verification Holds'. Rely strictly on provided data. Output format: Present findings in a structured Markdown table with columns: [Invoice Number, Vendor Name, Gross Amount, Discrepancy Category, Recommended Action].`,
      output: `| Invoice Number | Vendor Name | Gross Amount | Discrepancy Category | Recommended Action |
| :--- | :--- | :--- | :--- | :--- |
| **INV-2024-1005** | Omega Strategic Advisors | $28,500.00 | Missing Tax ID & PO | Verification Hold: Request W-9 from manager. |
| **INV-2024-1042** | Skyline Telecom Network | $9,850.00 | DUPLICATE BILLING | Verification Hold: Void second entry (Line 11). |
| **INV-2024-1015** | Silverline Mgmt Consulting | $99,500.00 | Threshold Avoidance | Verification Hold: Route to CFO for sign-off. |`
    }
  };

  const curr = stages[level] || stages[1];
  if (promptCodeEl) promptCodeEl.textContent = curr.prompt;
  if (outputTextEl) outputTextEl.textContent = curr.output;
  if (badgeEl) badgeEl.textContent = curr.badge;
}

/* ==========================================================================
   SECTIONS 4, 5, 6: PRACTICAL WORKSPACES
   ========================================================================== */
function initWorkspaces() {
  // Setup tabs for Finance Exercises
  const finTabs = document.querySelectorAll(".btn-fin-ex");
  finTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      finTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      AppState.activeFinanceExId = tab.dataset.ex;
      renderExerciseWorkspace("finance", AppState.activeFinanceExId);
    });
  });

  // Setup tabs for Audit Exercises
  const audTabs = document.querySelectorAll(".btn-aud-ex");
  audTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      audTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      AppState.activeAuditExId = tab.dataset.ex;
      renderExerciseWorkspace("audit", AppState.activeAuditExId);
    });
  });

  renderExerciseWorkspace("finance", AppState.activeFinanceExId);
  renderExerciseWorkspace("audit", AppState.activeAuditExId);
}

function renderExerciseWorkspace(track, exId) {
  const exercises = track === "finance" ? WORKSHOP_DATA.financeExercises : WORKSHOP_DATA.auditExercises;
  const ex = exercises.find(e => e.id === exId);
  if (!ex) return;

  const prefix = track === "finance" ? "fin" : "aud";
  const container = document.getElementById(`${prefix}-workspace-container`);
  if (!container) return;

  const currentSubmission = AppState.submissions[exId] || { prompt: "", draft: "", submitted: false, evalResult: null };

  container.innerHTML = `
    <div class="workspace-grid">
      <!-- Left: Briefing & Dataset Downloads -->
      <div class="briefing-card">
        <div class="briefing-header">
          <span class="badge-corp">${ex.badge}</span>
          <h3>${ex.title}</h3>
        </div>

        <div class="briefing-section">
          <h4>Business Scenario</h4>
          <p class="scenario-text">${ex.scenario}</p>
        </div>

        <!-- Download & In-App Preview Box -->
        <div class="dataset-download-box">
          <div class="file-meta">
            <div class="file-icon">${ex.fileInfo.type.includes("CSV") ? "CSV" : "PDF"}</div>
            <div>
              <div class="file-name">${ex.fileInfo.filename}</div>
              <div class="file-sub">${ex.fileInfo.size} • ${ex.fileInfo.records} records</div>
            </div>
          </div>
          <div class="file-actions">
            <a href="${ex.fileInfo.downloadPath}" download="${ex.fileInfo.filename}" class="btn-file-action btn-file-download" title="Download Source File to Local Disk">
              <span>⬇ Download</span>
            </a>
            <button class="btn-file-action btn-file-preview" data-ex-id="${ex.id}" onclick="openDataPreviewModal('${ex.id}')" title="Preview Data Inside Application">
              <span>👁 Preview</span>
            </button>
          </div>
        </div>

        <div class="briefing-section">
          <h4>Analytical Tasks Required</h4>
          <ul class="task-list">
            ${ex.tasks.map((t, idx) => `
              <li class="task-item">
                <span class="task-bullet">${idx + 1}</span>
                <span>${t}</span>
              </li>
            `).join("")}
          </ul>
        </div>

        <!-- R-C-T-C-O Rubric Accordion -->
        <div style="background: var(--slate-50); border: 1px solid var(--slate-200); border-radius: var(--radius-md); padding: 14px;">
          <h4 style="font-size: 0.78rem; text-transform: uppercase; color: var(--navy-primary); font-weight: 700; margin-bottom: 8px;">
            R-C-T-C-O Writing Rubric
          </h4>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            ${ex.rubricChecklist.map(r => `
              <div style="font-size: 0.76rem; color: var(--slate-700); display: flex; align-items: center; gap: 6px;">
                <span style="color: var(--blue-sky); font-weight: 700;">✔</span>
                <span>${r.label}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <!-- Right: Interactive Prompt Editor & Feedback Engine -->
      <div class="editor-card">
        <div class="editor-toolbar">
          <div class="editor-title">
            <span>✍ Prompt Engineering Workspace</span>
            ${currentSubmission.submitted ? `<span class="comp-badge improved" style="font-size: 0.7rem; padding: 2px 8px;">Submitted (${currentSubmission.score}/100)</span>` : ''}
          </div>
          <div class="editor-actions">
            <button class="btn-editor-tool" onclick="insertTemplate('${exId}')" title="Insert R-C-T-C-O structure snippet">
              ➕ Insert R-C-T-C-O Skeleton
            </button>
            <button class="btn-editor-tool" onclick="clearEditor('${exId}')" title="Clear prompt text">
              🗑 Clear
            </button>
          </div>
        </div>

        <textarea 
          id="editor-textarea-${exId}" 
          class="prompt-textarea" 
          placeholder="Write your prompt here using the R-C-T-C-O framework...&#10;&#10;Example:&#10;Act as a... [Role]&#10;Review the attached... [Context]&#10;Perform these analytical checks: ... [Task]&#10;Constraints: Do not assume... [Constraints]&#10;Present findings in a table with columns: ... [Output]"
          oninput="handleEditorInput('${exId}')"
        >${escapeHtml(currentSubmission.prompt || currentSubmission.draft || "")}</textarea>

        <div class="editor-footer">
          <div class="editor-stats">
            <span id="stat-words-${exId}">0 words</span>
            <span id="stat-chars-${exId}">0 characters</span>
            <span id="stat-draft-${exId}" style="color: var(--emerald-600); display: none;">Saved</span>
          </div>
          <button class="btn-submit-prompt" onclick="submitPromptEvaluation('${exId}', '${track}')">
            <span>⚡ Evaluate & Submit Prompt</span>
          </button>
        </div>

        <!-- Evaluation Results Display Container -->
        <div id="eval-container-${exId}" class="${currentSubmission.submitted ? '' : 'is-hidden'}">
          ${currentSubmission.submitted && currentSubmission.evalResult ? renderEvaluationHtml(currentSubmission.evalResult, ex) : ''}
        </div>
      </div>
    </div>
  `;

  // Update initial word and char counts
  updateEditorStats(exId);
}

function handleEditorInput(exId) {
  const textarea = document.getElementById(`editor-textarea-${exId}`);
  if (!textarea) return;

  const text = textarea.value;
  AppState.submissions[exId].draft = text;

  updateEditorStats(exId);
  saveState();
}

function updateEditorStats(exId) {
  const textarea = document.getElementById(`editor-textarea-${exId}`);
  if (!textarea) return;

  const text = textarea.value.trim();
  const words = text.length === 0 ? 0 : text.split(/\s+/).length;
  const chars = text.length;

  const wordEl = document.getElementById(`stat-words-${exId}`);
  const charEl = document.getElementById(`stat-chars-${exId}`);
  if (wordEl) wordEl.textContent = `${words} words`;
  if (charEl) charEl.textContent = `${chars} characters`;
}

function insertTemplate(exId) {
  const textarea = document.getElementById(`editor-textarea-${exId}`);
  if (!textarea) return;

  const template = `Act as a [Professional Role, e.g. Senior Financial Analyst / Internal Auditor].\nReview the attached [Document/Dataset Name] for the purpose of [Business Objective].\n\nPerform the following analytical tasks:\n1) [Specific Action 1]\n2) [Specific Action 2]\n3) [Specific Action 3]\n\nConstraints: Do not assume fraudulent intent. Maintain an objective tone. Rely strictly on provided data.\n\nOutput format: Present your findings in a structured Markdown table with columns: [ID, Category, Amount, Finding Description, Recommended Action].`;

  if (textarea.value.trim().length > 0) {
    if (!confirm("This will replace your current prompt draft with the template skeleton. Continue?")) {
      return;
    }
  }
  textarea.value = template;
  handleEditorInput(exId);
  textarea.focus();
}

function clearEditor(exId) {
  const textarea = document.getElementById(`editor-textarea-${exId}`);
  if (!textarea) return;
  if (confirm("Clear your prompt text?")) {
    textarea.value = "";
    handleEditorInput(exId);
  }
}

/* ==========================================================================
   SECTION 7 & 8: SUBMISSION, EVALUATION & MODEL ANSWER UNLOCK
   ========================================================================== */
function submitPromptEvaluation(exId, track) {
  const textarea = document.getElementById(`editor-textarea-${exId}`);
  if (!textarea) return;

  const text = textarea.value.trim();
  if (text.length === 0) {
    alert("Please write your prompt in the editor before submitting for evaluation.");
    textarea.focus();
    return;
  }

  // Run Rule-Based Evaluation Engine
  const evalResult = PromptEvaluationEngine.evaluate(text, exId);

  // Store in state
  AppState.submissions[exId].prompt = text;
  AppState.submissions[exId].score = evalResult.totalScore;
  AppState.submissions[exId].evalResult = evalResult;
  AppState.submissions[exId].submitted = true;

  saveState();
  updateHeaderProgress();

  // Find Exercise Definition
  const exercises = track === "finance" ? WORKSHOP_DATA.financeExercises : WORKSHOP_DATA.auditExercises;
  const ex = exercises.find(e => e.id === exId);

  // Render and reveal evaluation container
  const evalContainer = document.getElementById(`eval-container-${exId}`);
  if (evalContainer) {
    evalContainer.innerHTML = renderEvaluationHtml(evalResult, ex);
    evalContainer.classList.remove("is-hidden");
    evalContainer.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Update tab completed badge
  const tabBtn = document.querySelector(`.ex-tab-btn[data-ex="${exId}"]`);
  if (tabBtn) {
    tabBtn.classList.add("completed");
  }
}

function renderEvaluationHtml(evalResult, ex) {
  return `
    <div class="evaluation-results-box">
      <!-- Top Score Summary Header -->
      <div class="eval-summary-header">
        <div class="score-display-cluster">
          <div class="score-radial">
            <span class="score-num">${evalResult.totalScore}</span>
            <span class="score-total">/ 100</span>
          </div>
          <div class="tier-titles">
            <h4>${evalResult.tier}</h4>
            <p>${evalResult.tierDescription} (${evalResult.wordCount} words analyzed)</p>
          </div>
        </div>
        <div>
          <button class="btn-file-action btn-file-preview" onclick="retakePrompt('${ex.id}')">
            🔄 Refine Prompt & Re-Evaluate
          </button>
        </div>
      </div>

      <!-- 5-Component Breakdown Grid -->
      <div class="eval-components-grid">
        <!-- Role -->
        <div class="eval-comp-card">
          <div class="eval-comp-header">
            <span class="eval-comp-name">Role (R)</span>
            <span class="eval-comp-status status-${evalResult.components.role.status.toLowerCase().replace(' ', '-')}">${evalResult.components.role.status}</span>
          </div>
          <div class="eval-comp-score">${evalResult.components.role.score} / 20</div>
          <div class="eval-comp-desc">${evalResult.components.role.feedback}</div>
        </div>

        <!-- Context -->
        <div class="eval-comp-card">
          <div class="eval-comp-header">
            <span class="eval-comp-name">Context (C)</span>
            <span class="eval-comp-status status-${evalResult.components.context.status.toLowerCase().replace(' ', '-')}">${evalResult.components.context.status}</span>
          </div>
          <div class="eval-comp-score">${evalResult.components.context.score} / 20</div>
          <div class="eval-comp-desc">${evalResult.components.context.feedback}</div>
        </div>

        <!-- Task -->
        <div class="eval-comp-card">
          <div class="eval-comp-header">
            <span class="eval-comp-name">Task (T)</span>
            <span class="eval-comp-status status-${evalResult.components.task.status.toLowerCase().replace(' ', '-')}">${evalResult.components.task.status}</span>
          </div>
          <div class="eval-comp-score">${evalResult.components.task.score} / 20</div>
          <div class="eval-comp-desc">${evalResult.components.task.feedback}</div>
        </div>

        <!-- Constraints -->
        <div class="eval-comp-card">
          <div class="eval-comp-header">
            <span class="eval-comp-name">Constraints (C)</span>
            <span class="eval-comp-status status-${evalResult.components.constraints.status.toLowerCase().replace(' ', '-')}">${evalResult.components.constraints.status}</span>
          </div>
          <div class="eval-comp-score">${evalResult.components.constraints.score} / 20</div>
          <div class="eval-comp-desc">${evalResult.components.constraints.feedback}</div>
        </div>

        <!-- Output -->
        <div class="eval-comp-card">
          <div class="eval-comp-header">
            <span class="eval-comp-name">Output (O)</span>
            <span class="eval-comp-status status-${evalResult.components.output.status.toLowerCase().replace(' ', '-')}">${evalResult.components.output.status}</span>
          </div>
          <div class="eval-comp-score">${evalResult.components.output.score} / 20</div>
          <div class="eval-comp-desc">${evalResult.components.output.feedback}</div>
        </div>
      </div>

      <!-- Ambiguity and Missing Components Alert -->
      ${evalResult.missingComponents.length > 0 || evalResult.ambiguityIssues.length > 0 ? `
        <div class="eval-suggestions-box">
          <h5>⚠️ Diagnostic Alerts & Missing Components</h5>
          <ul class="suggestions-list">
            ${evalResult.missingComponents.map(m => `
              <li><strong>Missing ${m.name}:</strong> ${m.feedback}</li>
            `).join("")}
            ${evalResult.ambiguityIssues.map(a => `
              <li><strong>Ambiguity:</strong> ${a.text} — <em>${a.tip}</em></li>
            `).join("")}
          </ul>
        </div>
      ` : ''}

      <!-- Actionable Suggestions -->
      ${evalResult.suggestions.length > 0 ? `
        <div style="background: var(--white); border: 1px solid var(--slate-200); border-radius: var(--radius-md); padding: 16px;">
          <h5 style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; color: var(--navy-primary); margin-bottom: 8px;">
            💡 Actionable Coaching Advice for This Exercise
          </h5>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px;">
            ${evalResult.suggestions.map(s => `
              <li style="font-size: 0.8rem; color: var(--slate-700); display: flex; align-items: flex-start; gap: 8px;">
                <span style="color: var(--blue-sky); font-weight: 700;">▸</span>
                <span>${s}</span>
              </li>
            `).join("")}
          </ul>
        </div>
      ` : ''}

      <!-- Mandatory Audit & Finance Disclaimer -->
      <div class="audit-disclaimer-callout">
        <strong>⚖ Governance & Audit Verification Standard:</strong> ${evalResult.auditDisclaimer}
      </div>
    </div>

    <!-- SECTION 8: MODEL ANSWER & VERIFICATION POINTS (UNLOCKED AFTER SUBMISSION) -->
    <div class="model-answer-wrapper">
      <div class="model-header">
        <div class="model-title-block">
          <h4>🔓 Unlocked Model Prompt & Benchmark Response</h4>
          <p>Examine the enterprise-grade model prompt for ${ex.title} and compare against your submission.</p>
        </div>
        <span class="badge-corp">Gold Standard Reference</span>
      </div>

      <!-- Color-coded Model Prompt -->
      <div>
        <h5 style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; color: var(--slate-500); margin-bottom: 8px;">
          Model Prompt with R-C-T-C-O Annotations:
        </h5>
        <div class="model-prompt-card">
          <p style="margin-bottom: 8px;"><span class="rctco-inline-tag tag-r">Role</span> ${ex.modelPromptBreakdown.role}</p>
          <p style="margin-bottom: 8px;"><span class="rctco-inline-tag tag-c1">Context</span> ${ex.modelPromptBreakdown.context}</p>
          <p style="margin-bottom: 8px;"><span class="rctco-inline-tag tag-t">Task</span> ${ex.modelPromptBreakdown.task}</p>
          <p style="margin-bottom: 8px;"><span class="rctco-inline-tag tag-c2">Constraints</span> ${ex.modelPromptBreakdown.constraints}</p>
          <p><span class="rctco-inline-tag tag-o">Output</span> ${ex.modelPromptBreakdown.output}</p>
        </div>
      </div>

      <!-- Why it's better -->
      <div style="background: var(--slate-50); border: 1px solid var(--slate-200); border-radius: var(--radius-md); padding: 14px;">
        <h5 style="font-size: 0.8rem; font-weight: 700; color: var(--navy-primary); margin-bottom: 4px;">
          Why This Prompt Excels in Production:
        </h5>
        <p style="font-size: 0.84rem; color: var(--slate-700); line-height: 1.5;">${ex.whyBetter}</p>
      </div>

      <!-- Realistic Simulated AI Output Table/Document -->
      <div>
        <h5 style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; color: var(--slate-500); margin-bottom: 8px;">
          Expected AI Response (Simulated on Fictional Dataset):
        </h5>
        <div class="simulated-output-container">
          ${renderMarkdownTable(ex.simulatedOutput)}
        </div>
      </div>

      <!-- Verification & Audit Checklist -->
      <div class="verification-points-box">
        <h5>🛡 Human-in-the-Loop Audit & Verification Checklist</h5>
        <p style="font-size: 0.78rem; color: #14532d; margin-bottom: 10px;">
          Never accept GenAI outputs at face value. A finance or audit professional must perform these corroboration steps:
        </p>
        <ul class="verification-list">
          ${ex.verificationChecklist.map(v => `
            <li>
              <span>✔</span>
              <span>${v}</span>
            </li>
          `).join("")}
        </ul>
      </div>
    </div>
  `;
}

function retakePrompt(exId) {
  const textarea = document.getElementById(`editor-textarea-${exId}`);
  if (textarea) {
    textarea.scrollIntoView({ behavior: "smooth", block: "center" });
    textarea.focus();
  }
}

/* ==========================================================================
   SECTION 9: ITERATIVE PROMPTING LAB
   ========================================================================== */
function initIterativeLab() {
  const container = document.getElementById("iterative-lab-container");
  if (!container) return;

  const exercise = WORKSHOP_DATA.iterativeExercise;

  container.innerHTML = `
    <div class="card-corporate" style="margin-bottom: 24px;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
        <span class="section-category-tag">3-Round Progressive Refinement</span>
        <span class="badge-corp">Hands-On Evolution Lab</span>
      </div>
      <h3 style="font-size: 1.3rem; font-weight: 800; color: var(--slate-900); margin-bottom: 8px;">${exercise.title}</h3>
      <p style="font-size: 0.9rem; color: var(--slate-600); line-height: 1.6; max-width: 900px;">${exercise.scenario}</p>
    </div>

    <div class="iterative-rounds-grid">
      ${exercise.rounds.map(r => `
        <div class="round-card round-card-${r.round}">
          <div>
            <div class="round-header">
              <span class="round-pill round-${r.round}-pill">Round ${r.round}</span>
              <span class="round-score-badge">Benchmark: ${r.scoreRange}</span>
            </div>
            <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--slate-900); margin-bottom: 6px;">${r.name}</h4>
            <p style="font-size: 0.78rem; color: var(--slate-500); margin-bottom: 10px;">${r.goal}</p>

            <div class="round-prompt-box">${r.starterPrompt}</div>
            <div class="round-critique">${r.critique}</div>
          </div>

          <div>
            <h5 style="font-size: 0.74rem; font-weight: 700; text-transform: uppercase; color: var(--slate-500); margin-bottom: 6px;">
              Simulated AI Response:
            </h5>
            <div style="background: #fafafa; border: 1px solid var(--slate-200); border-radius: var(--radius-sm); padding: 10px; font-size: 0.74rem; max-height: 220px; overflow-y: auto; line-height: 1.45;">
              ${renderMarkdownTable(r.simulatedOutput)}
            </div>
          </div>
        </div>
      `).join("")}
    </div>

    <!-- Comparative Synthesis Box -->
    <div class="card-corporate" style="margin-top: 24px; background: linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 100%); border-color: #bfdbfe;">
      <h4 style="font-size: 1rem; font-weight: 800; color: var(--navy-primary); margin-bottom: 8px;">
        Key Takeaway from 3-Round Iteration:
      </h4>
      <p style="font-size: 0.88rem; color: var(--slate-700); line-height: 1.6;">
        Between Round 1 (casual question) and Round 3 (enterprise prompt), the AI output transformed from speculative, generic conversational banter into an auditable, 7-column exception table ready for inclusion in SOX compliance workpapers. By enforcing constraints and output schemas, the prompter eliminates hallucinations and establishes institutional confidence.
      </p>
    </div>
  `;
}


/* ==========================================================================
   SECTION 10: FINAL EXECUTIVE DASHBOARD & CERTIFICATE
   ========================================================================== */
function initDashboard() {
  renderDashboard();
}

function renderDashboard() {
  const container = document.getElementById("dashboard-content");
  if (!container) return;

  const submissions = AppState.submissions;
  const subKeys = Object.keys(submissions);
  const completedSubs = subKeys.filter(k => submissions[k].submitted);
  const totalCompleted = completedSubs.length;

  const avgScore = totalCompleted === 0 ? 0 : Math.round(
    completedSubs.reduce((acc, k) => acc + (submissions[k].score || 0), 0) / totalCompleted
  );

  const finCompleted = ["fin-ex-1", "fin-ex-2", "fin-ex-3"].filter(k => submissions[k].submitted).length;
  const audCompleted = ["aud-ex-1", "aud-ex-2", "aud-ex-3"].filter(k => submissions[k].submitted).length;

  // Calculate component proficiencies
  let roleTotal = 0, ctxTotal = 0, taskTotal = 0, constTotal = 0, outTotal = 0;
  completedSubs.forEach(k => {
    const comp = submissions[k].evalResult?.components;
    if (comp) {
      roleTotal += comp.role?.score || 0;
      ctxTotal += comp.context?.score || 0;
      taskTotal += comp.task?.score || 0;
      constTotal += comp.constraints?.score || 0;
      outTotal += comp.output?.score || 0;
    }
  });

  const divisor = totalCompleted > 0 ? totalCompleted : 1;
  const rolePct = Math.round((roleTotal / (divisor * 20)) * 100);
  const ctxPct = Math.round((ctxTotal / (divisor * 20)) * 100);
  const taskPct = Math.round((taskTotal / (divisor * 20)) * 100);
  const constPct = Math.round((constTotal / (divisor * 20)) * 100);
  const outPct = Math.round((outTotal / (divisor * 20)) * 100);

  container.innerHTML = `
    <!-- KPI Header Row -->
    <div class="dashboard-kpi-row">
      <div class="kpi-card">
        <div class="kpi-label">Workshop Progress</div>
        <div class="kpi-value">${totalCompleted} / 6</div>
        <div class="kpi-subtext">${Math.round((totalCompleted / 6) * 100)}% Exercises Completed</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Average Prompt Score</div>
        <div class="kpi-value">${avgScore} / 100</div>
        <div class="kpi-subtext">${avgScore >= 80 ? 'Mastery Level' : avgScore >= 60 ? 'Proficient Level' : 'Developing Level'}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Finance Track</div>
        <div class="kpi-value">${finCompleted} / 3</div>
        <div class="kpi-subtext">Invoices, Expenses, Financials</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Audit Track</div>
        <div class="kpi-value">${audCompleted} / 3</div>
        <div class="kpi-subtext">Observations, Controls, Ledger</div>
      </div>
    </div>

    <!-- Component Mastery & Improvement Areas -->
    <div class="grid-2" style="margin-bottom: 24px;">
      <!-- R-C-T-C-O Proficiency Bars -->
      <div class="card-corporate">
        <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--navy-primary); margin-bottom: 14px;">
          R-C-T-C-O Component Mastery
        </h4>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${renderProgressBar("Role (R)", rolePct, "var(--rctco-r)")}
          ${renderProgressBar("Context (C)", ctxPct, "var(--rctco-c1)")}
          ${renderProgressBar("Task (T)", taskPct, "var(--rctco-t)")}
          ${renderProgressBar("Constraints (C)", constPct, "var(--rctco-c2)")}
          ${renderProgressBar("Output (O)", outPct, "var(--rctco-o)")}
        </div>
      </div>

      <!-- Strengths & Recommendations -->
      <div class="card-corporate">
        <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--navy-primary); margin-bottom: 14px;">
          Executive Learning Summary
        </h4>
        <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.85rem; color: var(--slate-700);">
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-sm); padding: 12px;">
            <strong style="color: #166534;">Core Strength:</strong>
            <p style="margin-top: 4px;">Finance and audit personas are being properly established, giving the model clear institutional framing.</p>
          </div>
          <div style="background: #fefce8; border: 1px solid #fef08a; border-radius: var(--radius-sm); padding: 12px;">
            <strong style="color: #854d0e;">High-Impact Area for Improvement:</strong>
            <p style="margin-top: 4px;">Always specify negative constraints (e.g. <em>"Do not assume fraudulent intent"</em>) and explicit column schemas to ensure auditable, table-ready outputs.</p>
          </div>
          <div style="display: flex; gap: 10px; margin-top: 6px;">
            <button class="btn-file-action btn-file-download" style="flex: 1; justify-content: center;" onclick="openCertificateModal()">
              🎓 View & Print Workshop Certificate
            </button>
            <button class="btn-file-action btn-file-preview" onclick="resetAllWorkshopProgress()" style="color: var(--rose-600);">
              🔄 Reset Progress
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Detailed Exercise Submissions Table -->
    <div class="card-corporate">
      <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--navy-primary); margin-bottom: 14px;">
        Detailed Exercise Scorecards
      </h4>
      <table class="progress-track-table">
        <thead>
          <tr>
            <th>Exercise</th>
            <th>Track</th>
            <th>Status</th>
            <th>Score</th>
            <th>Tier</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${renderExerciseRows()}
        </tbody>
      </table>
    </div>
  `;
}

function renderProgressBar(label, pct, color) {
  return `
    <div>
      <div style="display: flex; justify-content: space-between; font-size: 0.78rem; font-weight: 600; margin-bottom: 4px;">
        <span>${label}</span>
        <span>${pct}%</span>
      </div>
      <div style="background: var(--slate-100); height: 8px; border-radius: var(--radius-full); overflow: hidden;">
        <div style="background: ${color}; width: ${pct}%; height: 100%; border-radius: var(--radius-full); transition: width 0.4s ease;"></div>
      </div>
    </div>
  `;
}

function renderExerciseRows() {
  const allEx = [...WORKSHOP_DATA.financeExercises, ...WORKSHOP_DATA.auditExercises];
  return allEx.map(e => {
    const sub = AppState.submissions[e.id] || {};
    const isSubmitted = sub.submitted;
    const score = sub.score !== null && sub.score !== undefined ? sub.score : "-";
    const tier = sub.evalResult?.tier || "Not Started";

    return `
      <tr>
        <td>
          <div style="font-weight: 700; color: var(--slate-900);">${e.title}</div>
          <div style="font-size: 0.72rem; color: var(--slate-500);">${e.badge}</div>
        </td>
        <td><span class="ex-tag ${e.track === 'finance' ? 'fin' : 'aud'}">${e.track}</span></td>
        <td>
          <span class="eval-comp-status ${isSubmitted ? 'status-met' : 'status-missing'}">
            ${isSubmitted ? 'Completed' : 'Pending'}
          </span>
        </td>
        <td style="font-weight: 800; color: var(--navy-primary);">${score}</td>
        <td style="font-size: 0.8rem;">${tier}</td>
        <td>
          <button class="btn-file-action btn-file-preview" onclick="navigateToExercise('${e.track}', '${e.id}')">
            ${isSubmitted ? 'Review' : 'Start'}
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

function navigateToExercise(track, exId) {
  switchTrack(track);
  switchTab(`${track}-lab`);
  if (track === "finance") {
    AppState.activeFinanceExId = exId;
  } else {
    AppState.activeAuditExId = exId;
  }
  renderExerciseWorkspace(track, exId);
  // Highlight tab
  const tabBtn = document.querySelector(`.ex-tab-btn[data-ex="${exId}"]`);
  if (tabBtn) tabBtn.classList.add("active");
}

/* ==========================================================================
   MODAL DIALOGS (DATASET PREVIEWS & CERTIFICATE)
   ========================================================================== */
function initModalListeners() {
  const closeBtns = document.querySelectorAll(".modal-close-trigger");
  closeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".modal-overlay").forEach(m => m.classList.add("is-hidden"));
    });
  });

  // Close on backdrop click
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.classList.add("is-hidden");
      }
    });
  });
}

function openDataPreviewModal(exId) {
  const modal = document.getElementById("data-preview-modal");
  const titleEl = document.getElementById("preview-modal-title");
  const bodyEl = document.getElementById("preview-modal-body");
  if (!modal || !titleEl || !bodyEl) return;

  const allEx = [...WORKSHOP_DATA.financeExercises, ...WORKSHOP_DATA.auditExercises];
  const ex = allEx.find(e => e.id === exId);
  if (!ex) return;

  titleEl.textContent = `In-App Preview: ${ex.fileInfo.filename}`;
  modal.classList.remove("is-hidden");

  // If pre-embedded content exists, render immediately with 0ms latency and 100% file:// compatibility!
  if (ex.previewContent) {
    if (ex.fileInfo.filename.endsWith(".csv")) {
      bodyEl.innerHTML = renderCsvAsTable(ex.previewContent);
    } else {
      bodyEl.innerHTML = `<pre style="font-family: var(--font-mono); font-size: 0.8rem; background: var(--slate-50); padding: 16px; border-radius: var(--radius-md); white-space: pre-wrap; line-height: 1.5; color: var(--slate-800);">${escapeHtml(ex.previewContent)}</pre>`;
    }
    return;
  }

  bodyEl.innerHTML = `<div style="text-align: center; padding: 30px; color: var(--slate-500);">Loading document content...</div>`;

  // Fallback fetch if not pre-embedded
  const targetPath = ex.fileInfo.filename.endsWith(".pdf") ? ex.fileInfo.downloadPath.replace(".pdf", ".txt") : ex.fileInfo.downloadPath;

  fetch(targetPath)
    .then(res => {
      if (!res.ok) throw new Error("Local file fetch error");
      return res.text();
    })
    .then(text => {
      if (ex.fileInfo.filename.endsWith(".csv")) {
        bodyEl.innerHTML = renderCsvAsTable(text);
      } else {
        bodyEl.innerHTML = `<pre style="font-family: var(--font-mono); font-size: 0.8rem; background: var(--slate-50); padding: 16px; border-radius: var(--radius-md); white-space: pre-wrap; line-height: 1.5; color: var(--slate-800);">${escapeHtml(text)}</pre>`;
      }
    })
    .catch(err => {
      bodyEl.innerHTML = `
        <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md); padding: 16px; color: #991b1b;">
          <strong>Preview Note:</strong> Could not load dynamic preview stream. You can download the file directly via the 'Download' button in the workspace.
        </div>
      `;
    });
}

function renderCsvAsTable(csvText) {
  const lines = csvText.trim().split("\n").filter(l => l.trim().length > 0);
  if (lines.length === 0) return "<p>Empty CSV</p>";

  const parseLine = (line) => {
    // Simple CSV row parser handling quotes
    const result = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') {
        inQuotes = !inQuotes;
      } else if (c === ',' && !inQuotes) {
        result.push(cur.trim());
        cur = "";
      } else {
        cur += c;
      }
    }
    result.push(cur.trim());
    return result;
  };

  const headerCols = parseLine(lines[0]);
  const rows = lines.slice(1).map(parseLine);

  return `
    <div style="overflow-x: auto; max-height: 60vh;">
      <table class="modal-table">
        <thead>
          <tr>
            ${headerCols.map(c => `<th>${escapeHtml(c)}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              ${r.map(val => `<td>${escapeHtml(val)}</td>`).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function openCertificateModal() {
  const modal = document.getElementById("certificate-modal");
  if (!modal) return;

  const completed = Object.values(AppState.submissions).filter(s => s.submitted).length;
  const avg = completed === 0 ? 0 : Math.round(
    Object.values(AppState.submissions).filter(s => s.submitted).reduce((a, b) => a + (b.score || 0), 0) / completed
  );

  document.getElementById("cert-date").textContent = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  document.getElementById("cert-score").textContent = `${avg} / 100`;
  document.getElementById("cert-exercises").textContent = `${completed} of 6 Completed`;

  modal.classList.remove("is-hidden");
}

/* ==========================================================================
   UTILITY HELPERS
   ========================================================================== */
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderMarkdownTable(mdText) {
  if (!mdText) return "";
  // Simple markdown table parser to native styled HTML table
  const lines = mdText.split("\n");
  let inTable = false;
  let html = "";
  let tableRows = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith("|") && line.endsWith("|")) {
      if (!inTable) {
        inTable = true;
        tableRows = [];
      }
      tableRows.push(line);
    } else {
      if (inTable) {
        html += formatMarkdownTableRows(tableRows);
        inTable = false;
        tableRows = [];
      }
      if (line.startsWith("### ")) {
        html += `<h3>${escapeHtml(line.replace("### ", ""))}</h3>`;
      } else if (line.startsWith("#### ")) {
        html += `<h4>${escapeHtml(line.replace("#### ", ""))}</h4>`;
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        html += `<ul><li>${formatBoldText(line.substring(2))}</li></ul>`;
      } else if (line.length > 0) {
        html += `<p>${formatBoldText(line)}</p>`;
      }
    }
  }

  if (inTable) {
    html += formatMarkdownTableRows(tableRows);
  }

  return html;
}

function formatMarkdownTableRows(rows) {
  if (rows.length < 2) return "";
  const headerCols = rows[0].split("|").slice(1, -1).map(c => c.trim());
  // rows[1] is separator | :--- | :--- |
  const bodyRows = rows.slice(2);

  return `
    <table>
      <thead>
        <tr>
          ${headerCols.map(c => `<th>${formatBoldText(c)}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${bodyRows.map(r => {
          const cols = r.split("|").slice(1, -1).map(c => c.trim());
          return `<tr>${cols.map(c => `<td>${formatBoldText(c)}</td>`).join("")}</tr>`;
        }).join("")}
      </tbody>
    </table>
  `;
}

function formatBoldText(str) {
  return escapeHtml(str)
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>");
}
