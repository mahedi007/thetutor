/* Student page — opened from the personal link /<name> (or older /s/<token>). No login. */
(function () {
  const { h, fmtDate, STATUS, parseJSON } = OLT;
  const S = window.SYLLABUS, SYL = window.SYL;
  let U = new Set();
  const okT = (id) => U.has(id);
  let curSubj = '';
  const okCh = (n) => U.has(`${curSubj}:ch${n}`);
  const lockMsg = '<div class="sec-card" style="text-align:center;padding:40px"><div style="font-size:2.4rem">🔒</div><h3>Locked</h3><p>Your teacher will unlock this when you reach it in class.</p></div>';
  const parts = location.pathname.split('/').filter(Boolean);
  const token = (parts[0] === 's' ? parts[1] : parts[0]) || new URLSearchParams(location.search).get('t');
  const $ = (q, el = document) => el.querySelector(q);
  const app = $('#app');
  let D = null, pmap = {}, tab = 'home';

  /* ---------- parent page: /p/<parent-code> — read-only progress view ---------- */
  async function parentBoot() {
    let P;
    try {
      const r = await fetch('/api/p/' + encodeURIComponent(parts[1] || ''));
      P = await r.json();
      if (!r.ok) throw new Error(P.error);
    } catch (e) { app.innerHTML = `<div class="empty-state"><h2>😕</h2><p>${h(e.message || 'Could not load this page.')}</p></div>`; return; }
    const subs = (P.subjects || []).filter((k) => S[k]);
    const pm = Object.fromEntries((P.progress || []).map((p) => [p.topic_id, p.status]));
    const first = P.name.split(' ')[0];
    const since = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    const ls30 = P.lessons.filter((l) => l.date >= since);
    const hw = P.lessons.filter((l) => l.homework && l.hw_status && l.hw_status !== 'none');
    const hwChecked = hw.filter((l) => l.hw_status !== 'set'), hwDone = hw.filter((l) => l.hw_status === 'done').length;
    const hwLabel = { set: '🟡 Not checked yet', done: '🟢 Done well', late: '🟠 Late / partly done', missed: '🔴 Not done' };
    const as = P.assessments;
    const pc = (a) => Math.round(a.score / a.max * 100);
    const avg30 = (() => { const r = as.filter((a) => a.date >= since); return r.length ? Math.round(r.reduce((x, a) => x + a.score / a.max, 0) / r.length * 100) : null; })();
    document.title = P.name + ' — progress (parent view)';
    app.innerHTML = `<div class="s-head"><div style="max-width:1100px;margin:auto"><div class="tiny" style="color:#c7d2fe">Parent view · Cambridge IGCSE${P.exam_session ? ' · Exam ' + h(P.exam_session) : ''}</div>
      <h1>${h(first)}'s progress 👪</h1><div style="opacity:.85">Updated automatically after every class, test and homework check.</div></div></div>
      <div class="s-wrap" style="max-width:1100px;margin:auto">
      <div class="grid g4" style="margin-top:14px">
        <div class="card kpi"><div class="l">Classes (last 30 days)</div><div class="v">${ls30.length}</div><div class="tiny">${Math.round(ls30.reduce((x, l) => x + (+l.minutes || 0), 0) / 6) / 10} hours</div></div>
        <div class="card kpi"><div class="l">Homework done well</div><div class="v">${hwChecked.length ? Math.round(hwDone / hwChecked.length * 100) + '%' : '—'}</div><div class="tiny">${hwDone} of ${hwChecked.length} checked</div></div>
        <div class="card kpi"><div class="l">Average score (30 days)</div><div class="v">${avg30 == null ? '—' : avg30 + '%'}</div><div class="tiny">${as.filter((a) => a.date >= since).length} tests and quizzes</div></div>
        <div class="card kpi"><div class="l">Homework waiting</div><div class="v">${hw.filter((l) => l.hw_status === 'set').length}</div><div class="tiny">set, not yet checked</div></div>
      </div>
      <h2 style="margin-top:20px">Syllabus progress</h2><div class="grid g3">${subs.map((k) => {
        const ids = SYL.order[k] || []; const taught = ids.filter((t) => (pm[t] || 0) >= 1).length; const sec = ids.filter((t) => (pm[t] || 0) >= 4).length;
        return `<div class="card"><div class="subj"><i style="background:${S[k].color}"></i>${S[k].name}</div><div class="tiny" style="margin:6px 0">${taught}/${ids.length} topics taught · ${sec} secure</div>
          <div class="bar"><i style="width:${ids.length ? taught / ids.length * 100 : 0}%;background:${S[k].color}"></i></div></div>`; }).join('')}</div>
      ${P.reports.length ? `<h2 style="margin-top:20px">Teacher's reports</h2>${P.reports.map((r) => `<details class="card" style="margin-top:10px" ${r === P.reports[0] ? 'open' : ''}><summary><b>${h(r.title || 'Progress report')}</b> <span class="tiny">${fmtDate((r.updated_at || '').slice(0, 10))}</span></summary>${OLT.reportHTML(r, P.name)}</details>`).join('')}` : ''}
      <div class="grid g2" style="margin-top:20px">
        <div class="card"><h3>📝 Homework</h3>${hw.length ? `<table><tbody>${hw.slice(0, 15).map((l) => `<tr><td class="tiny">${fmtDate(l.date)}</td><td><b>${S[l.subject]?.short || ''}</b> ${h(l.homework)}</td><td class="tiny">${hwLabel[l.hw_status] || ''}</td></tr>`).join('')}</tbody></table>` : '<p class="muted">No homework recorded yet.</p>'}</div>
        <div class="card"><h3>📊 Tests and quizzes</h3>${as.length ? `<table><tbody>${as.slice(0, 15).map((a) => { const d = parseJSON(a.details, []); return `<tr><td class="tiny">${fmtDate(a.date)}</td><td><b>${S[a.subject]?.short || ''}</b> ${h(a.title)}${d.length ? `<div class="tiny">${d.filter((x) => x.ok).length} right, ${d.filter((x) => !x.ok).length} wrong</div>` : ''}</td><td><span class="pill">${a.score}/${a.max} (${pc(a)}%)</span></td></tr>`; }).join('')}</tbody></table>` : '<p class="muted">No scores yet.</p>'}</div>
      </div>
      <div class="card" style="margin-top:16px"><h3>📅 Class attendance</h3>${P.lessons.length ? P.lessons.slice(0, 20).map((l) => `<span class="pill" style="margin:3px">${fmtDate(l.date)} · ${S[l.subject]?.short || ''} · ${l.minutes} min</span>`).join('') : '<p class="muted">No classes logged yet.</p>'}</div>
      <p class="tiny muted" style="margin:16px 0">This page is private to ${h(first)}'s family. Please don't share the link.</p></div>`;
  }

  /* ---------- shared question paper: /q/<code> ---------- */
  async function paperBoot() {
    let P;
    try {
      const r = await fetch('/api/q/' + encodeURIComponent(parts[1] || ''));
      P = await r.json();
      if (!r.ok) throw new Error(P.error || 'This link is not valid.');
    } catch (e) { app.innerHTML = `<div class="empty-state">📝 ${h(e.message)}</div>`; return; }
    document.title = (P.title || 'Question paper') + ' — Question paper';
    app.innerHTML = `<div class="qp-wrap"><div class="qp-bar"><button class="btn primary" id="qp-print">🖨 Print / save as PDF</button></div>${OLT.paperHTML(P)}</div>`;
    $('#qp-print').onclick = () => OLT.printNode(app.querySelector('.qpaper'), { title: P.title });
  }

  async function boot() {
    if (parts[0] === 'q') return paperBoot();
    if (parts[0] === 'p') return parentBoot();
    if (!token) { app.innerHTML = '<div class="empty-state">This link is incomplete. Ask your teacher for your personal link.</div>'; return; }
    try {
      const r = await fetch('/api/s/' + encodeURIComponent(token));
      D = await r.json();
      U = new Set(D.unlocked || []);
      if (!r.ok) throw new Error(D.error);
    } catch (e) { app.innerHTML = `<div class="empty-state"><h2>😕</h2><p>${h(e.message || 'Could not load your page.')}</p></div>`; return; }
    pmap = Object.fromEntries((D.progress || []).map((p) => [p.topic_id, p]));
    D.subjects = (D.subjects || []).filter((k) => S[k]);
    document.title = D.name + ' — IGCSE study page';
    const hm = location.hash.match(/topic=([\w.]+)/), hc = location.hash.match(/ch=([a-z]+)-(\d+)/);
    if (hm && SYL.byId[hm[1]]) { tab = SYL.byId[hm[1]].subject; render({ topic: hm[1] }); }
    else if (hc && S[hc[1]]) { tab = hc[1]; render({ ch: +hc[2] }); }
    else render();
  }

  function render(open) {
    const first = D.name.split(' ')[0];
    app.innerHTML = `<div class="s-head"><div style="max-width:1100px;margin:auto"><div class="tiny" style="color:#c7d2fe">Cambridge IGCSE · ${h(D.exam_session || '2028')}</div>
      <h1>Hi ${h(first)} 👋</h1><div style="opacity:.85">Your notes, practice and materials — all in one place.</div></div></div>
      <div class="s-wrap"><div class="s-nav">${[['home', '🏠 Home'], ...D.subjects.map((k) => [k, (S[k]?.icon || '') + ' ' + (S[k]?.short || k)]), ...((D.papers || []).length ? [['papers', '📝 Question papers']] : []), ['materials', '📎 Materials']]
        .map(([k, l]) => `<button data-t="${k}" class="${tab === k ? 'on' : ''}">${h(l)}</button>`).join('')}</div><div id="body"></div></div>`;
    app.querySelectorAll('.s-nav button').forEach((b) => (b.onclick = () => { tab = b.dataset.t; history.replaceState(null, '', location.pathname); render(); }));
    if (tab === 'home') home();
    else if (tab === 'materials') materials();
    else if (tab === 'papers') papersTab();
    else subject(tab, open || {});
  }

  const matIcon = (m) => (m.kind === 'html' ? '🧩' : /youtu/.test(m.url || '') ? '🎬' : m.kind === 'file' ? '📄' : '🔗');
  const matCard = (m) => `<a class="mat" href="/m/${m.id}" target="_blank" style="color:inherit;text-decoration:none;margin:8px 0"><div class="ic">${matIcon(m)}</div><div><b>${h(m.title)}</b>
    <div class="tiny">${S[m.subject]?.short || ''}${m.topic_id ? ' · ' + h(SYL.byId[m.topic_id]?.title || '') : ''} · added ${fmtDate((m.created_at || '').slice(0, 10))}</div>${m.description ? `<div class="tiny">${h(m.description)}</div>` : ''}</div></a>`;

  function home() {
    const el = $('#body');
    const hw = (D.homework || []).filter((x) => x.hw_status === 'set');
    const recent = (D.assessments || []).slice(0, 6);
    el.innerHTML = `<div class="grid g2">
      <div class="card"><h3>📝 Homework to do</h3>${hw.length ? '<ul>' + hw.map((x) => `<li><b>${S[x.subject]?.short || ''}:</b> ${h(x.homework)} <span class="tiny">(set ${fmtDate(x.date)})</span></li>`).join('') + '</ul>' : '<p class="muted">No homework waiting. 🎉</p>'}</div>
      <div class="card"><h3>🆕 New materials</h3>${D.materials.slice(0, 4).map(matCard).join('') || '<p class="muted">Nothing yet.</p>'}</div></div>
      ${D.show_progress ? `<h2 style="margin-top:20px">My progress</h2><div class="grid g3">${D.subjects.map((k) => {
        const ids = SYL.order[k] || []; const taught = ids.filter((t) => (pmap[t]?.status || 0) >= 1).length; const sec = ids.filter((t) => (pmap[t]?.status || 0) >= 4).length;
        return `<div class="card"><div class="subj"><i style="background:${S[k].color}"></i>${S[k].name}</div><div class="tiny" style="margin:6px 0">${taught}/${ids.length} topics learnt · ${sec} secure</div>
          <div class="bar"><i style="width:${ids.length ? taught / ids.length * 100 : 0}%;background:${S[k].color}"></i></div>
          <div class="heat" style="margin-top:10px">${ids.map((t) => `<div class="cell st${pmap[t]?.status || 0}" style="width:22px;height:22px;font-size:.5rem" title="${h(SYL.byId[t].title)} — ${STATUS[pmap[t]?.status || 0].label}" data-t="${t}"></div>`).join('')}</div></div>`;
      }).join('')}</div><div class="legend">${STATUS.map((s) => `<span><i class="st${s.n}"></i>${s.label}</span>`).join('')}</div>
      <div class="card" style="margin-top:16px"><h3>Recent scores</h3>${recent.length ? `<table><tbody>${recent.map((a) => { const p = Math.round(a.score / a.max * 100); return `<tr><td>${fmtDate(a.date)}</td><td>${S[a.subject]?.short || ''}</td><td>${h(a.title)}</td><td><b style="background:${OLT.evColor(p)};padding:2px 6px;border-radius:6px">${p}%</b></td></tr>`; }).join('')}</tbody></table>` : '<p class="muted">Your scores will appear here.</p>'}</div>` : ''}
      <div class="card" style="margin-top:16px"><h3>How to study with this page</h3><ol class="muted" style="margin:0"><li>Open <b>Book chapters</b> for the chapter we did in class — read the lesson and the worked examples.</li><li>Do every <b>Practice</b> question on paper in your exercise book — your teacher checks the solutions with you in class.</li><li>Do the <b>Quick check quiz</b> — your score is sent to your teacher automatically.</li><li>Wrong answers are good news: write down <i>why</i> it was wrong, then try again in 2–3 days.</li></ol></div>`;
    el.querySelectorAll('.cell[data-t]').forEach((c) => (c.onclick = () => { tab = SYL.byId[c.dataset.t].subject; render({ topic: c.dataset.t }); }));
  }

  const printBtn = '<button class="btn sm" data-print>🖨 Print / PDF</button>';
  const printHead = (title) => `<span>${h(D.name)} · Cambridge IGCSE</span><span>${h(title)}</span>`;

  /* ---------- question papers shared by the teacher ---------- */
  function papersTab(openTok) {
    const el = $('#body'), P = D.papers || [];
    if (openTok) return openPaper(openTok);
    const bySub = {};
    P.forEach((p) => (bySub[S[p.subject] ? p.subject : 'other'] ||= []).push(p));
    el.innerHTML = `<div class="card"><h3 style="margin-top:0">📝 Question papers</h3><p class="muted">Practice papers from your teacher. Open one to read it, or print it and do it on paper under exam timing.</p>
      ${Object.entries(bySub).map(([k, L]) => `<h4 style="margin:16px 0 6px">${S[k] ? `<span class="subj"><i style="background:${S[k].color}"></i>${h(S[k].name)}</span>` : 'Other'}</h4>
        ${L.map((p) => `<a class="mat" href="#" data-open="${h(p.token)}" style="color:inherit;text-decoration:none;margin:8px 0"><div class="ic">📝</div><div><b>${h(p.title)}</b>
          <div class="tiny">${h([p.paper, p.session].filter(Boolean).join(' · '))}${p.duration ? ' · ⏱ ' + h(p.duration) : ''}${p.marks ? ' · ' + h(p.marks) + ' marks' : ''} · added ${fmtDate((p.created_at || '').slice(0, 10))}</div></div></a>`).join('')}`).join('') || '<div class="empty-state">No question papers yet.</div>'}</div>`;
    el.querySelectorAll('[data-open]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); openPaper(a.dataset.open); }));
  }
  async function openPaper(tok) {
    const el = $('#body');
    el.innerHTML = '<div class="card">Loading…</div>';
    try {
      const r = await fetch('/api/q/' + encodeURIComponent(tok)); const P = await r.json();
      if (!r.ok) throw new Error(P.error);
      el.innerHTML = `<div class="print-bar" style="margin-bottom:10px"><button class="btn sm" id="qp-back">← All papers</button><span class="grow"></span>${printBtn}</div><div id="qp-one">${OLT.paperHTML(P)}</div>`;
      $('#qp-back').onclick = () => papersTab();
      el.querySelector('[data-print]').onclick = () => OLT.printNode($('#qp-one .qpaper'), { title: P.title });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) { el.innerHTML = `<div class="card">⚠️ ${h(e.message || 'Could not open this paper.')} <button class="btn sm" id="qp-back">← Back</button></div>`; $('#qp-back').onclick = () => papersTab(); }
  }

  function materials() {
    $('#body').innerHTML = `<div class="card">${D.materials.length ? D.materials.map(matCard).join('') : '<div class="empty-state">No materials shared yet.</div>'}</div>`;
  }

  async function subject(k, open = {}) {
    const el = $('#body');
    curSubj = k;
    if (!S[k]) { el.innerHTML = ''; return; }
    const content = await OLT.loadContent(k);
    const ids = SYL.order[k], chs = SYL.chapters[k];
    let view = open.topic ? 'topic' : 'ch';
    let t = open.topic || ids.find((x) => (pmap[x]?.status || 0) >= 1 && (pmap[x]?.status || 0) < 4) || ids[0];
    let c = open.ch || (chs.find((x) => x.doc) || chs[0]).n;
    const dot = (id) => (D.show_progress ? `<i class="st${pmap[id]?.status || 0}" style="display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:4px"></i>` : '');
    const send = (topicId, title) => (score, total, details) => fetch(`/api/s/${encodeURIComponent(token)}/quiz`, { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ subject: k, topic_id: topicId, score, max: total, title, details }) }).then(() => OLT.toast('Score sent to your teacher ✔')).catch(() => {});
    function frame() {
      el.innerHTML = `<div class="two-col"><aside class="card sticky topic-list" style="padding:10px">
        <div class="mode-switch" style="margin-bottom:8px"><button data-v="ch" class="${view === 'ch' ? 'on' : ''}">📖 Book chapters</button><button data-v="topic" class="${view === 'topic' ? 'on' : ''}">📋 Topics</button></div>
        <input id="tf" placeholder="Search…" style="margin-bottom:6px">
        ${view === 'ch' ? chs.map((x) => `<a href="#" data-ch="${x.n}" data-q="${h((x.n + ' ' + x.title).toLowerCase())}"><span class="id">Ch ${x.n}</span><span>${h(x.title)}${x.doc ? ' ⭐' : ''}</span></a>`).join('')
          : S[k].units.map((u) => `<div class="tiny" style="font-weight:800;margin:10px 8px 4px">${u.n}. ${h(u.title)}</div>${u.topics.map(([id, title]) => `<a href="#" data-id="${id}" data-q="${h((id + ' ' + title).toLowerCase())}"><span class="id">${dot(id)}${id.replace(/^[a-z]+/, '')}</span><span>${h(title)}</span></a>`).join('')}`).join('')}
        </aside><section><div id="sw" style="margin-bottom:8px"></div><div id="notes"></div><div id="tm"></div></section></div>`;
      el.querySelectorAll('aside .mode-switch button').forEach((b) => (b.onclick = () => { view = b.dataset.v; frame(); }));
      $('#tf').oninput = (e) => { const q = e.target.value.toLowerCase(); el.querySelectorAll('.topic-list a[data-q]').forEach((a) => (a.style.display = a.dataset.q.includes(q) ? '' : 'none')); };
      el.querySelectorAll('[data-ch]').forEach((a) => { if (!okCh(+a.dataset.ch)) a.classList.add('locked'); });
      el.querySelectorAll('[data-id]').forEach((a) => { if (!okT(a.dataset.id)) a.classList.add('locked'); });
      el.querySelectorAll('[data-ch]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); c = +a.dataset.ch; history.replaceState(null, '', `#ch=${k}-${c}`); showCh(); }));
      el.querySelectorAll('[data-id]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); t = a.dataset.id; history.replaceState(null, '', '#topic=' + t); showTopic(); }));
      if (view === 'ch') showCh(); else showTopic();
    }
    const mats = (list) => { const m = D.materials.filter((x) => list.includes(x.topic_id)); $('#tm').innerHTML = m.length ? `<div class="sec-card"><h3>Materials from your teacher</h3>${m.map(matCard).join('')}</div>` : ''; };
    async function showCh() {
      el.querySelectorAll('[data-ch]').forEach((a) => a.classList.toggle('on', +a.dataset.ch === c));
      if (!okCh(c)) { $('#sw').innerHTML = ''; $('#notes').innerHTML = lockMsg; $('#tm').innerHTML = ''; return; }
      const ch = chs.find((x) => x.n === c) || chs[0];
      $('#sw').innerHTML = `<div class="print-bar">${printBtn}</div>`;
      $('#sw [data-print]').onclick = () => OLT.printNode($('#notes'), { title: `${S[k].short} Chapter ${ch.n} - ${ch.title}`, header: printHead(`${S[k].name} (${S[k].code}) · Chapter ${ch.n}`) });
      const head = `<div class="notes md"><span class="pill">${h(S[k].code)} · Book chapter ${ch.n}</span><h2 style="margin-top:8px">${h(ch.title)}</h2></div>`;
      const doc = ch.doc ? await OLT.loadDoc(k, ch.doc) : null;
      $('#notes').innerHTML = head + '<div id="docb"></div>';
      if (doc) OLT.renderDoc($('#docb'), doc, { teacher: false, context: `Cambridge ${S[k].name} (${S[k].code}), book Chapter ${ch.n}: ${ch.title}`, onQuiz: send(ch.topics[0], `Quiz: Chapter ${ch.n}`) });
      else $('#docb').innerHTML = `<div class="sec-card"><p>Study this chapter with these topic notes:</p><ul>${ch.topics.map((id) => `<li><a href="#" data-go="${id}">${h(SYL.byId[id].title)}</a></li>`).join('')}</ul></div>`;
      $('#docb').querySelectorAll('[data-go]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); t = a.dataset.go; view = 'topic'; history.replaceState(null, '', '#topic=' + t); frame(); }));
      mats(ch.topics);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function showTopic() {
      el.querySelectorAll('[data-id]').forEach((a) => a.classList.toggle('on', a.dataset.id === t));
      if (!okT(t)) { $('#sw').innerHTML = ''; $('#notes').innerHTML = lockMsg; $('#tm').innerHTML = ''; return; }
      const sw = OLT.modeSwitch('olt_mode_student', () => showTopic(), 'easy');
      const meta = OLT.subjectMeta(t);
      $('#sw').innerHTML = '<div class="print-bar"><span class="grow" id="sw-mode"></span>' + printBtn + '</div>'; $('#sw-mode').appendChild(sw.el);
      $('#sw [data-print]').onclick = () => OLT.printNode($('#notes'), { title: `${S[k].short} ${t.replace(/^[a-z]+/, '')} - ${meta.title}`, header: printHead(`${S[k].name} (${S[k].code}) · Topic ${t.replace(/^[a-z]+/, '')}`) });
      OLT.renderTopic($('#notes'), content[t], meta, { teacher: false, mode: sw.mode, onQuiz: send(t, `Quiz: ${meta.title}`) });
      mats([t]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    frame();
  }

  boot();
})();
