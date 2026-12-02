(function () {
  const UI = {
    brandSub: { en: "Self-study companion", zh: "自學配套", yue: "自學配套" },
    home: { en: "Home", zh: "主頁", yue: "主頁" },
    tools: { en: "Tools", zh: "工具", yue: "工具" },
    ref: { en: "Reference", zh: "速查", yue: "速查" },
    wrong: { en: "Missed questions", zh: "錯題", yue: "錯題" },
    searchPh: { en: "Search topics, commands, terms", zh: "搜尋課題、指令、名詞", yue: "搵課題、指令、名詞" },
    start: { en: "Start Module 1", zh: "由課題 1 開始", yue: "由課題 1 開始" },
    continue: { en: "Continue", zh: "繼續讀", yue: "繼續讀" },
    practice: { en: "Practice", zh: "練習", yue: "練習" },
    lesson: { en: "Lesson", zh: "課文", yue: "課文" },
    teach: { en: "Lesson slides", zh: "課堂簡報", yue: "課堂簡報" },
    teachLead: {
      en: "These slides are the lesson. Each one has an explanation, an example, and a figure. Use the arrows, or open every slide at once. The notes below stay short for revision.",
      zh: "這些簡報就是這一課。每一頁都有講解、例子和圖。可以用箭咀逐頁看，也可以一次打開全部。下面的重點整理仍然是短筆記，方便溫習。",
      yue: "呢叠簡報就係成堂課。每一頁都有講解、例子同圖。你可以撳箭咀逐頁睇，亦可以一次過打開全部。下面「重點整理」仍然係短筆記，方便溫書。"
    },
    slide: { en: "Slide", zh: "第", yue: "第" },
    slidePrev: { en: "Previous", zh: "上一頁", yue: "上一頁" },
    slideNext: { en: "Next", zh: "下一頁", yue: "下一頁" },
    slideAll: { en: "Show all slides", zh: "一次過睇晒", yue: "一次過睇晒" },
    slideOne: { en: "One slide at a time", zh: "逐頁講", yue: "逐頁講" },
    example: { en: "Example", zh: "例子", yue: "例子" },
    trap: { en: "Exam trap", zh: "考試陷阱", yue: "考試陷阱" },
    notes: { en: "Key points", zh: "重點整理", yue: "重點整理" },
    diagram: { en: "Figure", zh: "圖解", yue: "圖解" },
    zoom: { en: "Click to enlarge", zh: "按圖放大", yue: "撳圖放大" },
    zoomClose: { en: "Close", zh: "關閉", yue: "關閉" },
    objective: { en: "Objective", zh: "學習目標" },
    terms: { en: "English exam words", zh: "英文考試用詞" },
    markDone: { en: "Mark as read", zh: "標為已讀" },
    undoDone: { en: "Mark as unread", zh: "標為未讀" },
    check: { en: "Check answer", zh: "對答案" },
    model: { en: "Model answer", zh: "標準答案" },
    why: { en: "Why", zh: "解釋" },
    next: { en: "Next topic", zh: "下一題課題" },
    prev: { en: "Previous topic", zh: "上一題課題" },
    labs: { en: "Packet Tracer practice", zh: "Packet Tracer 練習" },
    plan: { en: "December to January plan", zh: "12 月至 1 月溫習表" },
    outcomes: { en: "Course outcomes", zh: "課程成果" },
    progress: { en: "Progress", zh: "進度" },
    groups: { en: "Study path", zh: "學習路線" },
    submit: { en: "Submit exam", zh: "交卷" },
    startExam: { en: "Start exam", zh: "開始測驗" },
    retry: { en: "Try again", zh: "再做一次" },
    score: { en: "Score", zh: "分數" },
    copy: { en: "Copy", zh: "複製" },
    copied: { en: "Copied", zh: "已複製" },
    reset: { en: "Reset progress", zh: "清除進度" },
    self: { en: "I included this point", zh: "我有寫到這一點" },
    shortHint: { en: "Chinese or English is fine. The checker looks for key ideas.", zh: "中文或英文都可以。系統會找關鍵意思。" },
    longHint: { en: "Write your answer, then compare it with the model and tick the points you covered.", zh: "先寫答案，再對照標準答案，剔選你有覆蓋的得分點。" },
    disclaimer: {
      en: "Original study notes aligned to the public CCNAv7 Introduction to Networks objectives. This is not Cisco official material and does not replace NetAcad labs, Packet Tracer assessments, or the graded exams.",
      zh: "這是依據公開的 CCNAv7 Introduction to Networks 學習目標編寫的原創筆記，不是 Cisco 官方教材，也不能取代 NetAcad 實驗、Packet Tracer 評估或正式計分考試。"
    },
    emptyWrong: { en: "No missed questions yet. Finish a practice set and the ones you miss will wait here.", zh: "暫時未有錯題。做完練習後，答錯的題目會留在這裡。" },
    noResult: { en: "No matches.", zh: "找不到相符內容。" },
    font: { en: "Text size", zh: "字體大小" },
    menu: { en: "Menu", zh: "目錄" }
  };

  const GROUPS = [
    { id: 1, en: "Basic Network Connectivity and Communications", zh: "基本網絡連接與通訊", exam: "cp1" },
    { id: 2, en: "Ethernet Concepts", zh: "乙太網絡概念", exam: "cp2" },
    { id: 3, en: "Communicating Between Networks", zh: "網絡之間的通訊", exam: "cp3" },
    { id: 4, en: "IP Addressing", zh: "IP 定址", exam: "cp4" },
    { id: 5, en: "Network Application Communications", zh: "網絡應用通訊", exam: "cp5" },
    { id: 6, en: "Building and Securing a Small Network", zh: "建立並保護小型網絡", exam: "cp6" }
  ];

  const PLAN = [
    { id: "w1", when: { en: "1–7 Dec 2026", zh: "2026年12月1–7日" }, focus: { en: "Modules 1–3 and checkpoint 1", zh: "課題 1–3 與階段測驗 1" } },
    { id: "w2", when: { en: "8–14 Dec 2026", zh: "2026年12月8–14日" }, focus: { en: "Modules 4–7 and checkpoint 2", zh: "課題 4–7 與階段測驗 2" } },
    { id: "w3", when: { en: "15–21 Dec 2026", zh: "2026年12月15–21日" }, focus: { en: "Modules 8–10 and checkpoint 3", zh: "課題 8–10 與階段測驗 3" } },
    { id: "w4", when: { en: "22–28 Dec 2026", zh: "2026年12月22–28日" }, focus: { en: "Module 11 subnetting, every day", zh: "課題 11 子網絡，每天都算" } },
    { id: "w5", when: { en: "29 Dec 2026 – 4 Jan 2027", zh: "2026年12月29日–2027年1月4日" }, focus: { en: "Modules 12–13 and checkpoint 4", zh: "課題 12–13 與階段測驗 4" } },
    { id: "w6", when: { en: "5–11 Jan 2027", zh: "2027年1月5–11日" }, focus: { en: "Modules 14–15 and checkpoint 5", zh: "課題 14–15 與階段測驗 5" } },
    { id: "w7", when: { en: "12–18 Jan 2027", zh: "2027年1月12–18日" }, focus: { en: "Modules 16–17, checkpoint 6, bookshop lab", zh: "課題 16–17、階段測驗 6、書店實驗" } },
    { id: "w8", when: { en: "19–25 Jan 2027", zh: "2027年1月19–25日" }, focus: { en: "Practice final and missed questions", zh: "模擬期末測驗與錯題" } },
    { id: "w9", when: { en: "26–31 Jan 2027", zh: "2027年1月26–31日" }, focus: { en: "Final review before the course ends", zh: "課程結束前的總複習" } }
  ];

  const OUTCOMES = [
    { id: "o1", en: "Configure switches and end devices for local and remote access.", zh: "設定交換器與終端，讓它們可以存取本地和遠端資源。" },
    { id: "o2", en: "Explain how physical and data-link protocols support Ethernet.", zh: "解釋實體層與資料鏈路層協定如何支援乙太網絡。" },
    { id: "o3", en: "Configure routers for end-to-end connectivity.", zh: "設定路由器，令遠端設備可以端到端連通。" },
    { id: "o4", en: "Create IPv4 and IPv6 schemes and verify connectivity.", zh: "設計 IPv4 與 IPv6 定址方案，並驗證連通。" },
    { id: "o5", en: "Explain how upper OSI layers support applications.", zh: "解釋 OSI 上層如何支援網絡應用程式。" },
    { id: "o6", en: "Secure a small network with basic hardening.", zh: "用基本加固方法保護一個小型網絡。" },
    { id: "o7", en: "Troubleshoot connectivity in a small network.", zh: "排查小型網絡的連通問題。" }
  ];

  const KIND_TITLE = { exam: { en: "Exam tip", zh: "考試提示" }, example: { en: "Everyday example", zh: "日常生活例子" }, lab: { en: "Try this", zh: "動手做" }, warn: { en: "Watch this", zh: "注意" }, tip: { en: "Note", zh: "補充" } };

  const KEY = "ccna-itn-study-v1";
  const state = Object.assign({
    lang: "zh", font: "md", done: {}, scores: {}, wrong: {}, labs: {}, plan: {}, outcomes: {}
  }, JSON.parse(localStorage.getItem(KEY) || "{}"));
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  const lang = () => state.lang || "zh";
  const t = (obj) => {
    if (obj == null || obj === "") return "";
    if (typeof obj === "string" || typeof obj === "number") return String(obj);
    if (lang() === "yue") return obj.yue || obj.zh || obj.en || "";
    return obj[lang()] || obj.en || obj.zh || "";
  };
  const ui = (k) => {
    const row = UI[k] || {};
    if (lang() === "yue") return row.yue || row.zh || row.en || "";
    return row[lang()] || row.en || "";
  };
  const say = (en, zh, yue) => lang() === "en" ? en : lang() === "yue" ? (yue || zh) : zh;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const MODULES = (window.CCNA_MODULES || []).slice().sort((a, b) => a.num - b.num);
  const EXAMS = window.CCNA_EXAMS || [];
  const REF = window.CCNA_REF || { glossary: [], ports: [], commands: [], formulas: [] };
  const QINDEX = new Map();
  const SINDEX = new Map();
  let validationErrors = [];
  let cliMap = {};
  let cliN = 0;
  let quizSession = null;
  let timerHandle = null;
  let lastHash = null;

  function bootData() {
    const seen = new Set();
    validationErrors = [];
    MODULES.forEach((m) => {
      (m.sections || []).forEach((s) => {
        if (seen.has(s.id)) validationErrors.push("Duplicate id " + s.id);
        seen.add(s.id);
        SINDEX.set(s.id, { module: m, section: s });
        if (s.diagram && !(window.DIAGRAMS || {})[s.diagram]) validationErrors.push("Missing diagram " + s.diagram + " in " + s.id);
        (s.quiz || []).forEach((q) => {
          if (seen.has(q.id)) validationErrors.push("Duplicate question " + q.id);
          seen.add(q.id);
          QINDEX.set(q.id, q);
          if (q.type === "mc" && !(q.options || []).some((o) => o.id === q.answer)) validationErrors.push("Bad answer " + q.id);
        });
      });
    });
    EXAMS.forEach((e) => (e.questions || []).forEach((q) => {
      if (seen.has(q.id)) validationErrors.push("Duplicate question " + q.id);
      seen.add(q.id);
      QINDEX.set(q.id, q);
      if (q.type === "mc" && !(q.options || []).some((o) => o.id === q.answer)) validationErrors.push("Bad answer " + q.id);
    }));
  }

  function flatSections() {
    const list = [];
    MODULES.forEach((m) => (m.sections || []).forEach((s) => list.push({ module: m, section: s })));
    return list;
  }
  function neighbors(id) {
    const list = flatSections();
    const i = list.findIndex((x) => x.section.id === id);
    return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null, index: i, total: list.length };
  }
  function sectionDone(s) {
    const score = state.scores[s.id];
    const passed = score && score.total > 0 && score.correct / score.total >= 0.6;
    return !!(state.done[s.id] || passed);
  }
  function moduleStats(m) {
    const sections = m.sections || [];
    const done = sections.filter(sectionDone).length;
    return { done, total: sections.length, pct: sections.length ? Math.round(done / sections.length * 100) : 0 };
  }
  function overall() {
    const sections = flatSections();
    const done = sections.filter((x) => sectionDone(x.section)).length;
    return { done, total: sections.length, pct: sections.length ? Math.round(done / sections.length * 100) : 0 };
  }
  function findResume() {
    const list = flatSections();
    return list.find((x) => !sectionDone(x.section)) || list[0];
  }

  function parseRoute() {
    const raw = decodeURIComponent((location.hash || "#/").replace(/^#/, ""));
    const parts = raw.split("/").filter(Boolean);
    if (!parts.length) return { name: "home" };
    const name = parts[0];
    if (name === "m") return { name: "module", id: parts[1] };
    if (name === "s") return { name: "section", id: parts[1] };
    if (name === "p") return { name: "practice", id: parts[1] };
    if (name === "e") return { name: "exam", id: parts[1] };
    if (name === "drill") return { name: "drill", id: parts[1] };
    if (name === "tools") return { name: "tools", tab: parts[1] || "subnet" };
    if (name === "ref") return { name: "ref" };
    if (name === "wrong") return { name: "wrong" };
    if (name === "search") return { name: "search", q: parts.slice(1).join("/") };
    return { name: "home" };
  }

  function shell() {
    return `
      <a class="skip" href="#view">${esc(ui("home"))}</a>
      <header class="header">
        <button class="icon-btn menu-btn" type="button" data-action="menu" aria-label="${esc(ui("menu"))}">☰</button>
        <a class="brand" href="#/">
          <span class="mark">ITN</span>
          <span><strong>CCNA Introduction to Networks</strong><small>${esc(ui("brandSub"))}</small></span>
        </a>
        <form class="search" id="search-form">
          <input id="search-input" type="search" placeholder="${esc(ui("searchPh"))}" aria-label="${esc(ui("searchPh"))}">
        </form>
        <div class="header-actions">
          <div class="seg" role="group" aria-label="${esc(ui("font"))}">
            <button type="button" data-action="font" data-size="sm" aria-label="A−">A−</button>
            <button type="button" data-action="font" data-size="lg" aria-label="A+">A+</button>
          </div>
          <div class="seg" role="group" aria-label="language">
            <button type="button" data-action="lang" data-lang="yue" aria-pressed="${lang() === "yue"}">廣東話</button>
            <button type="button" data-action="lang" data-lang="zh" aria-pressed="${lang() === "zh"}">中文</button>
            <button type="button" data-action="lang" data-lang="en" aria-pressed="${lang() === "en"}">EN</button>
          </div>
        </div>
      </header>
      <div class="shell">
        <nav class="sidebar" id="sidebar"></nav>
        <main class="main" id="view" tabindex="-1"></main>
      </div>
      <div id="lightbox" class="lightbox" hidden>
        <button type="button" class="lightbox-backdrop" data-action="zoom-close" aria-label="${esc(ui("zoomClose"))}"></button>
        <div class="lightbox-panel" role="dialog" aria-modal="true" aria-label="${esc(ui("diagram"))}">
          <button type="button" class="lightbox-close" data-action="zoom-close">${esc(ui("zoomClose"))}</button>
          <div id="lightbox-body"></div>
        </div>
      </div>`;
  }

  function renderSidebar() {
    const route = parseRoute();
    const side = document.getElementById("sidebar");
    const top = side.scrollTop;
    const all = overall();
    let html = `<a class="nav-link ${route.name === "home" ? "active" : ""}" href="#/"><span class="num">⌂</span><span>${esc(ui("home"))}<small>${all.done}/${all.total}</small></span></a>`;
    html += `<div class="side-label">${esc(ui("groups"))}</div>`;
    MODULES.forEach((m) => {
      const st = moduleStats(m);
      const active = (route.name === "module" && route.id === m.id) || (route.name === "section" && SINDEX.get(route.id)?.module.id === m.id) || (route.name === "practice" && SINDEX.get(route.id)?.module.id === m.id);
      html += `<a class="nav-link ${active ? "active" : ""}" href="#/m/${m.id}"><span class="num">${m.num}</span><span>${esc(t(m.title))}<small>${st.done}/${st.total}</small></span></a>`;
    });
    html += `<div class="side-label">${esc(ui("practice"))}</div>`;
    EXAMS.forEach((e) => {
      html += `<a class="side-link ${route.name === "exam" && route.id === e.id ? "active" : ""}" href="#/e/${e.id}">${esc(t(e.title))}</a>`;
    });
    html += `<div class="side-label">${esc(ui("tools"))}</div>`;
    html += `<a class="side-link ${route.name === "tools" ? "active" : ""}" href="#/tools/subnet">${esc(ui("tools"))}</a>`;
    html += `<a class="side-link ${route.name === "ref" ? "active" : ""}" href="#/ref">${esc(ui("ref"))}</a>`;
    html += `<a class="side-link ${route.name === "wrong" ? "active" : ""}" href="#/wrong">${esc(ui("wrong"))}</a>`;
    side.innerHTML = html;
    side.scrollTop = top;
  }

  function card(inner) { return `<section class="card">${inner}</section>`; }

  function renderBlocks(blocks) {
    cliMap = {};
    return (blocks || []).map((b) => {
      if (b.type === "p") return `<p>${esc(t(b))}</p>`;
      if (b.type === "h") return `<h3>${esc(t(b))}</h3>`;
      if (b.type === "ul" || b.type === "ol") {
        const tag = b.type;
        return `<${tag}>${(b.items || []).map((it) => `<li>${esc(t(it))}</li>`).join("")}</${tag}>`;
      }
      if (b.type === "callout") {
        const kind = b.kind || "tip";
        return `<div class="callout ${esc(kind)}"><strong>${esc(t(b.title) || t(KIND_TITLE[kind] || KIND_TITLE.tip))}</strong>${esc(t(b))}</div>`;
      }
      if (b.type === "cli") {
        const id = "cli" + (++cliN);
        cliMap[id] = b.text || "";
        const title = t(b.title) || "IOS";
        return `<div class="cli-head"><strong>${esc(title)}</strong><button class="btn-ghost no-print" type="button" data-action="copy" data-copy="${id}">${esc(ui("copy"))}</button></div><pre class="cli">${esc(b.text || "")}</pre>`;
      }
      if (b.type === "table") {
        const heads = (b.headers || []).map((h) => `<th>${esc(t(h))}</th>`).join("");
        const rows = (b.rows || []).map((r) => `<tr>${r.map((c) => `<td>${esc(t(c))}</td>`).join("")}</tr>`).join("");
        return `<div class="table-wrap"><table><caption class="muted">${esc(t(b.caption))}</caption><thead><tr>${heads}</tr></thead><tbody>${rows}</tbody></table></div>`;
      }
      return "";
    }).join("");
  }

  const slidePos = {};
  const slideOpen = {};

  function slideCopy(slide) {
    if (lang() === "en") return slide.en || slide.zh || {};
    if (lang() === "yue") return slide.yue || slide.zh || slide.en || {};
    return slide.zh || slide.en || {};
  }

  function slideFigure(key) {
    const fn = (window.DIAGRAMS || {})[key];
    if (!fn) return "";
    try {
      return `<figure class="slide-fig"><button type="button" class="zoom-hit" data-action="zoom" aria-label="${esc(ui("zoom"))}">${fn(lang())}<span class="zoom-hint">${esc(ui("zoom"))}</span></button></figure>`;
    } catch (err) {
      return "";
    }
  }

  function renderSlide(slide, index, total) {
    const copy = slideCopy(slide);
    const paras = String(copy.body || "").split(/\n+/).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join("");
    const example = copy.example ? `<div class="callout example"><strong>${esc(ui("example"))}</strong>${esc(copy.example)}</div>` : "";
    const trap = copy.trap ? `<div class="callout exam"><strong>${esc(ui("trap"))}</strong>${esc(copy.trap)}</div>` : "";
    return `<article class="slide">
      <div class="slide-top"><span class="kicker">${esc(ui("teach"))}</span><span class="muted">${index + 1} / ${total}</span></div>
      <div class="slide-grid">
        <div class="slide-copy">
          <h2>${esc(copy.title || "")}</h2>
          ${paras}
          ${example}
          ${trap}
        </div>
        ${slideFigure(slide.diagram)}
      </div>
    </article>`;
  }

  function renderDeck(id) {
    const slides = (window.CCNA_SLIDES || {})[id];
    if (!slides || !slides.length) return "";
    const max = slides.length - 1;
    const index = Math.max(0, Math.min(slidePos[id] || 0, max));
    slidePos[id] = index;
    const open = !!slideOpen[id];
    const shown = open ? slides.map((slide, i) => renderSlide(slide, i, slides.length)).join("") : renderSlide(slides[index], index, slides.length);
    const nav = `<div class="slide-nav no-print">
      <button class="btn-ghost" type="button" data-action="slide" data-id="${id}" data-dir="-1" ${index === 0 ? "disabled" : ""}>${esc(ui("slidePrev"))}</button>
      <strong>${index + 1} / ${slides.length}</strong>
      <button class="btn-primary" type="button" data-action="slide" data-id="${id}" data-dir="1" ${index === max ? "disabled" : ""}>${esc(ui("slideNext"))}</button>
      <button class="btn-ghost" type="button" data-action="slide-all" data-id="${id}">${esc(open ? ui("slideOne") : ui("slideAll"))}</button>
    </div>`;
    return `<section class="deck">${nav}<p class="teach-lead">${esc(ui("teachLead"))}</p>${shown}${nav}</section>`;
  }

  function renderTeach(id) {
    const deck = renderDeck(id);
    if (deck) return deck;
    const lecture = (window.CCNA_LECTURE || {})[id];
    const steps = (window.CCNA_TEACH || {})[id];
    let body = "";
    if (lecture) {
      const paras = lang() === "en" ? (lecture.en || lecture.zh || []) : lang() === "yue" ? (lecture.yue || lecture.zh || []) : (lecture.zh || lecture.en || []);
      body += paras.map((p) => `<p>${esc(p)}</p>`).join("");
    } else if (steps && steps.length) {
      body += `<ol class="teach-list">${steps.map((step, i) => `<li class="teach-step"><span class="teach-no">${i + 1}</span><div><h3>${esc(t(step.title))}</h3><p>${esc(t(step.body))}</p></div></li>`).join("")}</ol>`;
    }
    if (!body) return "";
    return `<section class="teach card"><div class="kicker">${esc(ui("teach"))}</div><p class="teach-lead">${esc(ui("teachLead"))}</p><div class="lecture">${body}</div></section>`;
  }

  function figureFor(section) {
    const fn = (window.DIAGRAMS || {})[section.diagram];
    if (!fn) return "";
    let svg = "";
    try { svg = fn(lang()); } catch (err) { return ""; }
    return `<figure class="figure"><button type="button" class="zoom-hit" data-action="zoom" aria-label="${esc(ui("zoom"))}">${svg}<span class="zoom-hint">${esc(ui("zoom"))}</span></button><figcaption>${esc(t(section.caption) || ui("diagram"))}</figcaption></figure>`;
  }

  function viewHome() {
    const all = overall();
    const resume = findResume();
    const resumeHref = resume ? `#/s/${resume.section.id}` : "#/";
    let groups = GROUPS.map((g) => {
      const mods = MODULES.filter((m) => m.group === g.id);
      const exam = EXAMS.find((e) => e.id === g.exam);
      const cards = mods.map((m) => {
        const st = moduleStats(m);
        return `<a class="mod ${st.pct === 100 ? "done" : ""}" href="#/m/${m.id}"><span class="num">${m.num}</span><strong>${esc(t(m.title))}</strong><p class="muted">${esc(t(m.objective))}</p><div class="progress" aria-hidden="true"><span style="width:${st.pct}%"></span></div><small class="muted">${st.done}/${st.total}</small></a>`;
      }).join("");
      const examLink = exam ? `<a class="btn-ghost" href="#/e/${exam.id}">${esc(t(exam.title))}</a>` : "";
      return `<section class="card"><div class="group-title"><h3>${esc(t(g))}</h3>${examLink}</div><div class="modules">${cards}</div></section>`;
    }).join("");
    const plan = PLAN.map((p) => `<label><input type="checkbox" data-action="plan" data-id="${p.id}" ${state.plan[p.id] ? "checked" : ""}><span><strong>${esc(t(p.when))}</strong><br>${esc(t(p.focus))}</span></label>`).join("");
    const outcomes = OUTCOMES.map((o) => `<label><input type="checkbox" data-action="outcome" data-id="${o.id}" ${state.outcomes[o.id] ? "checked" : ""}><span>${esc(t(o))}</span></label>`).join("");
    const qCount = QINDEX.size;
    return `
      ${validationErrors.length ? `<div class="error-banner">${esc(validationErrors.slice(0, 8).join(" · "))}</div>` : ""}
      <div class="hero">
        <section class="card">
          <div class="kicker">HKIT · 2627-ST-AIMAD/SE-ITE3102</div>
          <h1>${say("Introduction to Networks", "網絡入門自學教材", "網絡入門自學教材")}</h1>
          <p>${say(
            "A self-study companion for the Hong Kong Institute of Information Technology class CCNA: Introduction to Networks, 28 Aug 2026 to 31 Jan 2027, taught by Catherine Cheung and Ho Yuen Cheung. The 17 modules follow the class outline.",
            "這是香港資訊科技學院 CCNA: Introduction to Networks 的自學配套。課堂由 2026年8月28日到 2027年1月31日，導師是 Catherine Cheung 與 Ho Yuen Cheung。下面 17 個課題跟課堂大綱同一順序。",
            "呢份係香港資訊科技學院 CCNA: Introduction to Networks 嘅自學配套。堂由 2026年8月28日到 2027年1月31日，導師係 Catherine Cheung 同 Ho Yuen Cheung。下面 17 個課題跟課堂大綱同一個次序。撳「廣東話」，課堂講解就會用日常講嘢嘅方式。"
          )}</p>
          <div class="meta">
            <span class="chip">${lang() === "zh" ? "70 小時" : "70 hours"}</span>
            <span class="chip">${lang() === "zh" ? "導師帶領" : "Instructor-led"}</span>
            <span class="chip">${qCount} ${lang() === "zh" ? "題練習" : "questions"}</span>
            <span class="chip">${all.pct}%</span>
          </div>
          <div class="progress" style="margin:10px 0 14px"><span style="width:${all.pct}%"></span></div>
          <div class="row">
            <a class="btn-primary" href="${resumeHref}">${esc(resume && all.done ? ui("continue") : ui("start"))}</a>
            <a class="btn-ghost" href="#/e/final">${lang() === "zh" ? "模擬期末測驗" : "Practice final"}</a>
            <a class="btn-ghost" href="#/tools/subnet">${lang() === "zh" ? "子網絡計算機" : "Subnet calculator"}</a>
          </div>
        </section>
        <section class="card">
          <h3>${esc(ui("progress"))}</h3>
          <div class="stat">${all.done}<span class="muted" style="font-size:16px"> / ${all.total}</span></div>
          <p class="muted">${say("Topics you marked read, or practiced at 60% or above.", "已讀課題，或以六成以上完成該課題練習。", "你標咗已讀嘅課題，或者練習攞到六成以上。")}</p>
          <p class="muted">${say("The live class is in English. Use 廣東話 to hear the lesson the way people talk in Hong Kong, then switch to EN for exam wording.", "課堂語言是英文。用中文理解概念之後，請切到 EN 看考試用詞。", "堂係用英文上。你可以用廣東話先聽明白，再切去 EN 對考試用詞。")}</p>
          <button class="btn-ghost" type="button" data-action="reset">${esc(ui("reset"))}</button>
        </section>
      </div>
      <div class="path">${groups}</div>
      <div class="two" style="margin-top:14px">
        <section class="card"><h3>${esc(ui("plan"))}</h3><p class="muted">${lang() === "zh" ? "如果你已經上完前面的課題，就把這一週用來重做練習和錯題。" : "If you are already past a week, use it to redo practice and missed questions."}</p><div class="plan">${plan}</div></section>
        <section class="card"><h3>${esc(ui("outcomes"))}</h3><div class="plan">${outcomes}</div></section>
      </div>
      <p class="footer-note">${esc(ui("disclaimer"))}</p>`;
  }

  function viewModule(id) {
    const m = MODULES.find((x) => x.id === id);
    if (!m) return viewHome();
    const st = moduleStats(m);
    const exam = EXAMS.find((e) => e.after === m.id);
    const pills = (m.sections || []).map((s, i) => `<a class="pill ${sectionDone(s) ? "done" : ""}" href="#/s/${s.id}">${i + 1}. ${esc(t(s.title))}</a>`).join("");
    const labs = (m.labs || []).map((lab) => `<label class="lab-item"><input type="checkbox" data-action="lab" data-id="${lab.id}" ${state.labs[lab.id] ? "checked" : ""}><span>${esc(t(lab))}</span></label>`).join("");
    return `
      <div class="kicker">Module ${m.num}</div>
      <h1>${esc(t(m.title))}</h1>
      <p>${esc(t(m.objective))}</p>
      <div class="progress" style="max-width:360px"><span style="width:${st.pct}%"></span></div>
      <div class="row" style="margin:12px 0">
        <a class="btn-primary" href="#/s/${(m.sections[0] || {}).id}">${esc(ui("lesson"))}</a>
        <a class="btn-ghost" href="#/drill/${m.id}">${lang() === "zh" ? "隨機練習 8 題" : "Random drill, 8 questions"}</a>
        ${exam ? `<a class="btn-ghost" href="#/e/${exam.id}">${esc(t(exam.title))}</a>` : ""}
      </div>
      <h3>${lang() === "zh" ? "課題" : "Topics"}</h3>
      <div class="pills">${pills}</div>
      ${labs ? card(`<h3>${esc(ui("labs"))}</h3><div class="plan">${labs}</div>`) : ""}
    `;
  }

  function viewSection(id) {
    const hit = SINDEX.get(id);
    if (!hit) return viewHome();
    const { module: m, section: s } = hit;
    const nav = neighbors(id);
    const terms = (s.examTerms || []).map((term) => `<span class="chip term">${esc(term.en)} · ${esc(term.zh)}</span>`).join("");
    const done = !!state.done[s.id];
    return `
      <div class="kicker"><a href="#/m/${m.id}">${esc(t(m.title))}</a> · ${nav.index + 1}/${nav.total}</div>
      <h1>${esc(t(s.title))}</h1>
      <p><strong>${esc(ui("objective"))}.</strong> ${esc(t(s.objective))}</p>
      ${renderTeach(s.id)}
      <h2 class="notes-label">${esc(ui("notes"))}</h2>
      <div class="row no-print" style="margin-bottom:12px">
        <a class="btn-primary" href="#/p/${s.id}">${esc(ui("practice"))} · ${(s.quiz || []).length}</a>
        <button class="btn-ghost" type="button" data-action="done" data-id="${s.id}">${esc(done ? ui("undoDone") : ui("markDone"))}</button>
        <button class="btn-ghost" type="button" data-action="print">${lang() === "zh" ? "列印" : "Print"}</button>
      </div>
      <div class="split">
        <article class="prose card">
          ${renderBlocks(s.blocks)}
          ${terms ? `<h3>${esc(ui("terms"))}</h3><div class="meta">${terms}</div>` : ""}
        </article>
        ${figureFor(s)}
      </div>
      <div class="row" style="margin-top:16px">
        ${nav.prev ? `<a class="btn-ghost" href="#/s/${nav.prev.section.id}">← ${esc(t(nav.prev.section.title))}</a>` : ""}
        ${nav.next ? `<a class="btn-primary" href="#/s/${nav.next.section.id}">${esc(t(nav.next.section.title))} →</a>` : `<a class="btn-primary" href="#/m/${m.id}">${esc(ui("home"))}</a>`}
      </div>`;
  }

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function ensureQuiz(key, questions, mode) {
    if (!quizSession || quizSession.key !== key) {
      quizSession = {
        key, mode,
        order: questions.map((q) => ({ id: q.id, options: q.type === "mc" ? shuffle(q.options.map((o) => o.id)) : null })),
        answers: {}, revealed: {}, self: {}, submitted: false, started: mode !== "exam"
      };
    }
  }

  function grade(q, session) {
    const answer = session.answers[q.id];
    if (q.type === "mc") return { auto: true, ok: answer === q.answer };
    if (q.type === "short") {
      const text = String(answer || "").toLowerCase();
      const groups = q.keywords || [];
      const hit = groups.filter((g) => g.some((k) => text.includes(String(k).toLowerCase())));
      return { auto: true, ok: groups.length > 0 && hit.length / groups.length >= 0.6, hit: hit.length, total: groups.length };
    }
    const checks = session.self[q.id] || [];
    const n = (q.points || []).filter((_, i) => checks[i]).length;
    const total = (q.points || []).length;
    return { auto: false, ok: total > 0 && n / total >= 0.6, hit: n, total };
  }

  function rememberWrong(q, result, parentId) {
    if (!result.auto) return;
    if (result.ok) delete state.wrong[q.id];
    else state.wrong[q.id] = parentId;
    save();
  }

  function questionCard(q, session, locked) {
    const revealed = !!(session.revealed[q.id] || session.submitted);
    const result = revealed ? grade(q, session) : null;
    const answer = session.answers[q.id] || "";
    let body = "";
    if (q.type === "mc") {
      const byId = Object.fromEntries(q.options.map((o) => [o.id, o]));
      body = `<div class="options">${session.order.find((o) => o.id === q.id).options.map((oid) => {
        const opt = byId[oid];
        let cls = "option";
        if (revealed && oid === q.answer) cls += " correct";
        else if (revealed && answer === oid && oid !== q.answer) cls += " wrong";
        return `<label class="${cls}"><input type="radio" name="mc-${q.id}" value="${esc(oid)}" data-qid="${q.id}" ${answer === oid ? "checked" : ""} ${locked && session.submitted ? "disabled" : ""}><span>${esc(t(opt))}</span></label>`;
      }).join("")}</div>`;
    } else {
      body = `<p class="muted">${esc(q.type === "long" ? ui("longHint") : ui("shortHint"))}</p><textarea data-answer="${q.id}" ${session.submitted ? "disabled" : ""}>${esc(answer)}</textarea>`;
    }
    let extra = "";
    if (revealed) {
      const tone = result.auto ? (result.ok ? "ok" : "bad") : "";
      if (q.model && q.type !== "mc") extra += `<div class="why ${tone}"><strong>${esc(ui("model"))}.</strong> ${esc(t(q.model))}</div>`;
      extra += `<div class="why ${q.type === "mc" ? tone : ""}"><strong>${esc(ui("why"))}.</strong> ${esc(t(q.why))}</div>`;
      if (q.type === "long") {
        extra += (q.points || []).map((p, i) => `<label class="checkline"><input type="checkbox" data-self="${q.id}" data-index="${i}" ${(session.self[q.id] || [])[i] ? "checked" : ""}><span>${esc(t(p))}</span></label>`).join("");
      }
      if (result.auto) rememberWrong(q, result, session.key);
    }
    const button = !revealed && session.mode === "practice" ? `<button class="btn-primary" type="button" data-action="reveal" data-id="${q.id}">${esc(ui("check"))}</button>` : "";
    return card(`<div class="q-no">${esc(q.type === "mc" ? (lang() === "zh" ? "選擇題" : "Multiple choice") : q.type === "short" ? (lang() === "zh" ? "短答" : "Short answer") : (lang() === "zh" ? "長答" : "Long answer"))}</div><h3>${esc(t(q.q))}</h3>${body}<div class="row" style="margin-top:10px">${button}</div>${extra}`);
  }

  function scoreOf(questions, session) {
    let correct = 0;
    let auto = 0;
    questions.forEach((q) => {
      const g = grade(q, session);
      if (!g.auto) return;
      auto += 1;
      if (g.ok) correct += 1;
    });
    return { correct, total: auto };
  }

  function viewPractice(id) {
    const hit = SINDEX.get(id);
    if (!hit) return viewHome();
    const s = hit.section;
    const questions = s.quiz || [];
    ensureQuiz("p:" + id, questions, "practice");
    const cards = questions.map((q) => questionCard(q, quizSession, false)).join("");
    const revealedCount = questions.filter((q) => quizSession.revealed[q.id]).length;
    const sc = scoreOf(questions.filter((q) => quizSession.revealed[q.id]), quizSession);
    if (revealedCount === questions.length && questions.length) {
      state.scores[id] = { correct: sc.correct, total: sc.total, ts: Date.now() };
      save();
    }
    return `
      <div class="kicker"><a href="#/s/${id}">${esc(t(s.title))}</a></div>
      <div class="score"><h1>${esc(ui("practice"))}</h1><strong>${sc.correct}/${sc.total || questions.length}</strong></div>
      <p class="muted">${lang() === "zh" ? "先作答，再對答案。選擇題和短答會自動評分。長答由你對照得分點。" : "Answer first, then check. Multiple choice and short answers are marked automatically. Long answers use the point list."}</p>
      ${cards}
      <div class="row">
        <button class="btn-ghost" type="button" data-action="reveal-all">${lang() === "zh" ? "顯示全部答案" : "Show all answers"}</button>
        <a class="btn-primary" href="#/s/${id}">${esc(ui("lesson"))}</a>
      </div>`;
  }

  function viewDrill(moduleId) {
    const m = MODULES.find((x) => x.id === moduleId);
    if (!m) return viewHome();
    const pool = (m.sections || []).flatMap((s) => s.quiz || []);
    const key = "drill:" + moduleId;
    if (!quizSession || quizSession.key !== key) {
      const picked = shuffle(pool).slice(0, Math.min(8, pool.length));
      ensureQuiz(key, picked, "practice");
      quizSession.questions = picked;
    }
    const questions = quizSession.questions || [];
    return `
      <div class="kicker"><a href="#/m/${m.id}">${esc(t(m.title))}</a></div>
      <h1>${lang() === "zh" ? "隨機練習" : "Random drill"}</h1>
      ${questions.map((q) => questionCard(q, quizSession, false)).join("")}
      <button class="btn-ghost" type="button" data-action="redrill" data-id="${m.id}">${esc(ui("retry"))}</button>`;
  }

  function viewExam(id) {
    const exam = EXAMS.find((e) => e.id === id);
    if (!exam) return `<h1>${esc(ui("noResult"))}</h1>`;
    ensureQuiz("e:" + id, exam.questions, "exam");
    if (!quizSession.started) {
      return card(`
        <div class="kicker">${exam.minutes || 20} ${lang() === "zh" ? "分鐘" : "minutes"}</div>
        <h1>${esc(t(exam.title))}</h1>
        <p>${esc(t(exam.intro))}</p>
        <p class="muted">${(exam.questions || []).length} ${lang() === "zh" ? "題。交卷後才會看到答案。" : "questions. Answers appear after you submit."}</p>
        <button class="btn-primary" type="button" data-action="start-exam">${esc(ui("startExam"))}</button>`);
    }
    const questions = exam.questions;
    if (quizSession.submitted) {
      const sc = scoreOf(questions, quizSession);
      state.scores[id] = { correct: sc.correct, total: sc.total, ts: Date.now() };
      save();
      return `
        <h1>${esc(t(exam.title))}</h1>
        <div class="card"><div class="stat">${sc.total ? Math.round(sc.correct / sc.total * 100) : 0}%</div><p>${esc(ui("score"))}: ${sc.correct}/${sc.total}</p></div>
        ${questions.map((q) => questionCard(q, quizSession, true)).join("")}
        <button class="btn-ghost" type="button" data-action="retry-exam" data-id="${id}">${esc(ui("retry"))}</button>`;
    }
    return `
      <div class="score"><h1>${esc(t(exam.title))}</h1><strong id="timer"></strong></div>
      ${questions.map((q, i) => `<div class="q-no">${i + 1} / ${questions.length}</div>${questionCard(q, quizSession, true)}`).join("")}
      <button class="btn-primary" type="button" data-action="submit-exam">${esc(ui("submit"))}</button>`;
  }

  function toolTabs(active) {
    const tabs = [["subnet", lang() === "zh" ? "子網絡" : "Subnet"], ["vlsm", "VLSM"], ["convert", lang() === "zh" ? "進制轉換" : "Convert"], ["binary", lang() === "zh" ? "二進位練習" : "Binary drill"], ["hex", lang() === "zh" ? "十六進位練習" : "Hex drill"]];
    return `<div class="pills">${tabs.map(([id, label]) => `<a class="pill ${active === id ? "current" : ""}" href="#/tools/${id}">${esc(label)}</a>`).join("")}</div>`;
  }

  function viewTools(tab) {
    const calc = window.CCNACalc;
    let body = "";
    if (tab === "subnet") {
      body = card(`<h3>${lang() === "zh" ? "IPv4 子網絡計算機" : "IPv4 subnet calculator"}</h3>
        <div class="two"><label>${lang() === "zh" ? "IP 位址" : "IP address"}<input id="sub-ip" value="192.168.10.77"></label>
        <label>${lang() === "zh" ? "前綴" : "Prefix"}<input id="sub-pre" type="number" min="0" max="32" value="26"></label></div>
        <button class="btn-primary" type="button" data-action="calc-subnet" style="margin-top:10px">${lang() === "zh" ? "計算" : "Calculate"}</button>
        <div id="sub-out"></div>`);
    } else if (tab === "vlsm") {
      body = card(`<h3>VLSM</h3>
        <div class="two"><label>${lang() === "zh" ? "網絡" : "Network"}<input id="vlsm-ip" value="192.168.10.0"></label>
        <label>${lang() === "zh" ? "前綴" : "Prefix"}<input id="vlsm-pre" type="number" value="24"></label></div>
        <label style="display:block;margin-top:8px">${lang() === "zh" ? "每個網絡需要的主機數，用逗號分隔。名稱可寫成 員工:50" : "Host counts, separated by commas. You can write Staff:50"}<input id="vlsm-req" value="Staff:50, Guest:20, CCTV:10, WAN:2"></label>
        <button class="btn-primary" type="button" data-action="calc-vlsm" style="margin-top:10px">${lang() === "zh" ? "分配" : "Allocate"}</button>
        <div id="vlsm-out"></div>
        <p class="muted">${lang() === "zh" ? "課堂計法：可用主機 = 2 的主機位次方 − 2。系統會先分配需求最大的網絡。" : "Classroom method: usable hosts = 2^host bits − 2. The largest requirement is allocated first."}</p>`);
    } else if (tab === "convert") {
      body = card(`<h3>${lang() === "zh" ? "十進位、二進位、十六進位" : "Decimal, binary, hexadecimal"}</h3>
        <label>${lang() === "zh" ? "十進位 0–255" : "Decimal 0–255"}<input id="conv-dec" value="192"></label>
        <button class="btn-primary" type="button" data-action="calc-convert" style="margin-top:10px">${lang() === "zh" ? "轉換" : "Convert"}</button>
        <div id="conv-out"></div>`);
    } else if (tab === "binary" || tab === "hex") {
      body = card(`<h3>${tab === "binary" ? (lang() === "zh" ? "二進位練習" : "Binary drill") : (lang() === "zh" ? "十六進位練習" : "Hex drill")}</h3>
        <p id="drill-q"></p><input id="drill-a" autocomplete="off">
        <div class="row" style="margin-top:10px"><button class="btn-primary" type="button" data-action="drill-check" data-kind="${tab}">${esc(ui("check"))}</button>
        <button class="btn-ghost" type="button" data-action="drill-next" data-kind="${tab}">${lang() === "zh" ? "下一題" : "Next"}</button></div>
        <p id="drill-msg"></p>`);
    }
    return `<h1>${esc(ui("tools"))}</h1>${toolTabs(tab)}${body}`;
  }

  function viewRef() {
    const glossary = REF.glossary.map((g) => `<tr><td>${esc(g.en)}</td><td>${esc(g.zh)}</td><td>${esc(t(g.def))}</td></tr>`).join("");
    const ports = REF.ports.map((p) => `<tr><td>${esc(String(p.port))}</td><td>${esc(p.proto)}</td><td>${esc(p.name)}</td><td>${esc(t(p.use))}</td></tr>`).join("");
    const cmds = REF.commands.map((c) => `<tr><td><code>${esc(c.cmd)}</code></td><td>${esc(t(c.use))}</td></tr>`).join("");
    const formulas = REF.formulas.map((f) => `<h3>${esc(t(f.title))}</h3><p>${esc(t(f.text))}</p>`).join("");
    return `<h1>${esc(ui("ref"))}</h1>
      ${card(`<h3>${lang() === "zh" ? "公式" : "Formulas"}</h3>${formulas}`)}
      ${card(`<h3>${lang() === "zh" ? "連接埠" : "Ports"}</h3><div class="table-wrap"><table><thead><tr><th>Port</th><th></th><th></th><th>${lang() === "zh" ? "用途" : "Use"}</th></tr></thead><tbody>${ports}</tbody></table></div>`)}
      ${card(`<h3>${lang() === "zh" ? "指令" : "Commands"}</h3><div class="table-wrap"><table><tbody>${cmds}</tbody></table></div>`)}
      ${card(`<h3>${lang() === "zh" ? "名詞" : "Glossary"}</h3><div class="table-wrap"><table><thead><tr><th>EN</th><th>中文</th><th>${lang() === "zh" ? "意思" : "Meaning"}</th></tr></thead><tbody>${glossary}</tbody></table></div>`)}`;
  }

  function viewWrong() {
    const ids = Object.keys(state.wrong || {});
    if (!ids.length) return `<h1>${esc(ui("wrong"))}</h1><p>${esc(ui("emptyWrong"))}</p>`;
    const questions = ids.map((id) => QINDEX.get(id)).filter(Boolean);
    ensureQuiz("wrong:" + ids.join(","), questions, "practice");
    return `<h1>${esc(ui("wrong"))}</h1>${questions.map((q) => questionCard(q, quizSession, false)).join("")}`;
  }

  function viewSearch(q) {
    const query = (q || "").trim().toLowerCase();
    if (!query) return `<h1>${esc(ui("searchPh"))}</h1>`;
    const hits = [];
    MODULES.forEach((m) => (m.sections || []).forEach((s) => {
      const bag = [t(s.title), t(s.objective), t(m.title)].join(" ").toLowerCase();
      const blockText = (s.blocks || []).map((b) => [t(b), t(b.title), (b.items || []).map(t).join(" "), b.text || ""].join(" ")).join(" ").toLowerCase();
      const lecture = (window.CCNA_LECTURE || {})[s.id];
      const lectureText = lecture ? [...(lecture.en || []), ...(lecture.zh || []), ...(lecture.yue || [])].join(" ") : "";
      const slideText = ((window.CCNA_SLIDES || {})[s.id] || []).map((slide) => [slide.en, slide.zh, slide.yue].filter(Boolean).map((c) => [c.title, c.body, c.example, c.trap].join(" ")).join(" ")).join(" ");
      const teachText = ((window.CCNA_TEACH || {})[s.id] || []).map((step) => [t(step.title), t(step.body)].join(" ")).join(" ");
      const teachBag = (lectureText + " " + slideText + " " + teachText).toLowerCase();
      if ((bag + blockText + teachBag).includes(query)) hits.push(s);
    }));
    const list = hits.slice(0, 40).map((s) => `<a class="mod" href="#/s/${s.id}"><strong>${esc(t(s.title))}</strong><p class="muted">${esc(t(s.objective))}</p></a>`).join("");
    return `<h1>${esc(query)}</h1><p class="muted">${hits.length}</p><div class="modules">${list || `<p>${esc(ui("noResult"))}</p>`}</div>`;
  }

  function closeZoom() {
    const box = document.getElementById("lightbox");
    const body = document.getElementById("lightbox-body");
    if (body) body.innerHTML = "";
    if (box) box.hidden = true;
    document.body.classList.remove("lightbox-open");
  }

  function render() {
    closeZoom();
    const zoomClose = document.querySelector(".lightbox-close");
    if (zoomClose) zoomClose.textContent = ui("zoomClose");
    const zoomBack = document.querySelector(".lightbox-backdrop");
    if (zoomBack) zoomBack.setAttribute("aria-label", ui("zoomClose"));
    const route = parseRoute();
    if (lastHash !== location.hash) {
      lastHash = location.hash;
      window.scrollTo(0, 0);
    }
    document.body.classList.remove("fz-sm", "fz-md", "fz-lg");
    document.body.classList.add(state.font === "sm" ? "fz-sm" : state.font === "lg" ? "fz-lg" : "fz-md");
    document.documentElement.lang = lang() === "en" ? "en" : "zh-HK";
    document.title = lang() === "en" ? "CCNA Introduction to Networks Study" : lang() === "yue" ? "CCNA 網絡入門 廣東話講解" : "CCNA 網絡入門自學教材";
    const brandSmall = document.querySelector(".brand small");
    if (brandSmall) brandSmall.textContent = ui("brandSub");
    const skip = document.querySelector(".skip");
    if (skip) skip.textContent = ui("home");
    const menu = document.querySelector("[data-action='menu']");
    if (menu) menu.setAttribute("aria-label", ui("menu"));
    document.querySelectorAll("[data-action='lang']").forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang())));
    renderSidebar();
    const view = document.getElementById("view");
    let html = "";
    if (route.name === "home") html = viewHome();
    else if (route.name === "module") html = viewModule(route.id);
    else if (route.name === "section") html = viewSection(route.id);
    else if (route.name === "practice") html = viewPractice(route.id);
    else if (route.name === "drill") html = viewDrill(route.id);
    else if (route.name === "exam") html = viewExam(route.id);
    else if (route.name === "tools") html = viewTools(route.tab);
    else if (route.name === "ref") html = viewRef();
    else if (route.name === "wrong") html = viewWrong();
    else if (route.name === "search") html = viewSearch(route.q);
    view.innerHTML = `<div class="wrap">${html}</div>`;
    const search = document.getElementById("search-input");
    if (search) {
      search.placeholder = ui("searchPh");
      search.setAttribute("aria-label", ui("searchPh"));
      if (document.activeElement !== search && route.name === "search") search.value = route.q || "";
    }
    setupTimer(route);
    if (route.name === "tools" && (route.tab === "binary" || route.tab === "hex")) prepDrill(route.tab, false);
  }

  function setupTimer(route) {
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
    if (route.name !== "exam" || !quizSession || !quizSession.started || quizSession.submitted) return;
    const exam = EXAMS.find((e) => quizSession.key === "e:" + e.id);
    if (!exam) return;
    if (!quizSession.endsAt) quizSession.endsAt = Date.now() + (exam.minutes || 20) * 60000;
    const tick = () => {
      const el = document.getElementById("timer");
      if (!el) return;
      const left = Math.max(0, quizSession.endsAt - Date.now());
      const m = Math.floor(left / 60000);
      const s = Math.floor((left % 60000) / 1000);
      el.textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
      if (left <= 0) submitExam();
    };
    tick();
    timerHandle = setInterval(tick, 500);
  }

  function submitExam() {
    if (!quizSession) return;
    quizSession.submitted = true;
    quizSession.order.forEach((item) => { quizSession.revealed[item.id] = true; });
    render();
  }

  let drillQ = null;
  function prepDrill(kind, force) {
    if (drillQ && !force && drillQ.kind === kind) {
      const el = document.getElementById("drill-q");
      if (el) el.textContent = drillQ.prompt;
      return;
    }
    const calc = window.CCNACalc;
    const n = Math.floor(Math.random() * 256);
    if (kind === "binary") drillQ = { kind, n, answer: calc.decToBin8(n), prompt: (lang() === "zh" ? "把 " : "Write ") + n + (lang() === "zh" ? " 寫成 8 位二進位" : " as 8-bit binary") };
    else drillQ = { kind, n, answer: calc.decToHex(n, 2), prompt: (lang() === "zh" ? "把 " : "Write ") + n + (lang() === "zh" ? " 寫成兩位十六進位" : " as two hex digits") };
    const el = document.getElementById("drill-q");
    if (el) el.textContent = drillQ.prompt;
    const msg = document.getElementById("drill-msg");
    if (msg) msg.textContent = "";
  }

  function onClick(e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === "menu") document.getElementById("sidebar").classList.toggle("open");
    if (action === "lang") { state.lang = btn.dataset.lang; save(); render(); }
    if (action === "font") {
      state.font = btn.dataset.size === "sm" ? "sm" : "lg";
      if (btn.dataset.size === "lg" && state.font === "lg" && document.body.classList.contains("fz-lg")) state.font = "md";
      save(); render();
    }
    if (action === "print") window.print();
    if (action === "zoom") {
      const svg = btn.querySelector("svg");
      const box = document.getElementById("lightbox");
      const body = document.getElementById("lightbox-body");
      if (!svg || !box || !body) return;
      body.innerHTML = svg.outerHTML;
      box.hidden = false;
      document.body.classList.add("lightbox-open");
    }
    if (action === "zoom-close") closeZoom();
    if (action === "slide") {
      const id = btn.dataset.id;
      const slides = (window.CCNA_SLIDES || {})[id] || [];
      const next = (slidePos[id] || 0) + Number(btn.dataset.dir || 0);
      slidePos[id] = Math.max(0, Math.min(next, Math.max(0, slides.length - 1)));
      slideOpen[id] = false;
      render();
      const deck = document.querySelector(".deck");
      if (deck) deck.scrollIntoView({ block: "start" });
    }
    if (action === "slide-all") {
      const id = btn.dataset.id;
      slideOpen[id] = !slideOpen[id];
      render();
    }
    if (action === "done") {
      const id = btn.dataset.id;
      state.done[id] = !state.done[id];
      if (!state.done[id]) delete state.done[id];
      save(); render();
    }
    if (action === "reset") {
      if (confirm(lang() === "zh" ? "清除這部電腦上的閱讀和練習紀錄？" : "Clear reading and practice records on this computer?")) {
        localStorage.removeItem(KEY);
        location.reload();
      }
    }
    if (action === "copy") {
      const text = cliMap[btn.dataset.copy] || "";
      navigator.clipboard?.writeText(text);
      btn.textContent = ui("copied");
    }
    if (action === "reveal") {
      quizSession.revealed[btn.dataset.id] = true;
      render();
    }
    if (action === "reveal-all") {
      quizSession.order.forEach((item) => { quizSession.revealed[item.id] = true; });
      render();
    }
    if (action === "start-exam") { quizSession.started = true; quizSession.endsAt = null; render(); }
    if (action === "submit-exam") submitExam();
    if (action === "retry-exam" || action === "redrill") { quizSession = null; render(); }
    if (action === "calc-subnet") showSubnet();
    if (action === "calc-vlsm") showVlsm();
    if (action === "calc-convert") showConvert();
    if (action === "drill-check") checkDrill();
    if (action === "drill-next") prepDrill(btn.dataset.kind, true);
    if (btn.tagName === "A") document.getElementById("sidebar").classList.remove("open");
  }

  function onChange(e) {
    const el = e.target;
    if (el.dataset.action === "plan") { state.plan[el.dataset.id] = el.checked; save(); }
    if (el.dataset.action === "outcome") { state.outcomes[el.dataset.id] = el.checked; save(); }
    if (el.dataset.action === "lab") { state.labs[el.dataset.id] = el.checked; save(); }
    if (el.name && el.name.startsWith("mc-") && quizSession) quizSession.answers[el.dataset.qid] = el.value;
    if (el.dataset.self && quizSession) {
      const arr = quizSession.self[el.dataset.self] || [];
      arr[Number(el.dataset.index)] = el.checked;
      quizSession.self[el.dataset.self] = arr;
    }
  }
  function onInput(e) {
    const el = e.target;
    if (el.dataset.answer && quizSession) quizSession.answers[el.dataset.answer] = el.value;
  }

  function showSubnet() {
    const calc = window.CCNACalc;
    const info = calc.subnet(document.getElementById("sub-ip").value, document.getElementById("sub-pre").value);
    const out = document.getElementById("sub-out");
    if (!info.valid) { out.innerHTML = `<p class="why bad">${lang() === "zh" ? "IP 或前綴不正確。" : "Check the IP address and prefix."}</p>`; return; }
    const rows = [
      [lang() === "zh" ? "遮罩" : "Mask", info.mask],
      [lang() === "zh" ? "網絡位址" : "Network", info.network],
      [lang() === "zh" ? "第一個可用" : "First host", info.first],
      [lang() === "zh" ? "最後一個可用" : "Last host", info.last],
      [lang() === "zh" ? "廣播" : "Broadcast", info.broadcast],
      [lang() === "zh" ? "可用主機" : "Usable hosts", String(info.usable)]
    ];
    const step = info.steps.rem === 0
      ? (lang() === "zh" ? "前綴對齊整個位元組，網絡位址就是填滿的那些位元組，其餘為 0。" : "The prefix fills whole octets. Those octets stay; the rest are 0.")
      : (lang() === "zh"
        ? `有趣的是第 ${info.steps.idx + 1} 個位元組。遮罩值 ${info.steps.maskValue}，區段大小 ${info.steps.block}。`
        : `The interesting octet is octet ${info.steps.idx + 1}. Mask value ${info.steps.maskValue}, block size ${info.steps.block}.`);
    out.innerHTML = `<div class="table-wrap"><table><tbody>${rows.map((r) => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></div>
      <p>${esc(step)}</p>
      <pre class="cli">IP      ${info.binary.ip}\nMask    ${info.binary.mask}\nNetwork ${info.binary.network}</pre>
      <p class="muted">${lang() === "zh" ? "把 IP 與遮罩做 AND，就得到網絡位址。Wildcard mask（進階，ACL 才常用）是 " + info.wildcard + "。" : "AND the IP with the mask to get the network. The wildcard mask, used later for ACLs, is " + info.wildcard + "."}</p>`;
  }

  function showVlsm() {
    const calc = window.CCNACalc;
    const req = document.getElementById("vlsm-req").value.split(",").map((s) => s.trim()).filter(Boolean).map((part) => {
      const bits = part.split(":");
      if (bits.length === 2) return { name: bits[0].trim(), hosts: Number(bits[1]) };
      return { name: part, hosts: Number(part) };
    });
    const result = calc.vlsmAllocate(document.getElementById("vlsm-ip").value, document.getElementById("vlsm-pre").value, req);
    const out = document.getElementById("vlsm-out");
    if (!result.ok) { out.innerHTML = `<p class="why bad">${esc(result.error)} ${esc(result.name || "")}</p>`; return; }
    out.innerHTML = `<div class="table-wrap"><table><thead><tr><th>${lang() === "zh" ? "名稱" : "Name"}</th><th>${lang() === "zh" ? "需要" : "Need"}</th><th>${lang() === "zh" ? "網絡" : "Network"}</th><th>${lang() === "zh" ? "遮罩" : "Mask"}</th><th>${lang() === "zh" ? "可用範圍" : "Usable"}</th><th>${lang() === "zh" ? "廣播" : "Broadcast"}</th></tr></thead><tbody>
      ${result.items.map((it) => `<tr><td>${esc(it.name)}</td><td>${it.requested}</td><td>${it.network}/${it.prefix}</td><td>${it.mask}</td><td>${it.first} – ${it.last}</td><td>${it.broadcast}</td></tr>`).join("")}
    </tbody></table></div>`;
  }

  function showConvert() {
    const calc = window.CCNACalc;
    const n = Number(document.getElementById("conv-dec").value);
    const bin = calc.decToBin8(n);
    const out = document.getElementById("conv-out");
    if (bin == null) { out.innerHTML = `<p class="why bad">0–255</p>`; return; }
    const weights = [128, 64, 32, 16, 8, 4, 2, 1];
    const bits = bin.split("");
    out.innerHTML = `<p><strong>${bin}</strong> · 0x${calc.decToHex(n, 2)} · ${n}</p>
      <div class="table-wrap"><table><tr>${weights.map((w) => `<th>${w}</th>`).join("")}</tr><tr>${bits.map((b) => `<td>${b}</td>`).join("")}</tr></table></div>
      <p class="muted">${weights.filter((_, i) => bits[i] === "1").join(" + ") || "0"} = ${n}</p>`;
  }

  function checkDrill() {
    const input = document.getElementById("drill-a").value.trim().toUpperCase().replace(/\s+/g, "");
    const want = String(drillQ.answer).toUpperCase();
    const msg = document.getElementById("drill-msg");
    msg.textContent = input === want
      ? (lang() === "zh" ? "正確。" : "Correct.")
      : (lang() === "zh" ? "未對。答案是 " : "The answer is ") + drillQ.answer;
  }

  function boot() {
    bootData();
    document.getElementById("app").innerHTML = shell();
    const app = document.getElementById("app");
    app.addEventListener("click", onClick);
    app.addEventListener("change", onChange);
    app.addEventListener("input", onInput);
    document.getElementById("search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = document.getElementById("search-input").value.trim();
      location.hash = "#/search/" + encodeURIComponent(q);
    });
    window.addEventListener("hashchange", render);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeZoom(); return; }
      const zoomOpen = document.getElementById("lightbox") && !document.getElementById("lightbox").hidden;
      if (zoomOpen) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const route = parseRoute();
      if (route.name !== "section") return;
      const slides = (window.CCNA_SLIDES || {})[route.id];
      if (!slides || !slides.length || slideOpen[route.id]) return;
      const dir = e.key === "ArrowRight" ? 1 : -1;
      const next = (slidePos[route.id] || 0) + dir;
      if (next < 0 || next >= slides.length) return;
      slidePos[route.id] = next;
      e.preventDefault();
      render();
    });
    render();
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
