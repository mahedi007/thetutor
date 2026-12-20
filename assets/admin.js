/* Teacher dashboard (single-page app) */
(function () {
  const { api, h, toast, fmtDate, today, STATUS, ERRORS, KINDS, parseJSON } = OLT;
  const S = window.SYLLABUS, SYL = window.SYL;
  const SUBJ = Object.keys(S);
  const state = { students: [], ov: null, settings: {}, materials: null, me: null, charts: [] };
  const $ = (q, el = document) => el.querySelector(q);
  const app = $('#app');

  /* ---------- boot ---------- */
  async function boot() {
    try { state.me = await api('me'); } catch (e) { if (e.status === 401) return loginView(); return fatal(e); }
    try { [state.students, state.settings] = await Promise.all([api('students'), api('settings')]); } catch (e) { return fatal(e); }
    shell();
    window.addEventListener('hashchange', route);
    route();
  }
  function fatal(e) { app.innerHTML = `<div class="login"><div class="card"><h2>Setup needed</h2><p>${h(e.message)}</p><p class="tiny">See README → Deploy steps.</p></div></div>`; }

  function loginView() {
    app.innerHTML = `<div class="login"><form class="card" id="lf"><h2>🎓 O Level Tutor</h2><p class="muted">Teacher dashboard</p>
      <label>Password</label><input type="password" id="pw" autofocus required><div class="tiny" id="err" style="color:var(--bad);margin-top:6px"></div>
      <button class="btn primary" style="width:100%;margin-top:14px;justify-content:center">Log in</button></form></div>`;
    $('#lf').onsubmit = async (ev) => {
      ev.preventDefault();
      try { await api('login', { method: 'POST', body: { password: $('#pw').value } }); location.reload(); }
      catch (e) { $('#err').textContent = e.message; }
    };
  }

  function shell() {
    app.innerHTML = `<div class="app"><nav class="side" id="side">
      <div class="logo"><span>🎓</span>O Level Tutor</div>
      <a href="#/" data-nav="home">🏠 Dashboard</a>
      <div class="sec">Students</div><div id="nav-students"></div>
      <a href="#/new-student" data-nav="new">＋ Add student</a>
      <div class="sec">Teach (chapter notes)</div>
      ${SUBJ.map((k) => `<a href="#/learn/${k}" data-nav="learn-${k}"><i class="dot" style="background:${S[k].color}"></i>${S[k].short} <span class="tiny" style="margin-left:auto">${S[k].code}</span></a>`).join('')}
      <div class="sec">Library</div>
      <a href="#/plan" data-nav="plan">🗓 Course plan (to 2028)</a>
      <a href="#/materials" data-nav="materials">📎 Study materials</a>
      <a href="#/papers" data-nav="papers">📝 Question papers</a>
      <a href="#/playbook" data-nav="playbook">🧭 Teaching playbook</a>
      <a href="#/settings" data-nav="settings">⚙️ Settings</a>
      <a href="#" id="logout">↩ Log out</a></nav>
      <main class="main"><div class="topbar"><button class="btn menu-btn" id="menu">☰</button><div id="crumb" class="muted"></div></div><div id="view"></div></main></div>`;
    $('#menu').onclick = () => $('#side').classList.toggle('open');
    $('#logout').onclick = async (e) => { e.preventDefault(); await api('logout', { method: 'POST' }); location.reload(); };
    navStudents();
  }
  function navStudents() {
    $('#nav-students').innerHTML = state.students.map((s) => `<a href="#/st/${s.id}" data-nav="st-${s.id}">👤 ${h(s.name)}</a>`).join('') || '<div class="tiny" style="padding:4px 12px">No students yet</div>';
  }
  function setNav(key, crumb) {
    document.querySelectorAll('.side a').forEach((a) => a.classList.toggle('on', a.dataset.nav === key));
    $('#crumb').innerHTML = crumb || '';
    $('#side').classList.remove('open');
    state.charts.forEach((c) => c.destroy()); state.charts = [];
  }
  const view = () => $('#view');

  async function route() {
    const p = location.hash.replace(/^#\/?/, '').split('/');
    try {
      if (!p[0]) return home();
      if (p[0] === 'new-student') return studentForm();
      if (p[0] === 'st') return studentView(p[1], p[2] || 'dash');
      if (p[0] === 'learn') return learnView(p[1] || 'maths', p[2], p[3]);
      if (p[0] === 'plan') return planView(p[1]);
      if (p[0] === 'materials') return materialsView();
      if (p[0] === 'papers') return papersView();
      if (p[0] === 'playbook') return playbook();
      if (p[0] === 'settings') return settingsView();
      home();
    } catch (e) { view().innerHTML = `<div class="card">⚠️ ${h(e.message)}</div>`; }
  }

  /* ---------- helpers ---------- */
  const studentLink = (s) => `${location.origin}/${s.slug || 's/' + s.token}`;
  const parentLink = (s) => `${location.origin}/p/${s.parent_token || ''}`;
  async function copy(text, msg = 'Link copied') {
    try { await navigator.clipboard.writeText(text); toast(msg); } catch { prompt('Copy this link:', text); }
  }
  function modal(html, wide) {
    const bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal ${wide ? 'wide' : ''}">${html}</div>`;
    bg.addEventListener('mousedown', (e) => { if (e.target === bg) bg.remove(); });
    document.body.appendChild(bg);
    bg.querySelectorAll('[data-close]').forEach((b) => (b.onclick = () => bg.remove()));
    return bg;
  }
  const subjOptions = (sel, list = SUBJ) => list.map((k) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${S[k].short} (${S[k].code})</option>`).join('');
  const subjChip = (k) => S[k] ? `<span class="subj"><i style="background:${S[k].color}"></i>${S[k].short}</span>` : h(k);
  function topicPicker(subject, selected = [], name = 'topics') {
    const sel = new Set(selected);
    return `<input placeholder="Filter topics…" class="tp-filter" style="margin-bottom:6px"><div class="tp" style="max-height:230px;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:6px 10px">${S[subject].units.map((u) =>
      `<div class="tp-unit"><div class="tiny" style="font-weight:800;margin-top:6px">${u.n}. ${h(u.title)}</div>${u.topics.map(([id, t]) =>
        `<label class="check tp-item" style="margin:2px 0"><input type="checkbox" name="${name}" value="${id}" ${sel.has(id) ? 'checked' : ''}> <b class="tiny">${id.replace(/^[a-z]+/, '')}</b> ${h(t)}</label>`).join('')}</div>`).join('')}</div>`;
  }
  function wireTopicPicker(root) {
    root.querySelectorAll('.tp-filter').forEach((f) => f.oninput = () => {
      const q = f.value.toLowerCase();
      f.nextElementSibling.querySelectorAll('.tp-item').forEach((l) => (l.style.display = l.textContent.toLowerCase().includes(q) ? '' : 'none'));
    });
  }
  const checked = (root, name) => [...root.querySelectorAll(`input[name="${name}"]:checked`)].map((x) => x.value);

  /* ---------- home ---------- */
  async function home() {
    setNav('home', 'Dashboard');
    if (!state.students.length) {
      view().innerHTML = `<div class="card" style="max-width:640px"><h1>Welcome 👋</h1><p>This is your private teaching dashboard. Start by adding your student — you'll get a personal link to send him. He opens it without any login.</p>
      <ol><li>Add a student and pick his subjects.</li><li>Open <b>Teach</b> to read chapter notes, worked examples and solutions before each class.</li><li>After each class, log the lesson and any test score — the tracker does the analysis.</li></ol>
      <a class="btn primary" href="#/new-student">＋ Add first student</a></div>`;
      return;
    }
    const cards = await Promise.all(state.students.map(async (s) => {
      const ov = await api(`students/${s.id}/overview`);
      const subs = parseJSON(s.subjects, []).filter((x) => S[x]);
      const total = subs.reduce((n, k) => n + (SYL.order[k]?.length || 0), 0);
      const taught = ov.progress.filter((p) => p.status >= 1 && subs.includes(SYL.byId[p.topic_id]?.subject)).length;
      const secure = ov.progress.filter((p) => p.status >= 4).length;
      const last30 = ov.assessments.filter((a) => OLT.daysBetween(a.date, today()) <= 30);
      const avg = last30.length ? Math.round(last30.reduce((x, a) => x + a.score / a.max, 0) / last30.length * 100) : null;
      return `<div class="card"><div class="row"><h3 style="margin:0">👤 ${h(s.name)}</h3><span class="spacer"></span><span class="tiny">${h(s.exam_session || '')}</span></div>
        <div class="row" style="margin:8px 0">${subs.map(subjChip).join(' ')}</div>
        <div class="grid g3" style="gap:8px;margin:10px 0"><div><div class="tiny">Syllabus taught</div><b>${total ? Math.round(taught / total * 100) : 0}%</b> <span class="tiny">(${taught}/${total})</span></div>
        <div><div class="tiny">Secure topics</div><b>${secure}</b></div><div><div class="tiny">Avg score (30 days)</div><b>${avg == null ? '—' : avg + '%'}</b></div></div>
        <div class="bar"><i style="width:${total ? taught / total * 100 : 0}%"></i></div>
        <div class="row" style="margin-top:12px"><a class="btn primary sm" href="#/st/${s.id}">Open tracker</a><button class="btn sm" data-copy="${s.id}">🔗 Copy student link</button><span class="tiny">Last lesson: ${fmtDate(s.last_lesson)}</span></div></div>`;
    }));
    view().innerHTML = `<h1>Dashboard</h1><div class="grid g2">${cards.join('')}</div>
      <div class="card" style="margin-top:16px"><h3>Today's routine (10 minutes of admin per class)</h3><ol class="muted" style="margin:0">
      <li><b>Before class:</b> open the student's <i>Dashboard</i> → check “Re-teach” and “Review due”. Read the chapter notes in <i>Teach</i>.</li>
      <li><b>In class:</b> starter quiz → teach with the worked examples → practice questions → exit quiz.</li>
      <li><b>After class:</b> “Log lesson” (tick the topics → they become <i>Taught</i>), set homework, record any score with marks-lost reasons.</li></ol></div>`;
    view().querySelectorAll('[data-copy]').forEach((b) => (b.onclick = () => copy(studentLink(state.students.find((s) => s.id === b.dataset.copy)))));
  }

  /* ---------- student form ---------- */
  function studentForm(st) {
    setNav(st ? 'st-' + st.id : 'new', st ? 'Edit student' : 'Add student');
    const subs = st ? parseJSON(st.subjects, []) : SUBJ.slice();
    view().innerHTML = `<form class="card" style="max-width:640px" id="sf"><h2>${st ? 'Edit' : 'Add'} student</h2>
      <label>Name</label><input name="name" required value="${h(st?.name || '')}">
      <label>Student link</label><div class="row" style="gap:4px;flex-wrap:nowrap"><span class="tiny" style="white-space:nowrap">${location.host}/</span><input name="slug" placeholder="rafid" value="${h(st?.slug || '')}" pattern="[a-z0-9][a-z0-9-]{1,39}" title="small letters, numbers and dashes"></div>
      <div class="tiny">Leave empty to make it from the name. Anyone who knows this link can open his page, so use a first name or nickname you're happy to share.</div>
      <label>Subjects</label>${SUBJ.map((k) => `<label class="check"><input type="checkbox" name="subjects" value="${k}" ${subs.includes(k) ? 'checked' : ''}> ${S[k].name} (${S[k].code})</label>`).join('')}
      <label>Exam session</label><select name="exam_session">${(() => { const cur = st?.exam_session || 'May/June 2028'; const opts = ['February/March', 'May/June', 'October/November'].flatMap((m) => [2027, 2028, 2029].map((y) => `${m} ${y}`)); if (!opts.includes(cur)) opts.unshift(cur); return opts.map((o) => `<option ${o === cur ? 'selected' : ''}>${h(o)}</option>`).join(''); })()}</select>
      <label>Target grades</label><input name="target" placeholder="e.g. A* Maths, A* Computer Science" value="${h(st?.target || '')}">
      <label>Private notes (only you see these)</label><textarea name="notes">${h(st?.notes || '')}</textarea>
      <label class="check"><input type="checkbox" name="show_progress" ${!st || st.show_progress ? 'checked' : ''}> Show his progress, scores and homework on his student page</label>
      <div class="row" style="margin-top:16px"><button class="btn primary">${st ? 'Save' : 'Create student'}</button>${st ? `<button type="button" class="btn danger" id="del">Delete student</button>` : ''}</div></form>`;
    const f = $('#sf');
    f.onsubmit = async (e) => {
      e.preventDefault();
      const body = { name: f.name.value, slug: f.slug.value.trim().toLowerCase(), subjects: checked(f, 'subjects'), exam_session: f.exam_session.value, target: f.target.value, notes: f.notes.value, show_progress: f.show_progress.checked };
      try {
        if (st) { await api('students/' + st.id, { method: 'PUT', body }); toast('Saved'); }
        else { const r = await api('students', { method: 'POST', body }); st = { id: r.id }; toast('Student created — link: /' + r.slug); }
      } catch (err) { alert(err.message); return; }
      state.students = await api('students'); navStudents();
      location.hash = '#/st/' + st.id;
    };
    if (st) $('#del').onclick = async () => {
      if (!confirm(`Delete ${st.name} and ALL his progress records? This cannot be undone.`)) return;
      await api('students/' + st.id, { method: 'DELETE' });
      state.students = await api('students'); navStudents(); location.hash = '#/';
    };
  }

  /* ---------- student view ---------- */
  async function studentView(id, tab) {
    const st = state.students.find((s) => s.id === id);
    if (!st) return home();
    if (tab === 'edit') return studentForm(st);
    setNav('st-' + id, `<a href="#/">Dashboard</a> › ${h(st.name)}`);
    state.ov = await api(`students/${id}/overview`);
    const ov = state.ov;
    ov.subs = parseJSON(ov.student.subjects, []).filter((x) => S[x]);
    ov.ev = OLT.evidence(ov.assessments);
    ov.pmap = Object.fromEntries(ov.progress.map((p) => [p.topic_id, p]));
    const tabs = [['dash', 'Dashboard'], ['topics', 'Topic tracker'], ['tests', 'Scores & tests'], ['lessons', 'Lessons & homework'], ['report', 'Progress report']];
    view().innerHTML = `<div class="row"><h1 style="margin:0">${h(st.name)}</h1><span class="spacer"></span>
      <button class="btn sm" id="cp">🔗 Copy student link</button><a class="btn sm" href="${studentLink(st)}" target="_blank">👁 View as student</a><button class="btn sm" id="cpp">👪 Copy parent link</button><a class="btn sm" href="${parentLink(st)}" target="_blank">👪 View as parent</a>
      <a class="btn sm" href="#/st/${id}/edit">✏️ Edit</a></div>
      <div class="tiny">${ov.subs.map((k) => S[k]?.short).join(' · ')}${st.exam_session ? ' — exam ' + h(st.exam_session) : ''}${st.target ? ' — target ' + h(st.target) : ''}</div>
      <div class="tabs">${tabs.map(([k, l]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${l}</button>`).join('')}</div><div id="tab"></div>`;
    $('#cp').onclick = () => copy(studentLink(st));
    $('#cpp').onclick = () => copy(parentLink(st));
    view().querySelectorAll('.tabs button').forEach((b) => (b.onclick = () => (location.hash = `#/st/${id}/${b.dataset.t}`)));
    ({ dash: tabDash, topics: tabTopics, tests: tabTests, lessons: tabLessons, report: tabReport }[tab] || tabDash)(st);
  }
  const reload = (st, tab) => studentView(st.id, tab);

  function subjStats(k) {
    const { pmap, ev, assessments } = state.ov;
    const ids = SYL.order[k];
    const counts = [0, 0, 0, 0, 0, 0];
    ids.forEach((t) => counts[pmap[t]?.status || 0]++);
    const taught = ids.length - counts[0];
    const as = assessments.filter((a) => a.subject === k);
    const exams = as.filter((a) => a.kind === 'past_paper' || a.kind === 'mock').slice(0, 3);
    const examAvg = exams.length ? Math.round(exams.reduce((x, a) => x + a.score / a.max, 0) / exams.length * 100) : null;
    const grade = examAvg != null ? OLT.gradeFor(examAvg, parseJSON(state.settings['thr_' + k], null)) : null;
    return { ids, counts, taught, total: ids.length, as, examAvg, grade };
  }

  function tabDash(st) {
    const ov = state.ov, el = $('#tab');
    const now = today();
    const inDays = (a, d0, d1) => { const d = OLT.daysBetween(a.date, now); return d >= d0 && d < d1; };
    const recent = ov.assessments.filter((a) => inDays(a, 0, 30)), prev = ov.assessments.filter((a) => inDays(a, 30, 60));
    const avg = (L) => (L.length ? Math.round(L.reduce((x, a) => x + a.score / a.max, 0) / L.length * 100) : null);
    const a1 = avg(recent), a0 = avg(prev);
    const hw = ov.lessons.filter((l) => l.hw_status && l.hw_status !== 'none');
    const hwDone = hw.filter((l) => l.hw_status === 'done').length;
    const hwRate = hw.filter((l) => l.hw_status !== 'set').length ? Math.round(hwDone / hw.filter((l) => l.hw_status !== 'set').length * 100) : null;
    const month = now.slice(0, 7);
    const mins = ov.lessons.filter((l) => (l.date || '').startsWith(month)).reduce((x, l) => x + (l.minutes || 0), 0);
    const totalTopics = ov.subs.reduce((n, k) => n + SYL.order[k].length, 0);
    const taught = ov.subs.reduce((n, k) => n + subjStats(k).taught, 0);

    // action lists
    const reteach = [], review = [], next = [];
    for (const k of ov.subs) {
      let addedNext = 0;
      for (const t of SYL.order[k]) {
        const p = ov.pmap[t], e = ov.ev[t];
        if (p && p.status >= 1 && e && e.pct < 60) reteach.push({ t, e });
        const r = OLT.reviewDue(p, e); if (r && r.overdue) review.push({ t, r });
        if ((!p || p.status === 0) && addedNext < 2) { next.push(t); addedNext++; }
      }
    }
    reteach.sort((a, b) => a.e.pct - b.e.pct);
    const hwOut = ov.lessons.filter((l) => l.hw_status === 'set');
    const tl = (t) => `<a href="#/learn/${SYL.byId[t].subject}/${t}"><b>${t.replace(/^[a-z]+/, '')}</b> ${h(SYL.byId[t].title)}</a> <span class="tiny">${S[SYL.byId[t].subject].short}</span>`;

    const errTot = {};
    ov.assessments.forEach((a) => { const e = parseJSON(a.errors, {}); for (const [k, v] of Object.entries(e)) errTot[k] = (errTot[k] || 0) + (Number(v) || 0); });
    const errSum = Object.values(errTot).reduce((x, y) => x + y, 0);

    el.innerHTML = `<div class="grid g4">
      <div class="card kpi"><div class="l">Syllabus taught</div><div class="v">${totalTopics ? Math.round(taught / totalTopics * 100) : 0}%</div><div class="tiny">${taught} of ${totalTopics} topics</div></div>
      <div class="card kpi"><div class="l">Average score · 30 days</div><div class="v">${a1 == null ? '—' : a1 + '%'}</div>${a1 != null && a0 != null ? `<div class="d ${a1 >= a0 ? 'up' : 'down'}">${a1 >= a0 ? '▲' : '▼'} ${Math.abs(a1 - a0)} pts vs previous 30 days</div>` : '<div class="tiny">from ' + recent.length + ' results</div>'}</div>
      <div class="card kpi"><div class="l">Homework completed</div><div class="v">${hwRate == null ? '—' : hwRate + '%'}</div><div class="tiny">${hwOut.length} outstanding</div></div>
      <div class="card kpi"><div class="l">Teaching time · this month</div><div class="v">${Math.round(mins / 6) / 10} h</div><div class="tiny">${ov.lessons.filter((l) => (l.date || '').startsWith(month)).length} lessons</div></div></div>

      <div class="row no-print" style="margin:16px 0 4px"><button class="btn primary sm" id="qlesson">＋ Log lesson</button><button class="btn sm" id="qtest">＋ Record score</button></div>

      <div class="grid g2" style="margin-top:12px">
        <div class="card"><h3>🔴 Re-teach now</h3>${reteach.length ? '<ul>' + reteach.slice(0, 8).map((x) => `<li>${tl(x.t)} — <b class="down">${x.e.pct}%</b> over ${x.e.n} result(s)</li>`).join('') + '</ul>' : '<p class="muted">Nothing below 60%. 👍</p>'}</div>
        <div class="card"><h3>🔁 Review due (spaced re-test)</h3>${review.length ? '<ul>' + review.slice(0, 8).map((x) => `<li>${tl(x.t)} — due ${fmtDate(x.r.due)} <span class="tiny">(${x.r.gap}-day gap)</span></li>`).join('') + '</ul>' : '<p class="muted">No secure topic is due for a re-test.</p>'}<p class="tiny">Secure topics are re-tested after 7, then 21, then 60 days so they stay in long-term memory.</p></div>
        <div class="card"><h3>➡️ Teach next (syllabus order)</h3>${next.length ? '<ul>' + next.map((t) => `<li>${tl(t)}</li>`).join('') + '</ul>' : '<p class="muted">Every topic has been started.</p>'}</div>
        <div class="card"><h3>📝 Homework outstanding</h3>${hwOut.length ? '<ul>' + hwOut.map((l) => `<li>${subjChip(l.subject)} ${h(l.homework)} <span class="tiny">set ${fmtDate(l.date)}</span></li>`).join('') + '</ul>' : '<p class="muted">None.</p>'}</div>
      </div>

      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h3>📈 Score trend</h3>${ov.assessments.length ? '<canvas id="trend" height="220"></canvas>' : '<p class="muted">Record scores to see the trend.</p>'}</div>
        <div class="card"><h3>🎯 Where marks are lost</h3>${errSum ? '<canvas id="errs" height="220"></canvas>' : '<p class="muted">When you record a test, enter how many marks were lost for each reason. This shows whether he needs more teaching (concept gaps) or more exam technique (careless, misread, accuracy).</p>'}</div>
      </div>

      <h2 style="margin-top:22px">Mastery map</h2>
      <div class="grid g2">${ov.subs.map((k) => {
        const s = subjStats(k);
        return `<div class="card"><div class="row"><h3 style="margin:0">${subjChip(k)} <span class="tiny">${S[k].code}</span></h3><span class="spacer"></span>
          ${s.examAvg != null ? `<span class="tag">Past papers/mocks: ${s.examAvg}%${s.grade ? ' ≈ ' + s.grade : ''}</span>` : ''}</div>
          <div class="tiny" style="margin:6px 0">${s.taught}/${s.total} taught · ${s.counts[4] + s.counts[5]} secure or better</div>
          <div class="heat">${s.ids.map((t) => { const p = ov.pmap[t]; const e = ov.ev[t]; return `<div class="cell st${p?.status || 0}" title="${t} ${h(SYL.byId[t].title)} — ${STATUS[p?.status || 0].label}${e ? ' · evidence ' + e.pct + '%' : ''}" data-t="${t}">${t.replace(/^[a-z]+/, '')}</div>`; }).join('')}</div></div>`;
      }).join('')}</div>
      <div class="legend">${STATUS.map((s) => `<span><i class="st${s.n}"></i>${s.label}</span>`).join('')}</div>`;

    el.querySelectorAll('.cell').forEach((c) => (c.onclick = () => topicModal(st, c.dataset.t)));
    $('#qlesson').onclick = () => lessonModal(st);
    $('#qtest').onclick = () => testModal(st);

    if (ov.assessments.length && window.Chart) {
      const ds = ov.subs.map((k) => {
        const pts = ov.assessments.filter((a) => a.subject === k).sort((a, b) => a.date.localeCompare(b.date)).map((a) => ({ x: a.date, y: Math.round(a.score / a.max * 100), t: a.title }));
        return { label: S[k].short, data: pts, borderColor: S[k].color, backgroundColor: S[k].color, tension: .25, pointRadius: 4 };
      }).filter((d) => d.data.length);
      const labels = [...new Set(ov.assessments.map((a) => a.date))].sort();
      state.charts.push(new Chart($('#trend'), {
        type: 'line', data: { labels, datasets: ds.map((d) => ({ ...d, data: labels.map((l) => { const p = d.data.filter((x) => x.x === l); return p.length ? Math.round(p.reduce((s, x) => s + x.y, 0) / p.length) : null; }), spanGaps: true })) },
        options: { scales: { y: { min: 0, max: 100, ticks: { callback: (v) => v + '%' } } }, plugins: { legend: { position: 'bottom' } } }
      }));
    }
    if (errSum && window.Chart) {
      const keys = ERRORS.filter(([k]) => errTot[k]);
      state.charts.push(new Chart($('#errs'), {
        type: 'bar', data: { labels: keys.map(([, l]) => l), datasets: [{ data: keys.map(([k]) => errTot[k]), backgroundColor: '#6366f1', borderRadius: 6 }] },
        options: { indexAxis: 'y', plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => `${c.raw} marks (${Math.round(c.raw / errSum * 100)}%)` } } } }
      }));
    }
  }

  function topicModal(st, t) {
    const p = state.ov.pmap[t] || { status: 0, confidence: 0, note: '' };
    const e = state.ov.ev[t];
    const sg = OLT.suggest(e);
    const m = modal(`<h3>${t.replace(/^[a-z]+/, '')} ${h(SYL.byId[t].title)}</h3><p class="tiny">${h(SYL.byId[t].outline)}</p>
      ${e ? `<p>Evidence: <b>${e.pct}%</b> (weighted last ${Math.min(3, e.n)} of ${e.n} results). Suggested stage: <b>${sg.label}</b></p>` : '<p class="muted">No scores recorded for this topic yet.</p>'}
      <label>Stage</label><select id="ts">${STATUS.map((s) => `<option value="${s.n}" ${s.n === (p.status || 0) ? 'selected' : ''}>${s.label} — ${s.desc}</option>`).join('')}</select>
      <label>Student's own confidence (ask him 1–5)</label><select id="tc">${[0, 1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${n === (p.confidence || 0) ? 'selected' : ''}>${n ? '★'.repeat(n) : 'Not asked'}</option>`).join('')}</select>
      <label>Note (misconceptions, what to revisit)</label><textarea id="tn">${h(p.note || '')}</textarea>
      <div class="row" style="margin-top:14px"><button class="btn primary" id="tsave">Save</button><a class="btn" href="#/learn/${SYL.byId[t].subject}/${t}">Open notes</a><span class="spacer"></span><button class="btn ghost" data-close>Close</button></div>`);
    $('#tsave', m).onclick = async () => {
      await api('progress', { method: 'PUT', body: { student_id: st.id, topic_id: t, status: +$('#ts', m).value, confidence: +$('#tc', m).value, note: $('#tn', m).value } });
      m.remove(); toast('Saved'); reload(st, location.hash.split('/')[3] || 'dash');
    };
  }

  function tabTopics(st) {
    const ov = state.ov, el = $('#tab');
    const k0 = sessionStorage.getItem('olt_subj') && ov.subs.includes(sessionStorage.getItem('olt_subj')) ? sessionStorage.getItem('olt_subj') : ov.subs[0];
    if (!k0) { el.innerHTML = '<p>No subjects selected for this student.</p>'; return; }
    const draw = (k) => {
      sessionStorage.setItem('olt_subj', k);
      const s = subjStats(k);
      el.innerHTML = `<div class="row"><select id="tsub" style="width:auto">${subjOptions(k, ov.subs)}</select><span class="tiny">${s.taught}/${s.total} taught · change a stage and it saves instantly. "Evidence" = weighted score from recorded tests.</span></div>
      <div class="legend">${STATUS.map((x) => `<span><i class="st${x.n}"></i>${x.label}: ${h(x.desc)}</span>`).join('')}</div>
      ${S[k].units.map((u) => `<div class="unit card" style="padding:10px 0 0;margin-top:12px"><h4 style="padding:0 12px">${u.n}. ${h(u.title)}</h4>
        ${u.topics.map(([t, title]) => {
          const p = ov.pmap[t], e = ov.ev[t], sg = OLT.suggest(e), r = OLT.reviewDue(p, e);
          return `<div class="trow"><span class="id">${t.replace(/^[a-z]+/, '')}</span><span><a href="#/learn/${k}/${t}">${h(title)}</a>${p?.note ? ` <span class="tiny">📝 ${h(p.note.slice(0, 60))}</span>` : ''}${r?.overdue ? ' <span class="tag">🔁 review due</span>' : ''}</span>
          <select data-t="${t}" class="st${p?.status || 0}">${STATUS.map((x) => `<option value="${x.n}" ${x.n === (p?.status || 0) ? 'selected' : ''}>${x.label}</option>`).join('')}</select>
          <span class="ev hide-sm" style="background:${OLT.evColor(e?.pct)}">${e ? e.pct + '% · ' + e.n : 'no data'}${sg && p && sg.st < (p.status || 0) && p.status >= 4 ? ' ⚠' : ''}</span>
          <button class="btn sm hide-sm" data-m="${t}">More</button></div>`;
        }).join('')}</div>`).join('')}`;
      $('#tsub').onchange = (e) => draw(e.target.value);
      el.querySelectorAll('select[data-t]').forEach((sel) => (sel.onchange = async () => {
        const t = sel.dataset.t, p = ov.pmap[t] || {};
        await api('progress', { method: 'PUT', body: { student_id: st.id, topic_id: t, status: +sel.value, confidence: p.confidence || 0, note: p.note || '' } });
        ov.pmap[t] = { ...p, topic_id: t, status: +sel.value, secure_on: +sel.value >= 4 ? (p.secure_on || today()) : '' };
        sel.className = 'st' + sel.value; toast('Saved');
      }));
      el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => topicModal(st, b.dataset.m)));
    };
    draw(k0);
  }

  function testModal(st, a) {
    const subs = state.ov.subs;
    const k = a?.subject || subs[0];
    const errs = a ? parseJSON(a.errors, {}) : {};
    const m = modal(`<h3>${a ? 'Edit' : 'Record'} score</h3><form id="tf">
      <div class="grid g2" style="gap:8px"><div><label>Subject</label><select name="subject">${subjOptions(k, subs)}</select></div>
      <div><label>Type</label><select name="kind">${KINDS.map(([v, l]) => `<option value="${v}" ${v === (a?.kind || 'classwork') ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div>
      <label>Title</label><input name="title" required placeholder="e.g. Simultaneous equations test / 4024 June 2024 Paper 12" value="${h(a?.title || '')}">
      <div class="grid g4" style="gap:8px"><div><label>Score</label><input name="score" type="number" step="0.5" min="0" required value="${a?.score ?? ''}"></div>
      <div><label>Out of</label><input name="max" type="number" step="0.5" min="1" required value="${a?.max ?? ''}"></div>
      <div><label>Date</label><input name="date" type="date" value="${a?.date || today()}"></div>
      <div><label>Minutes taken</label><input name="minutes" type="number" min="0" value="${a?.minutes || ''}"></div></div>
      <label>Paper / component (optional)</label><input name="paper" placeholder="e.g. Paper 2 (calculator)" value="${h(a?.paper || '')}">
      <label>Topics this tested</label><div id="tpk">${topicPicker(k, a ? parseJSON(a.topic_ids, []) : [])}</div>
      <label>Marks lost — why? (best guess is fine)</label><div class="grid g4" style="gap:6px">${ERRORS.map(([v, l]) => `<div><span class="tiny">${l}</span><input type="number" min="0" step="0.5" name="err_${v}" value="${errs[v] || ''}"></div>`).join('')}</div>
      <label>Notes</label><textarea name="notes" placeholder="Misconceptions seen, questions to redo…">${h(a?.notes || '')}</textarea>
      <div class="row" style="margin-top:14px"><button class="btn primary">Save</button>${a ? '<button type="button" class="btn danger" id="tdel">Delete</button>' : ''}<span class="spacer"></span><button type="button" class="btn ghost" data-close>Cancel</button></div></form>`, true);
    const f = $('#tf', m);
    wireTopicPicker(m);
    f.subject.onchange = () => { $('#tpk', m).innerHTML = topicPicker(f.subject.value, []); wireTopicPicker(m); };
    f.onsubmit = async (e) => {
      e.preventDefault();
      const errors = {}; ERRORS.forEach(([v]) => { const x = +f['err_' + v].value; if (x) errors[v] = x; });
      if (+f.score.value > +f.max.value) return alert('Score cannot be more than the maximum.');
      const body = { student_id: st.id, subject: f.subject.value, kind: f.kind.value, title: f.title.value, score: +f.score.value, max: +f.max.value, date: f.date.value, minutes: +f.minutes.value || 0, paper: f.paper.value, topic_ids: checked(f, 'topics'), errors, notes: f.notes.value };
      if (a) await api('assessments/' + a.id, { method: 'PUT', body }); else await api('assessments', { method: 'POST', body });
      m.remove(); toast('Saved'); reload(st, location.hash.split('/')[3] || 'tests');
    };
    if (a) $('#tdel', m).onclick = async () => { if (!confirm('Delete this score?')) return; await api('assessments/' + a.id, { method: 'DELETE' }); m.remove(); reload(st, 'tests'); };
  }

  function tabTests(st) {
    const ov = state.ov, el = $('#tab');
    el.innerHTML = `<div class="row"><button class="btn primary" id="add">＋ Record score</button><span class="tiny">Tip: for past papers, tick every topic the questions covered so the tracker can spot weak topics.</span></div>
      <div class="card tbl-wrap" style="margin-top:12px;padding:0"><table><thead><tr><th>Date</th><th>Subject</th><th>Title</th><th>Type</th><th>Score</th><th>Topics</th><th></th></tr></thead><tbody>
      ${ov.assessments.map((a) => { const p = Math.round(a.score / a.max * 100); return `<tr><td>${fmtDate(a.date)}</td><td>${subjChip(a.subject)}</td><td>${h(a.title)}${a.source === 'student' ? ' <span class="tag">by student</span>' : ''}${a.notes ? `<div class="tiny">${h(a.notes)}</div>` : ''}${(() => { const d = parseJSON(a.details, []); if (!d.length && a.source === 'student' && a.kind === 'quiz') return '<div class="tiny" style="color:#94a3b8">Answers not recorded (quiz taken before the answer-tracking update)</div>'; return d.length ? `<details class="qa"><summary>👁 See his answers (${d.filter((x) => x.ok).length} right, ${d.filter((x) => !x.ok).length} wrong)</summary><ol>${d.map((x) => `<li class="${x.ok ? 'ok' : 'bad'}"><div>${OLT.mdInline(x.q)}</div><div>${x.ok ? '✅' : '❌'} His answer: <b>${OLT.mdInline(x.a)}</b>${x.ok ? '' : ` · Correct: <b>${OLT.mdInline(x.c)}</b>`}</div></li>`).join('')}</ol></details>` : ''; })()}</td>
        <td>${h((KINDS.find((x) => x[0] === a.kind) || [0, a.kind])[1])}</td><td><b style="background:${OLT.evColor(p)};padding:2px 6px;border-radius:6px">${a.score}/${a.max} (${p}%)</b></td>
        <td>${parseJSON(a.topic_ids, []).map((t) => `<span class="tag">${t.replace(/^[a-z]+/, '')}</span>`).join('')}</td><td><button class="btn sm" data-e="${a.id}">Edit</button></td></tr>`; }).join('') || '<tr><td colspan="7" class="empty-state">No scores yet.</td></tr>'}</tbody></table></div>`;
    $('#add').onclick = () => testModal(st);
    el.querySelectorAll('[data-e]').forEach((b) => (b.onclick = () => testModal(st, ov.assessments.find((a) => a.id === b.dataset.e))));
  }

  function lessonModal(st, l) {
    const subs = state.ov.subs;
    const k = l?.subject || subs[0];
    const m = modal(`<h3>${l ? 'Edit' : 'Log'} lesson</h3><form id="lf">
      <div class="grid g3" style="gap:8px"><div><label>Date</label><input type="date" name="date" value="${l?.date || today()}"></div>
      <div><label>Subject</label><select name="subject">${subjOptions(k, subs)}</select></div><div><label>Minutes</label><input type="number" name="minutes" value="${l?.minutes ?? 60}"></div></div>
      <label>Topics covered</label><div id="lpk">${topicPicker(k, l ? parseJSON(l.topic_ids, []) : [])}</div>
      ${l ? '' : '<label class="check"><input type="checkbox" name="mark" checked> Mark these topics as <b>Taught</b> (only if not already further along)</label>'}
      <label>What we did / what he found hard</label><textarea name="summary">${h(l?.summary || '')}</textarea>
      <label>Homework set</label><input name="homework" placeholder="e.g. Practice Q1–3 on m2.5 + quiz" value="${h(l?.homework || '')}">
      <div class="grid g2" style="gap:8px"><div><label>Homework status</label><select name="hw_status">${[['none', 'No homework'], ['set', 'Set (not checked yet)'], ['done', 'Done well'], ['late', 'Done late / partly'], ['missed', 'Not done']].map(([v, t]) => `<option value="${v}" ${(l?.hw_status || 'set') === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
      <div><label>Focus & effort in class (1–5)</label><select name="focus">${[0, 1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${n === (l?.focus || 0) ? 'selected' : ''}>${n || '—'}</option>`).join('')}</select></div></div>
      <div class="row" style="margin-top:14px"><button class="btn primary">Save</button>${l ? '<button type="button" class="btn danger" id="ldel">Delete</button>' : ''}<span class="spacer"></span><button type="button" class="btn ghost" data-close>Cancel</button></div></form>`, true);
    const f = $('#lf', m);
    wireTopicPicker(m);
    f.subject.onchange = () => { $('#lpk', m).innerHTML = topicPicker(f.subject.value, []); wireTopicPicker(m); };
    f.onsubmit = async (e) => {
      e.preventDefault();
      const topics = checked(f, 'topics');
      const hwStatus = f.homework.value.trim() ? f.hw_status.value : 'none';
      const body = { student_id: st.id, date: f.date.value, subject: f.subject.value, minutes: +f.minutes.value, topic_ids: topics, summary: f.summary.value, homework: f.homework.value, hw_status: hwStatus, focus: +f.focus.value };
      if (l) await api('lessons/' + l.id, { method: 'PUT', body }); else await api('lessons', { method: 'POST', body });
      if (!l && f.mark.checked) {
        for (const t of topics) {
          const p = state.ov.pmap[t];
          if (!p || !p.status) await api('progress', { method: 'PUT', body: { student_id: st.id, topic_id: t, status: 1, confidence: p?.confidence || 0, note: p?.note || '' } });
        }
      }
      m.remove(); toast('Lesson saved'); reload(st, location.hash.split('/')[3] || 'lessons');
    };
    if (l) $('#ldel', m).onclick = async () => { if (!confirm('Delete this lesson?')) return; await api('lessons/' + l.id, { method: 'DELETE' }); m.remove(); reload(st, 'lessons'); };
  }

  function tabLessons(st) {
    const ov = state.ov, el = $('#tab');
    const hwLabel = { none: '—', set: '🟡 Set', done: '🟢 Done', late: '🟠 Late/partial', missed: '🔴 Not done' };
    el.innerHTML = `<div class="row"><button class="btn primary" id="add">＋ Log lesson</button></div>
      <div class="card tbl-wrap" style="margin-top:12px;padding:0"><table><thead><tr><th>Date</th><th>Subject</th><th>Topics</th><th>Summary</th><th>Homework</th><th>Focus</th><th></th></tr></thead><tbody>
      ${ov.lessons.map((l) => `<tr><td>${fmtDate(l.date)}<div class="tiny">${l.minutes} min</div></td><td>${subjChip(l.subject)}</td><td>${parseJSON(l.topic_ids, []).map((t) => `<span class="tag">${t.replace(/^[a-z]+/, '')}</span>`).join('')}</td>
      <td>${h(l.summary)}</td><td>${h(l.homework)}<div class="tiny">${hwLabel[l.hw_status] || ''}</div>${l.hw_status === 'set' ? `<div class="row" style="gap:4px;margin-top:4px">${['done', 'late', 'missed'].map((s) => `<button class="btn sm" data-hw="${l.id}" data-s="${s}">${hwLabel[s]}</button>`).join('')}</div>` : ''}</td>
      <td>${l.focus ? '★'.repeat(l.focus) : '—'}</td><td><button class="btn sm" data-e="${l.id}">Edit</button></td></tr>`).join('') || '<tr><td colspan="7" class="empty-state">No lessons logged yet.</td></tr>'}</tbody></table></div>`;
    $('#add').onclick = () => lessonModal(st);
    el.querySelectorAll('[data-e]').forEach((b) => (b.onclick = () => lessonModal(st, ov.lessons.find((x) => x.id === b.dataset.e))));
    el.querySelectorAll('[data-hw]').forEach((b) => (b.onclick = async () => {
      const l = ov.lessons.find((x) => x.id === b.dataset.hw);
      await api('lessons/' + l.id, { method: 'PUT', body: { ...l, topic_ids: parseJSON(l.topic_ids, []), hw_status: b.dataset.s } });
      reload(st, 'lessons');
    }));
  }

  /* ---------- progress reports: auto-generated draft, fully editable, saved, optionally shown on the parent page ---------- */
  async function tabReport(st) {
    const el = $('#tab');
    const list = await api('reports?student_id=' + st.id);
    el.innerHTML = `<div class="row"><button class="btn primary" id="rgen">✨ Generate new report</button><span class="tiny">Creates a draft from his tracker data. You can edit every word, add your own sections, save, print, and choose whether his parents see it.</span></div>
      <div class="card tbl-wrap" style="margin-top:12px;padding:0"><table><thead><tr><th>Report</th><th>Period</th><th>Last updated</th><th>Parent page</th><th></th></tr></thead><tbody>
      ${list.map((r) => { const d = parseJSON(r.data, {}); return `<tr><td><b>${h(r.title || 'Progress report')}</b></td><td>${h(d.from || '')} → ${h(d.to || '')}</td><td>${fmtDate((r.updated_at || '').slice(0, 10))}</td>
        <td>${r.published ? '<span class="pill ok">Visible</span>' : '<span class="pill">Hidden</span>'}</td><td><button class="btn sm" data-open="${r.id}">✏️ Open</button> <button class="btn sm" data-del="${r.id}">🗑</button></td></tr>`; }).join('') || '<tr><td colspan="5" class="muted">No reports yet — click “Generate new report”.</td></tr>'}</tbody></table></div><div id="redit"></div>`;
    $('#rgen').onclick = () => reportEditor(st, { title: `Progress report — ${new Date().toLocaleString('en-GB', { month: 'long', year: 'numeric' })}`, data: autoReport(st, 30), published: 0 });
    el.querySelectorAll('[data-open]').forEach((b) => (b.onclick = () => { const r = list.find((x) => x.id === b.dataset.open); reportEditor(st, { ...r, data: parseJSON(r.data, {}) }); }));
    el.querySelectorAll('[data-del]').forEach((b) => (b.onclick = async () => { if (!confirm('Delete this report?')) return; await api('reports/' + b.dataset.del, { method: 'DELETE' }); tabReport(st); }));
  }

  function autoReport(st, days, from0, to0) {
    const ov = state.ov;
    const to = to0 || today(), from = from0 || new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
    const inP = (d) => d >= from && d <= to;
    const ls = ov.lessons.filter((l) => inP(l.date));
    const hw = ls.filter((l) => l.homework && l.hw_status && l.hw_status !== 'none');
    const hwChecked = hw.filter((l) => l.hw_status !== 'set'), hwDone = hw.filter((l) => l.hw_status === 'done').length;
    const as = ov.assessments.filter((a) => inP(a.date));
    const pct = (arr) => arr.length ? Math.round(arr.reduce((x, a) => x + a.score / a.max, 0) / arr.length * 100) : null;
    const name = st.name.split(' ')[0];
    const table = ov.subs.map((k) => { const s = subjStats(k); const r = pct(s.as.filter((a) => inP(a.date)));
      return { subject: `${S[k].short} (${S[k].code})`, taught: `${Math.round(s.taught / s.total * 100)}% (${s.taught}/${s.total})`, secure: String(s.counts[4] + s.counts[5]), avg: r == null ? '—' : r + '%', exam: s.examAvg != null ? s.examAvg + '%' + (s.grade ? ' (≈ grade ' + s.grade + ')' : '') : '—' }; });
    const ev = Object.entries(ov.ev);
    const strong = ev.filter(([, e]) => e.pct >= 80).sort((a, b) => b[1].pct - a[1].pct).slice(0, 6).map(([t, e]) => `- ${SYL.byId[t]?.title || t} (${e.pct}%)`);
    const weak = ev.filter(([, e]) => e.pct < 60).sort((a, b) => a[1].pct - b[1].pct).slice(0, 6).map(([t, e]) => `- ${SYL.byId[t]?.title || t} (${e.pct}%)`);
    const hours = Math.round(ls.reduce((x, l) => x + (+l.minutes || 0), 0) / 6) / 10;
    const avg = pct(as);
    return {
      from, to, exam: st.exam_session || '', table,
      sections: [
        { title: 'Overall summary', text: `Between ${fmtDate(from)} and ${fmtDate(to)}, ${name} attended **${ls.length} classes** (${hours} hours)${as.length ? `, took **${as.length} tests and quizzes** with an average of **${avg}%**` : ''}${hwChecked.length ? `, and did **${hwDone} of ${hwChecked.length}** checked homework tasks well` : ''}.\n\n` },
        { title: 'Strengths', text: strong.length ? strong.join('\n') : '' },
        { title: 'Areas to improve', text: weak.length ? weak.join('\n') : '' },
        { title: 'Homework and effort', text: hw.length ? `Homework set: ${hw.length} · done well: ${hwDone} · late: ${hw.filter((l) => l.hw_status === 'late').length} · not done: ${hw.filter((l) => l.hw_status === 'missed' || l.hw_status === 'not_done').length} · not yet checked: ${hw.length - hwChecked.length}` : '' },
        { title: "Teacher's comments", text: '' },
        { title: 'Next steps and targets', text: weak.length ? weak.slice(0, 3).map((x) => x.replace(/^- /, '- Practise ').replace(/ \(\d+%\)$/, '')).join('\n') : '' }
      ]
    };
  }

  function reportEditor(st, rep) {
    const box = $('#redit');
    const d = rep.data;
    const draw = () => {
      box.innerHTML = `<div class="card rep-edit" style="margin-top:14px">
        <div class="grid g2" style="gap:10px"><div><label>Report title</label><input id="rt" value="${h(rep.title || '')}"></div>
        <div class="row" style="gap:8px;align-items:flex-end"><div><label>From</label><input type="date" id="rf" value="${h(d.from)}"></div><div><label>To</label><input type="date" id="rto" value="${h(d.to)}"></div>
        <button class="btn sm" id="rrefresh" title="Recalculate the subject table for these dates (your text is kept)">🔄 Refresh numbers</button></div></div>
        <h3 style="margin-top:12px">Subject summary <span class="tiny">(auto — edit any cell)</span></h3>
        <table><thead><tr><th>Subject</th><th>Syllabus taught</th><th>Secure topics</th><th>Average score</th><th>Past papers / mocks</th></tr></thead><tbody>
        ${d.table.map((r, i) => `<tr>${['subject', 'taught', 'secure', 'avg', 'exam'].map((f) => `<td><input data-ti="${i}" data-tf="${f}" value="${h(r[f])}"></td>`).join('')}</tr>`).join('')}</tbody></table>
        ${d.sections.map((x, i) => `<div class="sec-ed"><div class="row" style="gap:6px"><input data-st="${i}" value="${h(x.title)}"><button class="btn sm" data-up="${i}">↑</button><button class="btn sm" data-rm="${i}">✕</button></div>
          <textarea data-sx="${i}" placeholder="Write here… (empty sections are not shown on the report). Use '- ' for bullet points, **bold** for bold.">${h(x.text)}</textarea></div>`).join('')}
        <button class="btn sm" id="radd">＋ Add section</button>
        <label class="check" style="margin-top:12px"><input type="checkbox" id="rpub" ${rep.published ? 'checked' : ''}> Show this report on the parent page</label>
        <div class="row" style="margin-top:10px"><button class="btn primary" id="rsave">💾 Save</button><button class="btn" id="rprint">🖨 Print / PDF</button><button class="btn" id="rclose">Close</button><span class="tiny" id="rmsg"></span></div></div>`;
      const collect = () => {
        rep.title = $('#rt').value; d.from = $('#rf').value; d.to = $('#rto').value; rep.published = $('#rpub').checked ? 1 : 0;
        box.querySelectorAll('[data-ti]').forEach((x) => (d.table[x.dataset.ti][x.dataset.tf] = x.value));
        box.querySelectorAll('[data-st]').forEach((x) => (d.sections[x.dataset.st].title = x.value));
        box.querySelectorAll('[data-sx]').forEach((x) => (d.sections[x.dataset.sx].text = x.value));
      };
      $('#rrefresh').onclick = () => { collect(); d.table = autoReport(st, 0, d.from, d.to).table; draw(); };
      $('#radd').onclick = () => { collect(); d.sections.push({ title: 'New section', text: '' }); draw(); };
      box.querySelectorAll('[data-rm]').forEach((b) => (b.onclick = () => { collect(); d.sections.splice(+b.dataset.rm, 1); draw(); }));
      box.querySelectorAll('[data-up]').forEach((b) => (b.onclick = () => { collect(); const i = +b.dataset.up; if (i > 0) [d.sections[i - 1], d.sections[i]] = [d.sections[i], d.sections[i - 1]]; draw(); }));
      $('#rclose').onclick = () => (box.innerHTML = '');
      $('#rsave').onclick = async () => {
        collect();
        const body = { student_id: st.id, title: rep.title, data: d, published: rep.published };
        if (rep.id) await api('reports/' + rep.id, { method: 'PUT', body }); else rep.id = (await api('reports', { method: 'POST', body })).id;
        toast('Report saved' + (rep.published ? ' — visible on the parent page' : ''));
        tabReport(st).then(() => reportEditor(st, rep));
      };
      $('#rprint').onclick = () => {
        collect();
        let pa = document.getElementById('print-area'); if (!pa) { pa = document.createElement('div'); pa.id = 'print-area'; document.body.appendChild(pa); }
        pa.innerHTML = OLT.reportHTML({ ...rep, data: d, updated_at: today() }, st.name);
        document.body.classList.add('print-report'); window.print();
        setTimeout(() => { document.body.classList.remove('print-report'); pa.innerHTML = ''; }, 500);
      };
    };
    draw();
    box.scrollIntoView({ behavior: 'smooth' });
  }

  /* ---------- teach: book chapters + syllabus topics ---------- */
  const chapterStatus = (ov, topics) => {
    if (!ov) return null;
    const pm = Object.fromEntries(ov.progress.map((p) => [p.topic_id, p.status]));
    const v = topics.map((t) => pm[t] || 0);
    return { avg: v.reduce((a, b) => a + b, 0) / v.length, taught: v.filter((x) => x >= 1).length, secure: v.filter((x) => x >= 4).length, n: v.length };
  };
  async function learnView(k, a, b) {
    if (!S[k]) k = 'maths';
    setNav('learn-' + k, `Teach › ${S[k].name} (${S[k].code})`);
    const content = await OLT.loadContent(k);
    const chs = SYL.chapters[k];
    const mode = a === 'ch' || !a ? 'ch' : 'topic';
    const chN = mode === 'ch' ? Number(b) || (chs.find((c) => c.doc) || chs[0]).n : null;
    const t = mode === 'topic' ? a : null;
    const ids = SYL.order[k];
    // every student is listed (those already taking this subject first); unlocking adds the subject automatically
    const studs = [...state.students].sort((x, y) => (parseJSON(y.subjects, []).includes(k) ? 1 : 0) - (parseJSON(x.subjects, []).includes(k) ? 1 : 0));
    view().innerHTML = `<div class="two-col"><aside class="card sticky topic-list" style="padding:10px">
      <div class="mode-switch" style="margin:2px 0 8px"><button class="${mode === 'ch' ? 'on' : ''}" data-v="ch">📖 Book chapters</button><button class="${mode === 'topic' ? 'on' : ''}" data-v="topic">📋 Syllabus topics</button></div>
      <div class="tiny" style="padding:2px 8px 6px">${h(S[k].version)} · <a href="${S[k].pdf}" target="_blank">syllabus page</a></div>
      <input id="tf" placeholder="Search…" style="margin:0 0 6px">
      ${mode === 'ch'
        ? `<div class="tiny" style="padding:0 8px 6px">${h(S[k].book.title)}</div>` + chs.map((c) => `<a href="#/learn/${k}/ch/${c.n}" class="${c.n === chN ? 'on' : ''}" data-q="${h((c.n + ' ' + c.title).toLowerCase())}"><span class="id">Ch ${c.n}</span><span>${h(c.title)} ${c.doc ? '<span class="tag" style="background:#dcfce7;color:#166534">full lessons</span>' : ''}</span></a>`).join('')
        : S[k].units.map((u) => `<div class="tiny" style="font-weight:800;margin:10px 8px 4px">${u.n}. ${h(u.title)}</div>${u.topics.map(([id, title]) => `<a href="#/learn/${k}/${id}" class="${id === t ? 'on' : ''}" data-q="${h((id + ' ' + title).toLowerCase())}"><span class="id">${id.replace(/^[a-z]+/, '')}</span><span>${h(title)}${content[id] ? '' : ' <span class="tiny">(outline)</span>'}</span></a>`).join('')}`).join('')}
      </aside><section><div class="card no-print" style="padding:12px;margin-bottom:6px"><div class="row" id="tact"></div></div><div id="notes"></div><div id="tmats"></div></section></div>`;
    view().querySelectorAll('aside .mode-switch button').forEach((bt) => (bt.onclick = () => (location.hash = bt.dataset.v === 'ch' ? `#/learn/${k}/ch` : `#/learn/${k}/${ids[0]}`)));
    $('#tf').oninput = (e) => { const q = e.target.value.toLowerCase(); view().querySelectorAll('.topic-list a[data-q]').forEach((x) => (x.style.display = x.dataset.q.includes(q) ? '' : 'none')); };
    const studSel = studs.length ? `<select id="ss" style="width:auto">${studs.map((s) => `<option value="${s.id}">${h(s.name)}</option>`).join('')}</select>` : '';
    let topicsHere;

    const unl = (st) => { try { return JSON.parse(st.unlocked || '[]'); } catch (e) { return []; } };
    const lockBtn = (key, keys) => {
      const b = document.createElement('button'); b.className = 'btn sm'; $('#mt').after(b);
      const paint = () => { const st = studs.find((x) => x.id === $('#ss').value); const on = st && unl(st).includes(key); b.textContent = on ? '🔓 Unlocked for student (click to lock)' : '🔒 Locked for student (click to unlock)'; b.dataset.on = on ? 1 : ''; };
      b.onclick = async () => { const st = studs.find((x) => x.id === $('#ss').value); const r = await api(`students/${st.id}/unlock`, { method: 'PUT', body: { keys, on: !b.dataset.on, subject: k } }); st.unlocked = JSON.stringify(r.unlocked); if (r.subjects) st.subjects = JSON.stringify(r.subjects); paint(); toast(b.dataset.on ? 'Unlocked — the student can open it now' : 'Locked'); };
      $('#ss').addEventListener('change', paint); paint();
    };
    if (mode === 'ch') {
      const c = chs.find((x) => x.n === chN) || chs[0];
      topicsHere = c.topics;
      const i = chs.indexOf(c);
      $('#tact').innerHTML = `${i > 0 ? `<a class="btn sm" href="#/learn/${k}/ch/${chs[i - 1].n}">← Ch ${chs[i - 1].n}</a>` : ''}${i < chs.length - 1 ? `<a class="btn sm" href="#/learn/${k}/ch/${chs[i + 1].n}">Ch ${chs[i + 1].n} →</a>` : ''}
        <span class="spacer"></span>${studSel}${studs.length ? `<button class="btn sm" id="mt">✔ Mark chapter taught</button><button class="btn sm" id="sl">🔗 Copy chapter link for student</button>` : ''}
        ${c.doc ? '<button class="btn sm" id="xs">⤵ Open all solutions</button>' : ''}<button class="btn sm" id="am">📎 Add material</button><button class="btn sm" onclick="window.print()">🖨 Print</button>`;
      const head = `<div class="row"><span class="pill">${h(S[k].code)} · ${h(S[k].book.title.split(',')[0])}</span></div><h2 style="margin-top:8px">Chapter ${c.n} — ${h(c.title)}</h2>
        <div class="sec-card out"><h3>Syllabus topics in this chapter</h3><div class="row" style="gap:6px">${c.topics.map((id) => `<a class="tag" href="#/learn/${k}/${id}">${id.replace(/^[a-z]+/, '')} ${h(SYL.byId[id].title)}</a>`).join('')}</div><p class="tiny" style="margin-bottom:0">${h(S[k].book.note)}</p></div>`;
      const doc = c.doc ? await OLT.loadDoc(k, c.doc) : null;
      $('#notes').innerHTML = `<div class="notes md">${head}</div><div id="docbody"></div>`;
      if (doc) OLT.renderDoc($('#docbody'), doc, { teacher: true, context: `Cambridge ${S[k].name} (${S[k].code}), book Chapter ${c.n}: ${c.title}` });
      else $('#docbody').innerHTML = `<div class="sec-card"><p>The full lesson-by-lesson plan for this chapter is in a later batch. Meanwhile, teach from the topic notes (each has a Bangla guide, easy version, worked examples, practice with solutions and a quiz):</p><ul>${c.topics.map((id) => `<li><a href="#/learn/${k}/${id}">${id.replace(/^[a-z]+/, '')} ${h(SYL.byId[id].title)}</a>${content[id] ? '' : ' <span class="tiny">(outline only so far)</span>'}</li>`).join('')}</ul></div>`;
      if ($('#xs')) $('#xs').onclick = () => { const all = view().querySelectorAll('details.sol'); const open = [...all].some((d) => !d.open); all.forEach((d) => (d.open = open)); $('#xs').textContent = open ? '⤴ Close all solutions' : '⤵ Open all solutions'; };
      if (studs.length) {
        lockBtn(`${k}:ch${c.n}`, [`${k}:ch${c.n}`, ...c.topics]);
        $('#mt').onclick = async () => {
          const sid = $('#ss').value; const ov = await api(`students/${sid}/overview`);
          let n = 0;
          for (const id of c.topics) { const p = ov.progress.find((x) => x.topic_id === id); if (!p || !p.status) { await api('progress', { method: 'PUT', body: { student_id: sid, topic_id: id, status: 1, confidence: p?.confidence || 0, note: p?.note || '' } }); n++; } }
          toast(n ? `${n} topic(s) marked as Taught` : 'Already taught');
        };
        $('#sl').onclick = () => copy(`${studentLink(studs.find((s) => s.id === $('#ss').value))}#ch=${k}-${c.n}`);
      }
      $('#am').onclick = () => materialModal({ subject: k, topic_id: c.topics[0] }, () => learnView(k, 'ch', c.n));
    } else {
      topicsHere = [t];
      const meta = OLT.subjectMeta(t);
      if (!meta) { location.hash = `#/learn/${k}/ch`; return; }
      const sw = OLT.modeSwitch('olt_mode_teacher', (md) => OLT.renderTopic($('#notes'), content[t], meta, { teacher: true, mode: md }));
      OLT.renderTopic($('#notes'), content[t], meta, { teacher: true, mode: sw.mode });
      const i = ids.indexOf(t);
      const inCh = chs.filter((c) => c.topics.includes(t)).map((c) => `<a class="btn sm" href="#/learn/${k}/ch/${c.n}">📖 Book ch ${c.n}</a>`).join('');
      $('#tact').innerHTML = `${i > 0 ? `<a class="btn sm" href="#/learn/${k}/${ids[i - 1]}">← Prev</a>` : ''}${i < ids.length - 1 ? `<a class="btn sm" href="#/learn/${k}/${ids[i + 1]}">Next →</a>` : ''}${inCh}
        <span class="spacer"></span>${studSel}${studs.length ? `<button class="btn sm" id="mt">✔ Mark taught</button><button class="btn sm" id="sl">🔗 Copy topic link for student</button>` : ''}
        <button class="btn sm" id="am">📎 Add material here</button><button class="btn sm" onclick="window.print()">🖨 Print</button>`;
      $('#tact').prepend(sw.el);
      if (studs.length) {
        lockBtn(t, [t]);
        $('#mt').onclick = async () => {
          const sid = $('#ss').value; const ov = await api(`students/${sid}/overview`);
          const p = ov.progress.find((x) => x.topic_id === t);
          if (p && p.status >= 1) return toast('Already ' + STATUS[p.status].label);
          await api('progress', { method: 'PUT', body: { student_id: sid, topic_id: t, status: 1 } });
          toast('Marked as Taught');
        };
        $('#sl').onclick = () => copy(`${studentLink(studs.find((s) => s.id === $('#ss').value))}#topic=${t}`);
      }
      $('#am').onclick = () => materialModal({ subject: k, topic_id: t }, () => learnView(k, t));
    }
    if (!state.materials) state.materials = await api('materials');
    const mats = state.materials.filter((m) => topicsHere.includes(m.topic_id));
    $('#tmats').innerHTML = mats.length ? `<div class="sec-card"><h3>Your materials for this ${mode === 'ch' ? 'chapter' : 'topic'}</h3>${mats.map(matRow).join('')}</div>` : '';
    wireMatRows($('#tmats'), () => learnView(k, a, b));
    window.scrollTo(0, 0);
  }

  /* ---------- course plan ---------- */
  async function planView(sid) {
    setNav('plan', 'Course plan');
    const P = window.PLAN;
    const studs = state.students;
    sid = sid || studs[0]?.id;
    const ov = sid ? await api(`students/${sid}/overview`) : null;
    const bar = (st) => st ? `<div class="bar" style="margin-top:4px"><i style="width:${st.avg / 5 * 100}%"></i></div><div class="tiny">${st.taught}/${st.n} topics taught · ${st.secure} secure</div>` : '';
    const chRow = (k, it) => {
      const c = SYL.chapters[k].find((x) => x.n === it.ch);
      const topics = it.topics || c.topics;
      const st = chapterStatus(ov, topics);
      return `<tr><td style="white-space:nowrap"><b>${h(it.when)}</b>${it.weeks ? `<div class="tiny">${it.weeks} wk</div>` : ''}</td>
        <td>${c ? `<a href="#/learn/${k}/ch/${c.n}">Ch ${c.n} — ${h(it.title || c.title)}</a>` : h(it.title)}${c?.doc ? ' <span class="tag" style="background:#dcfce7;color:#166534">full lessons ready</span>' : ''}<div class="tiny">${h(it.focus || '')}</div></td>
        <td style="min-width:150px">${bar(st)}</td></tr>`;
    };
    const track = (k, tr) => `<div class="card" style="margin-top:14px"><h3>${h(tr.name)}</h3><p class="tiny" style="margin-top:-4px">${h(tr.why)}</p>
      <div class="tbl-wrap"><table><thead><tr><th>When</th><th>Chapter / focus</th><th>Progress</th></tr></thead><tbody>${tr.items.map((it) => it.ch ? chRow(k, it) : `<tr><td><b>${h(it.when)}</b></td><td><b>${h(it.title)}</b><div class="tiny">${h(it.focus || '')}</div></td><td>${bar(it.topics ? chapterStatus(ov, it.topics) : null)}</td></tr>`).join('')}</tbody></table></div></div>`;
    view().innerHTML = `<div class="row"><h1 style="margin:0">Course plan → exam ${h(P.exam)}</h1><span class="spacer"></span>${studs.length ? `<select id="ps" style="width:auto">${studs.map((s) => `<option value="${s.id}" ${s.id === sid ? 'selected' : ''}>${h(s.name)}</option>`).join('')}</select>` : ''}<button class="btn sm" onclick="window.print()">🖨 Print</button></div>
      <div class="card" style="margin-top:12px"><h3>How the plan works</h3><div class="md">${OLT.md(P.intro)}</div></div>
      <h2 style="margin-top:22px">${S.maths.icon} Mathematics — ${h(S.maths.name)} (${S.maths.code})</h2>${P.maths.map((tr) => track('maths', tr)).join('')}
      <h2 style="margin-top:22px">${S.cs.icon} Computer Science (${S.cs.code})</h2>${P.cs.map((tr) => track('cs', tr)).join('')}
      <div class="card" style="margin-top:14px"><h3>Final phase (both subjects)</h3><div class="md">${OLT.md(P.final)}</div></div>`;
    if ($('#ps')) $('#ps').onchange = (e) => planView(e.target.value);
  }

  /* ---------- materials ---------- */
  const kindIcon = (m) => (m.kind === 'html' ? '🧩' : m.kind === 'file' ? (/pdf/.test(m.mime) ? '📄' : /video/.test(m.mime) ? '🎬' : /presentation|powerpoint/.test(m.mime) ? '📊' : '📁') : /youtu/.test(m.url) ? '🎬' : /drive\.google|docs\.google/.test(m.url) ? '📄' : '🔗');
  function matRow(m) {
    const who = m.student_id ? (state.students.find((s) => s.id === m.student_id)?.name || 'one student') : 'all students';
    return `<div class="mat" style="margin:8px 0"><div class="ic">${kindIcon(m)}</div><div style="flex:1;min-width:0"><b>${h(m.title)}</b>
      <div class="tiny">${S[m.subject]?.short || h(m.subject)}${m.topic_id ? ' · ' + h(m.topic_id.replace(/^[a-z]+/, '')) + ' ' + h(SYL.byId[m.topic_id]?.title || '') : ''} · ${m.listed ? 'on student page for ' + h(who) : 'link only (hidden from student page)'}</div>
      ${m.description ? `<div class="tiny">${h(m.description)}</div>` : ''}</div>
      <div class="row" style="gap:4px"><button class="btn sm" data-copy="${m.id}">🔗 Copy link</button><a class="btn sm" href="/m/${m.id}" target="_blank">Open</a><button class="btn sm" data-edit="${m.id}">Edit</button><button class="btn sm danger" data-del="${m.id}">✕</button></div></div>`;
  }
  function wireMatRows(root, after) {
    root.querySelectorAll('[data-copy]').forEach((b) => (b.onclick = () => copy(`${location.origin}/m/${b.dataset.copy}`)));
    root.querySelectorAll('[data-del]').forEach((b) => (b.onclick = async () => {
      if (!confirm('Delete this material? Its link will stop working.')) return;
      await api('materials/' + b.dataset.del, { method: 'DELETE' }); state.materials = await api('materials'); after();
    }));
    root.querySelectorAll('[data-edit]').forEach((b) => (b.onclick = () => materialModal(state.materials.find((m) => m.id === b.dataset.edit), after)));
  }
  function topicOptions(k, sel) {
    return `<option value="">— Whole subject —</option>` + S[k].units.map((u) => `<optgroup label="${u.n}. ${h(u.title)}">${u.topics.map(([id, t]) => `<option value="${id}" ${id === sel ? 'selected' : ''}>${id.replace(/^[a-z]+/, '')} ${h(t)}</option>`).join('')}</optgroup>`).join('');
  }
  function materialModal(m = {}, after) {
    const edit = !!m.id;
    const k = m.subject || 'maths';
    const md = modal(`<h3>${edit ? 'Edit' : 'Add'} study material</h3><form id="mf">
      ${edit ? '' : `<div class="tabs" id="mk"><button type="button" data-k="link" class="on">🔗 Link (YouTube, Drive, any URL)</button><button type="button" data-k="html">🧩 HTML page</button><button type="button" data-k="file">⬆ Upload file</button></div>`}
      <div id="kbox"></div>
      <label>Title</label><input name="title" required value="${h(m.title || '')}">
      <div class="grid g2" style="gap:8px"><div><label>Subject</label><select name="subject">${subjOptions(k)}</select></div><div><label>Topic</label><select name="topic_id">${topicOptions(k, m.topic_id)}</select></div></div>
      <label>Short description / instructions</label><textarea name="description" placeholder="e.g. Watch before Thursday, then do Q1–5">${h(m.description || '')}</textarea>
      <label>Who can see it on their student page</label><select name="student_id"><option value="">All students</option>${state.students.map((s) => `<option value="${s.id}" ${s.id === m.student_id ? 'selected' : ''}>Only ${h(s.name)}</option>`).join('')}</select>
      <label class="check"><input type="checkbox" name="listed" ${m.listed === 0 ? '' : 'checked'}> Show on the student page (untick = share by direct link only)</label>
      <div class="tiny" id="merr" style="color:var(--bad)"></div>
      <div class="row" style="margin-top:14px"><button class="btn primary" id="msave">Save</button><span class="spacer"></span><button type="button" class="btn ghost" data-close>Cancel</button></div></form>`, true);
    const f = $('#mf', md);
    let kind = edit ? m.kind : 'link';
    const box = () => {
      if (kind === 'link') return `<label>Link</label><input name="url" type="url" placeholder="https://…" value="${h(m.url || '')}" ${edit && m.kind !== 'link' ? 'disabled' : ''}><div class="tiny">YouTube, Google Drive/Docs/Slides, OneDrive, PDF or any web link. Drive files must be shared as “Anyone with the link”.</div>`;
      if (kind === 'html') return edit ? '<p class="tiny">HTML content cannot be edited here — delete and re-add to replace it.</p>' : `<label>HTML file or code</label><input type="file" name="hfile" accept=".html,.htm"><div class="tiny" style="margin:4px 0">…or paste the full HTML code:</div><textarea name="html" style="min-height:120px;font-family:monospace;font-size:.8rem"></textarea><div class="tiny">Opens as its own standalone page. Single-file HTML only (inline CSS/JS).</div>`;
      if (kind === 'file') return edit ? '' : state.me?.r2 ? `<label>File (PDF, PPT, video, image…)</label><input type="file" name="file">` : `<div class="sec-card tip"><b>File uploads are not switched on.</b> Free option: upload the file to Google Drive or YouTube and use the Link tab. Or add an R2 bucket — see README section “Optional: file uploads”.</div>`;
      return '';
    };
    $('#kbox', md).innerHTML = box();
    md.querySelectorAll('#mk button').forEach((b) => (b.onclick = () => { kind = b.dataset.k; md.querySelectorAll('#mk button').forEach((x) => x.classList.toggle('on', x === b)); $('#kbox', md).innerHTML = box(); }));
    f.subject.onchange = () => { f.topic_id.innerHTML = topicOptions(f.subject.value, ''); };
    f.onsubmit = async (e) => {
      e.preventDefault();
      $('#merr', md).textContent = '';
      const btn = $('#msave', md); btn.disabled = true; btn.textContent = 'Saving…';
      try {
        const base = { title: f.title.value, subject: f.subject.value, topic_id: f.topic_id.value, description: f.description.value, student_id: f.student_id.value, listed: f.listed.checked };
        if (edit) await api('materials/' + m.id, { method: 'PUT', body: { ...base, url: f.url ? f.url.value : m.url } });
        else if (kind === 'link') await api('materials', { method: 'POST', body: { ...base, kind: 'link', url: f.url.value } });
        else if (kind === 'html') {
          let html = f.html.value;
          if (f.hfile.files[0]) html = await f.hfile.files[0].text();
          await api('materials', { method: 'POST', body: { ...base, kind: 'html', html } });
        } else {
          if (!state.me?.r2) throw new Error('File uploads are not enabled.');
          const file = f.file.files[0]; if (!file) throw new Error('Choose a file');
          const fd = new FormData(); Object.entries(base).forEach(([a, b]) => fd.append(a, a === 'listed' ? (b ? '1' : '0') : b)); fd.append('file', file);
          await api('materials', { method: 'POST', body: fd });
        }
        state.materials = await api('materials'); md.remove(); toast('Material saved'); after && after();
      } catch (err) { $('#merr', md).textContent = err.message; btn.disabled = false; btn.textContent = 'Save'; }
    };
  }
  async function materialsView() {
    setNav('materials', 'Study materials');
    state.materials = await api('materials');
    const draw = () => {
      const fs = $('#fsub')?.value || '', q = ($('#fq')?.value || '').toLowerCase();
      const L = state.materials.filter((m) => (!fs || m.subject === fs) && (!q || (m.title + m.description).toLowerCase().includes(q)));
      $('#mlist').innerHTML = L.map(matRow).join('') || '<div class="empty-state">No materials yet. Add a YouTube video, a Google Drive PDF/PPT, or an HTML practice page.</div>';
      wireMatRows($('#mlist'), materialsView);
    };
    view().innerHTML = `<div class="row"><h1 style="margin:0">Study materials</h1><span class="spacer"></span><button class="btn primary" id="add">＋ Add material</button></div>
      <p class="muted">Every material gets its own link (<code>/m/…</code>) you can send on WhatsApp/Messenger. Materials marked “show on student page” also appear on the student's page under the right topic.</p>
      <div class="row"><select id="fsub" style="width:auto"><option value="">All subjects</option>${subjOptions('')}</select><input id="fq" placeholder="Search…" style="max-width:260px"></div><div id="mlist" style="margin-top:10px"></div>`;
    $('#add').onclick = () => materialModal({}, materialsView);
    $('#fsub').onchange = draw; $('#fq').oninput = draw;
    draw();
  }

  /* ---------- settings ---------- */
  function settingsView() {
    setNav('settings', 'Settings');
    const grades = ['A*', 'A', 'B', 'C', 'D', 'E'];
    view().innerHTML = `<h1>Settings</h1><div class="card"><h3>Grade estimate thresholds (optional)</h3>
      <p class="muted">Cambridge sets grade boundaries after every exam series, so they change each time. To see an estimated grade, open the latest <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level/" target="_blank">grade threshold table</a> for each subject, convert the syllabus thresholds to a percentage of the maximum weighted mark, and type them here. Leave blank to show percentages only.</p>
      <div class="tbl-wrap"><table><thead><tr><th>Subject</th>${grades.map((g) => `<th>${g} %</th>`).join('')}</tr></thead><tbody>
      ${SUBJ.map((k) => { const t = parseJSON(state.settings['thr_' + k], {}) || {}; return `<tr><td>${subjChip(k)} ${S[k].code}</td>${grades.map((g) => `<td><input style="width:70px" type="number" min="0" max="100" data-k="${k}" data-g="${g}" value="${t[g] ?? ''}"></td>`).join('')}</tr>`; }).join('')}</tbody></table></div>
      <button class="btn primary" id="sv" style="margin-top:10px">Save thresholds</button></div>
      <div class="card" style="margin-top:16px"><h3>Backup</h3><p class="muted">Download all students, progress, scores and lessons as a JSON file. Do this monthly.</p><a class="btn" href="/api/export">⬇ Download backup</a></div>
      <div class="card" style="margin-top:16px"><h3>File uploads</h3><p>${state.me?.r2 ? '✅ R2 file storage is connected — you can upload PDFs, PPTs and videos.' : 'ℹ️ Not connected. Links and HTML pages work without it. See README to enable.'}</p></div>`;
    $('#sv').onclick = async () => {
      const out = {};
      for (const k of SUBJ) { const t = {}; view().querySelectorAll(`input[data-k="${k}"]`).forEach((i) => { if (i.value !== '') t[i.dataset.g] = +i.value; }); out['thr_' + k] = JSON.stringify(t); }
      await api('settings', { method: 'PUT', body: out }); state.settings = await api('settings'); toast('Saved');
    };
  }

  /* ---------- playbook ---------- */
  function playbook() {
    setNav('playbook', 'Teaching playbook');
    view().innerHTML = `<div class="notes md">${OLT.md(window.PLAYBOOK || '')}</div>`;
  }

  
  /* ---------- Question papers ---------- */
  const paperLink = (p) => `${location.origin}/q/${p.token}`;
  const loadScript = (src) => new Promise((ok, no) => {
    if ([...document.scripts].some((x) => x.src === src)) return ok();
    const t = document.createElement('script'); t.src = src; t.onload = ok; t.onerror = () => no(new Error('Could not load ' + src + ' — check your internet connection.'));
    document.head.appendChild(t);
  });

  // Word equations (OMML) → LaTeX, so they render with KaTeX instead of disappearing
  const MNS = 'http://schemas.openxmlformats.org/officeDocument/2006/math';
  function omml(n) {
    if (!n) return '';
    if (n.nodeType === 3) return '';
    const kids = () => [...n.childNodes].map(omml).join('');
    const ch = (name) => [...n.childNodes].find((c) => c.localName === name);
    const all = (name) => [...n.childNodes].filter((c) => c.localName === name);
    const val = (pr, name, d) => { const e = pr && [...pr.getElementsByTagNameNS(MNS, name)][0]; return e ? (e.getAttributeNS(MNS, 'val') ?? e.getAttribute('m:val') ?? d) : d; };
    const g = (name) => omml(ch(name));
    switch (n.localName) {
      case 'r': return [...n.getElementsByTagNameNS(MNS, 't')].map((t) => t.textContent.replace(/[{}%#&_$]/g, (c) => '\\' + c)).join('');
      case 'f': return `\\frac{${g('num')}}{${g('den')}}`;
      case 'sSup': return `{${g('e')}}^{${g('sup')}}`;
      case 'sSub': return `{${g('e')}}_{${g('sub')}}`;
      case 'sSubSup': return `{${g('e')}}_{${g('sub')}}^{${g('sup')}}`;
      case 'sPre': return `{}_{${g('sub')}}^{${g('sup')}}{${g('e')}}`;
      case 'rad': { const d = g('deg'); return d ? `\\sqrt[${d}]{${g('e')}}` : `\\sqrt{${g('e')}}`; }
      case 'd': {
        const pr = ch('dPr'), L = val(pr, 'begChr', '('), R = val(pr, 'endChr', ')'), sep = val(pr, 'sepChr', '|');
        const fix = (c) => c === '' ? '.' : c === '{' ? '\\{' : c === '}' ? '\\}' : c === '|' ? '|' : c;
        return `\\left${fix(L)}${all('e').map(omml).join(sep === '|' ? '\\mid ' : sep)}\\right${fix(R)}`;
      }
      case 'nary': {
        const pr = ch('naryPr'), c = val(pr, 'chr', '∫');
        const op = { '∑': '\\sum', '∏': '\\prod', '∫': '\\int', '∬': '\\iint', '∮': '\\oint', '⋃': '\\bigcup', '⋂': '\\bigcap' }[c] || c;
        const sub = g('sub'), sup = g('sup');
        return `${op}${sub ? `_{${sub}}` : ''}${sup ? `^{${sup}}` : ''}{${g('e')}}`;
      }
      case 'func': return `${g('fName')}\\,${g('e')}`;
      case 'acc': { const c = val(ch('accPr'), 'chr', '̂'); return `${{ '⃗': '\\vec', '̄': '\\bar', '̇': '\\dot', '̃': '\\tilde' }[c] || '\\hat'}{${g('e')}}`; }
      case 'bar': return `\\overline{${g('e')}}`;
      case 'limLow': return `{${g('e')}}_{${g('lim')}}`;
      case 'limUpp': return `{${g('e')}}^{${g('lim')}}`;
      case 'groupChr': return `\\underbrace{${g('e')}}`;
      case 'eqArr': return `\\begin{aligned}${all('e').map(omml).join('\\\\')}\\end{aligned}`;
      case 'm': return `\\begin{matrix}${all('mr').map((r) => [...r.childNodes].filter((c) => c.localName === 'e').map(omml).join('&')).join('\\\\')}\\end{matrix}`;
      case 'rPr': case 'ctrlPr': case 'dPr': case 'naryPr': case 'fPr': case 'radPr': case 'sSupPr': case 'sSubPr': case 'sSubSupPr': case 'accPr': case 'mPr': case 'eqArrPr': case 'funcPr': case 'barPr': case 'oMathParaPr': case 'limLowPr': case 'limUppPr': case 'groupChrPr': case 'sPrePr': case 'boxPr': case 'borderBoxPr': return '';
      default: return kids();
    }
  }
  async function docxToHTML(file) {
    await loadScript('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js');
    await loadScript('https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js');
    let buf = await file.arrayBuffer(), eqs = 0;
    try {
      const zip = await window.JSZip.loadAsync(buf);
      const f = zip.file('word/document.xml');
      if (f) {
        const xml = new DOMParser().parseFromString(await f.async('string'), 'application/xml');
        const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
        const run = (tex) => { const r = xml.createElementNS(W, 'w:r'), t = xml.createElementNS(W, 'w:t'); t.setAttribute('xml:space', 'preserve'); t.textContent = tex; r.appendChild(t); return r; };
        for (const para of [...xml.getElementsByTagNameNS(MNS, 'oMathPara')]) { para.replaceWith(run('\\[' + [...para.getElementsByTagNameNS(MNS, 'oMath')].map(omml).join('\\quad ') + '\\]')); eqs++; }
        for (const m of [...xml.getElementsByTagNameNS(MNS, 'oMath')]) { m.replaceWith(run('\\(' + omml(m) + '\\)')); eqs++; }
        if (eqs) { zip.file('word/document.xml', new XMLSerializer().serializeToString(xml)); buf = await zip.generateAsync({ type: 'arraybuffer' }); }
      }
    } catch (e) { console.warn('Equation conversion skipped', e); }
    // shrink big pictures so the paper fits in the database
    const shrink = (src) => new Promise((ok) => {
      if (src.length < 120000) return ok(src);
      const im = new Image();
      im.onload = () => {
        const sc = Math.min(1, 1100 / im.width), c = document.createElement('canvas');
        c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc);
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
        const out = c.toDataURL('image/jpeg', 0.82); ok(out.length < src.length ? out : src);
      };
      im.onerror = () => ok(src); im.src = src;
    });
    const res = await window.mammoth.convertToHtml({ arrayBuffer: buf }, {
      convertImage: window.mammoth.images.imgElement((img) => img.read('base64').then((b) => shrink(`data:${img.contentType};base64,${b}`)).then((src) => ({ src })))
    });
    const odd = res.messages.filter((m) => /image|wmf|emf/i.test(m.message)).length;
    return { html: res.value, eqs, note: odd ? 'Some drawings in the Word file are in an old format and may not show. Re-insert them as pictures (PNG/JPG) if they are missing.' : '' };
  }
  function downloadWord(p) {
    const html = `<html><head><meta charset="utf-8"><title>${h(p.title)}</title></head><body>${OLT.paperHTML(p)}</body></html>`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + html], { type: 'application/msword' }));
    a.download = (p.title || 'question-paper').replace(/[^\w\- ]+/g, '').trim() + '.doc';
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  async function papersView() {
    setNav('papers', 'Question papers');
    const list = await api('papers');
    const kb = (n) => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
    view().innerHTML = `<div class="row"><h1 style="margin:0">📝 Question papers</h1><span class="spacer"></span><button class="btn primary" id="qp-new">＋ Add question paper</button></div>
      <p class="muted">Upload a Word (.docx) or text file, or paste the questions. Every paper is stored here and gets its own link (<code>/q/…</code>) to share on WhatsApp/Messenger.</p>
      <div class="card"><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><input id="qp-q" placeholder="Search by title, paper or session…" style="flex:1;min-width:200px">
      <select id="qp-s" style="max-width:220px"><option value="">All subjects</option>${subjOptions('')}<option value="other">Other</option></select></div>
      ${list.length ? `<div class="tbl-wrap"><table><thead><tr><th>Title</th><th>Subject</th><th>Paper / session</th><th>Time · marks</th><th>Added</th><th>Link</th><th></th></tr></thead><tbody id="qp-rows">${list.map((p) => `<tr data-s="${h(p.subject || 'other')}" data-t="${h([p.title, p.paper, p.session].join(' ').toLowerCase())}">
        <td><b>${h(p.title)}</b><div class="tiny muted">${kb(p.size || 0)}${p.listed ? ' · 👨‍🎓 on student page' : ''}</div></td><td>${S[p.subject] ? subjChip(p.subject) : '<span class="tiny">Other</span>'}</td>
        <td>${h([p.paper, p.session].filter(Boolean).join(' · ') || '—')}</td><td class="tiny">${h([p.duration, p.marks ? p.marks + ' marks' : ''].filter(Boolean).join(' · ') || '—')}</td>
        <td class="tiny">${fmtDate(p.created_at.slice(0, 10))}</td>
        <td>${p.shared ? `<button class="btn sm" data-copy="${p.id}">🔗 Copy link</button> <a class="btn sm" href="${paperLink(p)}" target="_blank" rel="noopener">Open ↗</a>` : '<span class="tiny muted">🔒 Not shared</span>'}</td>
        <td style="white-space:nowrap"><button class="btn sm" data-edit="${p.id}">✏️ Edit</button> <button class="btn sm" data-word="${p.id}" title="Download as Word">⬇ Word</button> <button class="btn sm" data-del="${p.id}" title="Delete">🗑</button></td></tr>`).join('')}</tbody></table></div>`
        : '<div class="empty-state">No question papers yet. Click <b>＋ Add question paper</b> to upload your first one.</div>'}</div>`;
    $('#qp-new').onclick = () => paperForm();
    const filt = () => { const q = $('#qp-q').value.toLowerCase(), sj = $('#qp-s').value; view().querySelectorAll('#qp-rows tr').forEach((r) => (r.hidden = (sj && r.dataset.s !== sj) || (q && !r.dataset.t.includes(q)))); };
    $('#qp-q').oninput = filt; $('#qp-s').onchange = filt;
    const byId = (id) => list.find((x) => x.id === id);
    view().querySelectorAll('[data-copy]').forEach((b) => (b.onclick = () => copy(paperLink(byId(b.dataset.copy)), 'Question paper link copied')));
    view().querySelectorAll('[data-edit]').forEach((b) => (b.onclick = async () => paperForm(await api('papers/' + b.dataset.edit))));
    view().querySelectorAll('[data-word]').forEach((b) => (b.onclick = async () => downloadWord(await api('papers/' + b.dataset.word))));
    view().querySelectorAll('[data-del]').forEach((b) => (b.onclick = async () => {
      if (!confirm(`Delete "${byId(b.dataset.del).title}"? Its link will stop working. This cannot be undone.`)) return;
      await api('papers/' + b.dataset.del, { method: 'DELETE' }); toast('Deleted'); papersView();
    }));
  }

  function paperForm(p = {}) {
    let content = p.content || '', format = p.format || 'md';
    const m = modal(`<h2>${p.id ? 'Edit question paper' : 'Add question paper'}</h2>
      <form id="qpf"><div class="grid g2" style="gap:8px">
        <div><label>Title *</label><input name="title" required value="${h(p.title || '')}" placeholder="e.g. Mock exam 1 — Algebra"></div>
        <div><label>Subject</label><select name="subject">${subjOptions(p.subject || 'maths')}<option value="other" ${p.subject === 'other' ? 'selected' : ''}>Other</option></select></div>
        <div><label>Paper</label><input name="paper" value="${h(p.paper || '')}" placeholder="e.g. Paper 2 (non-calculator)"></div>
        <div><label>Session / year</label><input name="session" value="${h(p.session || '')}" placeholder="e.g. May/June 2024"></div>
        <div><label>Time allowed</label><input name="duration" value="${h(p.duration || '')}" placeholder="e.g. 2 hours"></div>
        <div><label>Total marks</label><input name="marks" value="${h(p.marks || '')}" placeholder="e.g. 100"></div></div>
        <label>Instructions (optional)</label><textarea name="instructions" rows="2" placeholder="e.g. Answer all questions. Show all your working.">${h(p.instructions || '')}</textarea>
        <label>Questions</label>
        <div class="tabs" id="qp-mode"><button type="button" data-m="file" class="on">📄 Upload file</button><button type="button" data-m="text">✍️ Type / paste text</button></div>
        <div id="qp-file"><input type="file" id="qp-in" accept=".docx,.txt,.md,.markdown,.html,.htm"><div class="tiny muted" style="margin-top:4px">Word (.docx) keeps bold, tables, pictures and Word equations. Text (.txt/.md): write maths as <code>\\(x^2 + 1\\)</code>. Old .doc files: open in Word and "Save as" .docx first.</div><div class="tiny" id="qp-msg" style="margin-top:6px"></div></div>
        <div id="qp-text" hidden><textarea id="qp-ta" rows="10" placeholder="1. Work out 3/4 + 2/5.  [2]&#10;&#10;2. Solve \\(x^2 - 5x + 6 = 0\\).  [3]">${format === 'md' ? h(content) : ''}</textarea>
          <div class="tiny muted">Markdown works: **bold**, tables, and maths in <code>\\( … \\)</code>.${format === 'html' && content ? ' <b>This paper came from a Word file — typing here will replace it.</b>' : ''}</div></div>
        <label class="check" style="margin-top:10px"><input type="checkbox" name="shared" ${p.id && !p.shared ? '' : 'checked'}> Share — anyone with the link can view and print this paper</label>
        <label class="check"><input type="checkbox" name="listed" ${p.listed ? 'checked' : ''}> Show on the student page (under 📝 Question papers, for students who take this subject)</label>
        <h3 style="margin:14px 0 6px">Preview</h3><div class="qp-preview" id="qp-prev"></div>
        <div class="row" style="margin-top:12px"><span class="spacer"></span><button type="button" class="btn" data-close>Cancel</button><button class="btn primary">💾 Save paper</button></div></form>`, true);
    const f = $('#qpf', m);
    const cur = () => ({ ...Object.fromEntries(new FormData(f)), shared: f.shared.checked, listed: f.listed.checked && f.shared.checked, format, content });
    f.listed.onchange = () => { if (f.listed.checked) f.shared.checked = true; };
    f.shared.onchange = () => { if (!f.shared.checked) f.listed.checked = false; };
    const prev = () => { $('#qp-prev', m).innerHTML = content ? OLT.paperHTML(cur()) : '<div class="tiny muted" style="padding:20px;text-align:center">Upload a file or type the questions to see the paper here.</div>'; };
    m.querySelectorAll('#qp-mode button').forEach((b) => (b.onclick = () => {
      m.querySelectorAll('#qp-mode button').forEach((x) => x.classList.toggle('on', x === b));
      $('#qp-file', m).hidden = b.dataset.m !== 'file'; $('#qp-text', m).hidden = b.dataset.m !== 'text';
    }));
    $('#qp-ta', m).oninput = (e) => { format = 'md'; content = e.target.value; prev(); };
    ['title', 'paper', 'session', 'duration', 'marks', 'instructions', 'subject'].forEach((n) => f[n].addEventListener('input', prev));
    $('#qp-in', m).onchange = async (e) => {
      const file = e.target.files[0], msg = $('#qp-msg', m); if (!file) return;
      msg.textContent = '⏳ Reading ' + file.name + '…';
      try {
        const ext = file.name.split('.').pop().toLowerCase();
        if (ext === 'docx') {
          const r = await docxToHTML(file); format = 'html'; content = r.html;
          msg.innerHTML = `✅ Imported <b>${h(file.name)}</b>${r.eqs ? ` · ${r.eqs} equation${r.eqs > 1 ? 's' : ''} converted` : ''}.${r.note ? ` <span style="color:var(--warn,#b45309)">${h(r.note)}</span>` : ''}`;
        } else if (ext === 'doc') {
          throw new Error('Old .doc files cannot be read. Open it in Word and choose File → Save as → Word Document (.docx).');
        } else if (ext === 'html' || ext === 'htm') {
          format = 'html'; content = await file.text(); msg.textContent = '✅ Imported ' + file.name;
        } else {
          format = 'md'; content = await file.text(); $('#qp-ta', m).value = content; msg.textContent = '✅ Imported ' + file.name + ' (you can edit it in "Type / paste text").';
        }
        if (!f.title.value) f.title.value = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
        if (content.length > 1900000) msg.innerHTML += ' <b style="color:var(--bad)">⚠️ Too large to save (over 1.9 MB) — use smaller pictures.</b>';
        prev();
      } catch (err) { msg.innerHTML = `<span style="color:var(--bad)">⚠️ ${h(err.message)}</span>`; }
    };
    if (p.id && format === 'md') m.querySelector('#qp-mode [data-m="text"]').click();
    prev();
    f.onsubmit = async (ev) => {
      ev.preventDefault();
      if (!content.trim()) return toast('Add the questions first — upload a file or type them.');
      const btn = f.querySelector('button.primary'); btn.disabled = true;
      try {
        const body = cur();
        if (p.id) await api('papers/' + p.id, { method: 'PUT', body });
        else { const r = await api('papers', { method: 'POST', body }); if (body.shared) copy(`${location.origin}/q/${r.token}`, 'Saved — link copied'); }
        m.remove(); if (p.id) toast('Saved'); papersView();
      } catch (e) { btn.disabled = false; toast(e.message); }
    };
  }

  boot();
})();
