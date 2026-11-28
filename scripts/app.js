import { CCST_DOMAINS, CCST_QUESTIONS } from '../data/ccst-questions.js';
import { PRIMER_MODULES } from '../data/primer.js';
import { PRIMER_MEDIA } from '../data/primer-media.js';

const STORAGE_KEY = 'ccst_workbench_v1';
const PRIMER_STORAGE_KEY = 'ccst_primer_v1';
const PRACTICE_MAX_QUESTIONS = 40;
const CCST_EXAM_LENGTH = 45;
const CCST_EXAM_MINUTES = 50;
const CCST_PASS_BENCHMARK = 70;

const CCST_RESOURCES = [
  {
    title: 'Cisco CCST Networking (100-150) Exam Topics',
    tag: 'Official Blueprint',
    url: 'https://learningnetwork.cisco.com/s/ccst-networking-exam-topics',
    desc: 'The official Cisco 100-150 blueprint covering all six domains (Standards, Addressing, Endpoints & Media, Infrastructure, Diagnosing Problems, Security).'
  },
  {
    title: 'Cisco Skills for All — Networking Basics & Technician Path',
    tag: 'Free Official Course',
    url: 'https://www.netacad.com/career-paths/network-technician',
    desc: 'Cisco’s free official self-paced Network Technician career path aligned directly to CCST Networking (100-150).'
  },
  {
    title: 'Cisco Packet Tracer',
    tag: 'Network Simulator',
    url: 'https://www.netacad.com/cisco-packet-tracer',
    desc: 'Practice cabling switches and routers, running basic Cisco IOS show commands, and testing small-office topologies.'
  },
  {
    title: 'Wireshark Packet Analyzer',
    tag: 'Packet Capture',
    url: 'https://www.wireshark.org/',
    desc: 'Capture live traffic and practice opening and saving .pcap / .pcapng files for Objective 5.2.'
  },
  {
    title: 'CCNA 200-301 Revision Workbench (Companion Repo)',
    tag: 'Next Certification',
    url: 'https://github.com/silatanui/CCNA',
    desc: 'Ready for the associate level? Continue with the companion CCNA 200-301 workbench featuring 120 questions, 20 Packet Tracer CLI labs, and CLI flashcards.'
  }
];

function loadProgress() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (parsed && typeof parsed === 'object') {
      return {
        answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
        lastExam: parsed.lastExam || null,
        subnetStreak: Number(parsed.subnetStreak) || 0,
        subnetBest: Number(parsed.subnetBest) || 0,
        subnetSolved: Number(parsed.subnetSolved) || 0
      };
    }
  } catch {
    /* ignore corrupt storage */
  }
  return { answers: {}, lastExam: null, subnetStreak: 0, subnetBest: 0, subnetSolved: 0 };
}

function loadPrimerProgress() {
  try {
    const parsed = JSON.parse(localStorage.getItem(PRIMER_STORAGE_KEY) || 'null');
    if (parsed && parsed.answers && typeof parsed.answers === 'object') return parsed;
  } catch {
    /* ignore */
  }
  return { answers: {} };
}

let progress = loadProgress();
let primerProgress = loadPrimerProgress();

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    /* storage unavailable */
  }
}

function savePrimerProgress() {
  try {
    localStorage.setItem(PRIMER_STORAGE_KEY, JSON.stringify(primerProgress));
  } catch {
    /* storage unavailable */
  }
}

const ccstDomainMap = Object.fromEntries(CCST_DOMAINS.map((d) => [d.id, d]));

const appState = {
  view: 'ccst', // 'ccst' | 'primer' | 'exam' | 'subnet' | 'resources'
  ccst: {
    status: 'topics', // 'topics' | 'running' | 'report'
    domain: 'all',
    limit: 20,
    title: '',
    questions: [],
    index: 0,
    responses: {},
    lastReport: null
  },
  exam: {
    status: 'idle', // 'idle' | 'running' | 'report'
    questions: [],
    index: 0,
    responses: {},
    flagged: new Set(),
    startedAt: 0,
    endsAt: 0,
    secondsLeft: 0,
    durationSeconds: 0,
    timerId: null,
    lastReport: null
  },
  primer: {
    moduleId: null,
    mode: 'lessons',
    quizIndex: 0,
    draft: {},
    showResults: false
  },
  subnet: {
    level: 'basic',
    current: null,
    checked: false,
    lastCorrect: false,
    userInput: ''
  }
};

