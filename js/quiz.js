// 答题对战：上方是小伙伴打怪兽的动画，下方是题目
const $ = s => document.querySelector(s);
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }

// ---------- 对战动画 ----------
const Arena = (() => {
  const cv = $('#arena'), cx = cv.getContext('2d');
  let W = 300, H = 160, dpr = 1, t = 0, last = 0, running = false;
  let o = {}, hp = 1, maxHp = 1, fx = [], shake = 0, dash = 0, monHit = 0, lunge = 0, dead = 0, mon = null;
  const PROJ = [['#ffd23a', '#fff6a0'], ['#ff6a1a', '#ffd040'], ['#7ad83c', '#d8ffb0'], ['#b8743a', '#f0c890']];
  function resize() { const r = cv.getBoundingClientRect(); dpr = window.devicePixelRatio || 1; W = r.width || 300; H = r.height || 160; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  function setup(opt) { o = opt; mon = makeMonster(opt.hue, opt.extra); maxHp = hp = opt.hp; fx = []; dead = 0; resize(); if (!running) { running = true; requestAnimationFrame(loop); } }
  const heroPos = () => ({ x: W * 0.2, y: H * 0.82 });
  const monPos = () => ({ x: W * 0.74, y: H * 0.82 });
  function attack(dmg, combo) {
    dash = 1;
    const hp0 = heroPos(), mp = monPos();
    fx.push({ k: 'proj', t: 0, life: 0.35, x0: hp0.x + 30, y0: hp0.y - 40, x1: mp.x, y1: mp.y - 40, c: PROJ[o.hero] });
    setTimeout(() => {
      hp = Math.max(0, hp - dmg); monHit = 1; SFX.hit();
      fx.push({ k: 'txt', t: 0, life: 0.9, x: mp.x, y: mp.y - 80, s: '-' + dmg, c: '#fff' });
      for (let i = 0; i < 10; i++) { const a = Math.random() * 6.28; fx.push({ k: 'p', t: 0, life: 0.5, x: mp.x, y: mp.y - 40, vx: Math.cos(a) * 120, vy: Math.sin(a) * 120 - 60, c: PROJ[o.hero][i % 2] }); }
      if (hp <= 0) { dead = 0.001; SFX.boom(); }
    }, 330);
    if (combo >= 3) fx.push({ k: 'txt', t: 0, life: 1.2, x: W / 2, y: H * 0.25, s: `连对 ${combo} 题！`, c: '#ffe066', big: 1 });
  }
  function hurt() { lunge = 1; setTimeout(() => { shake = 0.3; fx.push({ k: 'txt', t: 0, life: 0.9, x: heroPos().x, y: heroPos().y - 80, s: '再想想！', c: '#ffd0d0' }); }, 250); }
  function loop(ts) {
    const dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts; t += dt;
    if (!$('#battle').classList.contains('hide')) draw(dt);
    requestAnimationFrame(loop);
  }
  function draw(dt) {
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.imageSmoothingEnabled = false;
    cx.clearRect(0, 0, W, H);
    const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ffffff22'); g.addColorStop(1, '#00000030');
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    cx.fillStyle = '#ffffff30'; cx.beginPath(); cx.ellipse(W / 2, H * 0.86, W * 0.46, H * 0.08, 0, 0, 6.29); cx.fill();
    if (shake > 0) { shake -= dt; cx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6); }
    const s = Math.max(2, Math.floor(H * 0.42 / 16));
    // 小伙伴
    dash = Math.max(0, dash - dt * 2.6); lunge = Math.max(0, lunge - dt * 2.6); monHit = Math.max(0, monHit - dt * 3);
    const hp0 = heroPos(), bob = Math.sin(t * 4) * 2;
    const hx = hp0.x + Math.sin(dash * Math.PI) * W * 0.12;
    cx.fillStyle = '#00000030'; cx.beginPath(); cx.ellipse(hx, hp0.y, 8 * s / 2, 2 * s / 2, 0, 0, 6.29); cx.fill();
    drawHero(cx, o.hero, Math.round(hx - 8 * s), Math.round(hp0.y - 16 * s + bob), s, o.acc, true);
    // 怪兽
    const mp = monPos(), ms = Math.max(2, Math.round(s * (o.boss ? 1.35 : 1.05)));
    const mx = mp.x - Math.sin(lunge * Math.PI) * W * 0.12 + (monHit > 0 ? Math.sin(t * 80) * 3 : 0);
    let sc = 1, alpha = 1;
    if (dead) { dead += dt; sc = Math.max(0, 1 - dead * 1.5); alpha = sc; }
    if (sc > 0) {
      cx.globalAlpha = alpha;
      cx.fillStyle = '#00000030'; cx.beginPath(); cx.ellipse(mx, mp.y, 10 * ms / 2 * sc, 2 * ms / 2, 0, 0, 6.29); cx.fill();
      const w = 22 * ms * sc, h = 20 * ms * sc;
      cx.drawImage(monHit > 0.5 ? tint(mon, '#ffffff') : mon, Math.round(mx - w / 2), Math.round(mp.y - h + Math.sin(t * 3) * 2), w, h);
      cx.globalAlpha = 1;
    }
    // 血条
    const bw = Math.min(150, W * 0.42), bx = mp.x - bw / 2, by = 8;
    cx.fillStyle = '#00000055'; cx.fillRect(bx - 2, by + 14, bw + 4, 12);
    cx.fillStyle = hp / maxHp > 0.3 ? '#5ccf7a' : '#ff6b6b'; cx.fillRect(bx, by + 16, bw * hp / maxHp, 8);
    cx.fillStyle = '#fff'; cx.font = 'bold 13px "PingFang SC",sans-serif'; cx.textAlign = 'center'; cx.fillText(o.name || '', mp.x, by + 10);
    // 特效
    for (const f of fx) {
      f.t += dt; const k = f.t / f.life; if (k >= 1) continue;
      if (f.k === 'proj') {
        const x = f.x0 + (f.x1 - f.x0) * k, y = f.y0 + (f.y1 - f.y0) * k - Math.sin(k * Math.PI) * 30;
        cx.fillStyle = f.c[0]; cx.beginPath(); cx.arc(x, y, 9, 0, 6.29); cx.fill();
        cx.fillStyle = f.c[1]; cx.beginPath(); cx.arc(x - 2, y - 2, 4, 0, 6.29); cx.fill();
      } else if (f.k === 'p') {
        f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 300 * dt;
        cx.globalAlpha = 1 - k; cx.fillStyle = f.c; cx.fillRect(f.x - 3, f.y - 3, 6, 6); cx.globalAlpha = 1;
      } else if (f.k === 'txt') {
        cx.globalAlpha = Math.min(1, (1 - k) * 2); cx.font = `bold ${f.big ? 22 : 18}px "PingFang SC",sans-serif`; cx.textAlign = 'center';
        cx.strokeStyle = '#2a1a30'; cx.lineWidth = 4; cx.strokeText(f.s, f.x, f.y - k * 24); cx.fillStyle = f.c; cx.fillText(f.s, f.x, f.y - k * 24); cx.globalAlpha = 1;
      }
    }
    fx = fx.filter(f => f.t < f.life);
  }
  window.addEventListener('resize', resize);
  return { setup, attack, hurt, resize };
})();

