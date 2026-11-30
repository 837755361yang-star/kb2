// 主程序：首页地图、专项练习、全面诊断、诊断报告、错题本、家长设置
const HERO_NAMES = ['拉布布', '小恐龙', '菜馍馍', '肉馍馍'];
const DAY = 86400000;

// ---------- 存档 ----------
const Save = {
  d: Object.assign({ hero: 0, acc: null, coins: 0, stars: {}, wrong: {}, diag: false, maxU: 12, unlockAll: false, dim: {}, tags: {}, words: {}, reports: [] },
    JSON.parse(localStorage.getItem('kb2') || '{}')),
  save() { localStorage.setItem('kb2', JSON.stringify(this.d)); },
  record(q, ok, firstTime, mode, info) {
    const d = this.d;
    if (firstTime) {
      const s = d.dim[q.dim] = d.dim[q.dim] || { r: 0, t: 0 }; s.t++; if (ok) s.r++;
      if (q.g) { const a = d.tags[q.g] = d.tags[q.g] || []; a.push({ ok, ms: info.ms, ts: Date.now() }); if (a.length > 30) a.shift(); }
      if (q.word) {
        const w = d.words[q.word] = d.words[q.word] || { rr: 0, rt: 0, sr: 0, st: 0, bad: [] };
        if (q.dim === 'read') { w.rt++; if (ok) w.rr++; }
        if (q.dim === 'spell') { w.st++; if (ok) w.sr++; else if (info.typed && !w.bad.includes(info.typed)) { w.bad.push(info.typed); if (w.bad.length > 4) w.bad.shift(); } }
      }
      if (ok) d.coins++;
    }
    if (q.type !== 'speak') {
      const w = d.wrong[q.rid];
      if (!ok && firstTime) d.wrong[q.rid] = { lv: 0, due: Date.now() + (mode === 'review' ? DAY : 0), n: (w ? w.n : 0) + 1, u: q.u, dim: q.dim };
      else if (ok && firstTime && w && mode === 'review') { w.lv++; if (w.lv >= 3) delete d.wrong[q.rid]; else w.due = Date.now() + [1, 3, 7][w.lv] * DAY; }
    }
    this.save();
  },
};
const due = () => Object.entries(Save.d.wrong).filter(([, w]) => w.due <= Date.now()).map(([r]) => r);
const openUnit = id => Save.d.unlockAll || id <= Save.d.maxU;

// ---------- 小工具 ----------
function show(id) { for (const s of document.querySelectorAll('.screen')) s.classList.toggle('hide', s.id !== id); $('#fb') && $('#fb').remove(); Voice.stop(); }
let toastT = null;
function toast(m, sec = 2) { const t = $('#toast'); t.textContent = m; t.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => t.style.opacity = 0, sec * 1000); }
function modal(html, binds = {}) {
  $('#modalCard').innerHTML = html; $('#modal').classList.remove('hide');
  for (const id in binds) { const b = document.getElementById(id); if (b) b.onclick = () => { SFX.tap(); binds[id](); }; }
}
const closeModal = () => $('#modal').classList.add('hide');
function heroCanvas(i, size = 16, acc = Save.d.acc) { const c = mkCanvas(size * 2, size * 2), x = c.getContext('2d'); x.imageSmoothingEnabled = false; drawHero(x, i, 0, 4, 2, acc); return c; }
function confetti() {
  const c = $('#confetti'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const cols = ['#ffd23a', '#e8505b', '#4a8ae0', '#6cd070', '#c080ff'];
  const ps = Array.from({ length: 80 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.4, vx: (Math.random() - 0.5) * 80, vy: 140 + Math.random() * 160, r: Math.random() * 6, c: cols[rand(5)] }));
  let t0 = performance.now();
  (function tick(t) {
    const dt = (t - t0) / 1000; t0 = t; x.clearRect(0, 0, c.width, c.height); let alive = false;
    for (const p of ps) { p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 6; if (p.y < c.height + 20) alive = true; x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillRect(-4, -3, 8, 6); x.restore(); }
    if (alive) requestAnimationFrame(tick); else x.clearRect(0, 0, c.width, c.height);
  })(t0);
}
const starHtml = n => [0, 1, 2].map(k => `<span class="${k < n ? 'on' : ''}">★</span>`).join('');

