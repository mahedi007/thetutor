// O Level Tutor — single Cloudflare Pages Function
// Bindings (Cloudflare Pages > Settings > Bindings):
//   DB             D1 database            (required)
//   FILES          R2 bucket              (optional – enables PDF/PPT/video file uploads)
// Environment variable (Settings > Variables and Secrets, type "Secret"):
//   ADMIN_PASSWORD your dashboard password (required)

let schemaReady = false;

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, token TEXT UNIQUE NOT NULL, slug TEXT,
    subjects TEXT DEFAULT '[]', target TEXT DEFAULT '', notes TEXT DEFAULT '',
    exam_session TEXT DEFAULT '', show_progress INTEGER DEFAULT 1,
    created_at TEXT DEFAULT (datetime('now')))`,
  `CREATE TABLE IF NOT EXISTS materials (
    id TEXT PRIMARY KEY, subject TEXT NOT NULL, topic_id TEXT DEFAULT '',
    title TEXT NOT NULL, kind TEXT NOT NULL, url TEXT DEFAULT '', html TEXT,
    file_key TEXT DEFAULT '', mime TEXT DEFAULT '', description TEXT DEFAULT '',
    student_id TEXT, listed INTEGER DEFAULT 1, created_at TEXT DEFAULT (datetime('now')))`,
  `CREATE TABLE IF NOT EXISTS topic_progress (
    student_id TEXT NOT NULL, topic_id TEXT NOT NULL, status INTEGER DEFAULT 0,
    confidence INTEGER DEFAULT 0, note TEXT DEFAULT '', taught_on TEXT DEFAULT '',
    secure_on TEXT DEFAULT '', updated_at TEXT DEFAULT (datetime('now')),
    PRIMARY KEY (student_id, topic_id))`,
  `CREATE TABLE IF NOT EXISTS assessments (
    id TEXT PRIMARY KEY, student_id TEXT NOT NULL, subject TEXT NOT NULL,
    title TEXT NOT NULL, kind TEXT NOT NULL, paper TEXT DEFAULT '',
    topic_ids TEXT DEFAULT '[]', score REAL NOT NULL, max REAL NOT NULL,
    minutes INTEGER DEFAULT 0, date TEXT NOT NULL, errors TEXT DEFAULT '{}',
    notes TEXT DEFAULT '', source TEXT DEFAULT 'teacher',
    created_at TEXT DEFAULT (datetime('now')))`,
  `CREATE TABLE IF NOT EXISTS lessons (
    id TEXT PRIMARY KEY, student_id TEXT NOT NULL, subject TEXT NOT NULL,
    date TEXT NOT NULL, minutes INTEGER DEFAULT 60, topic_ids TEXT DEFAULT '[]',
    summary TEXT DEFAULT '', homework TEXT DEFAULT '', hw_status TEXT DEFAULT 'none',
    focus INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')))`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT)`,
  `CREATE INDEX IF NOT EXISTS idx_ass_student ON assessments(student_id)`,
  `CREATE INDEX IF NOT EXISTS idx_les_student ON lessons(student_id)`,
  `CREATE INDEX IF NOT EXISTS idx_mat_subject ON materials(subject)`
];