// ---------- 答题流程 ----------
let S = null; // 当前这一局
const now = () => performance.now();

function startSession(opt) {
  S = Object.assign({ queue: opt.questions.slice(), first: {}, combo: 0, coins: 0, n: 0, results: [] }, opt);
  document.documentElement.style.setProperty('--c', opt.color);
  $('#bTitle').textContent = opt.title;
  show('battle');
  Arena.setup({ hero: Save.d.hero, acc: Save.d.acc, hue: opt.monster.hue, extra: opt.monster.extra, boss: opt.monster.boss, name: opt.monster.name, hp: opt.questions.length });
  nextQ();
}

function nextQ() {
  $('#fb') && $('#fb').remove();
  Voice.stop();
  if (!S.queue.length) { S.cur = null; $('#qpanel').innerHTML = ''; return endSession(); }
  S.cur = S.queue.shift();
  S.n++;
  const done = Object.keys(S.first).length;
  $('#bNum').textContent = `${Math.min(done + 1, S.questions.length)}/${S.questions.length}`;
  if (S.cur.section && S.cur.section !== S.lastSec) { S.lastSec = S.cur.section; toast(S.cur.section, 1.6); }
  renderQ(S.cur);
  S.t0 = now();
}

// ok：对/错；info：{ typed, score, stars } 等
function answered(ok, info = {}) {
  const q = S.cur, firstTime = !(q.rid in S.first), ms = Math.round(now() - S.t0);
  if (firstTime) { S.first[q.rid] = ok; S.results.push({ rid: q.rid, dim: q.dim, sub: q.sub, g: q.g, u: q.u, word: q.word, mode: q.mode, ok, ms, typed: info.typed, score: info.score, method: info.method, opts: q.opts ? q.opts.length : 0 }); }
  Save.record(q, ok, firstTime, S.mode, Object.assign({ ms }, info));
  // 诊断：语法题答错或答得太快（可能是蒙的），马上追加一道同语法点的对比题
  if (S.mode === 'diag' && firstTime && q.dim === 'gram' && q.g && (!ok || (ms < 1200 && q.opts && q.opts.length <= 3)) && (S.follow || 0) < 6) {
    const used = new Set(S.questions.map(x => x.rid)), nq = followUp(q.g, used);
    if (nq) { nq.section = q.section; nq.follow = true; S.queue.unshift(nq); S.questions.push(nq); S.follow = (S.follow || 0) + 1; }
  }
  if (ok) {
    if (firstTime) { S.combo++; S.coins++; }
    Arena.attack(1, S.combo); SFX.right();
  } else {
    S.combo = 0; Arena.hurt(); SFX.wrong();
    if (S.mode !== 'diag' && q.type !== 'speak') S.queue.push(q);
  }
  feedback(ok, q, info);
}