/* ---------- Utilities ---------- */
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatClock(totalSeconds) {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatLevel(lvl) {
  if (lvl === 'basic') return 'Basic';
  if (lvl === 'intermediate') return 'Intermediate';
  if (lvl === 'advanced') return 'Advanced';
  return lvl;
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

/* ---------- URL State & Navigation ---------- */
function syncUrlState() {
  const params = new URLSearchParams();
  params.set('view', appState.view);
  if (appState.view === 'primer' && appState.primer.moduleId) {
    params.set('module', appState.primer.moduleId);
    if (appState.primer.mode === 'quiz') params.set('mode', 'quiz');
  }
  window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`);
}

function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  const view = params.get('view');
  const validViews = ['ccst', 'primer', 'exam', 'subnet', 'resources'];
  if (view && validViews.includes(view)) {
    appState.view = view;
  }
  const moduleParam = params.get('module');
  if (moduleParam && PRIMER_MODULES.some((m) => m.id === moduleParam)) {
    appState.primer.moduleId = moduleParam;
    if (params.get('mode') === 'quiz') {
      appState.primer.mode = 'quiz';
      const mod = PRIMER_MODULES.find((m) => m.id === moduleParam);
      if (mod && primerStats(mod).done) appState.primer.showResults = true;
    }
  }
}

function setSidebarOpen(open) {
  document.body.classList.toggle('sidebar-open', open);
  const btn = document.getElementById('sidebar-toggle');
  const scrim = document.getElementById('sidebar-scrim');
  if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (scrim) scrim.hidden = !open;
}

function switchView(viewId) {
  appState.view = viewId;
  setSidebarOpen(false);
  document.querySelectorAll('.nav-tab').forEach((tab) => {
    const active = tab.dataset.view === viewId;
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.querySelectorAll('.view-panel').forEach((panel) => {
    panel.hidden = panel.id !== `view-${viewId}`;
  });

  const activeTab = document.querySelector(`.nav-tab[data-view="${viewId}"] .nav-tab__label`);
  setText('crumb-current', activeTab ? activeTab.textContent.trim() : 'CCST topics');

  syncUrlState();
  updateTopbarMetrics();

  if (viewId === 'ccst') renderCcst();
  if (viewId === 'primer') renderPrimer();
  if (viewId === 'exam') renderExam();
  if (viewId === 'subnet') renderSubnetLab();
  if (viewId === 'resources') renderResources();
}

function updateTopbarMetrics() {
  const entries = Object.values(progress.answers);
  const answered = entries.length;
  const correct = entries.filter((e) => e.correct).length;
  const missed = answered - correct;
  const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
  const total = CCST_QUESTIONS.length;

  setText('topbar-accuracy', `${accuracy}%`);
  setText('nav-accuracy', `${accuracy}%`);
  setText('nav-missed-count', String(missed));
  setText('side-mastered', `${correct}/${total}`);
  setText('side-missed', String(missed));
  setText('side-subnet-best', String(progress.subnetBest));
  setText('nav-count-ccst', String(total));
  setText('nav-count-primer', String(PRIMER_MODULES.length));

  const okBar = document.getElementById('side-meter-ok');
  const badBar = document.getElementById('side-meter-bad');
  const meter = document.getElementById('side-meter');
  if (okBar && badBar && total > 0) {
    okBar.style.width = `${(correct / total) * 100}%`;
    badBar.style.width = `${(missed / total) * 100}%`;
  }
  if (meter) meter.setAttribute('aria-label', `${correct} correct, ${missed} missed out of ${total}`);

  const missedBtn = document.getElementById('btn-nav-missed');
  if (missedBtn) missedBtn.disabled = missed === 0;
}

/* =========================================================
 * VIEW 1: CCST TOPICS & MIXED DRILLS
 * ========================================================= */
function startCcstSession({ domain = 'all', limit = PRACTICE_MAX_QUESTIONS, shuffle = false, title = '', customQuestions = null } = {}) {
  const cap = Math.min(limit, PRACTICE_MAX_QUESTIONS);
  let pool = customQuestions
    ? [...customQuestions]
    : CCST_QUESTIONS.filter((q) => (domain === 'all' ? true : q.domain === domain));
  if (shuffle) pool = shuffleArray(pool);
  const questions = pool.slice(0, cap);

  const dom = ccstDomainMap[domain];
  appState.ccst.domain = domain;
  appState.ccst.limit = cap;
  appState.ccst.title = title || (dom ? `${dom.code} ${dom.name}` : `CCST 100-150 mixed (${questions.length})`);
  appState.ccst.questions = questions;
  appState.ccst.index = 0;
  appState.ccst.responses = {};
  appState.ccst.lastReport = null;
  appState.ccst.status = 'running';
}

function finishCcstQuiz() {
  const qs = appState.ccst.questions;
  const answeredCount = qs.filter((q) => appState.ccst.responses[q.id] !== undefined).length;
  if (answeredCount < qs.length) {
    const ok = window.confirm(`You have answered ${answeredCount} of ${qs.length} questions. Finish and see results now?`);
    if (!ok) return;
  }

  let correct = 0;
  const items = qs.map((q) => {
    const picked = appState.ccst.responses[q.id];
    const ok = picked !== undefined && picked === q.answer;
    if (ok) correct += 1;
    if (picked !== undefined) {
      progress.answers[q.id] = { picked, correct: ok };
    }
    return { q, picked, ok };
  });

  saveProgress();
  appState.ccst.lastReport = { correct, total: qs.length, items };
  appState.ccst.status = 'report';
  renderCcst();
  window.scrollTo({ top: 0 });
}

function renderCcstTopics(root, headerActions) {
  const totalCorrect = CCST_QUESTIONS.filter((q) => progress.answers[q.id]?.correct).length;
  headerActions.innerHTML = `
    <span class="num-mono">${totalCorrect}/${CCST_QUESTIONS.length} mastered</span>
    <a class="key key--quiet" href="https://learningnetwork.cisco.com/s/ccst-networking-exam-topics" target="_blank" rel="noopener noreferrer" style="text-decoration: none;">Official blueprint</a>
  `;

  const cards = CCST_DOMAINS.map((dom) => {
    const qs = CCST_QUESTIONS.filter((q) => q.domain === dom.id);
    const mastered = qs.filter((q) => progress.answers[q.id]?.correct).length;
    const attempted = qs.filter((q) => progress.answers[q.id]).length;
    const media = PRIMER_MEDIA[dom.media];
    let status = '<span class="status-text status-text--muted">Not started</span>';
    if (attempted > 0) {
      const pct = Math.round((mastered / qs.length) * 100);
      status = mastered === qs.length
        ? `<span class="status-text status-text--pass">${mastered}/${qs.length} mastered</span>`
        : `<span class="status-text status-text--warn">${mastered}/${qs.length} mastered (${pct}%)</span>`;
    }
    return `
      <article class="cut practice-topic-card">
        <div class="practice-topic-card__cover">
          ${media ? `<img src="${escapeHtml(media.src)}" alt="${escapeHtml(dom.name)}" loading="lazy" />` : ''}
        </div>
        <div class="practice-topic-card__body">
          <div class="practice-topic-card__meta num-mono">Domain ${escapeHtml(dom.code)} · ${qs.length} questions</div>
          <h2 class="practice-topic-card__title">${escapeHtml(dom.name)}</h2>
          <p class="practice-topic-card__desc">${escapeHtml(dom.summary)}</p>
          <div class="practice-topic-card__foot">
            ${status}
            <button type="button" class="key key--primary" data-ccst-topic="${dom.id}">Start quiz</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  const missedQs = CCST_QUESTIONS.filter((q) => progress.answers[q.id] && !progress.answers[q.id].correct);
  const lastExam = progress.lastExam;

  root.innerHTML = `
    <div class="cut practice-mixed">
      <div class="practice-mixed__section">
        <div>
          <h2 class="section-block__title">Full CCST exam simulation</h2>
          <p class="view-header__desc">${CCST_EXAM_LENGTH} questions in ${CCST_EXAM_MINUTES} minutes, balanced across all 6 domains. Answers and explanations stay hidden until you submit, as on the real exam.</p>
          ${lastExam ? `<p class="view-header__desc num-mono">Last exam: ${lastExam.correct}/${lastExam.total} (${lastExam.pct}%)</p>` : ''}
        </div>
        <div class="practice-mixed__actions">
          <button type="button" class="key key--primary" id="btn-ccst-exam-start">Start ${CCST_EXAM_LENGTH}-question exam</button>
        </div>
      </div>
    </div>

    <div class="practice-topic-grid">${cards}</div>

    <div class="cut practice-mixed">
      <div class="practice-mixed__section">
        <div>
          <h2 class="section-block__title">Mixed CCST Networking (100-150) drill</h2>
          <p class="view-header__desc">Practice across all 6 official CCST domains in one session (max ${PRACTICE_MAX_QUESTIONS} questions).</p>
        </div>
        <div class="practice-mixed__actions">
          <button type="button" class="key key--quiet" data-ccst-mixed="20">20 questions</button>
          <button type="button" class="key key--quiet" data-ccst-mixed="30">30 questions</button>
          <button type="button" class="key key--primary" data-ccst-mixed="40">40 questions (max)</button>
        </div>
      </div>

      <div class="practice-mixed__section practice-mixed__queues">
        <span class="practice-mixed__label">Targeted review:</span>
        <div class="practice-mixed__actions">
          <button type="button" class="key key--quiet" id="btn-ccst-missed" ${missedQs.length === 0 ? 'disabled' : ''}>Missed (${Math.min(missedQs.length, PRACTICE_MAX_QUESTIONS)})</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-ccst-exam-start')?.addEventListener('click', () => {
    startExam(CCST_EXAM_LENGTH, CCST_EXAM_MINUTES);
  });

  root.querySelectorAll('[data-ccst-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      startCcstSession({ domain: btn.dataset.ccstTopic, limit: PRACTICE_MAX_QUESTIONS, shuffle: false });
      renderCcst();
      window.scrollTo({ top: 0 });
    });
  });

  root.querySelectorAll('[data-ccst-mixed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      startCcstSession({ domain: 'all', limit: Number(btn.dataset.ccstMixed), shuffle: true });
      renderCcst();
      window.scrollTo({ top: 0 });
    });
  });

  document.getElementById('btn-ccst-missed')?.addEventListener('click', () => {
    if (missedQs.length === 0) return;
    startCcstSession({
      domain: 'all',
      limit: PRACTICE_MAX_QUESTIONS,
      shuffle: true,
      title: 'CCST 100-150 — missed questions',
      customQuestions: missedQs
    });
    renderCcst();
    window.scrollTo({ top: 0 });
  });
}

function renderCcstRunning(root, headerActions) {
  const list = appState.ccst.questions;
  if (list.length === 0) {
    appState.ccst.status = 'topics';
    renderCcstTopics(root, headerActions);
    return;
  }

  if (appState.ccst.index >= list.length) appState.ccst.index = 0;
  const q = list[appState.ccst.index];
  const picked = appState.ccst.responses[q.id];
  const dom = ccstDomainMap[q.domain];
  const answeredCount = list.filter((item) => appState.ccst.responses[item.id] !== undefined).length;
  const isLast = appState.ccst.index === list.length - 1;

  headerActions.innerHTML = `
    <button type="button" class="key key--quiet" id="btn-ccst-topics">All CCST topics</button>
    <button type="button" class="key key--primary" id="btn-ccst-finish">Finish quiz (${answeredCount}/${list.length})</button>
  `;
  document.getElementById('btn-ccst-topics')?.addEventListener('click', () => {
    if (answeredCount > 0 && !window.confirm('Leave this CCST quiz in progress and return to topics?')) return;
    appState.ccst.status = 'topics';
    renderCcst();
  });
  document.getElementById('btn-ccst-finish')?.addEventListener('click', finishCcstQuiz);

  const cliHtml = q.cli
    ? `<div class="graphite-cli"><div class="graphite-cli__head"><span>Cisco IOS output</span><span class="num-mono">${escapeHtml(q.id)}</span></div><pre class="graphite-cli__body">${escapeHtml(q.cli)}</pre></div>`
    : '';

  const optionsHtml = q.options
    .map((opt, i) => {
      const isSel = picked === i;
      return `
        <button type="button" class="option-btn ${isSel ? 'is-selected' : ''}" data-ccst-opt="${i}" aria-pressed="${isSel ? 'true' : 'false'}">
          <span class="option-btn__key">${i + 1}</span>
          <span class="option-btn__text">${escapeHtml(opt)}</span>
          <span class="option-btn__state">${isSel ? 'Selected' : ''}</span>
        </button>
      `;
    })
    .join('');

  root.innerHTML = `
    <div class="quiz-layout">
      <div class="cut quiz-stage">
        <div class="quiz-meta">
          <div class="quiz-meta__tags">
            <span>CCST 100-150</span>
            <span class="meta-sep">/</span>
            <span>${escapeHtml(dom ? `${dom.code} ${dom.name}` : '')}</span>
            <span class="meta-sep">/</span>
            <span>Objective ${escapeHtml(q.objective)}</span>
          </div>
          <div class="quiz-id">Question ${appState.ccst.index + 1} of ${list.length} (${escapeHtml(q.id)})</div>
        </div>

        <h2 class="quiz-prompt">${escapeHtml(q.prompt)}</h2>
        ${cliHtml}

        <div class="options-list" role="group" aria-label="Answer choices">
          ${optionsHtml}
        </div>

        <div class="quiz-controls">
          <div class="quiz-controls__left">
            <button type="button" class="key key--quiet" id="btn-ccst-prev" ${appState.ccst.index === 0 ? 'disabled' : ''}>Previous</button>
          </div>
          <div class="quiz-controls__right">
            ${
              isLast
                ? `<button type="button" class="key key--primary" id="btn-ccst-submit">Finish &amp; see results <span class="kbd-hint">Enter</span></button>`
                : `<button type="button" class="key key--primary" id="btn-ccst-next">Next question <span class="kbd-hint">Enter</span></button>`
            }
          </div>
        </div>
      </div>

      <aside class="cut quiz-rail" aria-label="Question navigator">
        <h2 class="quiz-rail__title">${escapeHtml(appState.ccst.title)}</h2>
        <p class="quiz-rail__meta">${answeredCount} of ${list.length} answered · results shown at the end</p>
        <div class="q-grid">
          ${list
            .map((item, idx) => {
              const hasAns = appState.ccst.responses[item.id] !== undefined;
              let cls = 'q-cell';
              if (idx === appState.ccst.index) cls += ' is-current';
              else if (hasAns) cls += ' is-answered';
              return `<button type="button" class="${cls}" data-ccst-nav="${idx}" aria-label="Go to question ${idx + 1}">${idx + 1}</button>`;
            })
            .join('')}
        </div>
        <div class="rail-legend">
          <span>Keys 1 to 4 select options</span>
          <span>Enter advances to next</span>
        </div>
      </aside>
    </div>
  `;

  root.querySelectorAll('[data-ccst-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.ccst.responses[q.id] = Number(btn.dataset.ccstOpt);
      renderCcst();
    });
  });
  document.getElementById('btn-ccst-prev')?.addEventListener('click', () => {
    if (appState.ccst.index > 0) {
      appState.ccst.index -= 1;
      renderCcst();
    }
  });
  document.getElementById('btn-ccst-next')?.addEventListener('click', () => {
    if (appState.ccst.index < list.length - 1) {
      appState.ccst.index += 1;
      renderCcst();
    }
  });
  document.getElementById('btn-ccst-submit')?.addEventListener('click', finishCcstQuiz);
  root.querySelectorAll('[data-ccst-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.ccst.index = Number(btn.dataset.ccstNav);
      renderCcst();
    });
  });
}

function renderCcstReport(root, headerActions) {
  const report = appState.ccst.lastReport;
  if (!report) {
    appState.ccst.status = 'topics';
    renderCcstTopics(root, headerActions);
    return;
  }

  const pct = report.total > 0 ? Math.round((report.correct / report.total) * 100) : 0;
  const passed = pct >= 80;
  const missedQs = report.items.filter((it) => !it.ok).map((it) => it.q);

  headerActions.innerHTML = '<button type="button" class="key key--quiet" id="btn-ccst-topics">All CCST topics</button>';
  document.getElementById('btn-ccst-topics')?.addEventListener('click', () => {
    appState.ccst.status = 'topics';
    renderCcst();
  });

  const reviewHtml = report.items
    .map((it, idx) => {
      const { q, picked, ok } = it;
      const yourText = picked !== undefined ? q.options[picked] : 'Unanswered';
      const rightText = q.options[q.answer];
      const cliHtml = q.cli
        ? `<div class="graphite-cli" style="margin: var(--space-xs) 0;"><pre class="graphite-cli__body">${escapeHtml(q.cli)}</pre></div>`
        : '';
      return `
        <div class="explanation-box primer-review-item ${ok ? 'explanation-box--pass' : 'explanation-box--fail'}">
          <div class="explanation-box__head">Q${idx + 1} (${escapeHtml(q.id)} · Obj ${escapeHtml(q.objective)}) — ${ok ? 'Correct' : 'Incorrect'}</div>
          <p class="explanation-box__body"><strong>${escapeHtml(q.prompt)}</strong></p>
          ${cliHtml}
          <p class="explanation-box__body primer-review__ans">Your answer: ${escapeHtml(yourText)}</p>
          ${!ok ? `<p class="explanation-box__body">Correct answer: <strong>${escapeHtml(rightText)}</strong></p>` : ''}
          <p class="explanation-box__body primer-review__exp">${escapeHtml(q.explanation)}</p>
        </div>
      `;
    })
    .join('');

  root.innerHTML = `
    <div class="cut primer-results">
      <div class="primer-results__head">
        <div>
          <div class="primer-card__num num-mono">${escapeHtml(appState.ccst.title)} · quiz complete</div>
          <h2 class="section-block__title">${report.correct} / ${report.total} correct (${pct}%)</h2>
          <p class="view-header__desc">${passed ? 'Solid CCST score on this section. Keep moving through the remaining domains.' : 'Review the explanations below and retry the missed questions.'}</p>
        </div>
        <div class="primer-results__actions">
          <button type="button" class="key key--quiet" id="btn-ccst-retake">Retake quiz</button>
          ${missedQs.length > 0 ? `<button type="button" class="key key--quiet" id="btn-ccst-retry-missed">Retry missed (${missedQs.length})</button>` : ''}
          <button type="button" class="key key--primary" id="btn-ccst-all">All CCST topics</button>
        </div>
      </div>
    </div>

    <h3 class="primer-section-label">Answer review</h3>
    <div class="primer-review-list">${reviewHtml}</div>
  `;

  document.getElementById('btn-ccst-retake')?.addEventListener('click', () => {
    startCcstSession({
      domain: appState.ccst.domain,
      limit: appState.ccst.limit,
      shuffle: true,
      title: appState.ccst.title
    });
    renderCcst();
    window.scrollTo({ top: 0 });
  });
  document.getElementById('btn-ccst-retry-missed')?.addEventListener('click', () => {
    startCcstSession({
      domain: appState.ccst.domain,
      limit: PRACTICE_MAX_QUESTIONS,
      shuffle: false,
      title: `${appState.ccst.title} — missed`,
      customQuestions: missedQs
    });
    renderCcst();
    window.scrollTo({ top: 0 });
  });
  document.getElementById('btn-ccst-all')?.addEventListener('click', () => {
    appState.ccst.status = 'topics';
    renderCcst();
    window.scrollTo({ top: 0 });
  });
}

function renderCcst() {
  updateTopbarMetrics();
  const root = document.getElementById('ccst-root');
  const headerActions = document.getElementById('ccst-header-actions');
  if (!root || !headerActions) return;

  if (appState.ccst.status === 'running') {
    renderCcstRunning(root, headerActions);
  } else if (appState.ccst.status === 'report') {
    renderCcstReport(root, headerActions);
  } else {
    renderCcstTopics(root, headerActions);
  }
}

/* =========================================================
 * VIEW 2: TIMED CCST EXAM SIMULATION
 * ========================================================= */
function resetExam(status = 'idle') {
  if (appState.exam.timerId) window.clearInterval(appState.exam.timerId);
  appState.exam = {
    status,
    questions: [],
    index: 0,
    responses: {},
    flagged: new Set(),
    startedAt: 0,
    endsAt: 0,
    secondsLeft: 0,
    durationSeconds: 0,
    timerId: null,
    lastReport: null
  };
}

function buildCcstExam(count) {
  const base = Math.floor(count / CCST_DOMAINS.length);
  const extra = count - base * CCST_DOMAINS.length;
  const bonus = new Set(shuffleArray(CCST_DOMAINS.map((d) => d.id)).slice(0, extra));
  const picked = [];
  CCST_DOMAINS.forEach((dom) => {
    const quota = base + (bonus.has(dom.id) ? 1 : 0);
    const pool = shuffleArray(CCST_QUESTIONS.filter((q) => q.domain === dom.id));
    picked.push(...pool.slice(0, quota));
  });
  return shuffleArray(picked);
}

function startExam(length = CCST_EXAM_LENGTH, minutes = CCST_EXAM_MINUTES) {
  resetExam('running');
  const ex = appState.exam;
  const now = Date.now();
  const count = Math.min(length, CCST_QUESTIONS.length);
  ex.questions = buildCcstExam(count);
  ex.startedAt = now;
  ex.endsAt = now + minutes * 60 * 1000;
  ex.secondsLeft = minutes * 60;
  ex.durationSeconds = minutes * 60;
  ex.timerId = window.setInterval(tickExam, 1000);
  if (appState.view !== 'exam') {
    switchView('exam');
  } else {
    renderExam();
  }
  window.scrollTo({ top: 0 });
}

function tickExam() {
  const ex = appState.exam;
  if (ex.status !== 'running') {
    if (ex.timerId) window.clearInterval(ex.timerId);
    ex.timerId = null;
    return;
  }
  ex.secondsLeft = Math.max(0, Math.ceil((ex.endsAt - Date.now()) / 1000));
  const clock = document.getElementById('ccst-exam-clock');
  if (clock) {
    clock.textContent = formatClock(ex.secondsLeft);
    clock.classList.toggle('exam-timer--warn', ex.secondsLeft <= 300);
  }
  if (ex.secondsLeft <= 0) gradeExam({ timedOut: true });
}

function gradeExam({ timedOut = false } = {}) {
  const ex = appState.exam;
  if (ex.status !== 'running') return;
  if (ex.timerId) {
    window.clearInterval(ex.timerId);
    ex.timerId = null;
  }

  let correct = 0;
  let answered = 0;
  const items = ex.questions.map((q) => {
    const picked = ex.responses[q.id];
    const ok = picked !== undefined && picked === q.answer;
    if (picked !== undefined) answered += 1;
    if (ok) correct += 1;
    if (picked !== undefined) {
      progress.answers[q.id] = { picked, correct: ok };
    }
    return { q, picked, ok };
  });

  const domains = CCST_DOMAINS.map((dom) => {
    const domItems = items.filter((it) => it.q.domain === dom.id);
    return { dom, right: domItems.filter((it) => it.ok).length, total: domItems.length };
  });

  const total = ex.questions.length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  progress.lastExam = { correct, total, pct, at: new Date().toISOString() };
  saveProgress();

  const maxDuration = ex.durationSeconds || CCST_EXAM_MINUTES * 60;
  ex.lastReport = {
    correct,
    total,
    answered,
    pct,
    items,
    domains,
    timedOut,
    usedSeconds: Math.min(maxDuration, Math.round((Date.now() - ex.startedAt) / 1000))
  };
  ex.status = 'report';
  updateTopbarMetrics();
  renderExam();
  window.scrollTo({ top: 0 });
}

function submitExam() {
  const ex = appState.exam;
  const answered = Object.keys(ex.responses).length;
  if (answered < ex.questions.length) {
    const ok = window.confirm(`You have answered ${answered} of ${ex.questions.length} questions. Submit the exam now?`);
    if (!ok) return;
  }
  gradeExam();
}

function abandonExam() {
  if (!window.confirm('Abandon this exam? Nothing will be graded or saved.')) return;
  resetExam('idle');
  renderExam();
}

function renderExam() {
  const root = document.getElementById('exam-container');
  const headerActions = document.getElementById('exam-header-actions');
  if (!root || !headerActions) return;

  const ex = appState.exam;

  if (ex.status === 'idle') {
    const lastExam = progress.lastExam;
    headerActions.innerHTML = lastExam
      ? `<span class="num-mono">Last exam: ${lastExam.correct}/${lastExam.total} (${lastExam.pct}%)</span>`
      : '';
    root.innerHTML = `
      <div class="cut exam-setup">
        <h2 class="section-block__title">Configure your CCST Networking (100-150) simulation</h2>
        <p class="view-header__desc">Questions are drawn evenly across all 6 official CCST domains (Standards &amp; Concepts, Addressing &amp; Subnetting, Endpoints &amp; Media, Infrastructure, Diagnosing Problems, Security). The real Cisco 100-150 exam runs 50 minutes with roughly 40–50 questions.</p>
        <div class="exam-setup__grid">
          <div class="exam-option">
            <div class="progression-step__num">Quick mock (25 min)</div>
            <h3 class="progression-step__title">20 questions</h3>
            <p class="progression-step__desc">Fast timed pacing check across all 6 CCST domains with domain breakdown at the end.</p>
            <div class="exam-option__action">
              <button type="button" class="key key--quiet" data-start-ccst-exam="20" data-ccst-mins="25">Start 20-question exam</button>
            </div>
          </div>
          <div class="exam-option">
            <div class="progression-step__num">Full exam (50 min)</div>
            <h3 class="progression-step__title">45 questions</h3>
            <p class="progression-step__desc">Matches the real CCST 100-150 pacing: 45 questions in 50 minutes, balanced across all 6 domains.</p>
            <div class="exam-option__action">
              <button type="button" class="key key--primary" data-start-ccst-exam="45" data-ccst-mins="50">Start 45-question exam</button>
            </div>
          </div>
        </div>
        <div class="view-header__actions">
          <button type="button" class="key key--quiet" data-start-ccst-exam="60" data-ccst-mins="65">Extended 60-question endurance drill (65 min)</button>
        </div>
      </div>
    `;
    root.querySelectorAll('[data-start-ccst-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startExam(Number(btn.dataset.startCcstExam), Number(btn.dataset.ccstMins));
      });
    });
    return;
  }

  if (ex.status === 'running') {
    const list = ex.questions;
    const q = list[ex.index];
    const picked = ex.responses[q.id];
    const answeredCount = Object.keys(ex.responses).length;
    const flaggedCount = ex.flagged.size;
    const isLast = ex.index === list.length - 1;
    const isFlagged = ex.flagged.has(q.id);

    headerActions.innerHTML = `
      <span class="exam-timer ${ex.secondsLeft <= 300 ? 'exam-timer--warn' : ''}" id="ccst-exam-clock" aria-live="off">${formatClock(ex.secondsLeft)}</span>
      <button type="button" class="key key--quiet" id="btn-ccst-exam-abandon">Abandon</button>
      <button type="button" class="key key--primary" id="btn-ccst-exam-submit">Submit exam (${answeredCount}/${list.length})</button>
    `;
    document.getElementById('btn-ccst-exam-submit')?.addEventListener('click', submitExam);
    document.getElementById('btn-ccst-exam-abandon')?.addEventListener('click', abandonExam);

    const cliHtml = q.cli
      ? `<div class="graphite-cli"><div class="graphite-cli__head"><span>Cisco IOS output</span><span class="num-mono">Item ${ex.index + 1}</span></div><pre class="graphite-cli__body">${escapeHtml(q.cli)}</pre></div>`
      : '';

    const optionsHtml = q.options
      .map((opt, i) => {
        const isSel = picked === i;
        return `
          <button type="button" class="option-btn ${isSel ? 'is-selected' : ''}" data-ccst-exam-opt="${i}" aria-pressed="${isSel ? 'true' : 'false'}">
            <span class="option-btn__key">${i + 1}</span>
            <span class="option-btn__text">${escapeHtml(opt)}</span>
            <span class="option-btn__state">${isSel ? 'Selected' : ''}</span>
          </button>
        `;
      })
      .join('');

    root.innerHTML = `
      <div class="quiz-layout">
        <div class="cut quiz-stage">
          <div class="quiz-meta">
            <div class="quiz-meta__tags">
              <span>CCST 100-150 exam simulation</span>
              <span class="meta-sep">/</span>
              <span>Domain not shown, as on the real exam</span>
            </div>
            <div class="quiz-id">Question ${ex.index + 1} of ${list.length}</div>
          </div>

          <h2 class="quiz-prompt">${escapeHtml(q.prompt)}</h2>
          ${cliHtml}

          <div class="options-list" role="group" aria-label="Answer choices">
            ${optionsHtml}
          </div>

          <div class="quiz-controls">
            <div class="quiz-controls__left">
              <button type="button" class="key key--quiet" id="btn-ccst-exam-prev" ${ex.index === 0 ? 'disabled' : ''}>Previous</button>
              <button type="button" class="key key--quiet" id="btn-ccst-exam-flag" aria-pressed="${isFlagged ? 'true' : 'false'}">${isFlagged ? 'Unflag' : 'Flag for review'}</button>
            </div>
            <div class="quiz-controls__right">
              <button type="button" class="key key--primary" id="btn-ccst-exam-next" ${isLast ? 'disabled' : ''}>Next</button>
            </div>
          </div>
        </div>

        <aside class="cut quiz-rail" aria-label="Exam navigator">
          <h2 class="quiz-rail__title">Exam navigator</h2>
          <p class="quiz-rail__meta">${answeredCount} of ${list.length} answered · ${flaggedCount} flagged</p>
          <div class="q-grid">
            ${list
              .map((item, idx) => {
                const hasAns = ex.responses[item.id] !== undefined;
                let cls = 'q-cell';
                if (idx === ex.index) cls += ' is-current';
                else if (hasAns) cls += ' is-answered';
                if (ex.flagged.has(item.id)) cls += ' is-flagged';
                return `<button type="button" class="${cls}" data-ccst-exam-nav="${idx}" aria-label="Go to question ${idx + 1}">${idx + 1}</button>`;
              })
              .join('')}
          </div>
          <div class="rail-legend">
            <span>Keys 1 to 4 select an answer</span>
            <span>F flags, Enter goes next</span>
          </div>
        </aside>
      </div>
    `;

    root.querySelectorAll('[data-ccst-exam-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ex.responses[q.id] = Number(btn.dataset.ccstExamOpt);
        renderExam();
      });
    });
    document.getElementById('btn-ccst-exam-prev')?.addEventListener('click', () => {
      if (ex.index > 0) {
        ex.index -= 1;
        renderExam();
      }
    });
    document.getElementById('btn-ccst-exam-next')?.addEventListener('click', () => {
      if (ex.index < list.length - 1) {
        ex.index += 1;
        renderExam();
      }
    });
    document.getElementById('btn-ccst-exam-flag')?.addEventListener('click', () => {
      if (ex.flagged.has(q.id)) ex.flagged.delete(q.id);
      else ex.flagged.add(q.id);
      renderExam();
    });
    root.querySelectorAll('[data-ccst-exam-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ex.index = Number(btn.dataset.ccstExamNav);
        renderExam();
      });
    });
    return;
  }

  /* Report view */
  const report = ex.lastReport;
  if (!report) {
    resetExam('idle');
    renderExam();
    return;
  }

  headerActions.innerHTML = `
    <button type="button" class="key key--quiet" id="btn-ccst-exam-back">Exam setup</button>
    <button type="button" class="key key--primary" id="btn-ccst-exam-new">New 45-question exam</button>
  `;
  document.getElementById('btn-ccst-exam-back')?.addEventListener('click', () => {
    resetExam('idle');
    renderExam();
    window.scrollTo({ top: 0 });
  });
  document.getElementById('btn-ccst-exam-new')?.addEventListener('click', () => {
    startExam(CCST_EXAM_LENGTH, CCST_EXAM_MINUTES);
  });

  const passed = report.pct >= CCST_PASS_BENCHMARK;
  const domainRows = report.domains
    .filter((d) => d.total > 0)
    .map((d) => {
      const domPct = Math.round((d.right / d.total) * 100);
      const strong = domPct >= CCST_PASS_BENCHMARK;
      return `
        <tr>
          <td><span class="domain-name">${escapeHtml(d.dom.code)} ${escapeHtml(d.dom.name)}</span></td>
          <td data-label="Score"><span class="num-mono">${d.right}/${d.total}</span></td>
          <td data-label="Accuracy"><span class="num-mono">${domPct}%</span></td>
          <td data-label="Verdict"><span class="status-text ${strong ? 'status-text--pass' : 'status-text--fail'}">${strong ? 'Strong' : 'Review domain'}</span></td>
        </tr>
      `;
    })
    .join('');

  const reviewHtml = report.items
    .map((it, idx) => {
      const { q, picked, ok } = it;
      const yourText = picked !== undefined ? q.options[picked] : 'Unanswered';
      const rightText = q.options[q.answer];
      const cliHtml = q.cli
        ? `<div class="graphite-cli" style="margin: var(--space-xs) 0;"><pre class="graphite-cli__body">${escapeHtml(q.cli)}</pre></div>`
        : '';
      return `
        <div class="explanation-box primer-review-item ${ok ? 'explanation-box--pass' : 'explanation-box--fail'}">
          <div class="explanation-box__head">Q${idx + 1} (${escapeHtml(q.id)} · Obj ${escapeHtml(q.objective)}) — ${ok ? 'Correct' : 'Incorrect'}</div>
          <p class="explanation-box__body"><strong>${escapeHtml(q.prompt)}</strong></p>
          ${cliHtml}
          <p class="explanation-box__body primer-review__ans">Your answer: ${escapeHtml(yourText)}</p>
          ${!ok ? `<p class="explanation-box__body">Correct answer: <strong>${escapeHtml(rightText)}</strong></p>` : ''}
          <p class="explanation-box__body primer-review__exp">${escapeHtml(q.explanation)}</p>
        </div>
      `;
    })
    .join('');

  root.innerHTML = `
    <div class="cut exam-report">
      <div class="exam-score-hero">
        <div>
          <div class="stat-cell__label">Exam score</div>
          <div class="exam-score-num">${report.pct}%</div>
        </div>
        <div>
          <span class="status-text ${passed ? 'status-text--pass' : 'status-text--fail'}" style="font-size: var(--text-xl);">
            ${passed ? 'Above practice benchmark' : 'Below practice benchmark'}
          </span>
          <div class="stat-cell__sub">${report.correct} of ${report.total} correct · ${report.answered} answered · time used ${formatClock(report.usedSeconds)}${report.timedOut ? ' · time ran out, graded automatically' : ''}</div>
        </div>
      </div>
      <p class="view-header__desc" style="margin-top: var(--space-sm);">Cisco reports CCST as pass or fail only and does not publish its cut score. The ${CCST_PASS_BENCHMARK}% benchmark is a study target, not an official result.</p>

      <h3 class="section-block__title" style="margin: var(--space-xl) 0 var(--space-sm);">Domain breakdown</h3>
      <table class="ledger-table">
        <thead>
          <tr>
            <th scope="col">Exam domain</th>
            <th scope="col">Score</th>
            <th scope="col">Accuracy</th>
            <th scope="col">Verdict</th>
          </tr>
        </thead>
        <tbody>${domainRows}</tbody>
      </table>
    </div>

    <h3 class="primer-section-label">Answer review</h3>
    <div class="primer-review-list">${reviewHtml}</div>
  `;
}

/* =========================================================
 * VIEW 3: DEVICE & TOPOLOGY PRIMER
 * ========================================================= */
function primerStats(mod) {
  const total = mod.quiz.length;
  const answered = mod.quiz.filter((q) => primerProgress.answers[q.id]).length;
  const correct = mod.quiz.filter((q) => primerProgress.answers[q.id]?.correct).length;
  return { total, answered, correct, done: answered === total };
}

function primerFigure(key, alt, className = '', label = '') {
  const m = PRIMER_MEDIA[key];
  if (!m) return '';
  return `
    <figure class="primer-figure ${className}">
      <img src="${escapeHtml(m.src)}" alt="${escapeHtml(alt)}" loading="lazy" />
      <figcaption>
        ${label ? `<span class="primer-figure__label">${escapeHtml(label)}</span>` : ''}
        <span class="primer-figure__credit">Image: ${escapeHtml(m.author)} · ${escapeHtml(m.license)} · <a href="${escapeHtml(m.sourceUrl)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></span>
      </figcaption>
    </figure>`;
}

function renderPrimerIndex() {
  const cards = PRIMER_MODULES.map((mod) => {
    const s = primerStats(mod);
    const cover = PRIMER_MEDIA[mod.cover];
    let statusHtml = `<span class="status-text status-text--muted">Not started · ${mod.lessons.length} lessons</span>`;
    if (s.answered > 0) {
      const pct = Math.round((s.correct / s.total) * 100);
      statusHtml = s.done
        ? `<span class="status-text ${pct >= 80 ? 'status-text--pass' : 'status-text--warn'}">${s.correct}/${s.total} correct (${pct}%)</span>`
        : `<span class="status-text status-text--muted">${s.answered}/${s.total} answered</span>`;
    }
    return `
      <article class="cut primer-card">
        <div class="primer-card__cover">
          ${cover ? `<img src="${escapeHtml(cover.src)}" alt="${escapeHtml(mod.title)}" loading="lazy" />` : ''}
        </div>
        <div class="primer-card__body">
          <div class="primer-card__num num-mono">Module ${escapeHtml(mod.num)} · ${mod.lessons.length} lessons · ${s.total} quiz items</div>
          <h2 class="primer-card__title">${escapeHtml(mod.title)}</h2>
          <p class="primer-card__desc">${escapeHtml(mod.summary)}</p>
          <div class="primer-card__foot">
            ${statusHtml}
            <div class="primer-card__actions">
              <button type="button" class="key key--quiet" data-primer-open="${mod.id}" data-primer-mode="lessons">Study lessons</button>
              <button type="button" class="key key--primary" data-primer-open="${mod.id}" data-primer-mode="quiz">${s.done ? 'View results' : 'Take quiz'}</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  return `<div class="primer-grid">${cards}</div>`;
}

function renderPrimerLessons(mod) {
  const s = primerStats(mod);
  const lessonsHtml = mod.lessons
    .map((l) => {
      const mediaBlock = Array.isArray(l.gallery) && l.gallery.length > 0
        ? `<div class="primer-gallery">${l.gallery.map((g) => primerFigure(g.media, `${l.title} — ${g.label}`, 'primer-figure--card', g.label)).join('')}</div>`
        : primerFigure(l.media, l.title, 'primer-figure--lesson');
      return `
      <article class="cut primer-lesson">
        ${mediaBlock}
        <div class="primer-lesson__body">
          <h3 class="primer-lesson__title">${escapeHtml(l.title)}</h3>
          <p class="primer-lesson__summary">${escapeHtml(l.summary)}</p>
          <ul class="primer-lesson__facts">
            ${l.facts.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
          </ul>
        </div>
      </article>`;
    })
    .join('');

  return `
    <div class="primer-lessons">${lessonsHtml}</div>
    <div class="cut primer-cta">
      <div>
        <div class="primer-card__num num-mono">Module ${escapeHtml(mod.num)} · Knowledge check</div>
        <h3 class="section-block__title">Ready for the ${escapeHtml(mod.title)} quiz?</h3>
        <p class="view-header__desc">${s.total} questions, shown one at a time. Results and explanations appear at the end.</p>
      </div>
      <button type="button" class="key key--primary" id="btn-primer-start-quiz">${s.done ? 'View quiz results' : 'Start quiz'}</button>
    </div>
  `;
}

function renderPrimerQuizStep(mod) {
  const total = mod.quiz.length;
  const idx = Math.max(0, Math.min(appState.primer.quizIndex, total - 1));
  const q = mod.quiz[idx];
  const picked = appState.primer.draft[q.id];
  const answeredCount = mod.quiz.filter((item) => appState.primer.draft[item.id] !== undefined).length;
  const isLast = idx === total - 1;

  const dots = mod.quiz
    .map((item, i) => {
      const isCur = i === idx;
      const isAns = appState.primer.draft[item.id] !== undefined;
      return `<button type="button" class="primer-step ${isCur ? 'is-current' : ''} ${isAns ? 'is-answered' : ''}" data-primer-jump="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`;
    })
    .join('');

  return `
    <div class="cut primer-q">
      <div class="primer-q__top">
        <div class="primer-q__num num-mono">Question ${idx + 1} of ${total} · ${answeredCount}/${total} answered</div>
        <div class="primer-steps" role="navigation" aria-label="Quiz progress">${dots}</div>
      </div>

      ${q.media ? primerFigure(q.media, 'Identify this item', 'primer-figure--quiz') : ''}
      <p class="primer-q__prompt">${escapeHtml(q.prompt)}</p>

      <div class="options-list" role="group" aria-label="Answer choices">
        ${q.options
          .map((opt, i) => {
            const isSel = picked === i;
            return `<button type="button" class="option-btn ${isSel ? 'is-selected' : ''}" data-primer-q="${q.id}" data-primer-opt="${i}" aria-pressed="${isSel ? 'true' : 'false'}">
              <span class="option-btn__key">${i + 1}</span>
              <span class="option-btn__text">${escapeHtml(opt)}</span>
              <span class="option-btn__state">${isSel ? 'Selected' : ''}</span>
            </button>`;
          })
          .join('')}
      </div>

      <div class="primer-q__nav">
        <button type="button" class="key key--quiet" id="btn-primer-prev" ${idx === 0 ? 'disabled' : ''}>Previous</button>
        <div class="primer-q__nav-right">
          ${
            isLast
              ? `<button type="button" class="key key--primary" id="btn-primer-submit" ${answeredCount < total ? 'disabled' : ''}>Finish &amp; see results</button>`
              : `<button type="button" class="key key--primary" id="btn-primer-next" ${picked === undefined ? 'disabled' : ''}>Next question</button>`
          }
        </div>
      </div>
      ${isLast && answeredCount < total ? `<p class="primer-q__hint">Answer all ${total} questions before finishing (${total - answeredCount} left).</p>` : ''}
    </div>
  `;
}

function renderPrimerResults(mod) {
  const s = primerStats(mod);
  const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
  const passed = pct >= 80;
  const nextMod = PRIMER_MODULES[PRIMER_MODULES.findIndex((m) => m.id === mod.id) + 1];

  const reviewHtml = mod.quiz
    .map((q, idx) => {
      const saved = primerProgress.answers[q.id];
      const ok = Boolean(saved?.correct);
      const yourText = saved ? q.options[saved.picked] : 'Not answered';
      const rightText = q.options[q.answer];
      return `
        <div class="explanation-box primer-review-item ${ok ? 'explanation-box--pass' : 'explanation-box--fail'}">
          <div class="explanation-box__head">Question ${idx + 1} — ${ok ? 'Correct' : 'Incorrect'}</div>
          <p class="explanation-box__body"><strong>${escapeHtml(q.prompt)}</strong></p>
          <p class="explanation-box__body primer-review__ans">Your answer: ${escapeHtml(yourText)}</p>
          ${!ok ? `<p class="explanation-box__body">Correct answer: <strong>${escapeHtml(rightText)}</strong></p>` : ''}
          <p class="explanation-box__body primer-review__exp">${escapeHtml(q.explanation)}</p>
        </div>
      `;
    })
    .join('');

  return `
    <div class="cut primer-results">
      <div class="primer-results__head">
        <div>
          <div class="primer-card__num num-mono">Module ${escapeHtml(mod.num)} · Quiz results</div>
          <h2 class="section-block__title">${s.correct} / ${s.total} correct (${pct}%)</h2>
          <p class="view-header__desc">${passed ? 'Solid grasp of this module. Move on to the next one.' : 'Review the explanations below, then retake the quiz.'}</p>
        </div>
        <div class="primer-results__actions">
          <button type="button" class="key key--quiet" id="btn-primer-review-lessons">Review lessons</button>
          <button type="button" class="key key--quiet" id="btn-primer-retake">Retake quiz</button>
          ${nextMod ? `<button type="button" class="key key--primary" data-primer-open="${nextMod.id}" data-primer-mode="lessons">Next: ${escapeHtml(nextMod.title)}</button>` : ''}
        </div>
      </div>
    </div>

    <h3 class="primer-section-label">Answer review</h3>
    <div class="primer-review-list">${reviewHtml}</div>
  `;
}

function renderPrimer() {
  const root = document.getElementById('primer-root');
  const headerActions = document.getElementById('primer-header-actions');
  if (!root || !headerActions) return;

  const mod = appState.primer.moduleId ? PRIMER_MODULES.find((m) => m.id === appState.primer.moduleId) : null;

  if (!mod) {
    const totalQ = PRIMER_MODULES.reduce((sum, m) => sum + m.quiz.length, 0);
    const totalCorrect = PRIMER_MODULES.reduce((sum, m) => sum + primerStats(m).correct, 0);
    headerActions.innerHTML = `<span class="num-mono">${totalCorrect}/${totalQ} primer checks mastered</span>`;
    root.innerHTML = renderPrimerIndex();
  } else {
    const mode = appState.primer.mode;
    headerActions.innerHTML = `
      <button type="button" class="key key--quiet" id="btn-primer-back">All modules</button>
      ${
        mode === 'lessons'
          ? `<button type="button" class="key key--primary" id="btn-primer-to-quiz">Take quiz (${mod.quiz.length})</button>`
          : `<button type="button" class="key key--quiet" id="btn-primer-to-lessons">Back to lessons</button>`
      }
    `;
    const body = mode === 'lessons'
      ? renderPrimerLessons(mod)
      : appState.primer.showResults
        ? renderPrimerResults(mod)
        : renderPrimerQuizStep(mod);

    root.innerHTML = `
      <div class="cut primer-mod-head">
        <div>
          <div class="primer-card__num num-mono">Module ${escapeHtml(mod.num)} · ${mode === 'lessons' ? 'Lessons' : appState.primer.showResults ? 'Quiz results' : 'Quiz'}</div>
          <h2 class="section-block__title">${escapeHtml(mod.title)}</h2>
          <p class="view-header__desc">${escapeHtml(mod.summary)}</p>
        </div>
      </div>
      ${body}
    `;
  }

  root.querySelectorAll('[data-primer-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.primerOpen;
      const targetMode = btn.dataset.primerMode || 'lessons';
      const targetMod = PRIMER_MODULES.find((m) => m.id === targetId);
      appState.primer.moduleId = targetId;
      appState.primer.mode = targetMode;
      appState.primer.quizIndex = 0;
      appState.primer.draft = {};
      appState.primer.showResults = targetMode === 'quiz' && Boolean(targetMod && primerStats(targetMod).done);
      syncUrlState();
      renderPrimer();
      window.scrollTo({ top: 0 });
    });
  });

  document.getElementById('btn-primer-back')?.addEventListener('click', () => {
    appState.primer.moduleId = null;
    appState.primer.mode = 'lessons';
    appState.primer.draft = {};
    appState.primer.showResults = false;
    syncUrlState();
    renderPrimer();
  });

  const openQuizMode = () => {
    appState.primer.mode = 'quiz';
    appState.primer.quizIndex = 0;
    appState.primer.draft = {};
    appState.primer.showResults = Boolean(mod && primerStats(mod).done);
    syncUrlState();
    renderPrimer();
    window.scrollTo({ top: 0 });
  };

  document.getElementById('btn-primer-to-quiz')?.addEventListener('click', openQuizMode);
  document.getElementById('btn-primer-start-quiz')?.addEventListener('click', openQuizMode);

  const openLessonsMode = () => {
    appState.primer.mode = 'lessons';
    appState.primer.showResults = false;
    syncUrlState();
    renderPrimer();
    window.scrollTo({ top: 0 });
  };
  document.getElementById('btn-primer-to-lessons')?.addEventListener('click', openLessonsMode);
  document.getElementById('btn-primer-review-lessons')?.addEventListener('click', openLessonsMode);

  root.querySelectorAll('[data-primer-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.primer.draft[btn.dataset.primerQ] = Number(btn.dataset.primerOpt);
      renderPrimer();
    });
  });

  root.querySelectorAll('[data-primer-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.primer.quizIndex = Number(btn.dataset.primerJump);
      renderPrimer();
    });
  });

  document.getElementById('btn-primer-prev')?.addEventListener('click', () => {
    appState.primer.quizIndex = Math.max(0, appState.primer.quizIndex - 1);
    renderPrimer();
  });

  document.getElementById('btn-primer-next')?.addEventListener('click', () => {
    if (!mod) return;
    appState.primer.quizIndex = Math.min(mod.quiz.length - 1, appState.primer.quizIndex + 1);
    renderPrimer();
  });

  document.getElementById('btn-primer-submit')?.addEventListener('click', () => {
    if (!mod) return;
    mod.quiz.forEach((q) => {
      const picked = appState.primer.draft[q.id];
      if (picked !== undefined) {
        primerProgress.answers[q.id] = { picked, correct: picked === q.answer };
      }
    });
    savePrimerProgress();
    appState.primer.showResults = true;
    renderPrimer();
    window.scrollTo({ top: 0 });
  });

  document.getElementById('btn-primer-retake')?.addEventListener('click', () => {
    if (!mod) return;
    mod.quiz.forEach((q) => delete primerProgress.answers[q.id]);
    savePrimerProgress();
    appState.primer.draft = {};
    appState.primer.quizIndex = 0;
    appState.primer.showResults = false;
    renderPrimer();
    window.scrollTo({ top: 0 });
  });
}