async function ensureSchema(env) {
  if (schemaReady) return;
  await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
  // upgrade older databases: add the slug column used for name links (/rafid)
  try { await env.DB.prepare('ALTER TABLE students ADD COLUMN slug TEXT').run(); } catch (e) { /* already exists */ }
  try { await env.DB.prepare("ALTER TABLE students ADD COLUMN unlocked TEXT DEFAULT '[]'").run(); } catch (e) { /* already exists */ }
  try { await env.DB.prepare("ALTER TABLE assessments ADD COLUMN details TEXT DEFAULT ''").run(); } catch (e) { /* already exists */ }
  try { await env.DB.prepare("ALTER TABLE students ADD COLUMN parent_token TEXT").run(); } catch (e) { /* already exists */ }
  await env.DB.prepare("UPDATE students SET exam_session=REPLACE(REPLACE(exam_session,'Juny','June'),'juny','June'), target=REPLACE(REPLACE(target,'Juny','June'),'juny','June') WHERE exam_session LIKE '%uny%' OR target LIKE '%uny%'").run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS reports (id TEXT PRIMARY KEY, student_id TEXT NOT NULL, title TEXT, data TEXT, published INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')))`).run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS papers (id TEXT PRIMARY KEY, token TEXT UNIQUE, title TEXT, subject TEXT, paper TEXT, session TEXT, duration TEXT, marks TEXT, instructions TEXT, format TEXT DEFAULT 'md', content TEXT, shared INTEGER DEFAULT 1, created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')))`).run();
  try { await env.DB.prepare('ALTER TABLE papers ADD COLUMN listed INTEGER DEFAULT 0').run(); } catch (e) { /* already exists */ }
  const noParent = (await env.DB.prepare("SELECT id FROM students WHERE parent_token IS NULL OR parent_token=''").all()).results;
  for (const r of noParent) await env.DB.prepare('UPDATE students SET parent_token=? WHERE id=?').bind(rid(20), r.id).run();
  await env.DB.prepare('CREATE UNIQUE INDEX IF NOT EXISTS idx_students_slug ON students(slug)').run();
  const missing = await env.DB.prepare("SELECT id,name FROM students WHERE slug IS NULL OR slug=''").all();
  for (const r of missing.results) await env.DB.prepare('UPDATE students SET slug=? WHERE id=?').bind(await uniqueSlug(env, slugify(r.name)), r.id).run();
  schemaReady = true;
}

const RESERVED = new Set(['api', 'm', 's', 'p', 'q', 'parent', 'paper', 'papers', 'assets', 'data', 'content', 'functions', 'student', 'index', 'admin', 'login', 'logout', 'favicon', 'robots', 'teacher', 'dashboard']);
function slugify(name) {
  const s = String(name || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  return s.length >= 2 ? s : 'student';
}
async function uniqueSlug(env, base, exceptId = '') {
  let slug = RESERVED.has(base) ? base + '-1' : base, n = 2;
  while (await env.DB.prepare('SELECT id FROM students WHERE slug=? AND id<>?').bind(slug, exceptId).first()) slug = `${base}-${n++}`;
  return slug;
}

/* ---------- helpers ---------- */
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers }
  });
const bad = (msg, status = 400) => json({ error: msg }, status);

function rid(len = 12) {
  const a = 'abcdefghijkmnopqrstuvwxyz23456789';
  const b = crypto.getRandomValues(new Uint8Array(len));
  return Array.from(b, (x) => a[x % a.length]).join('');
}
const today = () => new Date().toISOString().slice(0, 10);
const str = (v, max = 5000) => (v == null ? '' : String(v)).slice(0, max);
const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
const arr = (v) => JSON.stringify(Array.isArray(v) ? v.map((x) => str(x, 40)).slice(0, 200) : []);

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  return btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/[+/=]/g, (c) => ({ '+': '-', '/': '_', '=': '' }[c]));
}
function getCookie(req, name) {
  const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + name + '=([^;]+)'));
  return m ? decodeURIComponent(m[1]) : null;
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
async function isAdmin(req, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const c = getCookie(req, 'olt_sess');
  if (!c) return false;
  const [exp, sig] = c.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, await hmac(env.ADMIN_PASSWORD, 'admin:' + exp));
}
async function body(req) {
  try { return await req.json(); } catch { return {}; }
}
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- material viewer ---------- */
function embedFor(m, rawUrl) {
  const u = m.url || '';
  let yt = u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return `<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"></iframe>`;
  let gd = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (gd) return `<iframe src="https://drive.google.com/file/d/${gd[1]}/preview" allow="autoplay"></iframe>`;
  let gdoc = u.match(/docs\.google\.com\/(document|presentation|spreadsheets)\/d\/([\w-]+)/);
  if (gdoc) return `<iframe src="https://docs.google.com/${gdoc[1]}/d/${gdoc[2]}/${gdoc[1] === 'presentation' ? 'embed' : 'preview'}"></iframe>`;
  const src = m.kind === 'file' ? rawUrl : u;
  const mime = m.mime || '';
  if (/\.pdf($|\?)/i.test(src) || mime === 'application/pdf') return `<iframe src="${esc(src)}"></iframe>`;
  if (/\.(mp4|webm|ogg)($|\?)/i.test(src) || mime.startsWith('video/')) return `<video src="${esc(src)}" controls playsinline></video>`;
  if (/\.(mp3|wav|m4a)($|\?)/i.test(src) || mime.startsWith('audio/')) return `<audio src="${esc(src)}" controls></audio>`;
  if (/\.(png|jpe?g|gif|webp|svg)($|\?)/i.test(src) || mime.startsWith('image/')) return `<img src="${esc(src)}" alt="">`;
  if (/\.(pptx?|docx?|xlsx?)($|\?)/i.test(src) && /^https:/.test(src)) {
    return `<iframe src="https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(src)}"></iframe>`;
  }
  return '';
}
function viewerPage(m, origin) {
  const raw = `${origin}/m/${m.id}/raw`;
  const embed = embedFor(m, raw);
  const open = m.kind === 'file' ? raw : m.url;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(m.title)}</title><link rel="stylesheet" href="/assets/app.css"></head>
