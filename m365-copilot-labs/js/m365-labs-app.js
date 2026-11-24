/**
 * m365-labs-app.js
 * Interactive Application Controller for Microsoft 365 Copilot Labs (Day 2)
 */

(function () {
  'use strict';

  // Application State
  const state = {
    currentLabId: 1,
    activeTab: 'labs', // 'labs', 'data', 'summary', 'guide'
    completedLabs: JSON.parse(localStorage.getItem('m365_completed_labs') || '[]'),
    checkedVerifications: JSON.parse(localStorage.getItem('m365_checked_verifications') || '{}'),
    activeDataset: 'analyst', // 'analyst' or 'excel'
    searchTerm: ''
  };

  // DOM Elements Cache
  const elements = {
    labList: document.getElementById('lab-sidebar-list'),
    labContainer: document.getElementById('lab-detail-container'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    viewSections: document.querySelectorAll('.view-section'),
    overallProgressFill: document.getElementById('header-progress-fill'),
    overallProgressText: document.getElementById('header-progress-text'),
    toast: document.getElementById('app-toast')
  };

  // Initialize Application
  function init() {
    setupTabNavigation();
    renderSidebarMenu();
    renderCurrentLab();
    updateOverallProgress();
    renderAllLabsForPrint();
    setupDataExplorer();
  }

  // Toast Notification
  function showToast(message) {
    if (!elements.toast) return;
    elements.toast.textContent = message;
    elements.toast.classList.add('show');
    setTimeout(() => {
      elements.toast.classList.remove('show');
    }, 2500);
  }

  // Secondary Tab Switching
  function setupTabNavigation() {
    elements.tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetView = btn.dataset.target;
        state.activeTab = targetView;

        elements.tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        elements.viewSections.forEach(sec => {
          if (sec.id === `view-${targetView}`) {
            sec.style.display = 'block';
          } else {
            sec.style.display = 'none';
          }
        });

        if (targetView === 'data') {
          renderDataExplorer();
        }
      });
    });
  }

  // Render Sidebar Menu
  function renderSidebarMenu() {
    if (!elements.labList) return;
    elements.labList.innerHTML = '';

    M365_LABS_DATA.forEach(lab => {
      const isCompleted = state.completedLabs.includes(lab.id);
      const isActive = lab.id === state.currentLabId;

      const btn = document.createElement('button');
      btn.className = `lab-menu-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
      btn.setAttribute('data-id', lab.id);
      btn.innerHTML = `
        <div class="menu-item-left">
          <span class="lab-num-circle">${isCompleted ? '✓' : lab.id}</span>
          <span style="line-height: 1.3;">${lab.shortTitle}</span>
        </div>
        <span style="font-size: 0.72rem; opacity: 0.7;">${lab.icon}</span>
      `;

      btn.addEventListener('click', () => {
        state.currentLabId = lab.id;
        renderSidebarMenu();
        renderCurrentLab();
        window.scrollTo({ top: 120, behavior: 'smooth' });
      });

      elements.labList.appendChild(btn);
    });
  }

  // Render Current Lab Details
  function renderCurrentLab() {
    const lab = M365_LABS_DATA.find(l => l.id === state.currentLabId);
    if (!lab || !elements.labContainer) return;

    // Check verification status for this lab
    const labChecklist = lab.verifyItems || [];
    const checkedCount = labChecklist.filter((_, idx) => state.checkedVerifications[`${lab.id}-${idx}`]).length;

    // Build Data Files HTML
    let filesHtml = '';
    if (lab.dataFiles && lab.dataFiles.length > 0) {
      filesHtml = `
        <div class="assets-bar">
          <div class="assets-info">
            <span class="assets-icon">📁</span>
            <div>
              <div class="assets-title">Data Assets & Synthetic Source Files for this Lab:</div>
              <div class="assets-sub">Download or open these synthetic files in Microsoft 365 Copilot</div>
            </div>
          </div>
          <div class="assets-links">
            ${lab.dataFiles.map(df => `
              <a href="${df.path}" class="asset-download-btn" download title="Download ${df.name}">
                <span>⬇️</span> ${df.name} <span style="opacity: 0.6; font-size: 0.7rem;">(${df.format})</span>
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Build Step-by-Step Instructions HTML
    const stepsHtml = `
      <div class="section-block">
        <h3 class="section-heading"><span>📌</span> Step-by-Step Instructions</h3>
        <div class="step-list">
          ${lab.instructions.map((step, idx) => `
            <div class="step-card">
              <span class="step-number">${idx + 1}</span>
              <div>${step}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // Build Prompts HTML
    const promptsHtml = `
      <div class="section-block">
        <h3 class="section-heading"><span>💬</span> Microsoft 365 Copilot Prompts (Copy & Paste)</h3>
        <p style="font-size: 0.85rem; color: var(--slate-600); margin-bottom: 1rem;">
          Click the "Copy Prompt" button and paste directly into Microsoft 365 Copilot (Word, Excel, PowerPoint, Outlook, Teams, or Copilot Chat).
        </p>
        ${lab.prompts.map((p, idx) => `
          <div class="prompt-card">
            <div class="prompt-card-header">
              <span class="prompt-name"><span>⚡</span> ${p.name}</span>
              <button class="copy-btn" data-text="${encodeURIComponent(p.text)}">
                <span>📋</span> Copy Prompt
              </button>
            </div>
            <pre class="prompt-text-block"><code>${escapeHtml(p.text)}</code></pre>
            <div class="output-drawer">
              <button class="drawer-toggle-btn" data-drawer="drawer-${lab.id}-${idx}">
                <span>💡 View Expected Benchmark Output</span>
                <span class="drawer-arrow">▼</span>
              </button>
              <div class="drawer-content" id="drawer-${lab.id}-${idx}">
                <div style="font-family: inherit; line-height: 1.5; font-size: 0.84rem; white-space: pre-wrap;">${escapeHtml(p.benchmark)}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Build Verification Checklist HTML
    const verifyHtml = `
      <div class="verify-box">
        <div class="verify-title">
          <span>🔍</span> Verify the Result (Mandatory Human-in-the-Loop Audit Checks)
          <span style="margin-left: auto; font-size: 0.8rem; font-weight: 600; color: #b45309;" id="verify-counter">
            ${checkedCount} of ${labChecklist.length} Verified
          </span>
        </div>
        <p style="font-size: 0.83rem; color: #92400e; margin-bottom: 0.85rem;">
          Generative AI can omit subtle caveats, round figures, or infer unsupported facts. Cross-check these specific items against the source data before accepting Copilot's output:
        </p>
        <div class="checklist">
          ${labChecklist.map((item, idx) => {
            const key = `${lab.id}-${idx}`;
            const isChecked = !!state.checkedVerifications[key];
            return `
              <label class="check-item">
                <input type="checkbox" class="verify-checkbox" data-key="${key}" ${isChecked ? 'checked' : ''}>
                <span>${item.text} <em style="font-size: 0.75rem; opacity: 0.85;">(${item.ref})</em></span>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Build Discussion & Responsible AI HTML
    const discussionHtml = `
      <div class="discussion-box">
        <div class="discussion-title"><span>💡</span> Reflection & Discussion Questions</div>
        <ol class="questions-ol">
          ${lab.discussion.map(q => `<li>${q}</li>`).join('')}
        </ol>
      </div>
      <div class="responsible-alert">
        <strong>🛡️ Responsible AI & Governance Consideration:</strong>
        ${lab.responsibleAI}
      </div>
    `;

    // Build Lab Navigation Bar
    const prevLabId = lab.id > 1 ? lab.id - 1 : null;
    const nextLabId = lab.id < M365_LABS_DATA.length ? lab.id + 1 : null;

    const navBarHtml = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--slate-200);">
        ${prevLabId ? `
          <button class="nav-link-btn" id="btn-prev-lab" style="color: var(--slate-700);">
            ← Previous: Lab ${prevLabId}
          </button>
        ` : `<div></div>`}
        <button class="nav-link-btn accent" id="btn-toggle-complete">
          <span>${state.completedLabs.includes(lab.id) ? '✓ Lab Completed' : 'Mark Lab as Done'}</span>
        </button>
        ${nextLabId ? `
          <button class="nav-link-btn" id="btn-next-lab" style="color: var(--slate-700);">
            Next: Lab ${nextLabId} →
          </button>
        ` : `<div></div>`}
      </div>
    `;

    // Assemble Full Canvas
    elements.labContainer.innerHTML = `
      <div class="lab-header-banner">
        <div class="lab-badges">
          <span class="badge-tool">${lab.icon} ${lab.tool}</span>
          <span class="badge-time">⏱️ ${lab.duration}</span>
          <span style="font-size: 0.75rem; color: var(--slate-500); font-weight: 600;">Day 2 / Lab ${lab.id} of 10</span>
        </div>
        <h2 class="lab-title-text">${lab.title}</h2>
        <p style="font-size: 0.95rem; color: var(--slate-700);">${lab.scenario}</p>
        <div class="lab-objective-box">
          <strong>Learning Objective:</strong> ${lab.objective}
        </div>
      </div>
      ${filesHtml}
      ${stepsHtml}
      ${promptsHtml}
      ${verifyHtml}
      ${discussionHtml}
      ${navBarHtml}
    `;

    attachLabEventListeners(lab);
  }

  // Attach Event Listeners to Lab Canvas
  function attachLabEventListeners(lab) {
    // Copy button handlers
    const copyBtns = elements.labContainer.querySelectorAll('.copy-btn');
    copyBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const text = decodeURIComponent(btn.dataset.text);
        navigator.clipboard.writeText(text).then(() => {
          const originalHtml = btn.innerHTML;
          btn.innerHTML = '<span>✓</span> Copied!';
          btn.classList.add('copied');
          showToast('Prompt copied to clipboard! Paste into Microsoft Copilot.');
          setTimeout(() => {
            btn.innerHTML = originalHtml;
            btn.classList.remove('copied');
          }, 2000);
        }).catch(err => {
          showToast('Failed to copy. Please select text manually.');
        });
      });
    });

    // Drawer toggle handlers
    const drawerBtns = elements.labContainer.querySelectorAll('.drawer-toggle-btn');
    drawerBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.drawer;
        const target = document.getElementById(targetId);
        if (target) {
          const isOpen = target.classList.contains('open');
          target.classList.toggle('open');
          const arrow = btn.querySelector('.drawer-arrow');
          if (arrow) arrow.textContent = isOpen ? '▼' : '▲';
        }
      });
    });

    // Checkbox handlers
    const checkboxes = elements.labContainer.querySelectorAll('.verify-checkbox');
    checkboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.key;
        state.checkedVerifications[key] = cb.checked;
        localStorage.setItem('m365_checked_verifications', JSON.stringify(state.checkedVerifications));
        
        // Update counter
        const labChecklist = lab.verifyItems || [];
        const checkedCount = labChecklist.filter((_, idx) => state.checkedVerifications[`${lab.id}-${idx}`]).length;
        const counterEl = document.getElementById('verify-counter');
        if (counterEl) counterEl.textContent = `${checkedCount} of ${labChecklist.length} Verified`;

        // If all verified, auto-complete
        if (checkedCount === labChecklist.length && !state.completedLabs.includes(lab.id)) {
          state.completedLabs.push(lab.id);
          localStorage.setItem('m365_completed_labs', JSON.stringify(state.completedLabs));
          renderSidebarMenu();
          updateOverallProgress();
    renderAllLabsForPrint();
          showToast(`Lab ${lab.id} checks complete! Marked as finished.`);
        }
      });
    });

    // Navigation buttons
    const prevBtn = elements.labContainer.querySelector('#btn-prev-lab');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        state.currentLabId -= 1;
        renderSidebarMenu();
        renderCurrentLab();
        window.scrollTo({ top: 120, behavior: 'smooth' });
      });
    }

    const nextBtn = elements.labContainer.querySelector('#btn-next-lab');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        state.currentLabId += 1;
        renderSidebarMenu();
        renderCurrentLab();
        window.scrollTo({ top: 120, behavior: 'smooth' });
      });
    }

    const completeBtn = elements.labContainer.querySelector('#btn-toggle-complete');
    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        if (state.completedLabs.includes(lab.id)) {
          state.completedLabs = state.completedLabs.filter(id => id !== lab.id);
          showToast(`Lab ${lab.id} unmarked.`);
        } else {
          state.completedLabs.push(lab.id);
          showToast(`Lab ${lab.id} marked as completed!`);
        }
        localStorage.setItem('m365_completed_labs', JSON.stringify(state.completedLabs));
        renderSidebarMenu();
        renderCurrentLab();
        updateOverallProgress();
    renderAllLabsForPrint();
      });
    }
  }

  // Update Overall Progress Widget
  function updateOverallProgress() {
    const total = M365_LABS_DATA.length;
    const completed = state.completedLabs.length;
    const percent = Math.round((completed / total) * 100);

    if (elements.overallProgressFill) elements.overallProgressFill.style.width = `${percent}%`;
    if (elements.overallProgressText) elements.overallProgressText.textContent = `${completed} / ${total} Done (${percent}%)`;
  }

  // Escape HTML helper
  function escapeHtml(string) {
    const entityMap = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return String(string).replace(/[&<>"']/g, s => entityMap[s]);
  }

  // Setup Data Explorer (Tab 2)
  function setupDataExplorer() {
    const datasetSelect = document.getElementById('dataset-selector');
    const searchBox = document.getElementById('dataset-search');

    if (datasetSelect) {
      datasetSelect.addEventListener('change', (e) => {
        state.activeDataset = e.target.value;
        renderDataExplorer();
      });
    }

    if (searchBox) {
      searchBox.addEventListener('input', (e) => {
        state.searchTerm = e.target.value.toLowerCase();
        renderDataExplorer();
      });
    }
  }

  // Render Data Explorer Table
  function renderDataExplorer() {
    const tableContainer = document.getElementById('data-table-container');
    if (!tableContainer) return;

    const isAnalyst = state.activeDataset === 'analyst';
    const filePath = isAnalyst ? 'data/monthly_expense_analyst_dataset.csv' : 'data/operating_expenses_excel_dataset.csv';

    fetch(filePath)
      .then(res => res.text())
      .then(csvText => {
        const lines = csvText.trim().split('\n');
        if (lines.length === 0) return;

        const headers = lines[0].split(',').map(h => h.trim());
        const rows = lines.slice(1).map(line => line.split(',').map(c => c.trim()));

        // Filter rows by search term
        const filteredRows = state.searchTerm
          ? rows.filter(r => r.some(cell => cell.toLowerCase().includes(state.searchTerm)))
          : rows;

        let tableHtml = `
          <div style="margin-bottom: 0.75rem; display: flex; justify-content: space-between; align-items: center; font-size: 0.82rem; color: var(--slate-600);">
            <span>Showing <strong>${filteredRows.length}</strong> of <strong>${rows.length}</strong> records</span>
            <a href="${filePath}" class="asset-download-btn" download><span>⬇️</span> Download CSV</a>
          </div>
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  ${headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${filteredRows.map(row => {
                  // Highlight anomalies
                  const isAnomaly = row.some(cell => 
                    cell.includes('98400') || cell.includes('CloudMatrix') || cell.includes('Silverline') || cell.includes('Disputed')
                  );
                  return `
                    <tr style="${isAnomaly ? 'background-color: #fef2f2;' : ''}">
                      ${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join('')}
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `;
        tableContainer.innerHTML = tableHtml;
      })
      .catch(err => {
        tableContainer.innerHTML = `<p style="color: var(--rose-600);">Failed to load dataset: ${err.message}</p>`;
      });
  }


  // Render All 10 Labs for PDF Export and Printing
  function renderAllLabsForPrint() {
    const printContainer = document.getElementById('print-all-labs-view');
    if (!printContainer || typeof M365_LABS_DATA === 'undefined') return;

    let html = '';

    M365_LABS_DATA.forEach(lab => {
      // Step instructions
      const stepsHtml = (lab.instructions || []).map((step, idx) => `
        <div style="display: flex; gap: 8px; margin-bottom: 6px; font-size: 0.88rem;">
          <strong style="color: var(--blue-sky); min-width: 22px;">${idx + 1}.</strong>
          <div>${step}</div>
        </div>
      `).join('');

      // Data files
      let filesHtml = '';
      if (lab.dataFiles && lab.dataFiles.length > 0) {
        filesHtml = `
          <div class="assets-bar" style="margin-bottom: 12px;">
            <strong>📁 Synthetic Source Data Files:</strong>
            <span style="font-size: 0.82rem; margin-left: 6px;">
              ${lab.dataFiles.map(f => `${f.name} (${f.format})`).join(' • ')}
            </span>
          </div>
        `;
      }

      // Prompts & Benchmarks
      const promptsHtml = (lab.prompts || []).map(p => `
        <div class="prompt-card" style="margin-bottom: 14px;">
          <div style="font-weight: 800; font-size: 0.88rem; color: var(--navy-primary); margin-bottom: 4px;">
            ⚡ ${p.name}
          </div>
          <pre class="prompt-text-block"><code>${escapeHtml(p.text)}</code></pre>
          <div style="margin-top: 8px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 10px;">
            <div style="font-size: 0.78rem; font-weight: 800; text-transform: uppercase; color: #0284c7; margin-bottom: 4px;">
              💡 Expected AI Benchmark Output:
            </div>
            <div style="font-size: 0.84rem; line-height: 1.45; white-space: pre-wrap;">${escapeHtml(p.benchmark)}</div>
          </div>
        </div>
      `).join('');

      // Verification checklist
      const verifyHtml = (lab.verifyItems || []).map(v => `
        <div style="display: flex; gap: 8px; margin-bottom: 6px; font-size: 0.84rem;">
          <span style="color: #d97706;">☑</span>
          <span>${v.text} <em style="font-size: 0.76rem; opacity: 0.85;">(${v.ref})</em></span>
        </div>
      `).join('');

      // Discussion & Responsible AI
      const discussionHtml = (lab.discussion || []).map((q, idx) => `
        <div style="margin-bottom: 4px; font-size: 0.84rem;">${idx + 1}. ${q}</div>
      `).join('');

      html += `
        <div class="lab-print-block">
          <!-- Lab Header -->
          <div class="lab-header-banner">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
              <span style="background: rgba(255,255,255,0.2); padding: 2px 10px; border-radius: 4px; font-size: 0.75rem; font-weight: 700;">
                ${lab.tool}
              </span>
              <span style="font-size: 0.8rem;">⏱ ${lab.duration}</span>
            </div>
            <h2 style="font-size: 1.35rem; font-weight: 800; margin: 6px 0;">${lab.icon} ${lab.title}</h2>
          </div>

          <!-- Scenario & Objective -->
          <div class="section-block">
            <h3 style="font-size: 0.95rem; font-weight: 800; color: var(--navy-primary); margin-bottom: 6px;">
              📋 Business Context & Scenario
            </h3>
            <p style="font-size: 0.9rem; line-height: 1.5; color: var(--slate-700); margin-bottom: 10px;">
              ${lab.scenario}
            </p>
            <div style="background: #f0f9ff; border-left: 3px solid var(--blue-sky); padding: 8px 12px; border-radius: 0 4px 4px 0; font-size: 0.85rem; color: var(--slate-800);">
              <strong>Core Objective:</strong> ${lab.objective}
            </div>
          </div>

          ${filesHtml}

          <!-- Step-by-Step Instructions -->
          <div class="section-block">
            <h3 style="font-size: 0.95rem; font-weight: 800; color: var(--navy-primary); margin-bottom: 8px;">
              📌 Step-by-Step Instructions
            </h3>
            ${stepsHtml}
          </div>

          <!-- Prompts & Expected Outputs -->
          <div class="section-block">
            <h3 style="font-size: 0.95rem; font-weight: 800; color: var(--navy-primary); margin-bottom: 8px;">
              💬 Microsoft 365 Copilot Prompts & Benchmark Outputs
            </h3>
            ${promptsHtml}
          </div>

          <!-- Verification Checklist -->
          <div class="verify-box">
            <div style="font-weight: 800; font-size: 0.88rem; color: #92400e; margin-bottom: 6px;">
              🔍 Mandatory Human-in-the-Loop Audit Checks
            </div>
            ${verifyHtml}
          </div>

          <!-- Discussion & Governance -->
          <div class="discussion-box">
            <div style="font-weight: 800; font-size: 0.88rem; color: var(--slate-900); margin-bottom: 6px;">
              💡 Reflection & Discussion Questions
            </div>
            ${discussionHtml}
          </div>

          <div class="responsible-alert">
            <strong>🛡️ Responsible AI & Governance Consideration:</strong>
            ${lab.responsibleAI}
          </div>
        </div>
      `;
    });

    printContainer.innerHTML = html;
  }

  // Boot on DOM ready
  document.addEventListener('DOMContentLoaded', init);

})();
