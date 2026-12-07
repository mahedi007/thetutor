/* Student page — opened from the personal link /s/<token>. No login. */
(function () {
  const { h, fmtDate, STATUS, parseJSON } = OLT;
  const S = window.SYLLABUS, SYL = window.SYL;
  const token = location.pathname.split('/')[2] || new URLSearchParams(location.search).get('t');
  const $ = (q, el = document) => el.querySelector(q);
  const app = $('#app');
  let D = null, pmap = {}, tab = 'home';

  async function boot() {
    if (!token) { app.innerHTML = '<div class="empty-state">This link is incomplete. Ask your teacher for your personal link.</div>'; return; }
    try {
      const r = await fetch('/api/s/' + encodeURIComponent(token));
      D = await r.json();
      if (!r.ok) throw new Error(D.error);
    } catch (e) { app.innerHTML = `<div class="empty-state"><h2>😕</h2><p>${h(e.message || 'Could not load your page.')}</p></div>`; return; }
    pmap = Object.fromEntries((D.progress || []).map((p) => [p.topic_id, p]));
    document.title = D.name + ' — O Level study page';
    const hm = location.hash.match(/topic=([\w.]+)/);
    if (hm && SYL.byId[hm[1]]) { tab = SYL.byId[hm[1]].subject; render(hm[1]); } else render();
  }

  function render(openTopic) {
    const first = D.name.split(' ')[0];
    app.innerHTML = `<div class="s-head"><div style="max-width:1100px;margin:auto"><div class="tiny" style="color:#c7d2fe">Cambridge O Level · ${h(D.exam_session || '2027')}</div>
      <h1>Hi ${h(first)} 👋</h1><div style="opacity:.85">Your notes, practice and materials — all in one place.</div></div></div>
      <div class="s-wrap"><div class="s-nav">${[['home', '🏠 Home'], ...D.subjects.map((k) => [k, (S[k]?.icon || '') + ' ' + (S[k]?.short || k)]), ['materials', '📎 Materials']]
        .map(([k, l]) => `<button data-t="${k}" class="${tab === k ? 'on' : ''}">${h(l)}</button>`).join('')}</div><div id="body"></div></div>`;
    app.querySelectorAll('.s-nav button').forEach((b) => (b.onclick = () => { tab = b.dataset.t; history.replaceState(null, '', location.pathname); render(); }));
    if (tab === 'home') home();
    else if (tab === 'materials') materials();
    else subject(tab, openTopic);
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
      <div class="card" style="margin-top:16px"><h3>How to study with this page</h3><ol class="muted" style="margin:0"><li>Read the notes and the worked examples for the topic we did in class.</li><li>Try every <b>Practice</b> question on paper <i>before</i> opening the solution.</li><li>Do the <b>Quick check quiz</b> — your score is sent to your teacher automatically.</li><li>Wrong answers are good news: write down <i>why</i> it was wrong, then try again in 2–3 days.</li></ol></div>`;
    el.querySelectorAll('.cell[data-t]').forEach((c) => (c.onclick = () => { tab = SYL.byId[c.dataset.t].subject; render(c.dataset.t); }));
  }

  function materials() {
    $('#body').innerHTML = `<div class="card">${D.materials.length ? D.materials.map(matCard).join('') : '<div class="empty-state">No materials shared yet.</div>'}</div>`;
  }

  async function subject(k, openTopic) {
    const el = $('#body');
    if (!S[k]) { el.innerHTML = ''; return; }
    const content = await OLT.loadContent(k);
    const ids = SYL.order[k];
    let t = openTopic || ids.find((x) => (pmap[x]?.status || 0) >= 1 && (pmap[x]?.status || 0) < 4) || ids[0];
    el.innerHTML = `<div class="two-col"><aside class="card sticky topic-list" style="padding:10px"><input id="tf" placeholder="Search topics…" style="margin-bottom:6px">
      ${S[k].units.map((u) => `<div class="tiny" style="font-weight:800;margin:10px 8px 4px">${u.n}. ${h(u.title)}</div>${u.topics.map(([id, title]) => `<a href="#topic=${id}" data-id="${id}" data-q="${h((id + ' ' + title).toLowerCase())}"><span class="id">${D.show_progress ? `<i class="st${pmap[id]?.status || 0}" style="display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:4px"></i>` : ''}${id.replace(/^[a-z]+/, '')}</span><span>${h(title)}</span></a>`).join('')}`).join('')}
      </aside><section><div id="sw" style="margin-bottom:8px"></div><div id="notes"></div><div id="tm"></div></section></div>`;
    const sw = OLT.modeSwitch('olt_mode_student', () => show(t), 'easy');
    $('#sw').appendChild(sw.el);
    $('#tf').oninput = (e) => { const q = e.target.value.toLowerCase(); el.querySelectorAll('.topic-list a').forEach((a) => (a.style.display = a.dataset.q.includes(q) ? '' : 'none')); };
    const show = (id) => {
      t = id;
      el.querySelectorAll('.topic-list a').forEach((a) => a.classList.toggle('on', a.dataset.id === id));
      const meta = OLT.subjectMeta(id);
      OLT.renderTopic($('#notes'), content[id], meta, {
        teacher: false,
        mode: sw.mode,
        onQuiz: (score, total) => fetch(`/api/s/${encodeURIComponent(token)}/quiz`, { method: 'POST', headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ subject: k, topic_id: id, score, max: total, title: `Quiz: ${meta.title}` }) }).then(() => OLT.toast('Score sent to your teacher ✔')).catch(() => {})
      });
      const mats = D.materials.filter((m) => m.topic_id === id);
      $('#tm').innerHTML = mats.length ? `<div class="sec-card"><h3>Materials from your teacher</h3>${mats.map(matCard).join('')}</div>` : '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    el.querySelectorAll('.topic-list a').forEach((a) => (a.onclick = (e) => { e.preventDefault(); history.replaceState(null, '', '#topic=' + a.dataset.id); show(a.dataset.id); }));
    show(t);
  }

  boot();
})();
