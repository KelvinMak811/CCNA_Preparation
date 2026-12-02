const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const window = {};
const context = vm.createContext({ window, console });

function load(rel) {
  const file = path.join(root, rel);
  const code = fs.readFileSync(file, "utf8");
  vm.runInContext(code, context, { filename: file });
}

load("js/calc.js");
load("js/diagrams.js");
for (let n = 1; n <= 17; n += 1) {
  load("js/content/m" + String(n).padStart(2, "0") + ".js");
}
load("js/content/exams.js");
load("js/content/reference.js");
["js/content/teach-1.js", "js/content/teach-2.js", "js/content/teach-3.js", "js/content/teach-4.js"].forEach(load);
["js/content/lecture-1.js", "js/content/lecture-2.js", "js/content/lecture-3.js", "js/content/lecture-4.js"].forEach(load);

const errors = [];
const modules = window.CCNA_MODULES || [];
const exams = window.CCNA_EXAMS || [];
const ref = window.CCNA_REF || {};
const diagrams = window.DIAGRAMS || {};
const seen = new Set();

if (modules.length !== 17) errors.push("Expected 17 modules, found " + modules.length);
modules.forEach((m, i) => {
  if (m.num !== i + 1) errors.push("Module order " + m.id + " num " + m.num);
  if (!m.title || !m.title.en || !m.title.zh) errors.push("Module title " + m.id);
  if (!m.sections || !m.sections.length) errors.push("No sections " + m.id);
  (m.sections || []).forEach((s) => {
    if (seen.has(s.id)) errors.push("Duplicate id " + s.id);
    seen.add(s.id);
    ["title", "objective"].forEach((k) => {
      if (!s[k] || !s[k].en || !s[k].zh) errors.push("Missing " + k + " " + s.id);
    });
    if (!s.diagram || typeof diagrams[s.diagram] !== "function") errors.push("Missing diagram " + s.diagram + " in " + s.id);
    else {
      ["en", "zh"].forEach((lang) => {
        const svg = diagrams[s.diagram](lang);
        if (typeof svg !== "string" || !svg.includes("<svg")) errors.push("Bad svg " + s.diagram + " " + lang);
      });
    }
    if (!s.quiz || !s.quiz.length) errors.push("No quiz " + s.id);
    (s.quiz || []).forEach((q) => checkQuestion(q, s.id));
    const lecture = (window.CCNA_LECTURE || {})[s.id];
    if (!lecture) errors.push("Missing lecture " + s.id);
    else {
      ["en", "zh", "yue"].forEach((lang) => {
        const paras = lecture[lang];
        const text = Array.isArray(paras) ? paras.join("") : "";
        if (!Array.isArray(paras) || paras.length < 3 || text.length < 240) {
          errors.push("Short lecture " + lang + " " + s.id + " " + text.length);
        }
      });
    }
    const steps = (window.CCNA_TEACH || {})[s.id];
    if (!steps || steps.length < 2) errors.push("Missing lesson " + s.id);
    (steps || []).forEach((step, i) => {
      if (!step.title || !step.title.en || !step.title.zh) errors.push("Lesson title " + s.id + " " + i);
      if (!step.body || !step.body.en || !step.body.zh || step.body.zh.length < 20) errors.push("Lesson body " + s.id + " " + i);
    });
    (s.blocks || []).forEach((b, bi) => {
      if (b.type === "table") {
        (b.rows || []).forEach((row, ri) => {
          if (!Array.isArray(row) || row.length !== (b.headers || []).length) {
            errors.push("Table shape " + s.id + " block " + bi + " row " + ri);
          }
        });
      }
    });
  });
});

const expectedAfter = { cp1: "m03", cp2: "m07", cp3: "m10", cp4: "m13", cp5: "m15", cp6: "m17" };
exams.forEach((e) => {
  if (!e.title || !e.title.en || !e.title.zh) errors.push("Exam title " + e.id);
  if (!e.questions || e.questions.length < 8) errors.push("Exam too short " + e.id);
  if (expectedAfter[e.id] && e.after !== expectedAfter[e.id]) errors.push("Exam after " + e.id);
  (e.questions || []).forEach((q) => checkQuestion(q, e.id));
});
["cp1", "cp2", "cp3", "cp4", "cp5", "cp6", "final"].forEach((id) => {
  if (!exams.some((e) => e.id === id)) errors.push("Missing exam " + id);
});
if (exams.filter((e) => e.after === "m17").length !== 1) errors.push("m17 should link to exactly one checkpoint");

["glossary", "ports", "commands", "formulas"].forEach((k) => {
  if (!ref[k] || !ref[k].length) errors.push("Empty reference " + k);
});

const calc = window.CCNACalc;
const staff = calc.subnet("192.168.50.10", 27);
const guest = calc.subnet("192.168.50.40", 28);
if (staff.network !== "192.168.50.0" || staff.broadcast !== "192.168.50.31" || staff.first !== "192.168.50.1") {
  errors.push("Staff subnet mismatch " + JSON.stringify(staff));
}
if (guest.network !== "192.168.50.32" || guest.broadcast !== "192.168.50.47" || guest.first !== "192.168.50.33") {
  errors.push("Guest subnet mismatch " + JSON.stringify(guest));
}

function checkQuestion(q, parent) {
  if (!q.id || seen.has(q.id)) errors.push("Bad or duplicate question " + (q.id || parent));
  seen.add(q.id);
  if (!q.q || !q.q.en || !q.q.zh) errors.push("Question text " + q.id);
  if (!q.why || !q.why.en || !q.why.zh) errors.push("Missing why " + q.id);
  if (q.type === "mc") {
    if (!q.options || q.options.length < 2) errors.push("MC options " + q.id);
    if (!(q.options || []).some((o) => o.id === q.answer)) errors.push("Bad answer " + q.id);
    (q.options || []).forEach((o) => {
      if (!o.en || !o.zh) errors.push("Option text " + q.id + " " + o.id);
    });
  } else if (q.type === "short") {
    if (!q.model || !q.model.en || !q.model.zh) errors.push("Short model " + q.id);
    if (!Array.isArray(q.keywords) || !q.keywords.length || q.keywords.some((g) => !Array.isArray(g) || !g.length)) {
      errors.push("Keywords " + q.id);
    }
  } else if (q.type === "long") {
    if (!q.model || !q.model.en || !q.model.zh) errors.push("Long model " + q.id);
    if (!q.points || q.points.length < 2 || q.points.some((p) => !p.en || !p.zh)) errors.push("Points " + q.id);
  } else {
    errors.push("Unknown type " + q.id);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
const quizzes = modules.reduce((n, m) => n + m.sections.reduce((a, s) => a + s.quiz.length, 0), 0);
const examQs = exams.reduce((n, e) => n + e.questions.length, 0);
console.log("validate ok: " + modules.length + " modules, " + seen.size + " ids, " + quizzes + " lesson questions, " + examQs + " exam questions");