// ---------- 首页 ----------
const stageKey = (u, i) => `u${u}s${i}`;
const PRACTICE = [
  { k: 'spell', name: '听音拼词', icon: '🔤', sub: '会读，也要会写' },
  { k: 'cn', name: '中文写单词', icon: '✍️', sub: '诊断版开放', diag: true },
  { k: 'listen', name: '听力训练', icon: '👂', sub: '句子·对话·指令·故事' },
  { k: 'gram', name: '句型语法', icon: '🧩', sub: 'am / is / are 等' },
  { k: 'speak', name: '口语跟读', icon: '🎤', sub: '听一句，读一句' },
  { k: 'read', name: '单词认读', icon: '👀', sub: '听音选图 · 看图选词' },
];
function renderHome() {
  const d = Save.d;
  const total = Object.values(d.stars).reduce((a, b) => a + b, 0);
  $('#stStar').textContent = `⭐ ${total}`; $('#stCoin').textContent = `🪙 ${d.coins}`;
  $('#stMode').textContent = d.diag ? '🔬 诊断版' : '🌱 基础版';
  $('#stRange').textContent = d.unlockAll ? '全部单元' : `学到第 ${d.maxU} 单元`;
  const n = due().length; $('#dueBadge').textContent = n; $('#dueBadge').classList.toggle('hide', !n);
  const hb = $('#heroBar'); hb.innerHTML = '';
  hb.appendChild(heroCanvas(d.hero));
  hb.appendChild(el('div', '', `出战伙伴：<b>${HERO_NAMES[d.hero]}</b><br><span style="color:#888;font-size:12px">点这里换伙伴</span>`));
  hb.onclick = pickHero;
  const pg = $('#practice'); pg.innerHTML = '';
  for (const m of PRACTICE) {
    const lock = m.diag && !d.diag;
    const b = el('button', 'pr' + (lock ? ' lock' : ''), `<b>${lock ? '🔒' : m.icon}</b><span>${m.name}</span><small>${lock ? '家长打开“诊断版”后可用' : m.sub}</small>`);
    b.onclick = () => { SFX.unlock(); Voice.unlock(); lock ? toast('“中文写单词”在诊断版才开放（家长页面里切换）') : startPractice(m); };
    pg.appendChild(b);
  }
  const box = $('#units'); box.innerHTML = '';
  for (const u of UNITS) {
    const open = openUnit(u.id);
    const card = el('div', 'unit' + (open ? '' : ' closed')); card.style.background = `linear-gradient(160deg, ${u.color}, ${u.color}cc)`; card.style.setProperty('--c', u.color);
    const got = STAGES.reduce((a, s, i) => a + (d.stars[stageKey(u.id, i)] || 0), 0);
    card.innerHTML = `<div class="scene">${u.scene}</div><h2>${u.id ? 'Unit ' + u.id : '基础'} · ${esc(u.title)}</h2><div class="ls">${u.cn} · ${u.place}</div><div class="prog">⭐ ${got}/12</div>`;
    const path = el('div', 'path');
    STAGES.forEach((s, i) => {
      const st = d.stars[stageKey(u.id, i)] || 0, ok = open && (i === 0 || d.unlockAll || (d.stars[stageKey(u.id, i - 1)] || 0) > 0);
      const nd = el('button', 'node' + (st ? ' done' : '') + (ok ? '' : ' lock') + (ok && !st ? ' next' : ''));
      nd.appendChild(el('div', 'dot', ok ? s.icon : '🔒'));
      nd.appendChild(el('div', '', s.name));
      nd.appendChild(el('div', 'st', st ? '★'.repeat(st) + '☆'.repeat(3 - st) : ''));
      nd.onclick = () => { SFX.unlock(); Voice.unlock(); !open ? toast('还没学到这个单元（家长可以在设置里调整）') : ok ? startStage(u, i) : toast('先通过前一关，才能打开这一关哦'); };
      path.appendChild(nd);
    });
    card.appendChild(path); box.appendChild(card);
  }
}
function pickHero() {
  const cards = HERO_NAMES.map((n, i) => `<button data-h="${i}" class="${i === Save.d.hero ? 'on' : ''}"></button>`).join('');
  modal(`<h2>选择出战伙伴</h2><div class="pick4">${cards}</div><button class="bigbtn" id="mOk">就选它！</button>`, { mOk: () => { closeModal(); renderHome(); } });
  document.querySelectorAll('.pick4 button').forEach(b => {
    const i = +b.dataset.h; b.appendChild(heroCanvas(i)); b.appendChild(document.createTextNode(HERO_NAMES[i]));
    b.onclick = () => { Save.d.hero = i; Save.save(); SFX.select(); document.querySelectorAll('.pick4 button').forEach(x => x.classList.toggle('on', x === b)); };
  });
}