<body class="viewer"><header class="viewer-bar"><div><span class="pill">${esc((m.subject || '').toUpperCase())}${m.topic_id ? ' · ' + esc(m.topic_id) : ''}</span>
<h1>${esc(m.title)}</h1>${m.description ? `<p>${esc(m.description)}</p>` : ''}</div>
<a class="btn" href="${esc(open)}" target="_blank" rel="noopener">Open original ↗</a></header>
<main class="viewer-body">${embed || `<div class="empty"><p>This material opens in a new tab.</p><a class="btn primary" href="${esc(open)}" target="_blank" rel="noopener">Open material ↗</a></div>`}</main></body></html>`;
}

/* ---------- router ---------- */
export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;

  // Student portal: /<name-slug>  (e.g. /rafid)  or the older private form /s/<token>  -> student.html
  if (path.startsWith('/s/') || path.startsWith('/p/') || path.startsWith('/q/') || /^\/[a-z0-9][a-z0-9-]{1,39}\/?$/.test(path) && !RESERVED.has(path.replace(/\//g, ''))) {
    return env.ASSETS.fetch(new Request(new URL('/student', url), request));
  }

  const isApi = path.startsWith('/api/');
  const isMat = path.startsWith('/m/');
  if (!isApi && !isMat) return next();

  if (!env.DB) return bad('D1 database is not bound. Add a D1 binding named DB in Cloudflare Pages > Settings > Bindings, then redeploy.', 500);
  try { await ensureSchema(env); } catch (e) { return bad('Database setup failed: ' + e.message, 500); }

  try {
    /* ---- material links  /m/<id>  and  /m/<id>/raw ---- */
    if (isMat) {
      const parts = path.split('/').filter(Boolean); // ['m', id, 'raw'?]
      const m = await env.DB.prepare('SELECT * FROM materials WHERE id=?').bind(parts[1] || '').first();
      if (!m) return new Response('Material not found', { status: 404 });
      if (m.kind === 'html') {
        return new Response(m.html || '', {
          headers: {
            'content-type': 'text/html; charset=utf-8',
            // Sandboxed so an uploaded page can never act on your dashboard.
            'content-security-policy': 'sandbox allow-scripts allow-forms allow-popups allow-modals allow-downloads allow-popups-to-escape-sandbox'
          }
        });
      }
      if (parts[2] === 'raw' && m.kind === 'file') {
        if (!env.FILES) return new Response('File storage not configured', { status: 500 });
        const obj = await env.FILES.get(m.file_key);
        if (!obj) return new Response('File missing', { status: 404 });
        return new Response(obj.body, {
          headers: {
            'content-type': m.mime || 'application/octet-stream',
            'content-disposition': `inline; filename="${m.file_key.split('/').pop()}"`,
            'cache-control': 'private, max-age=3600'
          }
        });
      }
      return new Response(viewerPage(m, url.origin), { headers: { 'content-type': 'text/html; charset=utf-8' } });
    }

    const seg = path.replace(/^\/api\//, '').split('/').filter(Boolean);

    /* ---- auth ---- */
    if (seg[0] === 'login' && method === 'POST') {
      if (!env.ADMIN_PASSWORD) return bad('ADMIN_PASSWORD secret is not set in Cloudflare.', 500);
      const b = await body(request);
      if (!safeEqual(str(b.password, 200), env.ADMIN_PASSWORD)) return bad('Wrong password', 401);
      const exp = Date.now() + 30 * 864e5;
      const sig = await hmac(env.ADMIN_PASSWORD, 'admin:' + exp);
      return json({ ok: true }, 200, { 'set-cookie': `olt_sess=${exp}.${sig}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${30 * 86400}` });
    }
    if (seg[0] === 'logout') {
      return json({ ok: true }, 200, { 'set-cookie': 'olt_sess=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
    }

    /* ---- public question paper (read-only, only if shared) ---- */
    if (seg[0] === 'q' && seg[1]) {
      if (method !== 'GET') return bad('Not allowed', 405);
      const pp = await env.DB.prepare('SELECT title,subject,paper,session,duration,marks,instructions,format,content,shared,updated_at FROM papers WHERE token=?').bind(seg[1]).first();
      if (!pp || !pp.shared) return bad('This question paper link is not valid or is no longer shared.', 404);
      return json(pp);
    }

    /* ---- public parent endpoint (read-only) ---- */
    if (seg[0] === 'p' && seg[1]) {
      if (method !== 'GET') return bad('Not allowed', 405);
      const st = await env.DB.prepare('SELECT * FROM students WHERE parent_token=?').bind(seg[1]).first();
      if (!st || !seg[1]) return bad('This parent link is not valid. Ask the teacher for a new one.', 404);
      const q = (sql) => env.DB.prepare(sql).bind(st.id).all().then((r) => r.results);
      return json({
        name: st.name, subjects: JSON.parse(st.subjects || '[]'), target: st.target, exam_session: st.exam_session,
        progress: await q('SELECT topic_id,status FROM topic_progress WHERE student_id=?'),
        assessments: await q('SELECT subject,title,kind,score,max,date,source,details FROM assessments WHERE student_id=? ORDER BY date DESC, created_at DESC LIMIT 100'),
        lessons: await q('SELECT subject,date,minutes,homework,hw_status FROM lessons WHERE student_id=? ORDER BY date DESC LIMIT 100'),
        reports: await q('SELECT id,title,data,updated_at FROM reports WHERE student_id=? AND published=1 ORDER BY created_at DESC')
      });
    }

    /* ---- public student endpoints ---- */
    if (seg[0] === 's' && seg[1]) {
      const st = await env.DB.prepare('SELECT * FROM students WHERE slug=? OR token=?').bind(seg[1].toLowerCase(), seg[1]).first();
      if (!st) return bad('This link is not valid any more. Ask your teacher for a new one.', 404);
      if (seg[2] === 'quiz' && method === 'POST') {
        const b = await body(request);
        const max = Math.max(1, Math.min(100, num(b.max, 1)));
        const score = Math.max(0, Math.min(max, num(b.score)));
        const det = Array.isArray(b.details) ? JSON.stringify(b.details.slice(0, 40).map((d) => ({ q: str(d.q, 400), a: str(d.a, 300), c: str(d.c, 300), ok: !!d.ok }))) : '';
        await env.DB.prepare(`INSERT INTO assessments (id,student_id,subject,title,kind,topic_ids,score,max,date,source,notes,details)
          VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`).bind(rid(), st.id, str(b.subject, 20), str(b.title, 200) || 'Practice quiz',
          'quiz', arr([b.topic_id]), score, max, today(), 'student', str(b.notes, 1000), det).run();
        return json({ ok: true });
      }
      if (method !== 'GET') return bad('Not allowed', 405);
      const subjects = JSON.parse(st.subjects || '[]');
      const mats = await env.DB.prepare(`SELECT id,subject,topic_id,title,kind,url,description,created_at FROM materials
        WHERE listed=1 AND (student_id IS NULL OR student_id='' OR student_id=?) ORDER BY created_at DESC`).bind(st.id).all();
      const pq = subjects.length ? subjects.map(() => '?').join(',') : "''";
      const papers = (await env.DB.prepare(`SELECT token,title,subject,paper,session,duration,marks,created_at FROM papers WHERE shared=1 AND listed=1 AND (subject IN (${pq}) OR subject='other' OR subject='') ORDER BY created_at DESC`).bind(...subjects).all()).results;
      const out = { name: st.name, subjects, target: st.target, exam_session: st.exam_session, materials: mats.results, papers, show_progress: !!st.show_progress, unlocked: (() => { try { return JSON.parse(st.unlocked || '[]'); } catch (e) { return []; } })() };
      if (st.show_progress) {
        out.progress = (await env.DB.prepare('SELECT topic_id,status,confidence FROM topic_progress WHERE student_id=?').bind(st.id).all()).results;
        out.assessments = (await env.DB.prepare('SELECT subject,title,kind,score,max,date,topic_ids FROM assessments WHERE student_id=? ORDER BY date DESC, created_at DESC LIMIT 200').bind(st.id).all()).results;
        out.homework = (await env.DB.prepare(`SELECT subject,date,homework,hw_status FROM lessons WHERE student_id=? AND homework<>'' ORDER BY date DESC LIMIT 20`).bind(st.id).all()).results;
      }
      return json(out);
    }

    /* ---- everything below needs the teacher login ---- */
    if (!(await isAdmin(request, env))) return bad('Please log in', 401);

    if (seg[0] === 'me') return json({ ok: true, r2: !!env.FILES });

    /* students */
    if (seg[0] === 'students') {
      const id = seg[1];
      if (!id && method === 'GET') {
        const r = await env.DB.prepare(`SELECT s.*,
          (SELECT COUNT(*) FROM assessments a WHERE a.student_id=s.id) AS n_assess,
          (SELECT MAX(date) FROM lessons l WHERE l.student_id=s.id) AS last_lesson
          FROM students s ORDER BY created_at`).all();
        return json(r.results);
      }
      if (!id && method === 'POST') {
        const b = await body(request);
        if (!str(b.name).trim()) return bad('Name is required');
        const sid = rid(10), token = rid(16);
        const wanted = slugify(b.slug || b.name);
        const slug = await uniqueSlug(env, wanted);
        await env.DB.prepare(`INSERT INTO students (id,name,token,slug,subjects,target,notes,exam_session,show_progress) VALUES (?,?,?,?,?,?,?,?,?)`)
          .bind(sid, str(b.name, 100).trim(), token, slug, arr(b.subjects), str(b.target, 200), str(b.notes), str(b.exam_session, 40), b.show_progress === false ? 0 : 1).run();
        return json({ id: sid, token, slug });
      }
      if (id && seg[2] === 'overview' && method === 'GET') {
        const st = await env.DB.prepare('SELECT * FROM students WHERE id=?').bind(id).first();
        if (!st) return bad('Not found', 404);
        const [p, a, l] = await env.DB.batch([
          env.DB.prepare('SELECT * FROM topic_progress WHERE student_id=?').bind(id),
          env.DB.prepare('SELECT * FROM assessments WHERE student_id=? ORDER BY date DESC, created_at DESC').bind(id),
          env.DB.prepare('SELECT * FROM lessons WHERE student_id=? ORDER BY date DESC, created_at DESC').bind(id)
        ]);
        return json({ student: st, progress: p.results, assessments: a.results, lessons: l.results });
      }
      if (id && seg[2] === 'unlock' && method === 'PUT') {
        const b = await body(request); const st = await env.DB.prepare('SELECT unlocked FROM students WHERE id=?').bind(id).first();
        if (!st) return json({ error: 'Not found' }, 404);
        let u = []; try { u = JSON.parse(st.unlocked || '[]'); } catch (e) {}
        const keys = (Array.isArray(b.keys) ? b.keys : [b.key]).map((k) => str(k, 40)).filter(Boolean);
        u = b.on ? [...new Set([...u, ...keys])] : u.filter((k) => !keys.includes(k));
        let subs = []; try { subs = JSON.parse((await env.DB.prepare('SELECT subjects FROM students WHERE id=?').bind(id).first()).subjects || '[]'); } catch (e) {}
        const sub = str(b.subject, 20);
        if (b.on && sub && !subs.includes(sub)) subs.push(sub);
        await env.DB.prepare('UPDATE students SET unlocked=?, subjects=? WHERE id=?').bind(JSON.stringify(u), JSON.stringify(subs), id).run();
        return json({ unlocked: u, subjects: subs });
      }
      if (id && seg[2] === 'rotate' && method === 'POST') {
        const token = rid(16);
        await env.DB.prepare('UPDATE students SET token=? WHERE id=?').bind(token, id).run();
        return json({ token });
      }
      if (id && method === 'PUT') {
        const b = await body(request);
        const wanted = slugify(b.slug || b.name);
        if (RESERVED.has(wanted)) return bad('That link name is reserved. Please choose another.');
        const clash = await env.DB.prepare('SELECT id FROM students WHERE slug=? AND id<>?').bind(wanted, id).first();
        if (clash) return bad('Another student already uses the link name “' + wanted + '”.');
        await env.DB.prepare('UPDATE students SET name=?,slug=?,subjects=?,target=?,notes=?,exam_session=?,show_progress=? WHERE id=?')
          .bind(str(b.name, 100), wanted, arr(b.subjects), str(b.target, 200), str(b.notes), str(b.exam_session, 40), b.show_progress ? 1 : 0, id).run();
        return json({ ok: true, slug: wanted });
      }
      if (id && method === 'DELETE') {
        await env.DB.batch([
          env.DB.prepare('DELETE FROM topic_progress WHERE student_id=?').bind(id),
          env.DB.prepare('DELETE FROM assessments WHERE student_id=?').bind(id),
          env.DB.prepare('DELETE FROM lessons WHERE student_id=?').bind(id),
          env.DB.prepare('UPDATE materials SET student_id=NULL, listed=0 WHERE student_id=?').bind(id),
          env.DB.prepare('DELETE FROM reports WHERE student_id=?').bind(id),
          env.DB.prepare('DELETE FROM students WHERE id=?').bind(id)
        ]);
        return json({ ok: true });
      }
    }

    /* topic progress */
    if (seg[0] === 'progress' && method === 'PUT') {
      const b = await body(request);
      const status = Math.max(0, Math.min(5, num(b.status)));
      const prev = await env.DB.prepare('SELECT * FROM topic_progress WHERE student_id=? AND topic_id=?').bind(str(b.student_id, 20), str(b.topic_id, 40)).first();
      const taught = prev?.taught_on || (status >= 1 ? today() : '');
      const secure = status >= 4 ? (prev?.secure_on && prev.status >= 4 ? prev.secure_on : today()) : '';
      await env.DB.prepare(`INSERT INTO topic_progress (student_id,topic_id,status,confidence,note,taught_on,secure_on,updated_at)
        VALUES (?,?,?,?,?,?,?,datetime('now'))
        ON CONFLICT(student_id,topic_id) DO UPDATE SET status=excluded.status, confidence=excluded.confidence,
        note=excluded.note, taught_on=excluded.taught_on, secure_on=excluded.secure_on, updated_at=datetime('now')`)
        .bind(str(b.student_id, 20), str(b.topic_id, 40), status, Math.max(0, Math.min(5, num(b.confidence))), str(b.note, 1000), taught, secure).run();
      return json({ ok: true });
    }

    /* assessments */
    if (seg[0] === 'assessments') {
      const id = seg[1];
      const b = method === 'POST' || method === 'PUT' ? await body(request) : {};
      const vals = () => [str(b.subject, 20), str(b.title, 200) || 'Assessment', str(b.kind, 30) || 'classwork', str(b.paper, 40),
        arr(b.topic_ids), num(b.score), Math.max(0.0001, num(b.max, 1)), Math.max(0, num(b.minutes)), str(b.date, 10) || today(),
        JSON.stringify(b.errors && typeof b.errors === 'object' ? b.errors : {}), str(b.notes, 2000)];
      if (!id && method === 'POST') {
        const nid = rid();
        await env.DB.prepare(`INSERT INTO assessments (subject,title,kind,paper,topic_ids,score,max,minutes,date,errors,notes,id,student_id)
          VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(...vals(), nid, str(b.student_id, 20)).run();
        return json({ id: nid });
      }
      if (id && method === 'PUT') {
        await env.DB.prepare(`UPDATE assessments SET subject=?,title=?,kind=?,paper=?,topic_ids=?,score=?,max=?,minutes=?,date=?,errors=?,notes=? WHERE id=?`)
          .bind(...vals(), id).run();
        return json({ ok: true });
      }
      if (id && method === 'DELETE') {
        await env.DB.prepare('DELETE FROM assessments WHERE id=?').bind(id).run();
        return json({ ok: true });
      }
    }

    /* lessons */
    if (seg[0] === 'lessons') {
      const id = seg[1];
      const b = method === 'POST' || method === 'PUT' ? await body(request) : {};
      const vals = () => [str(b.subject, 20), str(b.date, 10) || today(), Math.max(0, num(b.minutes, 60)), arr(b.topic_ids),
        str(b.summary, 3000), str(b.homework, 2000), str(b.hw_status, 20) || 'none', Math.max(0, Math.min(5, num(b.focus)))];
      if (!id && method === 'POST') {
        const nid = rid();
        await env.DB.prepare(`INSERT INTO lessons (subject,date,minutes,topic_ids,summary,homework,hw_status,focus,id,student_id)
          VALUES (?,?,?,?,?,?,?,?,?,?)`).bind(...vals(), nid, str(b.student_id, 20)).run();
        return json({ id: nid });
      }
      if (id && method === 'PUT') {
        await env.DB.prepare(`UPDATE lessons SET subject=?,date=?,minutes=?,topic_ids=?,summary=?,homework=?,hw_status=?,focus=? WHERE id=?`)
          .bind(...vals(), id).run();
        return json({ ok: true });
      }
      if (id && method === 'DELETE') {
        await env.DB.prepare('DELETE FROM lessons WHERE id=?').bind(id).run();
        return json({ ok: true });
      }
    }

    /* materials */
    if (seg[0] === 'materials') {
      const id = seg[1];
      if (!id && method === 'GET') {
        const r = await env.DB.prepare(`SELECT id,subject,topic_id,title,kind,url,file_key,mime,description,student_id,listed,created_at,
          length(html) AS html_size FROM materials ORDER BY created_at DESC`).all();
        return json(r.results);
      }
      if (!id && method === 'POST') {
        const ct = request.headers.get('content-type') || '';
        const nid = rid(10);
        if (ct.includes('multipart/form-data')) {
          if (!env.FILES) return bad('File uploads need an R2 bucket bound as FILES. Use a link (Google Drive / YouTube) instead, or see the README.');
          const fd = await request.formData();
          const file = fd.get('file');
          if (!file || typeof file === 'string') return bad('No file received');
          const safe = (file.name || 'file').replace(/[^\w.\-]+/g, '_').slice(-80);
          const key = `materials/${nid}/${safe}`;
          await env.FILES.put(key, file.stream(), { httpMetadata: { contentType: file.type || 'application/octet-stream' } });
          await env.DB.prepare(`INSERT INTO materials (id,subject,topic_id,title,kind,file_key,mime,description,student_id,listed)
            VALUES (?,?,?,?,?,?,?,?,?,?)`).bind(nid, str(fd.get('subject'), 20), str(fd.get('topic_id'), 40),
            str(fd.get('title'), 200) || safe, 'file', key, file.type || '', str(fd.get('description'), 2000),
            str(fd.get('student_id'), 20) || null, fd.get('listed') === '0' ? 0 : 1).run();
          return json({ id: nid });
        }
        const b = await body(request);
        const kind = ['link', 'html'].includes(b.kind) ? b.kind : 'link';
        if (kind === 'link' && !/^https?:\/\//i.test(str(b.url))) return bad('Please paste a full link starting with https://');
        if (kind === 'html' && !str(b.html, 2000000).trim()) return bad('HTML is empty');
        if (kind === 'html' && String(b.html).length > 1900000) return bad('HTML is larger than 1.9 MB. Host it as a file or link instead.');
        await env.DB.prepare(`INSERT INTO materials (id,subject,topic_id,title,kind,url,html,description,student_id,listed)
          VALUES (?,?,?,?,?,?,?,?,?,?)`).bind(nid, str(b.subject, 20), str(b.topic_id, 40), str(b.title, 200) || 'Material',
          kind, kind === 'link' ? str(b.url, 2000) : '', kind === 'html' ? String(b.html) : null, str(b.description, 2000),
          str(b.student_id, 20) || null, b.listed === false ? 0 : 1).run();
        return json({ id: nid });
      }
      if (id && method === 'PUT') {
        const b = await body(request);
        await env.DB.prepare('UPDATE materials SET subject=?,topic_id=?,title=?,description=?,student_id=?,listed=?,url=CASE WHEN kind=\'link\' THEN ? ELSE url END WHERE id=?')
          .bind(str(b.subject, 20), str(b.topic_id, 40), str(b.title, 200), str(b.description, 2000), str(b.student_id, 20) || null, b.listed ? 1 : 0, str(b.url, 2000), id).run();
        return json({ ok: true });
      }
      if (id && method === 'DELETE') {
        const m = await env.DB.prepare('SELECT file_key FROM materials WHERE id=?').bind(id).first();
        if (m?.file_key && env.FILES) await env.FILES.delete(m.file_key);
        await env.DB.prepare('DELETE FROM materials WHERE id=?').bind(id).run();
        return json({ ok: true });
      }
    }

    /* question papers */
    if (seg[0] === 'papers') {
      const id = seg[1];
      const b = method === 'POST' || method === 'PUT' ? await body(request) : {};
      const MAX = 1900000;
      const fields = () => [str(b.title, 200) || 'Question paper', str(b.subject, 20), str(b.paper, 120), str(b.session, 60), str(b.duration, 40), str(b.marks, 20), str(b.instructions, 4000), b.format === 'html' ? 'html' : 'md', str(b.content, MAX), b.shared ? 1 : 0, b.shared && b.listed ? 1 : 0];
      if (!id && method === 'GET') {
        return json((await env.DB.prepare('SELECT id,token,title,subject,paper,session,duration,marks,format,shared,listed,length(content) AS size,created_at,updated_at FROM papers ORDER BY created_at DESC').all()).results);
      }
      if (id && method === 'GET') {
        const pp = await env.DB.prepare('SELECT * FROM papers WHERE id=?').bind(id).first();
        return pp ? json(pp) : bad('Not found', 404);
      }
      if ((b.content || '').length > MAX) return bad('This paper is too large to save (over about 1.9 MB). Remove or shrink some images and try again.', 413);
      if (!id && method === 'POST') {
        const nid = rid(), tok = rid(10);
        await env.DB.prepare('INSERT INTO papers (id,token,title,subject,paper,session,duration,marks,instructions,format,content,shared,listed) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(nid, tok, ...fields()).run();
        return json({ id: nid, token: tok });
      }
      if (id && method === 'PUT') {
        await env.DB.prepare("UPDATE papers SET title=?,subject=?,paper=?,session=?,duration=?,marks=?,instructions=?,format=?,content=?,shared=?,listed=?,updated_at=datetime('now') WHERE id=?").bind(...fields(), id).run();
        return json({ ok: true });
      }
      if (id && method === 'DELETE') {
        await env.DB.prepare('DELETE FROM papers WHERE id=?').bind(id).run();
        return json({ ok: true });
      }
    }

    /* settings (grade thresholds etc.) */
    if (seg[0] === 'reports') {
      const id = seg[1];
      const b = method === 'POST' || method === 'PUT' ? await body(request) : {};
      if (!id && method === 'GET') {
        const sid = new URL(request.url).searchParams.get('student_id') || '';
        return json((await env.DB.prepare('SELECT * FROM reports WHERE student_id=? ORDER BY created_at DESC').bind(sid).all()).results);
      }
      const data = JSON.stringify(b.data || {}).slice(0, 60000);
      if (!id && method === 'POST') {
        const nid = rid();
        await env.DB.prepare('INSERT INTO reports (id,student_id,title,data,published) VALUES (?,?,?,?,?)').bind(nid, str(b.student_id, 20), str(b.title, 200), data, b.published ? 1 : 0).run();
        return json({ id: nid });
      }
      if (id && method === 'PUT') {
        await env.DB.prepare("UPDATE reports SET title=?, data=?, published=?, updated_at=datetime('now') WHERE id=?").bind(str(b.title, 200), data, b.published ? 1 : 0, id).run();
        return json({ ok: true });
      }
      if (id && method === 'DELETE') {
        await env.DB.prepare('DELETE FROM reports WHERE id=?').bind(id).run();
        return json({ ok: true });
      }
    }

    if (seg[0] === 'settings') {
      if (method === 'GET') {
        const r = await env.DB.prepare('SELECT key,value FROM settings').all();
        return json(Object.fromEntries(r.results.map((x) => [x.key, x.value])));
      }
      if (method === 'PUT') {
        const b = await body(request);
        const stmts = Object.entries(b).slice(0, 50).map(([k, v]) =>
          env.DB.prepare('INSERT INTO settings (key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(str(k, 60), str(v, 5000)));
        if (stmts.length) await env.DB.batch(stmts);
        return json({ ok: true });
      }
    }

    /* backup */
    if (seg[0] === 'export' && method === 'GET') {
      const tables = ['students', 'topic_progress', 'assessments', 'lessons', 'settings', 'reports', 'papers'];
      const out = {};
      for (const t of tables) out[t] = (await env.DB.prepare(`SELECT * FROM ${t}`).all()).results;
      out.materials = (await env.DB.prepare('SELECT id,subject,topic_id,title,kind,url,file_key,description,student_id,listed,created_at FROM materials').all()).results;
      return json(out, 200, { 'content-disposition': `attachment; filename="olevel-tutor-backup-${today()}.json"` });
    }

    return bad('Not found', 404);
  } catch (e) {
    return bad('Server error: ' + e.message, 500);
  }
}