function endSession() {
  const vals = Object.values(S.first), right = vals.filter(Boolean).length;
  const acc = vals.length ? right / vals.length : 1;
  const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
  setTimeout(() => S.onFinish({ stars, acc, right, total: vals.length, coins: S.coins, results: S.results }), 600);
}

// ---------- 反馈 ----------
function answerText(q) {
  switch (q.type) {
    case 'lpic': return `<div class="fbpic">${pic(q.opts[0], 'sm')}</div>${q.showText ? `<div class="en">${esc(q.showText)}</div>` : ''}`;
    case 'pword': return `<div class="en">${esc(q.opts[0])}</div>`;
    case 'spell': return `<div class="en big">${esc(q.word)}</div><div class="cnx">${esc(q.cn)}</div>`;
    case 'dlg': return (q.pic ? `<div class="fbpic">${pic(q.opts[0], 'sm')}</div>` : `<div class="en">${esc(q.opts[0])}</div>`) + transcript(q);
    case 'fill': return `<div class="en">${esc(q.t.replace('___', q.opts[0]))}</div>`;
    case 'order': return `<div class="en">${esc(q.s)}</div>`;
    case 'judge': return q.ok ? '✔ 这句话是对的' : `✘ 这句话有错，应该是：<div class="en">${esc(q.fix)}</div>`;
    case 'speak': return `<div class="en">${esc(q.s)}</div>`;
  }
}
function transcript(q) {
  if (q.story) return `<details class="tx"><summary>看看故事原文</summary>${q.story.text.map(esc).join('<br>')}</details>`;
  if (q.lines) return `<div class="tx">${q.lines.map(([w, t]) => `<div>${w === 'F' ? '👩' : '👨'} ${esc(t)}</div>`).join('')}</div>`;
  return '';
}
function feedback(ok, q, info) {
  $('#fb') && $('#fb').remove();
  const fb = el('div', ok ? 'ok' : 'no'); fb.id = 'fb';
  const praise = ['答对啦！', '真棒！', 'Great!', 'Well done!', '太厉害了！'][rand(5)];
  let head = ok ? `✨ ${praise}` : '😮 再想想！';
  if (q.type === 'speak') head = info.stars >= 3 ? '🌟 读得真好！' : info.stars === 2 ? '👍 不错哦！' : info.stars === 1 ? '💪 再大声一点会更好！' : '🎤 没听到声音哦';
  const ansHtml = q.type === 'speak' ? '' : (ok ? (q.type === 'dlg' ? transcript(q) : '') : `正确答案：${answerText(q)}`);
  const typed = !ok && info.typed ? `<div class="cnx">你写的是：<s>${esc(info.typed)}</s></div>` : '';
  fb.innerHTML = `<h3>${head}</h3><div class="ans">${ansHtml}${typed}</div>`;
  if (q.sayAfter && !ok) { const sb = el('button', 'say', '🔊'); sb.onclick = () => Voice.play(q.sayAfter); fb.querySelector('.ans').prepend(sb); }
  const b = el('button', 'go', ok || q.type === 'speak' ? '继续 ▶' : '我记住了 ▶');
  b.onclick = () => { SFX.tap(); nextQ(); };
  fb.appendChild(b);
  document.body.appendChild(fb);
  if (q.sayAfter && q.type !== 'speak') setTimeout(() => fb.isConnected && Voice.play(q.sayAfter), ok ? 250 : 500);
  if (ok && q.type !== 'dlg' && q.type !== 'speak' && !q.sayAfter) setTimeout(() => { if (fb.isConnected) nextQ(); }, 900);
}