// ---------- 开始：闯关 / 练习 / 诊断 / 复习 ----------
function startStage(u, i) {
  const st = STAGES[i];
  const qs = stageQuestions(u.id, st.k, Save.d.diag);
  if (!qs.length) { toast('这一关还没有题目'); return; }
  startSession({
    mode: 'stage', title: `${u.place} · ${st.name}`, color: u.color, questions: qs,
    monster: i === 3 ? { hue: (u.id * 47) % 360, extra: 'crown', boss: true, name: `${u.place}守关怪兽` } : { hue: (u.id * 47 + 60 * (i + 1)) % 360, extra: ['', 'horns', 'antenna'][i] || '', name: `${st.name}小怪` },
    onFinish: r => {
      const key = stageKey(u.id, i), old = Save.d.stars[key] || 0;
      Save.d.stars[key] = Math.max(old, r.stars); Save.d.coins += 5; Save.save();
      confetti(); SFX.win();
      const nextOk = i < STAGES.length - 1;
      modal(`<h2>🎉 过关啦！</h2><div class="stars">${starHtml(r.stars)}</div><p>第一次就答对 <b>${r.right}</b> / ${r.total} 题</p>
        ${r.stars < 3 ? '<p style="color:#888;font-size:14px">答错的题放进错题本了，过几天会再考你哦</p>' : ''}
        ${nextOk ? '<button class="bigbtn" id="mNext">下一关 ▶</button>' : ''}<button class="bigbtn alt" id="mAgain">再玩一次</button><button class="bigbtn alt" id="mHome">回地图</button>`,
        { mNext: () => { closeModal(); startStage(u, i + 1); }, mAgain: () => { closeModal(); startStage(u, i); }, mHome: goHome });
    },
  });
}
function startPractice(m) {
  const qs = practiceQuestions(m.k, Save.d.unlockAll ? 12 : Save.d.maxU, Save.d.diag);
  if (!qs.length) { toast('题目不够，请家长在设置里把“学到第几单元”调大一点'); return; }
  startSession({
    mode: 'practice', title: `专项练习 · ${m.name}`, color: '#7a6ad8', questions: qs, monster: { hue: 260, extra: 'antenna', name: m.name + '小怪' },
    onFinish: r => { confetti(); SFX.win(); modal(`<h2>练习完成！</h2><div class="stars">${starHtml(r.stars)}</div><p>第一次就答对 ${r.right} / ${r.total} 题</p><button class="bigbtn" id="mAgain">再练一组</button><button class="bigbtn alt" id="mHome">回首页</button>`, { mAgain: () => { closeModal(); startPractice(m); }, mHome: goHome }); },
  });
}
function startDiag() {
  const max = Save.d.unlockAll ? 12 : Save.d.maxU;
  modal(`<h2>🧭 全面诊断</h2><p>测试范围：<b>${max === 0 ? '基础' : '基础 + 第 1–' + max + ' 单元'}</b><br>版本：<b>${Save.d.diag ? '诊断版（含打字拼写、中文写单词）' : '基础版'}</b></p>
    <p style="font-size:14px;color:#666">一共 5 部分：词汇认读、词汇拼写、听力理解、句型语法、口语跟读，大约 15 分钟（学的单元越多题越多）。<br>做的时候不提示答案，做完会出一份雷达图报告。<br>请找个安静的地方，开大音量。</p>
    <button class="bigbtn" id="mGo">开始诊断</button><button class="bigbtn alt" id="mCancel">先不做</button>`, {
    mCancel: closeModal,
    mGo: () => {
      closeModal(); Voice.unlock();
      const secs = diagnosticPaper(max, Save.d.diag);
      const qs = secs.flatMap(s => s.qs.map(q => Object.assign(q, { section: s.title })));
      startSession({
        mode: 'diag', title: '全面诊断', color: '#3a5ab0', questions: qs, monster: { hue: 220, extra: 'crown', boss: true, name: '诊断大怪兽' },
        onFinish: r => {
          const rep = analyze(r.results, max, Save.d.diag);
          Save.d.reports.push(rep); if (Save.d.reports.length > 12) Save.d.reports.shift(); Save.d.coins += 20; Save.save();
          confetti(); SFX.win(); closeModal(); openReport(Save.d.reports.length - 1);
        },
      });
    },
  });
}
function startReview() {
  const list = due().slice(0, 10).map(rebuild).filter(Boolean);
  if (!list.length) { toast('今天没有要复习的错题，去闯关吧！'); return; }
  startSession({
    mode: 'review', title: '今日复习 · 错题再练', color: '#e8708a', questions: list, monster: { hue: 340, extra: 'horns', name: '错题小怪' },
    onFinish: r => { confetti(); SFX.win(); modal(`<h2>复习完成！</h2><p>这次答对 ${r.right} / ${r.total} 题</p><p style="color:#888;font-size:14px">连续答对 3 次的题会从错题本里消失</p><button class="bigbtn" id="mHome">回首页</button>`, { mHome: goHome }); },
  });
}
function goHome() { closeModal(); show('home'); renderHome(); }