/* =========================================================
 * VIEW 4: INFINITE IPv4 SUBNETTING SPEED LAB
 * ========================================================= */
function intToIp(num) {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

function generateSubnetDrill(level) {
  let prefix, oct1, oct2, oct3, oct4;
  if (level === 'basic') {
    prefix = 24 + Math.floor(Math.random() * 7);
    oct1 = 192; oct2 = 168;
    oct3 = Math.floor(Math.random() * 200) + 1;
    oct4 = Math.floor(Math.random() * 254) + 1;
  } else if (level === 'intermediate') {
    prefix = 16 + Math.floor(Math.random() * 8);
    oct1 = 172;
    oct2 = 16 + Math.floor(Math.random() * 16);
    oct3 = Math.floor(Math.random() * 255);
    oct4 = Math.floor(Math.random() * 254) + 1;
  } else {
    prefix = 8 + Math.floor(Math.random() * 23);
    oct1 = 10;
    oct2 = Math.floor(Math.random() * 255);
    oct3 = Math.floor(Math.random() * 255);
    oct4 = Math.floor(Math.random() * 254) + 1;
  }

  const ipInt = (((oct1 << 24) | (oct2 << 16) | (oct3 << 8) | oct4) >>> 0);
  const maskInt = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0);
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;
  const firstHostInt = (networkInt + 1) >>> 0;
  const lastHostInt = (broadcastInt - 1) >>> 0;
  const usableHosts = Math.max(0, Math.pow(2, 32 - prefix) - 2);

  const ipStr = intToIp(ipInt);
  const maskStr = intToIp(maskInt);
  const wildcardStr = intToIp(wildcardInt);
  const networkStr = intToIp(networkInt);
  const broadcastStr = intToIp(broadcastInt);
  const firstHostStr = intToIp(firstHostInt);
  const lastHostStr = intToIp(lastHostInt);

  const askPool = level === 'advanced'
    ? ['network', 'broadcast', 'first', 'last', 'wildcard', 'mask']
    : ['network', 'broadcast', 'first', 'last', 'hosts'];
  const askType = askPool[Math.floor(Math.random() * askPool.length)];

  const askMeta = {
    network: { label: 'What is the Network Address?', answer: networkStr, placeholder: 'e.g. 192.168.10.64' },
    broadcast: { label: 'What is the Broadcast Address?', answer: broadcastStr, placeholder: 'e.g. 192.168.10.127' },
    first: { label: 'What is the First Usable Host IP?', answer: firstHostStr, placeholder: 'e.g. 192.168.10.65' },
    last: { label: 'What is the Last Usable Host IP?', answer: lastHostStr, placeholder: 'e.g. 192.168.10.126' },
    hosts: { label: 'How many Usable Host IPs are in this subnet?', answer: String(usableHosts), placeholder: 'e.g. 62' },
    wildcard: { label: 'What is the ACL Wildcard Mask for this prefix?', answer: wildcardStr, placeholder: 'e.g. 0.0.3.255' },
    mask: { label: 'What is the Dotted-Decimal Subnet Mask?', answer: maskStr, placeholder: 'e.g. 255.255.252.0' }
  }[askType];

  const interestingOctetIndex = Math.min(3, Math.floor(prefix / 8));
  const maskOctets = maskStr.split('.').map(Number);
  const interestingMaskVal = maskOctets[interestingOctetIndex];
  const magicNumber = 256 - interestingMaskVal;

  return {
    ipStr, prefix, maskStr, wildcardStr, networkStr, broadcastStr, firstHostStr, lastHostStr, usableHosts,
    interestingOctetIndex: interestingOctetIndex + 1, interestingMaskVal, magicNumber,
    askType, askLabel: askMeta.label, answer: askMeta.answer, placeholder: askMeta.placeholder
  };
}

