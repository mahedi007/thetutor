/* Shared helpers: API, escaping, content renderer (Markdown + KaTeX), quizzes, analytics */
(function () {
  const O = (window.OLT = {});

  O.api = async function (path, opts = {}) {
    const o = { method: opts.method || 'GET', headers: {}, credentials: 'same-origin' };
    if (opts.body instanceof FormData) o.body = opts.body;
    else if (opts.body !== undefined) { o.body = JSON.stringify(opts.body); o.headers['content-type'] = 'application/json'; }
    const r = await fetch('/api/' + path.replace(/^\//, ''), o);
    let data = null;
    try { data = await r.json(); } catch { data = {}; }
    if (!r.ok) { const e = new Error(data.error || 'Request failed (' + r.status + ')'); e.status = r.status; throw e; }
    return data;
  };

  O.h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  O.today = () => new Date().toISOString().slice(0, 10);
  O.fmtDate = (d) => { if (!d) return '—'; const x = new Date(d + (d.length === 10 ? 'T00:00:00' : '')); return x.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
  O.daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  O.pct = (s, m) => (m > 0 ? Math.round((s / m) * 1000) / 10 : 0);
  O.toast = function (msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2400);
  };
  O.parseJSON = (s, d) => { try { return JSON.parse(s); } catch { return d; } };

  /* progress stages — used everywhere */
  O.STATUS = [
    { n: 0, label: 'Not started', short: '—', desc: 'Not taught yet' },
    { n: 1, label: 'Taught', short: 'T', desc: 'Introduced in a lesson' },
    { n: 2, label: 'Practising', short: 'P', desc: 'Doing guided practice, still making errors' },
    { n: 3, label: 'Nearly there', short: 'N', desc: 'Mostly right (60–79%), small slips' },
    { n: 4, label: 'Secure', short: 'S', desc: '80%+ on independent questions' },
    { n: 5, label: 'Exam-ready', short: 'E', desc: '80%+ on past-paper questions under timed conditions, retained after a gap' }
  ];
  O.ERRORS = [
    ['concept', 'Concept gap'], ['method', 'Method / working'], ['careless', 'Careless / arithmetic'],
    ['misread', 'Misread question'], ['accuracy', 'Units / accuracy / s.f.'], ['recall', 'Recall (formula / definition)'],
    ['time', 'Ran out of time'], ['blank', 'Not attempted']
  ];
  O.KINDS = [
    ['classwork', 'Classwork'], ['homework', 'Homework'], ['topic_test', 'Topic test'],
    ['past_paper', 'Past paper (Cambridge)'], ['mock', 'Mock exam'], ['quiz', 'Practice quiz (student)']
  ];

  /* ---------- analytics ---------- */
  O.evidence = function (assessments) {
    // returns { topicId: { pct, n, last, list:[{pct,date}] } } using last 3 results weighted 3:2:1
    const by = {};
    const sorted = [...assessments].sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.created_at || '').localeCompare(a.created_at || ''));
    for (const a of sorted) {
      const ids = Array.isArray(a.topic_ids) ? a.topic_ids : O.parseJSON(a.topic_ids, []);
      const p = a.max > 0 ? a.score / a.max : 0;
      for (const t of ids) { (by[t] = by[t] || { list: [] }).list.push({ pct: p, date: a.date, kind: a.kind }); }
    }
    for (const t in by) {
      const L = by[t].list.slice(0, 3), w = [3, 2, 1];
      let s = 0, ws = 0;
      L.forEach((x, i) => { s += x.pct * w[i]; ws += w[i]; });
      by[t].pct = Math.round((s / ws) * 100);
      by[t].n = by[t].list.length;
      by[t].last = by[t].list[0].date;
    }
    return by;
  };
  O.suggest = function (ev) {
    if (!ev) return null;
    if (ev.pct >= 80) return { label: 'Secure', cls: 'up', st: 4 };
    if (ev.pct >= 60) return { label: 'Nearly there', cls: '', st: 3 };
    if (ev.pct >= 40) return { label: 'Practising', cls: 'down', st: 2 };
    return { label: 'Re-teach', cls: 'down', st: 1 };
  };
  O.evColor = (p) => (p == null ? '#f1f5f9' : p >= 80 ? '#dcfce7' : p >= 60 ? '#fef9c3' : p >= 40 ? '#ffedd5' : '#fee2e2');
  // Spaced retrieval: after a topic becomes Secure, re-test after 7, then 21, then 60 days.
  O.reviewDue = function (prog, ev) {
    if (!prog || prog.status < 4) return null;
    const base = prog.secure_on || (ev && ev.last);
    if (!base) return null;
    const after = ev ? ev.list.filter((x) => x.date >= base && x.pct >= 0.8).length : 0;
    const gap = after <= 1 ? 7 : after === 2 ? 21 : 60;
    const lastDate = ev && ev.last > base ? ev.last : base;
    const due = new Date(new Date(lastDate).getTime() + gap * 864e5).toISOString().slice(0, 10);
    return { due, overdue: due <= O.today(), gap };
  };
  O.gradeFor = function (pct, thresholds) {
    // thresholds: {A*:n, A:n, B:n, C:n, D:n, E:n} as percentages entered by teacher from Cambridge grade threshold tables
    if (!thresholds) return null;
    for (const g of ['A*', 'A', 'B', 'C', 'D', 'E']) {
      const t = Number(thresholds[g]);
      if (thresholds[g] !== '' && thresholds[g] != null && Number.isFinite(t) && pct >= t) return g;
    }
    return Object.values(thresholds).some((v) => v !== '' && v != null) ? 'U' : null;
  };

  /* ---------- content: markdown + maths ---------- */
  const cache = {};
  O.loadContent = async function (subject) {
    if (cache[subject]) return cache[subject];
    try {
      const r = await fetch('/content/' + subject + '.md', { cache: 'no-cache' });
      if (!r.ok) throw 0;
      cache[subject] = O.parseContent(await r.text());
    } catch { cache[subject] = {}; }
    return cache[subject];
  };
  O.parseContent = function (md) {
    const out = {};
    const parts = md.replace(/\r/g, '').split(/^## +/m).slice(1);
    for (const p of parts) {
      const nl = p.indexOf('\n');
      const head = p.slice(0, nl).trim();
      const id = head.split(/\s+/)[0];
      const rest = p.slice(nl + 1).split(/^# [^#].*$/m)[0];
      const secs = rest.split(/^### +/m).slice(1).map((s) => {
        const i = s.indexOf('\n');
        return { name: s.slice(0, i).trim(), body: s.slice(i + 1).trim() };
      });
      out[id] = { id, title: head.slice(id.length).trim(), sections: secs };
    }
    return out;
  };
  function protect(text) {
    const store = [];
    const t = text.replace(/\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g, (m, d, i) => {
      store.push({ tex: d != null ? d : i, display: d != null });
      return 'MATHX' + (store.length - 1) + 'XMATH';
    });
    return { t, store };
  }
  function restore(html, store) {
    return html.replace(/MATHX(\d+)XMATH/g, (m, i) => {
      const s = store[+i];
      try { return window.katex.renderToString(s.tex, { displayMode: s.display, throwOnError: false, strict: false }); }
      catch { return O.h(s.tex); }
    });
  }
  function badges(html) {
    return html.replace(/\[given\]/g, '<span class="fs given" title="Printed on the formula sheet">ON FORMULA SHEET</span>')
      .replace(/\[learn\]/g, '<span class="fs learn" title="Not given — must be memorised">MEMORISE</span>');
  }
  O.md = function (text) {
    const { t, store } = protect(text || '');
    return badges(restore(window.marked.parse(t, { mangle: false, headerIds: false }), store));
  };
  O.mdInline = function (text) {
    const { t, store } = protect(text || '');
    return restore(window.marked.parseInline(t), store);
  };

  function splitItems(body) {
    return body.split(/^#### +/m).slice(1).map((b) => {
      const i = b.indexOf('\n');
      const title = b.slice(0, i).trim();
      const [q, ...s] = b.slice(i + 1).split(/^>>>\s*$/m);
      return { title, q: q.trim(), s: s.join('\n').trim() };
    });
  }
  O.parseQuiz = function (body) {
    const qs = [];
    let cur = null;
    for (const raw of body.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith('? ')) { cur = { q: line.slice(2), opts: [], ans: -1, exp: '' }; qs.push(cur); }
      else if (cur && (line.startsWith('- ') || line.startsWith('+ '))) { if (line[0] === '+') cur.ans = cur.opts.length; cur.opts.push(line.slice(2)); }
      else if (cur && line.startsWith('= ')) cur.exp += (cur.exp ? ' ' : '') + line.slice(2);
      else if (cur) cur.q += ' ' + line;
    }
    return qs.filter((q) => q.opts.length && q.ans >= 0);
  };

  // Render one topic. opts: { teacher:boolean, onQuiz(score,total) }
  O.renderTopic = function (el, topic, meta, opts = {}) {
    const H = O.h;
    let html = `<div class="notes md">`;
    html += `<div class="row"><span class="pill">${H(meta.subjectCode)} · ${H(meta.unitTitle)}</span></div>`;
    html += `<h2>${H(meta.id.replace(/^[a-z]+/, ''))} ${H(meta.title)}</h2>`;
    html += `<div class="sec-card out"><h3>Syllabus — what Cambridge expects</h3><p>${H(meta.outline)}</p></div>`;
    if (!topic) {
      html += `<div class="sec-card"><p class="muted">Full chapter notes for this topic are being added in the next content batch. Use the syllabus outline above and attach your own materials meanwhile.</p></div></div>`;
      el.innerHTML = html; return;
    }
    let qn = 0;
    const easyMode = opts.mode === 'easy';
    for (const s of topic.sections) {
      const name = s.name.toLowerCase();
      if (name.startsWith('teacher') && !opts.teacher) continue;
      if (easyMode && !/^(easy|teacher guide|worked|quiz)/.test(name)) continue;
      if (name.startsWith('quiz')) {
        html += `<div class="sec-card"><h3>Quick check quiz</h3><div class="quiz-mount" data-q="${qn++}"></div></div>`;
        continue;
      }
      const cls = name.startsWith('key') ? 'key' : name.startsWith('teacher guide') ? 'tip bn' : name.startsWith('teacher') ? 'tip' : name.startsWith('easy') ? 'easy' : name.startsWith('common') ? 'mist' : name.startsWith('exam') ? 'key' : '';
      const label = name.startsWith('teacher guide') ? '👨‍🏫 Teacher guide — বাংলায় (only you see this)' : name.startsWith('easy') ? '🟢 Easy start — the simple version' : name.startsWith('teacher') ? 'Teacher tip (only you see this)' : s.name;
      html += `<div class="sec-card ${cls}"><h3>${H(label)}</h3>`;
      if (name.startsWith('worked') || name.startsWith('practice')) {
        const practice = name.startsWith('practice');
        for (const it of splitItems(s.body)) {
          html += `<div class="ex"><h4>${O.mdInline(it.title)}</h4>${O.md(it.q)}`;
          if (it.s) {
            html += practice || opts.hideSolutions
              ? `<details class="sol"><summary>Show full solution</summary>${O.md(it.s)}</details>`
              : `<div class="sol">${O.md(it.s)}</div>`;
          }
          html += `</div>`;
        }
      } else html += O.md(s.body);
      html += `</div>`;
    }
    if (easyMode) html += `<p class="tiny">Showing the easy version. Switch to <b>Full notes</b> for key facts, practice questions with solutions and exam tips.</p>`;
    html += `</div>`;
    el.innerHTML = html;
    const quizzes = topic.sections.filter((s) => s.name.toLowerCase().startsWith('quiz'));
    el.querySelectorAll('.quiz-mount').forEach((m) => O.mountQuiz(m, O.parseQuiz(quizzes[+m.dataset.q].body), opts.onQuiz));
  };

  // Full / Easy switch. key = storage key; onChange(mode)
  O.modeSwitch = function (key, onChange, def = 'full') {
    let mode = def;
    try { mode = localStorage.getItem(key) || def; } catch {}
    const wrap = document.createElement('div');
    wrap.className = 'mode-switch';
    const draw = () => {
      wrap.innerHTML = `<button data-m="easy" class="${mode === 'easy' ? 'on' : ''}">🟢 Easy version</button><button data-m="full" class="${mode === 'full' ? 'on' : ''}">📘 Full notes</button>`;
      wrap.querySelectorAll('button').forEach((b) => (b.onclick = () => { mode = b.dataset.m; try { localStorage.setItem(key, mode); } catch {} draw(); onChange(mode); }));
    };
    draw();
    return { el: wrap, get mode() { return mode; } };
  };

  O.mountQuiz = function (el, qs, onDone) {
    if (!qs.length) { el.innerHTML = '<p class="muted">No quiz questions yet.</p>'; return; }
    let answered = 0, score = 0;
    el.innerHTML = qs.map((q, i) => `<div class="q"><b>${i + 1}.</b> ${O.mdInline(q.q)}<div class="opts">${q.opts.map((o, j) => `<button class="opt" data-i="${i}" data-j="${j}">${String.fromCharCode(65 + j)}. ${O.mdInline(o)}</button>`).join('')}</div><div class="exp" hidden></div></div>`).join('') + `<div class="quiz-result"></div>`;
    el.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.i, j = +b.dataset.j, q = qs[i];
      const box = b.closest('.q');
      if (box.dataset.done) return;
      box.dataset.done = 1; answered++;
      box.querySelectorAll('.opt').forEach((o) => { if (+o.dataset.j === q.ans) o.classList.add('right'); });
      if (j === q.ans) score++; else b.classList.add('wrong');
      const exp = box.querySelector('.exp');
      if (q.exp) { exp.hidden = false; exp.innerHTML = (j === q.ans ? '✅ ' : '❌ ') + O.mdInline(q.exp); }
      if (answered === qs.length) {
        el.querySelector('.quiz-result').innerHTML = `<p><b>Score: ${score}/${qs.length}</b> ${score === qs.length ? '— excellent!' : score >= qs.length * 0.6 ? '— good, review the ones you missed.' : '— revise the notes above and try again.'}</p><button class="btn sm retry">Try again</button>`;
        el.querySelector('.retry').onclick = () => O.mountQuiz(el, qs, onDone);
        if (onDone) onDone(score, qs.length);
      }
    }));
  };

  O.subjectMeta = function (topicId) {
    const t = window.SYL.byId[topicId];
    if (!t) return null;
    const s = window.SYLLABUS[t.subject];
    return { ...t, subjectCode: s.code + ' ' + s.short, color: s.color };
  };
})();