// ---------- 出题界面 ----------
function renderQ(q) {
  const P = $('#qpanel'); P.innerHTML = ''; P.scrollTop = 0;
  const pr = el('div', 'prompt', `<div>${esc(q.prompt)}</div>`); P.appendChild(pr);
  ({ lpic: rLpic, pword: rPword, spell: rSpell, dlg: rDlg, fill: rFill, order: rOrder, judge: rJudge, speak: rSpeak })[q.type](q, P);
}
function bigSay(P, key, auto = true, label = '') {
  const b = el('button', 'say big', '🔊' + (label ? `<small>${label}</small>` : ''));
  b.onclick = () => { SFX.tap(); b.classList.add('playing'); Voice.play(key, () => b.classList.remove('playing')); };
  P.appendChild(b);
  if (auto) setTimeout(() => { if (b.isConnected) b.click(); }, 350);
  return b;
}
function goBtn(P, label, fn) { const b = el('button', 'go', label); b.disabled = true; b.onclick = () => { b.remove(); fn(); }; P.appendChild(b); return b; }

// 选项（图片或文字），opts[0] 是正确答案
function optionGrid(q, P, render, cls = '') {
  const items = shuffle(q.opts.map((o, i) => ({ o, i })));
  const box = el('div', 'opts ' + (items.length === 4 ? 'g2' : items.length === 3 ? 'g3' : 'g2') + ' ' + cls);
  let done = false;
  for (const it of items) {
    const b = el('button', 'opt', render(it.o));
    if (it.i === 0) b.dataset.right = '1';
    b.onclick = () => {
      if (done) return; done = true; SFX.tap();
      const ok = it.i === 0; b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) box.querySelector('[data-right]').classList.add('right');
      answered(ok);
    };
    box.appendChild(b);
  }
  P.appendChild(box);
  return box;
}
function rLpic(q, P) { bigSay(P, q.say); optionGrid(q, P, o => pic(o), 'pics'); }
function rPword(q, P) { P.appendChild(el('div', 'picbox', pic(q.pic, 'lg'))); optionGrid(q, P, o => `<span class="en">${esc(o)}</span>`); }
function rDlg(q, P) {
  bigSay(P, q.say, true, q.story ? '听故事' : '听对话');
  const qq = el('div', 'qline', `<button class="say">🔊</button><span class="en">${esc(q.q)}</span>`);
  qq.querySelector('button').onclick = () => Voice.play(q.q);
  P.appendChild(qq);
  optionGrid(q, P, o => q.pic ? pic(o, 'sm') : `<span class="en">${esc(o)}</span>`, q.pic ? 'pics' : 'txt');
}
function rFill(q, P) {
  if (q.pic) P.appendChild(el('div', 'picbox', pic(q.pic, 'lg')));
  P.appendChild(el('div', 'sent', esc(q.t).replace('___', '<span class="gap">？</span>')));
  if (q.cn && !Save.d.diag) P.appendChild(el('div', 'cnx', esc(q.cn)));
  optionGrid(q, P, o => `<span class="en">${esc(o)}</span>`, 'txt');
}
function rJudge(q, P) {
  P.appendChild(el('div', 'sent', esc(q.s)));
  const box = el('div', 'judge'); let done = false;
  for (const [v, s] of [[true, '✔'], [false, '✘']]) {
    const b = el('button', 'opt', s);
    b.onclick = () => { if (done) return; done = true; const ok = v === q.ok; b.classList.add(ok ? 'right' : 'wrong'); answered(ok); };
    box.appendChild(b);
  }
  P.appendChild(box);
}