// ---------- 诊断分析 ----------
function analyze(results, max, diag) {
  const dims = {};
  for (const D of DIMS) {
    const rs = results.filter(r => r.dim === D.k);
    const pct = !rs.length ? null : D.k === 'speak' ? rs.reduce((a, r) => a + (r.score == null ? (r.ok ? 0.8 : 0.3) : Math.min(1, r.score / 0.6)), 0) / rs.length : rs.filter(r => r.ok).length / rs.length;
    dims[D.k] = { n: rs.length, r: rs.filter(r => r.ok).length, pct: pct == null ? null : Math.round(pct * 100) };
  }
  // 语法点：反复错 / 不稳定（可能蒙对）/ 掌握
  const tags = {};
  for (const r of results.filter(r => r.g)) (tags[r.g] = tags[r.g] || []).push(r);
  const tagRep = Object.entries(tags).map(([g, rs]) => {
    const n = rs.length, ok = rs.filter(r => r.ok).length;
    const lucky = rs.filter(r => r.ok && r.ms < 1200 && r.opts && r.opts <= 3).length;
    const hist = (Save.d.tags[g] || []), histWrong = hist.filter(h => !h.ok).length;
    let st = ok === n ? (lucky === n ? 'lucky' : 'good') : ok === 0 ? (n >= 2 ? 'bad' : 'shaky') : 'shaky';
    if (histWrong >= 3 && ok < n) st = 'bad';
    return { g, n, ok, lucky, histWrong, st };
  }).sort((a, b) => ({ bad: 0, shaky: 1, lucky: 2, good: 3 })[a.st] - ({ bad: 0, shaky: 1, lucky: 2, good: 3 })[b.st]);
  // 单词：会读不会写
  const readOK = new Set(results.filter(r => r.dim === 'read' && r.ok).map(r => r.word));
  const spellBad = results.filter(r => r.dim === 'spell' && !r.ok).map(r => ({ w: r.word, typed: r.typed, mode: r.mode }));
  const readNotWrite = spellBad.filter(s => readOK.has(s.w) || ((Save.d.words[s.w] || {}).rr > 0));
  const listenSub = {};
  for (const r of results.filter(r => r.dim === 'listen')) { const s = listenSub[r.sub] = listenSub[r.sub] || { n: 0, r: 0 }; s.n++; if (r.ok) s.r++; }
  const speakMethod = (results.find(r => r.dim === 'speak') || {}).method || '';
  return { ts: Date.now(), max, diag, dims, tags: tagRep, spellBad, readNotWrite, listenSub, speakMethod, total: results.length, right: results.filter(r => r.ok).length };
}

