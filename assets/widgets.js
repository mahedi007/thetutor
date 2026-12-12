/* Interactive teaching widgets. Placed in chapter notes with a line like:  {{widget logic-lab (A AND B) OR NOT C}}
   Widgets: gates, gate-play, logic-lab, venn, seq, fn */
(function () {
  const W = (window.OLTW = {});
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ================= LOGIC ================= */
  const OPS = {
    NOT: (a) => (a ? 0 : 1), AND: (a, b) => a & b, OR: (a, b) => a | b,
    NAND: (a, b) => (a & b ? 0 : 1), NOR: (a, b) => (a | b ? 0 : 1), XOR: (a, b) => a ^ b
  };
  const GATE_DESC = {
    NOT: 'Output is the opposite of the input.', AND: 'Output is 1 only when BOTH inputs are 1.',
    OR: 'Output is 1 when AT LEAST ONE input is 1.', NAND: 'NOT AND — output is 0 only when both inputs are 1.',
    NOR: 'NOT OR — output is 1 only when both inputs are 0.', XOR: 'Output is 1 when the inputs are DIFFERENT.'
  };

  // Tokenise + parse (precedence: NOT > AND/NAND > XOR > OR/NOR; brackets recommended)
  function parseLogic(src) {
    const toks = [];
    const re = /\s*(\(|\)|[A-Za-z]+|¬|\.|\+|⊕)\s*/y;
    let m, i = 0;
    const s = src.trim();
    while (i < s.length) {
      re.lastIndex = i;
      m = re.exec(s);
      if (!m) throw new Error('Unexpected character near “' + s.slice(i, i + 6) + '”');
      let t = m[1].toUpperCase();
      if (t === '¬') t = 'NOT'; if (t === '.') t = 'AND'; if (t === '+') t = 'OR'; if (t === '⊕' || t === 'EOR') t = 'XOR';
      toks.push(t); i = re.lastIndex;
    }
    let p = 0;
    const peek = () => toks[p], eat = (t) => { if (toks[p] !== t) throw new Error('Expected ' + t); p++; };
    function primary() {
      const t = peek();
      if (t === 'NOT') { p++; return { op: 'NOT', args: [primary()] }; }
      if (t === '(') { p++; const e = orExpr(); eat(')'); return e; }
      if (/^[A-Z]$/.test(t || '')) { p++; return { v: t }; }
      throw new Error(t ? 'Unexpected “' + t + '”' : 'Expression ended too early');
    }
    function andExpr() { let l = primary(); while (peek() === 'AND' || peek() === 'NAND') { const op = toks[p++]; l = { op, args: [l, primary()] }; } return l; }
    function xorExpr() { let l = andExpr(); while (peek() === 'XOR') { p++; l = { op: 'XOR', args: [l, andExpr()] }; } return l; }
    function orExpr() { let l = xorExpr(); while (peek() === 'OR' || peek() === 'NOR') { const op = toks[p++]; l = { op, args: [l, xorExpr()] }; } return l; }
    const tree = orExpr();
    if (p < toks.length) throw new Error('Unexpected “' + toks[p] + '”');
    return tree;
  }
  const evalNode = (n, env) => (n.v ? env[n.v] : OPS[n.op](...n.args.map((a) => evalNode(a, env))));
  const varsOf = (n, set = new Set()) => { if (n.v) set.add(n.v); else n.args.forEach((a) => varsOf(a, set)); return set; };
  const textOf = (n, top = true) => {
    if (n.v) return n.v;
    if (n.op === 'NOT') return 'NOT ' + textOf(n.args[0], false);
    const t = textOf(n.args[0], false) + ' ' + n.op + ' ' + textOf(n.args[1], false);
    return top ? t : '(' + t + ')';
  };
  function subNodes(n, out = []) { if (!n.v) { n.args.forEach((a) => subNodes(a, out)); out.push(n); } return out; }
  W.parseLogic = parseLogic; W.evalLogic = evalNode;

  /* Gate symbol SVG (ANSI distinctive shapes, as used in Cambridge papers) */
  function gatePath(op, x, y, w = 44, hh = 34) {
    const bubble = (cx) => `<circle cx="${cx}" cy="${y + hh / 2}" r="4" fill="#fff" stroke="#1e293b" stroke-width="2"/>`;
    const st = 'fill="#fff" stroke="#1e293b" stroke-width="2"';
    if (op === 'NOT') return `<path d="M${x},${y + 2} L${x + w - 10},${y + hh / 2} L${x},${y + hh - 2} Z" ${st}/>` + bubble(x + w - 6);
    if (op === 'AND' || op === 'NAND') {
      const ww = op === 'NAND' ? w - 8 : w;
      return `<path d="M${x},${y} H${x + ww / 2} A${hh / 2},${hh / 2} 0 0 1 ${x + ww / 2},${y + hh} H${x} Z" ${st}/>` + (op === 'NAND' ? bubble(x + ww / 2 + hh / 2 + 4) : '');
    }
    const ww = op === 'NOR' ? w - 8 : w;
    let d = `<path d="M${x},${y} Q${x + ww * 0.32},${y + hh / 2} ${x},${y + hh} Q${x + ww * 0.62},${y + hh} ${x + ww},${y + hh / 2} Q${x + ww * 0.62},${y} ${x},${y} Z" ${st}/>`;
    if (op === 'XOR') d = `<path d="M${x - 7},${y} Q${x - 7 + ww * 0.32},${y + hh / 2} ${x - 7},${y + hh}" fill="none" stroke="#1e293b" stroke-width="2"/>` + d;
    if (op === 'NOR') d += bubble(x + ww + 4);
    return d;
  }
  W.gateSVG = function (op, opts = {}) {
    const w = 140, hh = 70;
    const inputs = op === 'NOT' ? [hh / 2] : [hh / 2 - 9, hh / 2 + 9];
    const lit = opts.out != null ? (opts.out ? '#16a34a' : '#94a3b8') : '#1e293b';
    let s = `<svg viewBox="0 0 ${w} ${hh}" width="${opts.width || 140}" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="12">`;
    inputs.forEach((yy, i) => {
      const val = opts.inputs ? opts.inputs[i] : null;
      s += `<line x1="18" y1="${yy}" x2="${op === 'XOR' ? 43 : 50}" y2="${yy}" stroke="${val == null ? '#1e293b' : val ? '#16a34a' : '#94a3b8'}" stroke-width="2.5"/>`;
      s += `<text x="4" y="${yy + 4}" font-weight="700">${op === 'NOT' ? 'A' : 'AB'[i]}</text>`;
    });
    s += gatePath(op, 50, hh / 2 - 17);
    s += `<line x1="${op === 'NOT' || op === 'NAND' || op === 'NOR' ? 98 : 94}" y1="${hh / 2}" x2="122" y2="${hh / 2}" stroke="${lit}" stroke-width="2.5"/><text x="125" y="${hh / 2 + 4}" font-weight="700">X</text></svg>`;
    return s;
  };

  /* Draw a full circuit from a parsed tree */
  function circuitSVG(tree, outName = 'X') {
    const GW = 44, GH = 34, COL = 96, ROW = 46, PADL = 34;
    let leafY = 0;
    const depth = (n) => (n.v ? 0 : 1 + Math.max(...n.args.map(depth)));
    const D = depth(tree);
    function layout(n) {
      if (n.v) { n.y = 20 + leafY * ROW; leafY++; n.d = 0; return; }
      n.args.forEach(layout);
      n.d = Math.max(...n.args.map((a) => a.d)) + 1;
      n.y = n.args.reduce((s, a) => s + a.y, 0) / n.args.length;
    }
    layout(tree);
    const W2 = PADL + D * COL + 60, H2 = 20 + leafY * ROW;
    const gx = (n) => PADL + (n.d - 1) * COL + 40;
    let s = `<svg viewBox="0 0 ${W2} ${Math.max(H2, 70)}" width="${W2}" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="13" style="max-width:100%;height:auto">`;
    const outPt = (n) => (n.v ? { x: PADL - 6, y: n.y } : { x: gx(n) + (['NOT', 'NAND', 'NOR'].includes(n.op) ? GW + 4 : GW), y: n.y });
    function draw(n) {
      if (n.v) { s += `<text x="4" y="${n.y + 5}" font-weight="800">${n.v}</text><circle cx="${PADL - 6}" cy="${n.y}" r="2.5" fill="#1e293b"/>`; return; }
      n.args.forEach(draw);
      const x = gx(n), top = n.y - GH / 2;
      const ins = n.op === 'NOT' ? [n.y] : [n.y - 9, n.y + 9];
      n.args.forEach((a, i) => {
        const o = outPt(a), tx = x + (n.op === 'XOR' ? -7 : 0) + (n.op === 'OR' || n.op === 'NOR' || n.op === 'XOR' ? 6 : 0), ty = ins[i];
        const mx = x - 16 - i * 6;
        s += `<polyline points="${o.x},${o.y} ${mx},${o.y} ${mx},${ty} ${tx},${ty}" fill="none" stroke="#334155" stroke-width="2"/>`;
      });
      s += gatePath(n.op, x, top, GW, GH);
      s += `<text x="${x + 4}" y="${top - 4}" font-size="10" fill="#64748b">${n.op}</text>`;
    }
    draw(tree);
    const o = outPt(tree);
    s += `<line x1="${o.x}" y1="${o.y}" x2="${o.x + 22}" y2="${o.y}" stroke="#334155" stroke-width="2"/><text x="${o.x + 26}" y="${o.y + 5}" font-weight="800">${outName}</text></svg>`;
    return s;
  }
  W.circuitSVG = circuitSVG;

  function truthTableHTML(tree, showWorking) {
    const vars = [...varsOf(tree)].sort();
    const subs = showWorking ? subNodes(tree).slice(0, -1) : [];
    const n = vars.length;
    let t = `<table class="tt"><thead><tr>${vars.map((v) => `<th>${v}</th>`).join('')}${subs.map((sn) => `<th class="wk">${h(textOf(sn))}</th>`).join('')}<th class="out">X</th></tr></thead><tbody>`;
    for (let r = 0; r < 1 << n; r++) {
      const env = {};
      vars.forEach((v, i) => (env[v] = (r >> (n - 1 - i)) & 1));
      const x = evalNode(tree, env);
      t += `<tr>${vars.map((v) => `<td>${env[v]}</td>`).join('')}${subs.map((sn) => `<td class="wk">${evalNode(sn, env)}</td>`).join('')}<td class="out ${x ? 'one' : ''}">${x}</td></tr>`;
    }
    return t + '</tbody></table>';
  }
  W.truthTableHTML = truthTableHTML;

  const WIDGETS = {
    gates(el) {
      el.innerHTML = `<div class="w-grid">${['NOT', 'AND', 'OR', 'NAND', 'NOR', 'XOR'].map((op) => {
        const tree = op === 'NOT' ? { op, args: [{ v: 'A' }] } : { op, args: [{ v: 'A' }, { v: 'B' }] };
        return `<div class="w-card"><b>${op}</b>${op === 'XOR' ? ' <span class="tiny">(also called EOR)</span>' : ''}${W.gateSVG(op)}<div class="tiny">${GATE_DESC[op]}</div>${truthTableHTML(tree)}</div>`;
      }).join('')}</div>`;
    },
    'gate-play'(el) {
      let op = 'AND', a = 0, b = 0;
      const draw = () => {
        const x = op === 'NOT' ? OPS.NOT(a) : OPS[op](a, b);
        el.innerHTML = `<div class="w-row">${['NOT', 'AND', 'OR', 'NAND', 'NOR', 'XOR'].map((g) => `<button class="btn sm ${g === op ? 'primary' : ''}" data-g="${g}">${g}</button>`).join('')}</div>
          <div class="w-play"><div class="w-ins"><button class="bit ${a ? 'on' : ''}" data-i="a">A = ${a}</button>${op === 'NOT' ? '' : `<button class="bit ${b ? 'on' : ''}" data-i="b">B = ${b}</button>`}</div>
          ${W.gateSVG(op, { inputs: op === 'NOT' ? [a] : [a, b], out: x, width: 220 })}<div class="bulb ${x ? 'on' : ''}">X = ${x}</div></div>
          <p class="tiny">${GATE_DESC[op]} Click A and B to switch them between 0 and 1.</p>`;
        el.querySelectorAll('[data-g]').forEach((bt) => (bt.onclick = () => { op = bt.dataset.g; draw(); }));
        el.querySelectorAll('[data-i]').forEach((bt) => (bt.onclick = () => { if (bt.dataset.i === 'a') a ^= 1; else b ^= 1; draw(); }));
      };
      draw();
    },
    'logic-lab'(el, arg) {
      el.innerHTML = `<label class="tiny">Type a logic expression using A, B, C with AND, OR, NOT, NAND, NOR, XOR and brackets:</label>
        <div class="w-row"><input class="ll-in" value="${h(arg || '(A AND B) OR NOT C')}" style="flex:1;min-width:220px;font-family:monospace"><label class="check tiny"><input type="checkbox" class="ll-wk" checked> working columns</label></div>
        <div class="ll-err tiny" style="color:var(--bad)"></div><div class="ll-out"></div>`;
      const inp = el.querySelector('.ll-in'), wk = el.querySelector('.ll-wk');
      const run = () => {
        try {
          const tree = parseLogic(inp.value);
          const vars = varsOf(tree);
          if (vars.size > 3) throw new Error('Cambridge circuits use at most three inputs (A, B, C).');
          el.querySelector('.ll-err').textContent = '';
          el.querySelector('.ll-out').innerHTML = `<div class="tiny">Read as: <b>X = ${h(textOf(tree))}</b></div><div class="w-circ">${circuitSVG(tree)}</div>${truthTableHTML(tree, wk.checked)}`;
        } catch (e) { el.querySelector('.ll-err').textContent = e.message; }
      };
      inp.oninput = run; wk.onchange = run; run();
    },
    /* Exercise: show only the circuit; the expression and truth table stay hidden until asked */
    circuit(el, arg) {
      const tree = parseLogic(arg || 'A AND B');
      el.innerHTML = `<div class="w-circ">${circuitSVG(tree)}</div>
        <button class="btn sm c-show">Show expression and truth table</button><div class="c-ans" hidden></div>`;
      const ans = el.querySelector('.c-ans');
      el.querySelector('.c-show').onclick = (ev) => {
        ans.hidden = !ans.hidden;
        ev.target.textContent = ans.hidden ? 'Show expression and truth table' : 'Hide answer';
        if (!ans.innerHTML) ans.innerHTML = `<div class="tiny">X = <b>${h(textOf(tree))}</b></div>${truthTableHTML(tree, true)}`;
      };
    },

    /* ================= SETS ================= */
    venn(el, arg) {
      const three = /C|three/i.test(arg || '');
      const presets = three ? ['A ∩ B ∩ C', 'A ∪ B ∪ C', 'A ∩ B ∩ C\'', '(A ∪ B)\' ∩ C', 'A\' ∩ B\' ∩ C\'', 'A ∩ (B ∪ C)'] : ['A ∩ B', 'A ∪ B', 'A\'', 'A ∩ B\'', 'A\' ∩ B', '(A ∪ B)\'', '(A ∩ B)\'', 'A\' ∪ B'];
      el.innerHTML = `<div class="w-row"><select class="vn-pre">${presets.map((p) => `<option>${h(p)}</option>`).join('')}</select><input class="vn-in" style="flex:1;min-width:180px" value="${h(arg && arg !== 'three' ? arg : presets[0])}"></div>
        <div class="tiny">Use ∩ (or n / AND), ∪ (or U / OR), ' for complement, and brackets.</div><canvas width="420" height="${three ? 300 : 240}" style="max-width:100%;border:1px solid var(--line);border-radius:10px;margin-top:6px"></canvas><div class="vn-err tiny" style="color:var(--bad)"></div>`;
      const cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
      const C = three ? [[165, 125, 75], [255, 125, 75], [210, 200, 75]] : [[165, 120, 85], [255, 120, 85]];
      function parseSet(s) {
        const t = s.replace(/∩|\bn\b|AND/gi, '&').replace(/∪|\bU\b|OR/g, '|').replace(/\s+/g, '');
        let p = 0;
        function prim() {
          let node;
          if (t[p] === '(') { p++; node = expr(); if (t[p] !== ')') throw new Error('Missing )'); p++; }
          else if (/[ABC]/.test(t[p])) node = { v: t[p++] };
          else throw new Error('Check the expression near "' + t.slice(p, p + 4) + '"');
          while (t[p] === "'" || t[p] === '’') { p++; node = { not: node }; }
          return node;
        }
        function expr() { let l = prim(); while (t[p] === '&' || t[p] === '|') { const op = t[p++]; l = { op, a: l, b: prim() }; } return l; }
        const r = expr(); if (p < t.length) throw new Error('Unexpected "' + t[p] + '"'); return r;
      }
      const ev = (n, m) => (n.v ? m[n.v] : n.not ? !ev(n.not, m) : n.op === '&' ? ev(n.a, m) && ev(n.b, m) : ev(n.a, m) || ev(n.b, m));
      function draw() {
        let tree;
        try { tree = parseSet(el.querySelector('.vn-in').value); el.querySelector('.vn-err').textContent = ''; } catch (e) { el.querySelector('.vn-err').textContent = e.message; return; }
        const img = ctx.createImageData(cv.width, cv.height);
        for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) {
          const m = {};
          ['A', 'B', 'C'].forEach((k, i) => { const c = C[i]; m[k] = c ? (x - c[0]) ** 2 + (y - c[1]) ** 2 <= c[2] ** 2 : false; });
          const inside = x > 20 && x < cv.width - 20 && y > 15 && y < cv.height - 15;
          const k = (y * cv.width + x) * 4;
          const on = inside && ev(tree, m);
          img.data[k] = on ? 96 : 255; img.data[k + 1] = on ? 165 : 255; img.data[k + 2] = on ? 250 : 255; img.data[k + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2; ctx.strokeRect(20, 15, cv.width - 40, cv.height - 30);
        ctx.font = 'bold 16px Inter,Arial'; ctx.fillStyle = '#1e293b'; ctx.fillText('ℰ', 28, 36);
        C.forEach((c, i) => { ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, 7); ctx.stroke(); ctx.fillText('ABC'[i], c[0] + (i === 0 ? -c[2] + 4 : i === 1 ? c[2] - 16 : -5), i === 2 ? c[1] + c[2] + 18 > cv.height - 16 ? c[1] + c[2] - 8 : c[1] + c[2] + 18 : c[1] - c[2] + 4); });
      }
      el.querySelector('.vn-pre').onchange = (e) => { el.querySelector('.vn-in').value = e.target.value; draw(); };
      el.querySelector('.vn-in').oninput = draw; draw();
    },

    /* ================= SEQUENCES ================= */
    seq(el, arg) {
      el.innerHTML = `<label class="tiny">Type the first terms, separated by commas (at least 4):</label><input class="sq-in" value="${h(arg || '4, 11, 22, 37, 56')}" style="width:100%;font-family:monospace"><div class="sq-out"></div>`;
      const run = () => {
        const t = el.querySelector('.sq-in').value.split(/[,\s]+/).filter(Boolean).map(Number);
        const out = el.querySelector('.sq-out');
        if (t.length < 4 || t.some((x) => !Number.isFinite(x))) { out.innerHTML = '<p class="tiny">Enter at least 4 numbers.</p>'; return; }
        const rows = [t]; while (rows.length < 4 && rows[rows.length - 1].length > 1) { const r = rows[rows.length - 1]; rows.push(r.slice(1).map((v, i) => +(v - r[i]).toFixed(10))); }
        const constant = (r) => r.length > 1 && r.every((v) => Math.abs(v - r[0]) < 1e-9);
        let html = '<table class="tt diff"><tbody>' + rows.map((r, i) => `<tr><th>${i ? i + (i === 1 ? 'st' : i === 2 ? 'nd' : 'rd') + ' diff' : 'Terms'}</th>${r.map((v) => `<td style="padding-left:${i * 22}px">${v}</td>`).join('')}</tr>`).join('') + '</tbody></table>';
        const fmt = (a, pw) => { if (Math.abs(a) < 1e-9) return ''; const s = a < 0 ? ' − ' : ' + '; const v = Math.abs(a); const c = Math.abs(v - 1) < 1e-9 && pw ? '' : +v.toFixed(4); return s + c + (pw === 3 ? 'n³' : pw === 2 ? 'n²' : pw === 1 ? 'n' : ''); };
        const poly = (cs) => { let s = fmt(cs[0], 3) + fmt(cs[1], 2) + fmt(cs[2], 1) + fmt(cs[3], 0); s = s.replace(/^ \+ /, '').replace(/^ − /, '−'); return s || '0'; };
        let ans = '';
        const ratio = t.slice(1).map((v, i) => v / t[i]);
        if (constant(rows[1])) { const d = rows[1][0]; ans = `<b>Linear</b> — first difference is constant (${d}). nth term = <b>${poly([0, 0, d, t[0] - d])}</b>`; }
        else if (rows[2] && constant(rows[2])) { const a = rows[2][0] / 2, b = rows[1][0] - 3 * a, c = t[0] - a - b; ans = `<b>Quadratic</b> — second difference is constant (${rows[2][0]}), so the n² coefficient is ${rows[2][0]} ÷ 2 = ${a}. nth term = <b>${poly([0, a, b, c])}</b>`; }
        else if (rows[3] && constant(rows[3]) && t.length >= 5) { const a = rows[3][0] / 6; const r2 = t.map((v, i) => v - a * (i + 1) ** 3); const d1 = r2[1] - r2[0], d2 = (r2[2] - r2[1]) - d1; const qa = d2 / 2, qb = d1 - 3 * qa, qc = r2[0] - qa - qb; ans = `<b>Cubic</b> — third difference is constant (${rows[3][0]}), so the n³ coefficient is ${rows[3][0]} ÷ 6 = ${a}. nth term = <b>${poly([a, qa, qb, qc])}</b>`; }
        else if (t.every((v) => v !== 0) && constant(ratio)) { const r = +ratio[0].toFixed(6); ans = `<b>Exponential (geometric)</b> — each term × ${r}. nth term = <b>${t[0]} × ${r < 0 ? '(' + r + ')' : r}<sup>n−1</sup></b>`; }
        else ans = 'No constant difference or ratio found in these terms — it may be a combination (e.g. n² + 2ⁿ) or a fraction sequence: look at numerators and denominators separately.';
        out.innerHTML = html + `<p>${ans}</p>`;
      };
      el.querySelector('.sq-in').oninput = run; run();
    },

    /* ================= FUNCTIONS ================= */
    fn(el, arg) {
      const [f0, g0] = (arg || '2x + 1 | x^2 - 3').split('|').map((s) => s.trim());
      el.innerHTML = `<div class="w-row"><label class="tiny">f(x) =</label><input class="fn-f" value="${h(f0)}" style="flex:1;font-family:monospace"><label class="tiny">g(x) =</label><input class="fn-g" value="${h(g0)}" style="flex:1;font-family:monospace"><label class="tiny">x =</label><input class="fn-x" value="3" style="width:70px"></div>
        <div class="fn-out"></div><canvas width="420" height="300" style="max-width:100%;border:1px solid var(--line);border-radius:10px"></canvas>
        <div class="tiny"><span style="color:#2563eb">■ f</span> &nbsp; <span style="color:#dc2626">■ g</span> &nbsp; <span style="color:#94a3b8">■ y = x (a function and its inverse are mirror images in this line)</span></div>`;
      const compile = (s) => {
        let js = s.replace(/\s+/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/');
        js = js.replace(/\|([^|]+)\|/g, 'abs($1)').replace(/sqrt/g, 'S').replace(/abs/g, 'A').replace(/exp/g, 'E').replace(/ln/g, 'L').replace(/e\^/g, 'E').replace(/\be\b|(?<=[\d)x+\-*/(]|^)e(?=[+\-*/)x(]|$)/g, 'K');
        if (/[^0-9x+\-*/().^SAELK]/.test(js)) throw new Error('Use numbers, x, + − * / ^, brackets, sqrt(), abs() or |…|, exp() or e^(…), ln().');
        js = js.replace(/(\d|x|\))([xSAELK(])/g, '$1*$2').replace(/(\d|x|\))([xSAELK(])/g, '$1*$2').replace(/K/g, '(Math.E)');
        for (let k = 0; k < 5 && /\^/.test(js); k++) js = js.replace(/(x|\d+(?:\.\d+)?|\([^()]*\))\^(-?\d+(?:\.\d+)?|x|\([^()]*\))/, 'P($1,$2)');
        if (/\^/.test(js)) throw new Error('Put the power in brackets, e.g. x^(2)');
        const fn0 = new Function('S', 'P', 'A', 'E', 'L', 'x', 'return ' + js + ';');
        return (x) => fn0(Math.sqrt, Math.pow, Math.abs, Math.exp, Math.log, x);
      };
      const cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
      const run = () => {
        const out = el.querySelector('.fn-out');
        let f, g;
        try { f = compile(el.querySelector('.fn-f').value); g = compile(el.querySelector('.fn-g').value); f(1); g(1); } catch (e) { out.innerHTML = `<p class="tiny" style="color:var(--bad)">${h(e.message)}</p>`; return; }
        const x = Number(el.querySelector('.fn-x').value);
        const r = (v) => (Number.isFinite(v) ? +v.toFixed(4) : 'undefined');
        out.innerHTML = `<table class="tt"><tr><th>f(${x})</th><th>g(${x})</th><th>fg(${x}) = f(g(${x}))</th><th>gf(${x}) = g(f(${x}))</th><th>ff(${x})</th></tr>
          <tr><td>${r(f(x))}</td><td>${r(g(x))}</td><td>${r(f(g(x)))}</td><td>${r(g(f(x)))}</td><td>${r(f(f(x)))}</td></tr></table>
          <p class="tiny">fg means <b>g first</b>, then f. Notice fg(${x}) and gf(${x}) are usually different.</p>`;
        // plot
        const W = cv.width, H = cv.height, S = 20, ox = W / 2, oy = H / 2;
        ctx.clearRect(0, 0, W, H); ctx.strokeStyle = '#eef2f7'; ctx.lineWidth = 1;
        for (let i = -12; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(ox + i * S, 0); ctx.lineTo(ox + i * S, H); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, oy + i * S); ctx.lineTo(W, oy + i * S); ctx.stroke(); }
        ctx.strokeStyle = '#64748b'; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(W, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, H); ctx.stroke();
        const plot = (fun, col) => { ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); let pen = false; for (let px = 0; px <= W; px++) { const xx = (px - ox) / S, yy = fun(xx); const py = oy - yy * S; if (!Number.isFinite(yy) || Math.abs(py) > 4 * H) { pen = false; continue; } if (pen) ctx.lineTo(px, py); else ctx.moveTo(px, py); pen = true; } ctx.stroke(); };
        ctx.setLineDash([5, 4]); plot((t) => t, '#94a3b8'); ctx.setLineDash([]);
        plot(f, '#2563eb'); plot(g, '#dc2626');
      };
      el.querySelectorAll('input').forEach((i) => (i.oninput = run)); run();
    }
  };

  W.mount = function (root) {
    root.querySelectorAll('.widget[data-w]').forEach((el) => {
      const fn = WIDGETS[el.dataset.w];
      if (!fn) { el.innerHTML = `<p class="tiny">Unknown widget ${h(el.dataset.w)}</p>`; return; }
      try { fn(el, el.dataset.arg || ''); } catch (e) { el.innerHTML = `<p class="tiny">Widget error: ${h(e.message)}</p>`; }
    });
  };
})();