// ---------- 拖一拖：把卡片放进格子（字母拼词、单词排句子共用） ----------
// slots：格子元素数组；cards：卡片元素数组；onChange(filledValues)
function dragBoard(slots, cards, onChange) {
  const fill = slots.map(() => null);
  let locked = false;
  const val = () => fill.map(c => c ? c.dataset.v : null);
  function put(card, i) {
    const j = fill.indexOf(card); if (j >= 0) { fill[j] = null; slots[j].textContent = ''; slots[j].classList.remove('full'); }
    if (fill[i]) { fill[i].classList.remove('used'); }
    fill[i] = card; card.classList.add('used'); slots[i].textContent = card.dataset.v; slots[i].classList.add('full');
    SFX.tap(); onChange(val());
  }
  function remove(i) { if (!fill[i]) return; fill[i].classList.remove('used'); fill[i] = null; slots[i].textContent = ''; slots[i].classList.remove('full'); onChange(val()); }
  slots.forEach((s, i) => s.onclick = () => { if (!locked) remove(i); });
  for (const c of cards) {
    c.addEventListener('pointerdown', e => {
      if (locked || c.classList.contains('used')) return;
      e.preventDefault();
      const x0 = e.clientX, y0 = e.clientY; let ghost = null, moved = false;
      const mv = ev => {
        if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 8) {
          moved = true; ghost = c.cloneNode(true); ghost.classList.add('ghost'); document.body.appendChild(ghost);
        }
        if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; slots.forEach(s => s.classList.toggle('hover', s === hit(ev))); }
      };
      const hit = ev => { if (ghost) ghost.style.display = 'none'; const t = document.elementFromPoint(ev.clientX, ev.clientY); if (ghost) ghost.style.display = ''; return t && t.closest('.slot'); };
      const up = ev => {
        window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        slots.forEach(s => s.classList.remove('hover'));
        if (ghost) { const s = hit(ev); ghost.remove(); const i = slots.indexOf(s); if (i >= 0) put(c, i); }
        else { const i = fill.indexOf(null); if (i >= 0) put(c, i); } // 点一下：放进第一个空格
      };
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
  }
  return { lock() { locked = true; }, val };
}

function rSpell(q, P) {
  if (q.mode === 'cn') P.appendChild(el('div', 'cnbig', `${q.pic && !/^(n:|c:|prep|btw)/.test(q.pic) ? pic(q.pic, 'sm') : ''}<b>${esc(q.cn)}</b>`));
  else { bigSay(P, q.say); if (!Save.d.diag && q.pic) P.appendChild(el('div', 'picbox', pic(q.pic, 'sm'))); }
  const n = q.word.length;
  const row = el('div', 'slots' + (n > 8 ? ' long' : ''));
  const slots = Array.from({ length: n }, () => el('div', 'slot')); slots.forEach(s => row.appendChild(s));
  P.appendChild(row);
  let go;
  const check = typed => {
    const ok = typed === q.word;
    slots.forEach((s, i) => s.classList.add(typed[i] === q.word[i] ? 'ok' : 'no'));
    answered(ok, { typed });
  };
  if (q.mode === 'tiles') {
    const tb = el('div', 'tiles');
    const cards = q.tiles.map(ch => { const t = el('button', 'tile', ch); t.dataset.v = ch; tb.appendChild(t); return t; });
    P.appendChild(tb);
    P.appendChild(el('div', 'hint', '按住字母拖到格子里，或者点一下按顺序放；点格子可以拿回来'));
    const board = dragBoard(slots, cards, v => { go.disabled = v.includes(null); });
    go = goBtn(P, '确定', () => { board.lock(); check(board.val().join('')); });
  } else {
    // 自带小键盘（不弹手机键盘，不会自动纠错）
    let typed = '';
    const paint = () => { slots.forEach((s, i) => { s.textContent = typed[i] || ''; s.classList.toggle('full', !!typed[i]); s.classList.toggle('cur', i === typed.length); }); go.disabled = typed.length !== n; };
    const kb = el('div', 'kbd');
    for (const r of ['qwertyuiop', 'asdfghjkl', 'zxcvbnm⌫']) {
      const line = el('div', 'krow');
      for (const ch of r) {
        const k = el('button', 'k' + (ch === '⌫' ? ' fn' : ''), ch); k.dataset.k = ch;
        k.onclick = () => { if (!go.isConnected) return; SFX.tap(); if (ch === '⌫') typed = typed.slice(0, -1); else if (typed.length < n) typed += ch; paint(); };
        line.appendChild(k);
      }
      kb.appendChild(line);
    }
    P.appendChild(kb);
    go = goBtn(P, '确定', () => { kb.remove(); check(typed); });
    paint();
  }
}

