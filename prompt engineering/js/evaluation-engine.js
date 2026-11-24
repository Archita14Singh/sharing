/**
 * evaluation-engine.js
 * Rule-Based Prompt Evaluation Engine for Finance & Audit Professionals
 * Analyzes prompts across R-C-T-C-O Framework (Role, Context, Task, Constraints, Output)
 */

const PromptEvaluationEngine = {
  // Evaluates a prompt against general R-C-T-C-O criteria and exercise-specific requirements
  evaluate(promptText, exerciseId = null) {
    if (!promptText || typeof promptText !== "string" || promptText.trim().length === 0) {
      return this.emptyResult();
    }

    const text = promptText.trim();
    const lower = text.toLowerCase();
    const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;

    // Component evaluations
    const roleEval = this.evaluateRole(lower, text, exerciseId);
    const contextEval = this.evaluateContext(lower, text, exerciseId);
    const taskEval = this.evaluateTask(lower, text, exerciseId);
    const constraintsEval = this.evaluateConstraints(lower, text, exerciseId);
    const outputEval = this.evaluateOutput(lower, text, exerciseId);

    // Vague/ambiguous checks
    const ambiguityIssues = this.detectAmbiguity(lower, text, wordCount);

    // Calculate total score
    let totalScore = roleEval.score + contextEval.score + taskEval.score + constraintsEval.score + outputEval.score;

    // Penalty for severe ambiguity or extremely short prompt
    if (wordCount < 15 && totalScore > 35) {
      totalScore = Math.min(totalScore, 35);
    } else if (wordCount < 30 && totalScore > 65) {
      totalScore = Math.min(totalScore, 65);
    }

    // Determine performance tier & badge
    let tier = "Novice";
    let badgeClass = "badge-novice";
    let tierDescription = "Foundational prompt: Missing essential operational guardrails.";

    if (totalScore >= 85) {
      tier = "Master Prompt Engineer";
      badgeClass = "badge-master";
      tierDescription = "Audit-Ready: Exceptional precision across all 5 R-C-T-C-O pillars.";
    } else if (totalScore >= 70) {
      tier = "Proficient";
      badgeClass = "badge-proficient";
      tierDescription = "Strong prompt: Good structure with minor gaps in constraints or output schema.";
    } else if (totalScore >= 50) {
      tier = "Developing";
      badgeClass = "badge-developing";
      tierDescription = "Developing prompt: Covers basic intent but lacks boundaries and format specificity.";
    }

    // Collect missing components
    const missingComponents = [];
    if (roleEval.score < 10) missingComponents.push({ name: "Role (R)", feedback: roleEval.suggestion });
    if (contextEval.score < 10) missingComponents.push({ name: "Context (C)", feedback: contextEval.suggestion });
    if (taskEval.score < 10) missingComponents.push({ name: "Task (T)", feedback: taskEval.suggestion });
    if (constraintsEval.score < 10) missingComponents.push({ name: "Constraints (C)", feedback: constraintsEval.suggestion });
    if (outputEval.score < 10) missingComponents.push({ name: "Output (O)", feedback: outputEval.suggestion });

    // Targeted suggestions
    const suggestions = [];
    if (roleEval.suggestion) suggestions.push(roleEval.suggestion);
    if (contextEval.suggestion) suggestions.push(contextEval.suggestion);
    if (taskEval.suggestion) suggestions.push(taskEval.suggestion);
    if (constraintsEval.suggestion) suggestions.push(constraintsEval.suggestion);
    if (outputEval.suggestion) suggestions.push(outputEval.suggestion);
    if (ambiguityIssues.length > 0) {
      suggestions.push(...ambiguityIssues.map(i => i.tip));
    }

    return {
      totalScore,
      tier,
      badgeClass,
      tierDescription,
      wordCount,
      components: {
        role: roleEval,
        context: contextEval,
        task: taskEval,
        constraints: constraintsEval,
        output: outputEval
      },
      missingComponents,
      ambiguityIssues,
      suggestions: suggestions.slice(0, 4), // Top 4 actionable tips
      auditDisclaimer: "Notice: This score measures prompt engineering rigor, completeness, and adherence to the R-C-T-C-O framework. High structural prompt quality does not eliminate the necessity of independent human validation against original source documents."
    };
  },

  emptyResult() {
    return {
      totalScore: 0,
      tier: "Unsubmitted",
      badgeClass: "badge-unsubmitted",
      tierDescription: "No prompt text provided.",
      wordCount: 0,
      components: {
        role: { score: 0, maxScore: 20, status: "Missing", detected: null, feedback: "No role provided." },
        context: { score: 0, maxScore: 20, status: "Missing", detected: null, feedback: "No context provided." },
        task: { score: 0, maxScore: 20, status: "Missing", detected: null, feedback: "No task defined." },
        constraints: { score: 0, maxScore: 20, status: "Missing", detected: null, feedback: "No constraints defined." },
        output: { score: 0, maxScore: 20, status: "Missing", detected: null, feedback: "No output format defined." }
      },
      missingComponents: [
        { name: "Role (R)", feedback: "Define a professional role (e.g., 'Act as an Accounts Payable Specialist')." },
        { name: "Context (C)", feedback: "Explain the business situation and document context." },
        { name: "Task (T)", feedback: "List specific analytical instructions." },
        { name: "Constraints (C)", feedback: "Set limitations (e.g., 'Do not assume fraud')." },
        { name: "Output (O)", feedback: "Specify exact format (e.g., 'Present in a Markdown table with columns...')." }
      ],
      ambiguityIssues: [],
      suggestions: ["Write your prompt incorporating Role, Context, Task, Constraints, and Output."],
      auditDisclaimer: "Prompt evaluation requires input text."
    };
  },

  // 1. ROLE EVALUATION
  evaluateRole(lower, text, exerciseId) {
    const roleKeywords = [
      "act as", "you are", "role as", "as a", "as an", "persona", "expert",
      "financial analyst", "analyst", "auditor", "internal auditor", "senior auditor",
      "controller", "cfo", "accountant", "forensic", "specialist", "director of audit",
      "ap specialist", "accounts payable", "compliance officer", "fp&a", "sox"
    ];

    let foundKeyword = null;
    let matchCount = 0;

    for (const kw of roleKeywords) {
      if (lower.includes(kw)) {
        if (!foundKeyword) foundKeyword = kw;
        matchCount++;
      }
    }

    // Strong role: persona directive + recognized finance/audit title
    const hasRoleDirective = /(act as|you are|assume the role|as an?|working as)/i.test(text);
    const hasTitle = /(analyst|auditor|controller|accountant|specialist|officer|investigator|lead|manager|director|expert|reviewer|partner|vp|head of)/i.test(text);

    let score = 0;
    let status = "Missing";
    let feedback = "";
    let suggestion = null;

    if (hasRoleDirective && hasTitle) {
      score = 20;
      status = "Met";
      feedback = "Clear professional persona defined (e.g. recognized finance/audit title and directive).";
    } else if (hasRoleDirective || hasTitle || matchCount > 0) {
      score = 12;
      status = "Partially Met";
      feedback = "Role hinted at or partially stated, but could be clearer.";
      suggestion = "Strengthen the role persona: Start with 'Act as a Senior [Finance/Audit Title] specializing in [Domain]'.";
    } else {
      score = 0;
      status = "Missing";
      feedback = "No professional role persona specified.";
      suggestion = "Add a Role: Tell the AI who to act as (e.g., 'Act as an Accounts Payable Reviewer' or 'Act as a Senior Internal Auditor').";
    }

    return { score, maxScore: 20, status, feedback, suggestion };
  },

  // 2. CONTEXT EVALUATION
  evaluateContext(lower, text, exerciseId) {
    const genericContextKeywords = [
      "attached", "dataset", "register", "report", "company", "review",
      "background", "scenario", "organization", "period", "q3", "q4", "october",
      "document", "file", "record", "provided", "data", "sheet", "policy"
    ];

    let exerciseSpecificKws = [];
    if (exerciseId === "fin-ex-1") exerciseSpecificKws = ["invoice", "supplier", "vendor", "payment run", "disbursement", "billing"];
    if (exerciseId === "fin-ex-2") exerciseSpecificKws = ["expense", "claim", "t&e", "travel", "employee", "meal", "lodging"];
    if (exerciseId === "fin-ex-3") exerciseSpecificKws = ["financial report", "meridian", "margin", "cogs", "ebit", "budget", "quarterly"];
    if (exerciseId === "aud-ex-1") exerciseSpecificKws = ["audit observation", "draft", "atlas", "finding", "workpaper", "supervisory"];
    if (exerciseId === "aud-ex-2") exerciseSpecificKws = ["procurement", "policy", "pol-fin", "control", "purchasing", "authorization"];
    if (exerciseId === "aud-ex-3") exerciseSpecificKws = ["transaction", "ledger", "journal", "wire", "disbursement", "posting"];

    let genericMatches = genericContextKeywords.filter(kw => lower.includes(kw)).length;
    let specificMatches = exerciseSpecificKws.filter(kw => lower.includes(kw)).length;

    let score = 0;
    let status = "Missing";
    let feedback = "";
    let suggestion = null;

    if (specificMatches >= 2 || (genericMatches >= 3 && specificMatches >= 1)) {
      score = 20;
      status = "Met";
      feedback = "Rich business context and document origin accurately detailed.";
    } else if (genericMatches >= 1 || specificMatches >= 1) {
      score = 12;
      status = "Partially Met";
      feedback = "Context is somewhat vague or minimally described.";
      suggestion = "Expand the Context: Reference the specific dataset/document and explain the business circumstance (e.g., pre-payment review, Q3 earnings review).";
    } else {
      score = 0;
      status = "Missing";
      feedback = "Business context and source data scenario are missing.";
      suggestion = "Add Context: Describe the situation (e.g., 'Review the attached Q4 supplier invoice register before processing payments').";
    }

    return { score, maxScore: 20, status, feedback, suggestion };
  },

  // 3. TASK EVALUATION
  evaluateTask(lower, text, exerciseId) {
    const taskVerbs = [
      "identify", "detect", "flag", "highlight", "extract", "summarise", "summarize",
      "analyze", "analyse", "compare", "calculate", "check", "verify", "evaluate",
      "isolate", "assess", "formulate", "examine", "reconcile", "determine", "synthesize", "draft", "prepare"
    ];

    let verbMatches = taskVerbs.filter(v => lower.includes(v)).length;

    // Check for specific subtasks
    let subtaskScore = 0;
    if (exerciseId === "fin-ex-1") {
      if (lower.includes("duplicate") || lower.includes("identical")) subtaskScore += 4;
      if (lower.includes("missing") || lower.includes("blank") || lower.includes("empty")) subtaskScore += 4;
      if (lower.includes("amount") || lower.includes("unusual") || lower.includes("threshold") || lower.includes("spike")) subtaskScore += 4;
      if (lower.includes("detail") || lower.includes("extract") || lower.includes("list")) subtaskScore += 4;
    } else if (exerciseId === "fin-ex-2") {
      if (lower.includes("total") || lower.includes("sum") || lower.includes("department")) subtaskScore += 4;
      if (lower.includes("duplicate") || lower.includes("double")) subtaskScore += 4;
      if (lower.includes("unusual") || lower.includes("spending") || lower.includes("pattern") || lower.includes("dining")) subtaskScore += 4;
      if (lower.includes("review") || lower.includes("inquiry") || lower.includes("receipt") || lower.includes("50")) subtaskScore += 4;
    } else if (exerciseId === "fin-ex-3") {
      if (lower.includes("summar") || lower.includes("performance") || lower.includes("scorecard")) subtaskScore += 4;
      if (lower.includes("variance") || lower.includes("cogs") || lower.includes("r&d")) subtaskScore += 4;
      if (lower.includes("margin") || lower.includes("trend") || lower.includes("compression")) subtaskScore += 4;
      if (lower.includes("missing") || lower.includes("unclear") || lower.includes("bad debt") || lower.includes("guidance")) subtaskScore += 4;
    } else if (exerciseId === "aud-ex-1") {
      if (lower.includes("summar") || lower.includes("finding") || lower.includes("observation")) subtaskScore += 4;
      if (lower.includes("evidence") || lower.includes("sample") || lower.includes("missing")) subtaskScore += 4;
      if (lower.includes("unclear") || lower.includes("vague") || lower.includes("statement")) subtaskScore += 4;
      if (lower.includes("risk") || lower.includes("question") || lower.includes("supervisory")) subtaskScore += 4;
    } else if (exerciseId === "aud-ex-2") {
      if (lower.includes("control") || lower.includes("summar")) subtaskScore += 4;
      if (lower.includes("weakness") || lower.includes("loophole") || lower.includes("flaw")) subtaskScore += 4;
      if (lower.includes("segregation") || lower.includes("sod") || lower.includes("vendor create") || lower.includes("buyer")) subtaskScore += 4;
      if (lower.includes("approval") || lower.includes("wire") || lower.includes("procedure") || lower.includes("match")) subtaskScore += 4;
    } else if (exerciseId === "aud-ex-3") {
      if (lower.includes("unusual") || lower.includes("round") || lower.includes("offshore")) subtaskScore += 4;
      if (lower.includes("duplicate") || lower.includes("wire")) subtaskScore += 4;
      if (lower.includes("timing") || lower.includes("hour") || lower.includes("weekend") || lower.includes("night") || lower.includes("am")) subtaskScore += 4;
      if (lower.includes("preparer") || lower.includes("approver") || lower.includes("sod") || lower.includes("self-approv") || lower.includes("split")) subtaskScore += 4;
    } else {
      // Default general check
      subtaskScore = Math.min(verbMatches * 4, 16);
    }

    let score = 0;
    let status = "Missing";
    let feedback = "";
    let suggestion = null;

    if (verbMatches >= 3 && subtaskScore >= 8) {
      score = 20;
      status = "Met";
      feedback = "Actionable, multi-step analytical instructions specified with strong domain verbs.";
    } else if (verbMatches >= 1 || subtaskScore >= 4) {
      score = 12;
      status = "Partially Met";
      feedback = "General tasks requested, but missing several exercise-specific analytical checks.";
      suggestion = "Specify your Tasks: Clearly itemize 3-4 specific checks (e.g., '1) Detect duplicates, 2) Identify missing information, 3) Highlight threshold-skirting values').";
    } else {
      score = 0;
      status = "Missing";
      feedback = "No concrete analytical tasks or actionable instructions defined.";
      suggestion = "Add Tasks: Use active verbs like 'Identify', 'Extract', 'Calculate', 'Compare', and 'Flag'.";
    }

    return { score, maxScore: 20, status, feedback, suggestion };
  },

  // 4. CONSTRAINTS EVALUATION
  evaluateConstraints(lower, text, exerciseId) {
    const constraintKeywords = [
      "do not", "don't", "avoid", "only", "strictly", "rely on", "limit",
      "constraint", "rule", "without", "exclude", "threshold", "assume", "neutral",
      "objective", "must not", "do not assume", "do not label", "fraud", "speculat",
      "hold", "exception", "evidence", "confidential"
    ];

    let matchCount = constraintKeywords.filter(k => lower.includes(k)).length;
    const hasNegativeConstraint = /(do not|must not|avoid|never|without assuming|do not assume|don't)/i.test(text);
    const hasDataBoundary = /(strictly|only use|rely only|provided data|attached file|do not speculate|do not extrapolate)/i.test(text);
    const hasComplianceSafeguard = /(fraud|accus|exception|neutral|objective|hold|inquiry)/i.test(text);

    let score = 0;
    let status = "Missing";
    let feedback = "";
    let suggestion = null;

    if ((hasNegativeConstraint || matchCount >= 3) && (hasDataBoundary || hasComplianceSafeguard)) {
      score = 20;
      status = "Met";
      feedback = "Excellent guardrails: Establishes limitations, data boundaries, and non-accusatory governance rules.";
    } else if (hasNegativeConstraint || matchCount >= 1 || hasDataBoundary) {
      score = 12;
      status = "Partially Met";
      feedback = "Basic limitations present, but missing important governance or data boundary rules.";
      suggestion = "Strengthen Constraints: Add guardrails like 'Do not assume fraud; label items as exceptions. Rely strictly on provided data without external speculation.'";
    } else {
      score = 0;
      status = "Missing";
      feedback = "No constraints or boundaries provided. Model may hallucinate, assume fraud, or speculate.";
      suggestion = "Add Constraints: Instruct what the AI must NOT do (e.g., 'Do not assume fraudulent intent. Rely only on the attached data').";
    }

    return { score, maxScore: 20, status, feedback, suggestion };
  },

  // 5. OUTPUT FORMAT EVALUATION
  evaluateOutput(lower, text, exerciseId) {
    const outputKeywords = [
      "table", "format", "column", "columns", "markdown", "schema", "headers",
      "summary", "memo", "bullet", "bullets", "present in", "output as",
      "structure", "matrix", "register", "scorecard", "json", "report", "csv"
    ];

    let matchCount = outputKeywords.filter(k => lower.includes(k)).length;
    const mentionsTable = /(table|matrix|register|grid|scorecard)/i.test(text);
    const definesColumns = /(column|columns|headers|fields|containing|with columns|containing:|\[.*?\])/i.test(text);
    const definesStructure = /(memo|executive summary|bullet points|numbered list|json|markdown)/i.test(text);

    let score = 0;
    let status = "Missing";
    let feedback = "";
    let suggestion = null;

    if (mentionsTable && definesColumns) {
      score = 20;
      status = "Met";
      feedback = "Superb output definition: Explicitly specifies table schema and expected column headers.";
    } else if (mentionsTable || definesStructure || matchCount >= 2) {
      score = 12;
      status = "Partially Met";
      feedback = "Format mentioned (e.g. table or memo), but lacks specific column headers or schema details.";
      suggestion = "Refine Output Structure: Define exact column names (e.g., 'Present in a Markdown table with columns: [ID, Name, Amount, Exception Reason, Recommended Action]').";
    } else {
      score = 0;
      status = "Missing";
      feedback = "No output format specified. Output will likely be verbose unstructured prose.";
      suggestion = "Specify Output: Command a format (e.g., 'Format your response in a 5-column table containing...').";
    }

    return { score, maxScore: 20, status, feedback, suggestion };
  },

  // Detect vague or ambiguous phrasing
  detectAmbiguity(lower, text, wordCount) {
    const issues = [];

    const vaguePhrases = [
      { regex: /analy[sz]e this/i, issue: "Uses vague 'Analyze this' directive", tip: "Replace 'Analyze this' with specific analytical actions like 'Calculate variance' or 'Detect duplicate entries'." },
      { regex: /check (this|these|everything|it)/i, issue: "Uses generic 'Check this' phrase", tip: "State what to check for (e.g., 'Check for missing Tax IDs and values exceeding $50,000')." },
      { regex: /look into/i, issue: "Uses informal 'Look into' command", tip: "Use rigorous audit verbs like 'Reconcile', 'Identify', or 'Classify'." },
      { regex: /tell me what('s| is) wrong/i, issue: "Uses subjective 'Tell me what's wrong'", tip: "Define the benchmark or criteria against which errors should be identified." },
      { regex: /good (job|work)/i, issue: "Subjective feedback request", tip: "Focus on empirical verification criteria." },
      { regex: /as soon as possible|quickly|fast/i, issue: "Unnecessary speed adverb", tip: "LLMs do not speed up with 'ASAP'; specify thoroughness or depth instead." }
    ];

    for (const item of vaguePhrases) {
      if (item.regex.test(text)) {
        issues.push({ text: item.issue, tip: item.tip });
      }
    }

    if (wordCount < 20) {
      issues.push({
        text: "Prompt is too short (< 20 words)",
        tip: "A robust enterprise prompt typically requires 40-80 words to adequately cover Role, Context, Task, Constraints, and Output."
      });
    }

    return issues;
  }
};

if (typeof window !== "undefined") {
  window.PromptEvaluationEngine = PromptEvaluationEngine;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = PromptEvaluationEngine;
}