// 雷达图（SVG），prev 是上一次的报告（虚线）
function radar(rep, prev) {
  const W = 380, cx = 190, cy = 150, R = 100, N = DIMS.length;
  const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v]; };
  let s = `<svg viewBox="0 0 ${W} 300" class="radar">`;
  for (const k of [0.25, 0.5, 0.75, 1]) s += `<polygon points="${DIMS.map((_, i) => pt(i, k).join(',')).join(' ')}" fill="${k === 1 ? '#f6f8ff' : 'none'}" stroke="#d8def0"/>`;
  DIMS.forEach((_, i) => { const [x, y] = pt(i, 1); s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#d8def0"/>`; });
  const poly = (r, cls) => `<polygon class="${cls}" points="${DIMS.map((D, i) => pt(i, ((r.dims[D.k] || {}).pct || 0) / 100).join(',')).join(' ')}"/>`;
  if (prev) s += poly(prev, 'prev');
  s += poly(rep, 'cur');
  DIMS.forEach((D, i) => {
    const [x, y] = pt(i, 1.24), p = (rep.dims[D.k] || {}).pct;
    s += `<text x="${x}" y="${y}" text-anchor="middle" class="lab">${D.name}</text><text x="${x}" y="${y + 16}" text-anchor="middle" class="val">${p == null ? '未测' : p + '分'}</text>`;
  });
  return s + '</svg>';
}

const ST_TXT = { good: ['✅ 掌握', '#2a9a50'], lucky: ['🤔 答对了，但答得太快，可能是蒙的', '#c08a00'], shaky: ['⚠️ 不稳定（有对有错，可能凭运气）', '#e08a00'], bad: ['❌ 反复错', '#d8404b'] };
function adviceFor(rep) {
  const tips = [], d = rep.dims;
  const low = DIMS.filter(D => d[D.k] && d[D.k].pct != null).sort((a, b) => d[a.k].pct - d[b.k].pct);
  if (low.length && d[low[0].k].pct < 80) tips.push(`最需要加强的是「${low[0].name}」（${d[low[0].k].pct} 分）。`);
  if (d.read && d.spell && d.read.pct != null && d.spell.pct != null && d.read.pct - d.spell.pct >= 20)
    tips.push(`认读 ${d.read.pct} 分、拼写只有 ${d.spell.pct} 分，属于典型的“会读不会写”。建议每天用「听音拼词」练 10 个词，先拖字母、熟了再用键盘打。`);
  const bad = rep.tags.filter(t => t.st === 'bad' || t.st === 'shaky');
  if (bad.length) tips.push(`语法上要重点练：${bad.slice(0, 3).map(t => GRAMMAR[t.g].name).join('、')}。可以在「句型语法」里专项练，错题会自动进入错题本。`);
  if (rep.tags.some(t => t.g.startsWith('be_') && t.st !== 'good')) tips.push('am / is / are 还没完全分清：I 用 am；he、she、it 和一个名字用 is；you、we、they 用 are。每天说 3 句：I am…, He is…, You are…');
  const ls = rep.listenSub;
  if (ls.dlg && ls.dlg.r / ls.dlg.n < 0.6) tips.push('短对话理解偏弱：做题时先看问题再听，听的时候抓“谁、几岁、在哪里、要什么”。');
  if (d.speak && d.speak.pct != null && d.speak.pct < 70) tips.push('跟读还可以更大声、更完整：先听原声，再一句一句模仿。');
  if (!tips.length) tips.push('各项都不错！可以把“学到第几单元”往后调，挑战新单元。');
  return tips;
}

function openReport(idx) {
  const reps = Save.d.reports, body = $('#reportBody'); body.innerHTML = '';
  if (!reps.length) {
    body.appendChild(el('div', 'box', '<h3>还没有诊断报告</h3><p>做一次「全面诊断」，就会生成雷达图报告。</p>'));
    const b = el('button', 'bigbtn', '🧭 开始全面诊断'); b.onclick = startDiag; body.lastChild.appendChild(b);
    show('pageReport'); return;
  }
  if (idx == null) idx = reps.length - 1;
  const rep = reps[idx], prev = reps[idx - 1];
  const dt = new Date(rep.ts);
  body.appendChild(el('div', 'box', `<h3>📊 诊断报告 · ${dt.getMonth() + 1}月${dt.getDate()}日 ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}</h3>
    <div style="font-size:13px;color:#888">范围：${rep.max === 0 ? '基础' : '基础 + 第 1–' + rep.max + ' 单元'} · ${rep.diag ? '诊断版' : '基础版'} · 共 ${rep.total} 题，第一次答对 ${rep.right} 题${prev ? ' · 虚线是上一次' : ''}</div>
    ${radar(rep, prev)}`));
  const dimRows = DIMS.map(D => { const x = rep.dims[D.k]; return `<div class="row"><span style="width:96px">${D.name}</span><div class="bar"><i style="width:${x && x.pct != null ? x.pct : 0}%;background:${!x || x.pct == null ? '#ccc' : x.pct >= 80 ? '#5ccf7a' : x.pct >= 60 ? '#f0b030' : '#ff6b6b'}"></i></div><b style="width:44px;text-align:right">${x && x.pct != null ? x.pct : '—'}</b></div>`; }).join('');
  body.appendChild(el('div', 'box', `<h3>分项得分</h3>${dimRows}${rep.speakMethod === 'energy' ? '<p class="note">口语分是宽松估计：这台设备不能识别英语，只能判断有没有完整读出来。</p>' : rep.speakMethod === 'parent' ? '<p class="note">口语分来自家长评价。</p>' : ''}`));
  body.appendChild(el('div', 'box', `<h3>💡 建议</h3>${adviceFor(rep).map(t => `<p class="tip">${esc(t)}</p>`).join('')}`));
  // 会读不会写
  const rnw = rep.readNotWrite, sb = rep.spellBad;
  body.appendChild(el('div', 'box', `<h3>✍️ 拼写诊断（单独拉出来）</h3>
    ${rnw.length ? `<p><b style="color:#d8404b">会读不会写</b>（认得出来，但拼不出来）：</p><div class="wlist">${rnw.map(s => `<span><b>${esc(s.w)}</b>${s.typed ? ` <s>${esc(s.typed)}</s>` : ''}</span>`).join('')}</div>` : '<p>这次没有发现“会读不会写”的单词 👍</p>'}
    ${sb.length ? `<p style="margin-top:10px">这次拼错的全部单词（红色划线是孩子写的）：</p><div class="wlist">${sb.map(s => `<span><b>${esc(s.w)}</b>${s.typed ? ` <s>${esc(s.typed)}</s>` : ''}</span>`).join('')}</div>` : ''}`));
  // 语法点
  const trows = rep.tags.map(t => { const [txt, col] = ST_TXT[t.st]; return `<div class="row g"><div><b>${esc(GRAMMAR[t.g].name)}</b><br><span style="font-size:13px;color:#888">这次 ${t.n} 题对 ${t.ok} 题${t.histWrong ? `，历史上一共错过 ${t.histWrong} 次` : ''}</span>${t.st !== 'good' ? `<br><span class="tipg">${esc(GRAMMAR[t.g].tip)}</span>` : ''}</div><span style="color:${col};font-size:13px;flex:none;max-width:42%;text-align:right">${txt}</span></div>`; }).join('');
  body.appendChild(el('div', 'box', `<h3>🧩 句型语法诊断</h3><p class="note">同一个语法点出了几道对比题：全对才算掌握；有对有错说明还不稳定，可能有猜的成分。</p>${trows || '<p>没有测到语法题</p>'}`));
  // 听力细分
  const SUBN = { sent: '听句子选图', cmd: '听指令', dlg: '短对话理解', story: '故事听力（拔高）' };
  const lrows = Object.entries(rep.listenSub).map(([k, v]) => `<div class="row"><span style="flex:1">${SUBN[k] || k}</span><b>${v.r}/${v.n}</b></div>`).join('');
  body.appendChild(el('div', 'box', `<h3>👂 听力细分</h3>${lrows || '<p>没有测到</p>'}`));
  // 历史
  if (reps.length > 1) {
    const h = el('div', 'box', '<h3>📅 历次诊断</h3>');
    reps.slice().reverse().forEach((r, k) => {
      const i = reps.length - 1 - k, d2 = new Date(r.ts);
      const b = el('button', 'row hist' + (i === idx ? ' on' : ''), `<span style="flex:1">${d2.getMonth() + 1}月${d2.getDate()}日</span><span style="font-size:13px">${DIMS.map(D => (r.dims[D.k] || {}).pct ?? '—').join(' / ')}</span>`);
      b.onclick = () => openReport(i); h.appendChild(b);
    });
    h.appendChild(el('div', 'note', '数字依次是：认读 / 拼写 / 听力 / 语法 / 口语'));
    body.appendChild(h);
  }
  const again = el('button', 'bigbtn', '🧭 再做一次全面诊断'); again.onclick = startDiag;
  const wrap = el('div', 'box'); wrap.appendChild(again); body.appendChild(wrap);
  show('pageReport'); $('#reportBody').scrollTop = 0;
}

// ---------- 错题本 ----------
function openWrong() {
  const ent = Object.entries(Save.d.wrong);
  const box = $('#wrongList'); box.innerHTML = '';
  const top = el('div', 'box', `<h3>一共 ${ent.length} 道错题，今天该复习 ${due().length} 道</h3><p class="note">每道错题会在 1 天、3 天、7 天后再出现，连续答对 3 次就会消失。</p>`);
  const b = el('button', 'bigbtn', '🔁 开始复习'); b.onclick = () => { if (!due().length && ent.length) { for (const [, w] of ent) w.due = 0; Save.save(); } startReview(); };
  if (ent.length) top.appendChild(b);
  box.appendChild(top);
  // 拼错的单词单独列
  const sw = Object.entries(Save.d.words).filter(([, w]) => w.bad.length);
  if (sw.length) box.appendChild(el('div', 'box', `<h3>✍️ 拼错过的单词</h3><div class="wlist">${sw.map(([k, w]) => `<span><b>${esc(k)}</b> ${w.bad.map(x => `<s>${esc(x)}</s>`).join(' ')}</span>`).join('')}</div>`));
  const DN = { read: '词汇认读', spell: '词汇拼写', listen: '听力理解', gram: '句型语法' };
  for (const k of Object.keys(DN)) {
    const mine = ent.filter(([, w]) => w.dim === k);
    if (!mine.length) continue;
    const sec = el('div', 'box', `<h3>${DN[k]}（${mine.length}）</h3>`);
    for (const [r, w] of mine) { const q = rebuild(r); if (q) sec.appendChild(el('div', 'row', `<div>${wrongSummary(q)}<br><span style="color:#aaa;font-size:12px">错过 ${w.n} 次</span></div>`)); }
    box.appendChild(sec);
  }
  show('pageWrong');
}
function wrongSummary(q) {
  switch (q.type) {
    case 'lpic': return `听：<b class="en">${esc(q.say)}</b>`;
    case 'pword': return `认词：<b class="en">${esc(q.opts[0])}</b>`;
    case 'spell': return `拼写：<b class="en">${esc(q.word)}</b>（${esc(q.cn)}）`;
    case 'dlg': return `${esc(q.q)} → <b>${q.pic ? q.opts[0] : esc(q.opts[0])}</b>`;
    case 'fill': return `<span class="en">${esc(q.t.replace('___', '【' + q.opts[0] + '】'))}</span>`;
    case 'order': return `<span class="en">${esc(q.s)}</span>`;
    case 'judge': return `<span class="en">${esc(q.s)}</span> ${q.ok ? '✔' : '✘ → ' + esc(q.fix)}`;
    default: return '';
  }
}

// ---------- 家长页 ----------
function openParent() {
  let timer = null;
  modal(`<h2>家长入口</h2><p>请家长<b>按住下面的按钮 2 秒</b>进入</p><button class="bigbtn" id="hold">按住我</button><button class="bigbtn alt" id="mCancel">取消</button>`, { mCancel: closeModal });
  const h = $('#hold');
  h.onpointerdown = () => { h.textContent = '继续按住…'; timer = setTimeout(() => { closeModal(); renderParent(); }, 2000); };
  h.onpointerup = h.onpointerleave = () => { clearTimeout(timer); h.textContent = '按住我'; };
}
function renderParent() {
  const d = Save.d, body = $('#parentBody'); body.innerHTML = '';
  const ver = el('div', 'box', `<h3>版本</h3><div class="seg"><button data-v="0" class="${d.diag ? '' : 'on'}">🌱 基础版</button><button data-v="1" class="${d.diag ? 'on' : ''}">🔬 诊断版</button></div>
    <p class="note">基础版：拼写只用拖字母，题目有中文提示。<br>诊断版：增加“打字拼写”和“中文提示写单词”，语法题不显示中文，更能看出真实水平。</p>`);
  ver.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { d.diag = b.dataset.v === '1'; Save.save(); renderParent(); });
  body.appendChild(ver);
  const rng = el('div', 'box', `<h3>孩子学到第几单元？</h3><div class="unitpick">${UNITS.map(u => `<button data-u="${u.id}" class="${u.id === d.maxU ? 'on' : ''}">${u.id === 0 ? '基础' : u.id}</button>`).join('')}</div>
    <p class="note">闯关地图、专项练习和全面诊断都只考到这个单元为止（基础部分一直都考）。</p>
    <label class="chk"><input type="checkbox" id="unl" ${d.unlockAll ? 'checked' : ''}> 打开全部单元和关卡（不按顺序）</label>`);
  rng.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { d.maxU = +b.dataset.u; Save.save(); renderParent(); });
  rng.querySelector('#unl').onchange = e => { d.unlockAll = e.target.checked; Save.save(); };
  body.appendChild(rng);
  const dimRows = DIMS.map(D => { const x = d.dim[D.k]; return `<div class="row"><span style="width:96px">${D.name}</span><div class="bar"><i style="width:${x ? Math.round(x.r / x.t * 100) : 0}%"></i></div><span style="width:70px;text-align:right">${x ? `${x.r}/${x.t}` : '—'}</span></div>`; }).join('');
  body.appendChild(el('div', 'box', `<h3>累计做题情况</h3>${dimRows}<p class="note">错题本 ${Object.keys(d.wrong).length} 道 · 诊断报告 ${d.reports.length} 份</p>`));
  const mic = el('div', 'box', `<h3>录音和读音测试</h3><p class="note">当前跟读打分方式：${{ asr: '语音识别（按读对的单词打分）', energy: '录音（看有没有完整读出来，宽松打分）', none: '这个浏览器不能录音（由家长评价）' }[Speech.mode()]}</p>`);
  const t1 = el('button', 'bigbtn alt', '🔊 试听英语读音'); t1.onclick = () => Voice.play('Hello, we\'re the Star family.');
  const t2 = el('button', 'bigbtn alt', '🔄 重新尝试语音识别'); t2.onclick = () => { Speech.resetAsr(); toast('好的，下次跟读会再试语音识别'); renderParent(); };
  mic.appendChild(t1); mic.appendChild(t2); body.appendChild(mic);
  const rp = el('button', 'bigbtn', '📊 查看诊断报告'); rp.onclick = () => openReport();
  const clr = el('button', 'bigbtn alt', '🗑 清空所有记录');
  clr.onclick = () => modal('<h2>确定清空？</h2><p>星星、错题本、诊断报告都会删除，不能恢复。</p><button class="bigbtn" id="mYes">确定清空</button><button class="bigbtn alt" id="mNo">取消</button>', { mYes: () => { localStorage.removeItem('kb2'); location.reload(); }, mNo: closeModal });
  const w = el('div', 'box'); w.appendChild(rp); w.appendChild(clr); body.appendChild(w);
  body.appendChild(el('div', 'box', '<h3>说明</h3><p class="note">题目依据《剑桥国际少儿英语 Kid\'s Box 第二版 学生包2》的单元词汇和句型。英文读音是电脑合成的英式发音，不是教材原版录音；故事是用书里的人物和本册句型新写的短故事。</p>'));
  show('pageParent');
}

// ---------- 启动 ----------
document.addEventListener('click', e => { if (e.target.closest('[data-back]')) { SFX.tap(); goHome(); } });
$('#btnDiag').onclick = () => { SFX.unlock(); Voice.unlock(); startDiag(); };
$('#btnReport').onclick = () => { SFX.unlock(); openReport(); };
$('#btnWrong').onclick = () => { SFX.unlock(); openWrong(); };
$('#btnParent').onclick = () => { SFX.unlock(); openParent(); };
$('#btnReview').onclick = () => { SFX.unlock(); Voice.unlock(); startReview(); };
$('#bExit').onclick = () => { SFX.tap(); modal('<h2>要离开吗？</h2><p>这一关的进度不会保存哦。</p><button class="bigbtn" id="mStay">继续答题</button><button class="bigbtn alt" id="mLeave">离开</button>', { mStay: closeModal, mLeave: goHome }); };
const st = document.createElement('style'); st.textContent = PIC_CSS; document.head.appendChild(st);
buildHeroes(); buildAccessories();
renderHome(); show('home');
