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
          if (it.s && practice && !opts.teacher) {
            /* solution hidden for students */
          } else if (it.s) {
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

  /* ---------- chapter documents (elaborate lesson plans) ----------
     Markdown plus blocks:
       :::teacher  (Bangla teacher guide, hidden from students)   :::easy   :::key [title]   :::tip [title]
       :::mistake  :::objectives  :::resources  :::note [title]   :::example [title]
       :::solution [title]  (collapsible)   :::answer (always open)   :::quiz (quiz syntax)
       close any block with a line containing only :::
     Widgets on their own line:  {{widget name optional-argument}} */
  const docCache = {};
  O.loadDoc = async function (subject, file) {
    const k = subject + '/' + file;
    if (docCache[k] !== undefined) return docCache[k];
    try { const r = await fetch(`/content/${subject}/${file}.md`, { cache: 'no-cache' }); docCache[k] = r.ok ? await r.text() : null; }
    catch { docCache[k] = null; }
    return docCache[k];
  };
  function parseBlocks(md) {
    const root = { type: 'root', kids: [] }, stack = [root];
    let buf = [];
    const flush = () => { if (buf.length) { stack[stack.length - 1].kids.push(buf.join('\n')); buf = []; } };
    for (const line of md.replace(/\r/g, '').split('\n')) {
      const open = line.match(/^:::\s*([a-z-]+)\s*(.*)$/i);
      if (/^:::\s*$/.test(line)) { flush(); if (stack.length > 1) { const n = stack.pop(); stack[stack.length - 1].kids.push(n); } continue; }
      if (open) { flush(); stack.push({ type: open[1].toLowerCase(), title: open[2].trim(), kids: [] }); continue; }
      buf.push(line);
    }
    flush();
    while (stack.length > 1) { const n = stack.pop(); stack[stack.length - 1].kids.push(n); }
    return root;
  }
  const widgetize = (t) => t.replace(/^\{\{widget\s+([\w-]+)\s*(.*?)\}\}\s*$/gm, (m, n, a) => `\n<div class="widget" data-w="${O.h(n)}" data-arg="${O.h(a)}"></div>\n`);
  O.renderDoc = function (el, md, opts = {}) {
    const quizzes = [];
    const H = O.h;
    // students only see solutions of worked examples ("Example …"); practice, challenge and test solutions stay teacher-only
    const render = (node, exTitle = '') => node.kids.map((k) => {
      if (typeof k === 'string') return O.md(widgetize(k));
      const inner = () => render(k, k.type === 'example' ? (k.title || 'Example') : exTitle);
      if ((k.type === 'solution' || k.type === 'answer') && !opts.teacher && exTitle && !/^example/i.test(exTitle)) {
        return '';
      }
      const t = k.title;
      switch (k.type) {
        case 'teacher': return opts.teacher ? `<div class="sec-card tip bn"><h3>👨‍🏫 ${H(t || 'Teacher guide — বাংলায়')} <span class="tiny">(only you see this)</span></h3>${inner()}</div>` : '';
        case 'easy': return `<div class="sec-card easy"><h3>🟢 ${H(t || 'Easy start — the simple version')}</h3>${inner()}</div>`;
        case 'key': return `<div class="sec-card key"><h3>📐 ${H(t || 'Key facts and formulas')}</h3>${inner()}</div>`;
        case 'tip': return `<div class="sec-card key"><h3>🎯 ${H(t || 'Exam tip')}</h3>${inner()}</div>`;
        case 'mistake': return `<div class="sec-card mist"><h3>⚠️ ${H(t || 'Common mistakes')}</h3>${inner()}</div>`;
        case 'class': return opts.teacher ? `<div class="sec-card tip classplan"><h3>🧑‍🏫 ${H(t || 'Class plan')} <span class="tiny">(only you see this)</span></h3>${inner()}</div>` : '';
        case 'objectives': return `<div class="sec-card out"><h3>🎯 ${H(t || (opts.teacher ? 'By the end of this lesson he can' : 'By the end of this lesson you can'))}</h3>${inner()}</div>`;
        case 'resources': return `<div class="sec-card"><h3>🎬 ${H(t || 'Videos, practice and interactive tools')}</h3>${inner()}</div>`;
        case 'note': return `<div class="sec-card"><h3>${H(t || 'Note')}</h3>${inner()}</div>`;
        case 'example': return `<div class="ex"><h4>${O.mdInline(t || 'Example')}</h4>${inner()}</div>`;
        case 'solution': return `<details class="sol"><summary>${O.mdInline(t || 'Show full solution')}</summary>${inner()}</details>`;
        case 'answer': return `<div class="sol">${inner()}</div>`;
        case 'quiz': quizzes.push(k.kids.filter((x) => typeof x === 'string').join('\n')); return `<div class="sec-card"><h3>✅ ${H(t || 'Exit quiz')}</h3><div class="quiz-mount" data-q="${quizzes.length - 1}"></div></div>`;
        default: return `<div class="sec-card"><h3>${H(t || k.type)}</h3>${inner()}</div>`;
      }
    }).join('');
    el.innerHTML = `<div class="notes md doc">${render(parseBlocks(md))}</div>`;
    // table of contents from lesson headings
    const heads = [...el.querySelectorAll('.doc > h2')];
    heads.forEach((hd, i) => (hd.id = 'sec-' + i));
    if (heads.length > 2) {
      const toc = document.createElement('div');
      toc.className = 'sec-card toc';
      toc.innerHTML = `<h3>📚 In this chapter</h3><ol>${heads.map((hd, i) => `<li><a href="#" data-sec="${i}">${H(hd.textContent)}</a></li>`).join('')}</ol>`;
      const first = el.querySelector('.doc > h2');
      first.parentNode.insertBefore(toc, first);
      toc.querySelectorAll('a').forEach((a) => (a.onclick = (e) => { e.preventDefault(); document.getElementById('sec-' + a.dataset.sec).scrollIntoView({ behavior: 'smooth' }); }));
    }
    el.querySelectorAll('.quiz-mount').forEach((m) => O.mountQuiz(m, O.parseQuiz(quizzes[+m.dataset.q]), opts.onQuiz));
    if (window.OLTW) window.OLTW.mount(el);
    O.explainOnSelect(el, opts);
  };



  /* ---------- Print / PDF: prints a clean copy of one part of the page on A4 ---------- */
  O.printNode = function (node, opts = {}) {
    if (!node) return;
    document.getElementById('print-doc')?.remove();
    const area = document.createElement('div');
    area.id = 'print-doc';
    const clone = node.cloneNode(true);
    // graphs are drawn on <canvas>; copies come out blank, so swap them for pictures
    const src = [...node.querySelectorAll('canvas')], dst = [...clone.querySelectorAll('canvas')];
    dst.forEach((c, i) => { try { const im = document.createElement('img'); im.src = src[i].toDataURL('image/png'); im.className = 'print-graph'; c.replaceWith(im); } catch (e) { c.remove(); } });
    clone.querySelectorAll('.widget').forEach((w) => {
      const pics = [...w.querySelectorAll('img.print-graph')];
      if (pics.length) { w.innerHTML = ''; pics.forEach((im) => w.appendChild(im)); } else w.remove();
    });
    clone.querySelectorAll('.quiz-mount').forEach((q) => (q.closest('.sec-card') || q).remove());   // quizzes are for the screen only
    clone.querySelectorAll('.toc li').forEach((li) => { if (/quiz/i.test(li.textContent)) li.remove(); });
    clone.querySelectorAll('details').forEach((d) => d.setAttribute('open', ''));
    clone.querySelectorAll('button:not(.opt), input, select, textarea, .quiz-result, .exp, [hidden], #explain-pop, .no-print').forEach((n) => n.remove());
    clone.querySelectorAll('.opt').forEach((b) => { const d = document.createElement('div'); d.className = 'opt'; d.innerHTML = b.innerHTML; b.replaceWith(d); });
    clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    if (opts.header) { const hd = document.createElement('div'); hd.className = 'print-head'; hd.innerHTML = opts.header; area.appendChild(hd); }
    area.appendChild(clone);
    document.body.appendChild(area);
    document.body.classList.add('printing-doc');
    const oldTitle = document.title;
    if (opts.title) document.title = opts.title;   // becomes the PDF file name
    const done = () => { document.body.classList.remove('printing-doc'); area.remove(); document.title = oldTitle; };
    window.addEventListener('afterprint', done, { once: true });
    const imgs = [...area.querySelectorAll('img')].filter((im) => !im.complete);
    Promise.all(imgs.map((im) => new Promise((ok) => { im.onload = im.onerror = ok; }))).then(() => setTimeout(() => window.print(), 150));
  };

  /* ---------- Question papers: shared renderer (dashboard preview + public /q/<code> page) ---------- */
  O.cleanHTML = function (html) {
    const doc = new DOMParser().parseFromString('<div>' + (html || '') + '</div>', 'text/html');
    doc.querySelectorAll('script,style,iframe,object,embed,link,meta,form,input,button,textarea,select').forEach((n) => n.remove());
    doc.querySelectorAll('*').forEach((n) => [...n.attributes].forEach((a) => {
      const v = a.value.trim().toLowerCase();
      if (/^on/i.test(a.name) || ((a.name === 'href' || a.name === 'src') && (v.startsWith('javascript:') || (v.startsWith('data:') && !v.startsWith('data:image/'))))) n.removeAttribute(a.name);
    }));
    doc.querySelectorAll('a[href]').forEach((a) => { a.target = '_blank'; a.rel = 'noopener'; });
    return doc.body.firstChild.innerHTML;
  };
  function mathInHTML(html) {
    const dec = (t) => { const d = document.createElement('textarea'); d.innerHTML = t.replace(/<[^>]+>/g, ''); return d.value; };
    const k = (t, display) => { try { return window.katex.renderToString(dec(t), { displayMode: display, throwOnError: false, strict: false }); } catch { return t; } };
    return html.replace(/\\\[([\s\S]+?)\\\]/g, (m, t) => k(t, true)).replace(/\\\(([\s\S]+?)\\\)/g, (m, t) => k(t, false));
  }
  O.paperBody = function (p) {
    return p.format === 'html' ? mathInHTML(O.cleanHTML(p.content)) : O.cleanHTML(O.md(p.content || ''));
  };
  O.paperHTML = function (p) {
    const H = O.h, S = window.SYLLABUS || {}, sj = S[p.subject];
    const meta = [sj ? `${sj.name} (${sj.code})` : '', p.paper, p.session].filter(Boolean).map(H).join(' · ');
    const facts = [p.duration ? `⏱ Time: <b>${H(p.duration)}</b>` : '', p.marks ? `📝 Total marks: <b>${H(p.marks)}</b>` : ''].filter(Boolean).join('<span class="qp-sep"></span>');
    return `<article class="qpaper">
      <header class="qp-head"><h1>${H(p.title || 'Question paper')}</h1>${meta ? `<div class="qp-meta">${meta}</div>` : ''}${facts ? `<div class="qp-facts">${facts}</div>` : ''}</header>
      ${p.instructions ? `<section class="qp-ins"><h3>Instructions</h3>${O.cleanHTML(O.md(p.instructions))}</section>` : ''}
      <section class="qp-body md">${O.paperBody(p)}</section>
    </article>`;
  };

  /* Progress report card — shared by the teacher dashboard (print) and the parent page */
  O.reportHTML = function (r, name) {
    const d = typeof r.data === 'string' ? (() => { try { return JSON.parse(r.data); } catch (e) { return {}; } })() : (r.data || {});
    const H = O.h, rows = d.table || [];
    return `<div class="report-card">
      <div class="rc-head"><div><h2>${H(r.title || 'Progress report')}</h2><div class="muted">${H(name || '')}${d.from ? ` · ${H(O.fmtDate ? O.fmtDate(d.from) : d.from)} to ${H(O.fmtDate ? O.fmtDate(d.to) : d.to)}` : ''}${d.exam ? ' · Exam: ' + H(d.exam) : ''}</div></div><div class="rc-badge">📘</div></div>
      ${rows.length ? `<table class="rc-table"><thead><tr><th>Subject</th><th>Syllabus taught</th><th>Secure topics</th><th>Average score</th><th>Past papers / mocks</th></tr></thead><tbody>${rows.map((x) => `<tr><td><b>${H(x.subject)}</b></td><td>${H(x.taught)}</td><td>${H(x.secure)}</td><td>${H(x.avg)}</td><td>${H(x.exam)}</td></tr>`).join('')}</tbody></table>` : ''}
      ${(d.sections || []).filter((x) => (x.text || '').trim()).map((x) => `<div class="rc-sec"><h3>${H(x.title)}</h3><div class="md">${O.md(x.text)}</div></div>`).join('')}
      <div class="tiny muted" style="margin-top:10px">Updated ${H((r.updated_at || '').slice(0, 10) || new Date().toISOString().slice(0, 10))}</div></div>`;
  };

  /* Select any words in a chapter → "Explain this" → opens Claude or ChatGPT with a ready prompt
     (the prompt is also copied, so it can be pasted if the site doesn't pre-fill it) */
  O.explainOnSelect = function (root, opts = {}) {
    let pop = document.getElementById('explain-pop');
    if (!pop) { pop = document.createElement('div'); pop.id = 'explain-pop'; pop.hidden = true; document.body.appendChild(pop); document.addEventListener('mousedown', (e) => { if (!pop.contains(e.target)) { pop.hidden = true; window.getSelection().removeAllRanges(); } }); }
    const prompt = (txt, ctx) => {
      const lines = [
        `I am studying ${opts.context || 'Cambridge IGCSE'}.`,
        `Explain this, which I don't understand: "${txt}"`,
        ctx ? `It appears in this part of my notes: "${ctx}"` : '',
        'Please: 1) say what it means in simple words, 2) give one small worked example, 3) show the exact method Cambridge mark schemes expect, step by step, 4) list the common mistakes, 5) give me 2 short practice questions with answers.',
        'Follow the Cambridge syllabus only; if something is not in my syllabus, say so instead of guessing.',
        opts.teacher ? 'I am the teacher: also add a short explanation in Bangla I can use with a weak student.' : ''
      ];
      return lines.filter(Boolean).join('\n');
    };
    const hide = () => (pop.hidden = true);
    const onSel = () => setTimeout(() => {
      const sel = window.getSelection(); const txt = sel ? sel.toString().trim() : '';
      if (txt.length < 2 || txt.length > 400 || !root.contains(sel.anchorNode)) return hide();
      const blk = sel.anchorNode.parentElement && sel.anchorNode.parentElement.closest('p,li,tr,.ex,.sec-card');
      const ctx = blk ? blk.innerText.replace(/\s+/g, ' ').slice(0, 300) : '';
      const q = prompt(txt, ctx === txt ? '' : ctx);
      const r = sel.getRangeAt(0).getBoundingClientRect();
      pop.innerHTML = `<span>🤖 Explain this with</span><a target="_blank" rel="noopener" href="https://claude.ai/new?q=${encodeURIComponent(q)}">Claude</a><a target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(q)}">ChatGPT</a><button title="Copy the question">📋</button>`;
      pop.style.top = (window.scrollY + r.bottom + 8) + 'px';
      pop.style.left = Math.max(8, Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - 330)) + 'px';
      pop.hidden = false;
      const copy = () => { try { navigator.clipboard.writeText(q); } catch {} };
      pop.querySelectorAll('a').forEach((a) => (a.onclick = () => { copy(); setTimeout(() => { hide(); window.getSelection().removeAllRanges(); }, 200); }));
      pop.querySelector('button').onclick = () => { copy(); pop.querySelector('button').textContent = '✔ Copied'; };
    }, 10);
    root.addEventListener('mouseup', onSel); root.addEventListener('touchend', () => setTimeout(onSel, 300));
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
    let answered = 0, score = 0; const picks = [];
    el.innerHTML = qs.map((q, i) => `<div class="q"><b>${i + 1}.</b> ${O.mdInline(q.q)}<div class="opts">${q.opts.map((o, j) => `<button class="opt" data-i="${i}" data-j="${j}">${String.fromCharCode(65 + j)}. ${O.mdInline(o)}</button>`).join('')}</div><div class="exp" hidden></div></div>`).join('') + `<div class="quiz-result"></div>`;
    el.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.i, j = +b.dataset.j, q = qs[i];
      const box = b.closest('.q');
      if (box.dataset.done) return;
      box.dataset.done = 1; answered++;
      box.querySelectorAll('.opt').forEach((o) => { if (+o.dataset.j === q.ans) o.classList.add('right'); });
      if (j === q.ans) score++; else b.classList.add('wrong');
      picks[i] = { q: q.q, a: q.opts[j], c: q.opts[q.ans], ok: j === q.ans };
      const exp = box.querySelector('.exp');
      if (q.exp) { exp.hidden = false; exp.innerHTML = (j === q.ans ? '✅ ' : '❌ ') + O.mdInline(q.exp); }
      if (answered === qs.length) {
        el.querySelector('.quiz-result').innerHTML = `<p><b>Score: ${score}/${qs.length}</b> ${score === qs.length ? '— excellent!' : score >= qs.length * 0.6 ? '— good, review the ones you missed.' : '— revise the notes above and try again.'}</p><button class="btn sm retry">Try again</button>`;
        el.querySelector('.retry').onclick = () => O.mountQuiz(el, qs, onDone);
        if (onDone) onDone(score, qs.length, picks);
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

/* ↑ Back-to-top button (dashboard, student and parent pages) */
(function () {
  const add = () => {
    if (document.getElementById('to-top')) return;
    const b = document.createElement('button');
    b.id = 'to-top'; b.title = 'Back to top'; b.textContent = '↑';
    b.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(b);
    const tick = () => b.classList.toggle('show', window.scrollY > 400);
    window.addEventListener('scroll', tick, { passive: true }); tick();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
/* small credit link, bottom-right of every page */
(function () {
  const add = () => {
    if (document.getElementById('site-credit')) return;
    const a = document.createElement('a');
    a.id = 'site-credit'; a.href = 'https://mahedi.pages.dev'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'mahedi.pages.dev';
    document.body.appendChild(a);
  };
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