function rOrder(q, P) {
  if (!Save.d.diag) bigSay(P, q.s, false, '听一听');
  const row = el('div', 'slots words');
  const slots = q.words.map(() => el('div', 'slot w'));
  slots.forEach(s => row.appendChild(s));
  if (q.end) row.appendChild(el('span', 'endp', q.end));
  P.appendChild(row);
  let order;
  for (let t = 0; t < 10; t++) { order = shuffle(q.words); if (order.join(' ') !== q.words.join(' ')) break; }
  const tb = el('div', 'tiles');
  const cards = order.map(w => { const t = el('button', 'tile w', w); t.dataset.v = w; tb.appendChild(t); return t; });
  P.appendChild(tb);
  P.appendChild(el('div', 'hint', '按住单词拖到框里，或者按顺序点一点'));
  let go;
  const board = dragBoard(slots, cards, v => { go.disabled = v.includes(null); });
  go = goBtn(P, '确定', () => {
    board.lock(); const v = board.val();
    const ok = v.join(' ').toLowerCase() === q.words.join(' ').toLowerCase();
    slots.forEach((s, i) => s.classList.add(v[i] === q.words[i] ? 'ok' : 'no'));
    answered(ok, { typed: v.join(' ') + q.end });
  });
}

// ---------- 跟读 ----------
function rSpeak(q, P) {
  P.appendChild(el('div', 'sent big', esc(q.s)));
  const say = bigSay(P, q.say, true, '听原声');
  const mode = Speech.mode();
  const area = el('div', 'speakArea');
  const mic = el('button', 'mic', '🎤<small>按一下开始读</small>');
  const meter = el('div', 'meter', '<i></i>');
  const heard = el('div', 'heard');
  area.appendChild(mic); area.appendChild(meter); area.appendChild(heard);
  P.appendChild(area);
  if (mode === 'none') {
    mic.remove(); meter.remove();
    heard.innerHTML = '这个浏览器不能录音。请孩子大声读一遍，家长听一听：';
    const box = el('div', 'judge');
    [['👍 读得好', 0.8], ['💪 还要练', 0.3]].forEach(([t, sc]) => { const b = el('button', 'opt', t); b.onclick = () => { const stars = Speech.stars({ score: sc }); answered(sc >= 0.5, { score: sc, stars, method: 'parent' }); }; box.appendChild(b); });
    P.appendChild(box); return;
  }
  let rec = null, busy = false;
  mic.onclick = () => {
    if (busy) { rec && rec.stop(); return; }
    Voice.stop(); busy = true; mic.classList.add('on'); mic.innerHTML = '🔴<small>正在听…读完点我</small>'; heard.textContent = '';
    rec = Speech.start(q.s, r => {
      busy = false; mic.classList.remove('on'); mic.innerHTML = '🎤<small>再读一次</small>';
      if (r.error === 'broken') { heard.textContent = '换一种方式再试一次～'; return; }
      if (r.error === 'denied') { heard.innerHTML = '没有拿到麦克风权限。请在浏览器里允许使用麦克风，再点一次 🎤'; return; }
      const stars = Speech.stars(r);
      if (stars === 0) { heard.textContent = '没听清，大声一点再读一次吧～'; return; }
      const out = el('div', 'result', `<div class="stars">${[0, 1, 2].map(k => `<span class="${k < stars ? 'on' : ''}">★</span>`).join('')}</div>` +
        (r.heard ? `<div class="cnx">我听到：${esc(r.heard)}</div>` : ''));
      if (r.url) { const pb = el('button', 'small', '▶ 听听我读的'); pb.onclick = () => { const a = new Audio(r.url); a.play(); }; out.appendChild(pb); }
      heard.innerHTML = ''; heard.appendChild(out);
      answered(stars >= 2, { score: r.score, stars, method: r.method });
    }, { onLevel: v => meter.firstChild.style.width = Math.round(v * 100) + '%', onHeard: t => heard.textContent = t });
  };
  say.addEventListener('click', () => { if (busy && rec) rec.stop(); });
}