function renderSubnetLab() {
  document.querySelectorAll('#subnet-level-tray .tray__btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.subnetLevel === appState.subnet.level ? 'true' : 'false');
  });

  if (!appState.subnet.current) {
    appState.subnet.current = generateSubnetDrill(appState.subnet.level);
  }

  const d = appState.subnet.current;
  const stage = document.getElementById('subnet-stage');
  if (!stage) return;

  const feedbackHtml = appState.subnet.checked
    ? `
      <div class="explanation-box ${appState.subnet.lastCorrect ? 'explanation-box--pass' : 'explanation-box--fail'}" role="status" aria-live="polite">
        <div class="explanation-box__head">${appState.subnet.lastCorrect ? 'Exact match' : `Expected ${escapeHtml(d.answer)}`}</div>
        <p class="explanation-box__body">
          Magic number in octet ${d.interestingOctetIndex}: 256 − ${d.interestingMaskVal} = <strong>${d.magicNumber}</strong>.
        </p>
        <div class="graphite-cli" style="margin-top: var(--space-sm); margin-bottom: 0;">
          <pre class="graphite-cli__body">Host IP:        ${d.ipStr} /${d.prefix}
Subnet Mask:    ${d.maskStr}
Wildcard Mask:  ${d.wildcardStr}
Network ID:     ${d.networkStr}
Usable Range:   ${d.firstHostStr} – ${d.lastHostStr} (${d.usableHosts.toLocaleString()} hosts)
Broadcast ID:   ${d.broadcastStr}</pre>
        </div>
      </div>
    `
    : '';

  stage.innerHTML = `
    <div class="quiz-meta">
      <div class="quiz-meta__tags">
        <span>Streak: <strong class="num-mono">${progress.subnetStreak}</strong></span>
        <span class="meta-sep">/</span>
        <span>Best: <strong class="num-mono">${progress.subnetBest}</strong></span>
        <span class="meta-sep">/</span>
        <span>Solved: <strong class="num-mono">${progress.subnetSolved}</strong></span>
      </div>
      <span class="quiz-id">Tier: ${escapeHtml(formatLevel(appState.subnet.level))}</span>
    </div>

    <div class="subnet-target">
      <div class="subnet-target__label">Given IPv4 host address and CIDR prefix</div>
      <div class="subnet-target__ip">${escapeHtml(d.ipStr)} /${d.prefix}</div>
      <div class="subnet-target__ask">${escapeHtml(d.askLabel)}</div>
    </div>

    <form class="subnet-form" id="subnet-answer-form" novalidate>
      <input
        type="text"
        class="subnet-input"
        id="subnet-input"
        value="${escapeHtml(appState.subnet.userInput)}"
        placeholder="${escapeHtml(d.placeholder)}"
        autocomplete="off"
        spellcheck="false"
        aria-label="${escapeHtml(d.askLabel)}"
        ${appState.subnet.checked ? 'readonly' : ''}
      >
      ${
        appState.subnet.checked
          ? '<button type="button" class="key key--primary" id="btn-subnet-next">Next problem</button>'
          : '<button type="submit" class="key key--primary">Check answer</button>'
      }
      <button type="button" class="key key--quiet" id="btn-subnet-skip">New IP</button>
    </form>

    ${feedbackHtml}
  `;

  const input = document.getElementById('subnet-input');
  if (input && !appState.subnet.checked) input.focus();

  document.getElementById('subnet-answer-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (appState.subnet.checked) return;
    const raw = (document.getElementById('subnet-input')?.value || '').trim().replaceAll(',', '');
    if (!raw) return;
    appState.subnet.userInput = raw;
    const ok = raw === d.answer;
    appState.subnet.checked = true;
    appState.subnet.lastCorrect = ok;
    if (ok) {
      progress.subnetStreak += 1;
      progress.subnetSolved += 1;
      if (progress.subnetStreak > progress.subnetBest) progress.subnetBest = progress.subnetStreak;
    } else {
      progress.subnetStreak = 0;
    }
    saveProgress();
    updateTopbarMetrics();
    renderSubnetLab();
  });

  const nextProblem = () => {
    appState.subnet.current = generateSubnetDrill(appState.subnet.level);
    appState.subnet.checked = false;
    appState.subnet.userInput = '';
    renderSubnetLab();
  };
  document.getElementById('btn-subnet-next')?.addEventListener('click', nextProblem);
  document.getElementById('btn-subnet-skip')?.addEventListener('click', nextProblem);
}

/* =========================================================
 * VIEW 5: STUDY RESOURCES
 * ========================================================= */
function renderResources() {
  const grid = document.getElementById('resources-grid');
  if (!grid) return;
  grid.innerHTML = CCST_RESOURCES.map((res) => `
    <article class="cut resource-card">
      <div class="resource-card__head">
        <span class="resource-card__tag">${escapeHtml(res.tag)}</span>
      </div>
      <h2 class="resource-card__title">${escapeHtml(res.title)}</h2>
      <p class="resource-card__desc">${escapeHtml(res.desc)}</p>
      <a class="resource-card__link" href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer">Open resource →</a>
    </article>
  `).join('');
}

/* =========================================================
 * EVENTS & BOOT
 * ========================================================= */
function bindEvents() {
  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchView(tab.dataset.view));
  });

  document.getElementById('sidebar-toggle')?.addEventListener('click', () => {
    setSidebarOpen(!document.body.classList.contains('sidebar-open'));
  });
  document.getElementById('sidebar-scrim')?.addEventListener('click', () => setSidebarOpen(false));

  document.getElementById('btn-nav-quick')?.addEventListener('click', () => {
    startCcstSession({ domain: 'all', limit: 20, shuffle: true });
    switchView('ccst');
  });

  document.getElementById('btn-nav-missed')?.addEventListener('click', () => {
    const missedQs = CCST_QUESTIONS.filter((q) => progress.answers[q.id] && !progress.answers[q.id].correct);
    if (missedQs.length === 0) return;
    startCcstSession({
      domain: 'all',
      limit: PRACTICE_MAX_QUESTIONS,
      shuffle: true,
      title: 'CCST 100-150 — missed questions',
      customQuestions: missedQs
    });
    switchView('ccst');
  });

  document.querySelectorAll('#subnet-level-tray .tray__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.subnet.level = btn.dataset.subnetLevel;
      appState.subnet.current = generateSubnetDrill(appState.subnet.level);
      appState.subnet.checked = false;
      appState.subnet.userInput = '';
      renderSubnetLab();
    });
  });

  document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
    if (!window.confirm('Reset all CCST progress, exam history, primer scores, and subnetting streaks?')) return;
    progress = { answers: {}, lastExam: null, subnetStreak: 0, subnetBest: 0, subnetSolved: 0 };
    primerProgress = { answers: {} };
    saveProgress();
    savePrimerProgress();
    appState.ccst.status = 'topics';
    resetExam('idle');
    updateTopbarMetrics();
    switchView('ccst');
  });

  document.addEventListener('keydown', (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (appState.view === 'exam' && appState.exam.status === 'running') {
      const ex = appState.exam;
      const q = ex.questions[ex.index];
      if (!q) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) {
          e.preventDefault();
          ex.responses[q.id] = idx;
          renderExam();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (ex.index < ex.questions.length - 1) {
          ex.index += 1;
          renderExam();
        }
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        if (ex.flagged.has(q.id)) ex.flagged.delete(q.id);
        else ex.flagged.add(q.id);
        renderExam();
      }
    } else if (appState.view === 'ccst' && appState.ccst.status === 'running') {
      const list = appState.ccst.questions;
      const q = list[appState.ccst.index];
      if (!q) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) {
          e.preventDefault();
          appState.ccst.responses[q.id] = idx;
          renderCcst();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (appState.ccst.index < list.length - 1) {
          appState.ccst.index += 1;
          renderCcst();
        } else {
          finishCcstQuiz();
        }
      }
    }
  });
}

readUrlState();
bindEvents();
updateTopbarMetrics();
switchView(appState.view);
