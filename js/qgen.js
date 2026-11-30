// 出题：把题库变成一道道题。每道题都带 dim（诊断维度）、g（语法点）、u（单元）、rid（错题本用的编号）
const rand = n => Math.floor(Math.random() * n);
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rand(i + 1);[b[i], b[j]] = [b[j], b[i]]; } return b; };
const pickN = (a, n) => shuffle(a).slice(0, n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const ALL_WORDS = UNITS.flatMap(u => u.words.map(w => Object.assign({ u: u.id }, w)));
const catOf = w => !w.pic ? 'none' : w.pic.startsWith('c:') ? 'colour' : w.pic.startsWith('n:') ? 'num' : /^(prep|btw)/.test(w.pic) ? 'prep' : 'thing';
const SAME_PIC = { chips: 'fries', fries: 'chips' };
const spellable = w => /^[a-z]+$/.test(w.w);

function unitsUpTo(max) { return UNITS.filter(u => u.id <= max); }

// 选 n-1 个干扰词：同一类（颜色配颜色、数字配数字），优先同单元
function distractors(w, n, field = 'pic') {
  const cat = catOf(w);
  const ok = x => x.w !== w.w && catOf(x) === cat && x[field] && x[field] !== w[field] && SAME_PIC[w.w] !== x.w && !(field === 'pic' && x.pic === w.pic);
  let pool = ALL_WORDS.filter(x => ok(x) && x.u === w.u);
  if (pool.length < n) pool = pool.concat(shuffle(ALL_WORDS.filter(x => ok(x) && x.u !== w.u)).slice(0, n - pool.length));
  return pickN(pool, n);
}

// ---------- 单题 ----------
const Q = {
  // 词汇认读：听单词选图
  readListen(w) {
    return { type: 'lpic', dim: 'read', u: w.u, word: w.w, rid: 'rl:' + w.w, prompt: '听一听，选出对应的图', say: w.w, opts: [w.pic, ...distractors(w, 3).map(x => x.pic)] };
  },
  // 词汇认读：看图选单词
  readPic(w) {
    return { type: 'pword', dim: 'read', u: w.u, word: w.w, rid: 'rp:' + w.w, prompt: '这是哪个单词？', pic: w.pic, opts: [w.w, ...distractors(w, 3, 'w').map(x => x.w)], sayAfter: w.w };
  },
  // 听音拼词：拖字母（basic）/ 打字（type）/ 中文提示默写（cn）
  spell(w, mode = 'tiles', extra = 0) {
    const letters = w.w.split('');
    const pool = 'abcdefghijklmnopqrstuvwxyz'.split('').filter(c => !letters.includes(c));
    return { type: 'spell', dim: 'spell', u: w.u, word: w.w, rid: `sp${mode}:${w.w}`, mode, cn: w.cn, pic: w.pic,
      prompt: mode === 'cn' ? '看中文，写出英文单词' : mode === 'type' ? '听一听，用键盘拼出单词' : '听一听，把字母拖到格子里拼出单词',
      say: mode === 'cn' ? null : w.w, sayAfter: w.w, tiles: shuffle([...letters, ...pickN(pool, extra)]) };
  },
  // 听句子选图
  listenSent(it, u) {
    return { type: 'lpic', dim: 'listen', sub: 'sent', u, rid: 'ls:' + it.s, prompt: '听句子，选出对应的图', say: it.s, opts: [it.a, ...it.d], showText: it.s };
  },
  command(it) {
    return { type: 'lpic', dim: 'listen', sub: 'cmd', u: 0, rid: 'lc:' + it.s, prompt: '听指令，选一选', say: it.s, opts: [it.a, ...it.d], showText: it.s };
  },
  dialog(i) {
    const d = DIALOGS[i];
    return { type: 'dlg', dim: 'listen', sub: 'dlg', u: d.u, rid: 'ld:' + i, prompt: '听对话，回答问题', say: 'dlg:' + i, q: d.q, opts: d.o.slice(), pic: !!d.pic, lines: d.lines };
  },
  story(i, k) {
    const s = STORIES[i], qq = s.qs[k];
    return { type: 'dlg', dim: 'listen', sub: 'story', u: s.u, rid: `lst:${i}:${k}`, prompt: `听故事《${s.title}》，回答问题`, say: 'story:' + i, q: qq.q, opts: qq.o.slice(), pic: !!qq.pic, story: s };
  },
  fill(it) {
    return { type: 'fill', dim: 'gram', g: it.g, u: GRAMMAR[it.g].u, rid: 'gf:' + it.t, prompt: '选一选，补全句子', t: it.t, opts: it.o.slice(), cn: it.cn, sayAfter: it.t.replace('___', it.o[0]) };
  },
  scene(it) {
    return { type: 'fill', dim: 'gram', g: it.g, u: GRAMMAR[it.g].u, rid: 'gs:' + it.pic + it.t, prompt: '看图，选一选', pic: it.pic, t: it.t, opts: it.o.slice(), sayAfter: it.t.replace('___', it.o[0]) };
  },
  order(it) {
    const toks = it.s.replace(/([?.!])$/, ' $1').split(' ');
    const end = /[?.!]/.test(toks[toks.length - 1]) ? toks.pop() : '';
    return { type: 'order', dim: 'gram', g: it.g, u: it.u, rid: 'go:' + it.s, prompt: '把单词拖进框里，拼成正确的句子', words: toks, end, s: it.s, sayAfter: it.s };
  },
  judge(it) {
    return { type: 'judge', dim: 'gram', g: it.g, u: GRAMMAR[it.g].u, rid: 'gj:' + it.s, prompt: '这句话说得对吗？', s: it.s, ok: it.ok, fix: it.fix, sayAfter: it.ok ? it.s : it.fix };
  },
  speak(s, u) {
    return { type: 'speak', dim: 'speak', u, rid: 'sk:' + s, prompt: '先听，再跟着大声读', s, say: s };
  },
};

// ---------- 题池 ----------
const pools = max => {
  const us = unitsUpTo(max), ids = new Set(us.map(u => u.id));
  const inU = x => ids.has(x.u);
  const gIn = it => ids.has(GRAMMAR[it.g].u);
  return {
    us,
    picWords: ALL_WORDS.filter(w => inU(w) && w.pic && !w.spellOnly),
    spellWords: ALL_WORDS.filter(w => inU(w) && spellable(w)),
    listens: us.flatMap(u => u.listen.map(it => [it, u.id])),
    dialogs: DIALOGS.map((d, i) => i).filter(i => ids.has(DIALOGS[i].u)),
    stories: STORIES.map((s, i) => i).filter(i => ids.has(STORIES[i].u)),
    fills: FILLS.filter(gIn), scenes: SCENES.filter(gIn), judges: JUDGES.filter(gIn), orders: ORDERS.filter(inU),
    speaks: us.flatMap(u => u.speak.map(s => [s, u.id])),
  };
};

// ---------- 闯关：每个单元 4 关 ----------
const STAGES = [
  { k: 'vocab', name: '词汇关', icon: '🔤' },
  { k: 'listen', name: '听力关', icon: '👂' },
  { k: 'sent', name: '句子关', icon: '🧩' },
  { k: 'speak', name: '口语关', icon: '🎤' },
];
function stageQuestions(uid, k, diag) {
  const u = UNITS[uid];
  const words = ALL_WORDS.filter(w => w.u === uid);
  const pw = words.filter(w => w.pic && !w.spellOnly), sw = words.filter(spellable);
  if (k === 'vocab') {
    const a = pickN(pw, Math.min(4, pw.length)).map(Q.readListen);
    const b = pickN(pw, Math.min(3, pw.length)).map(Q.readPic);
    const c = pickN(sw, 3).map(w => Q.spell(w, 'tiles'));
    const d = diag ? pickN(sw, 1).map(w => Q.spell(w, 'type')).concat(pickN(sw, 1).map(w => Q.spell(w, 'cn'))) : [];
    return [...a, ...b, ...c, ...d];
  }
  if (k === 'listen') {
    const a = pickN(u.listen, 3).map(it => Q.listenSent(it, uid));
    const b = pickN(COMMANDS, 2).map(Q.command);
    const dl = DIALOGS.map((d, i) => i).filter(i => DIALOGS[i].u === uid).map(Q.dialog);
    const st = STORIES.map((s, i) => i).filter(i => STORIES[i].u === uid).flatMap(i => [Q.story(i, 0), Q.story(i, 1)]);
    return [...a, ...b, ...dl, ...st];
  }
  if (k === 'sent') {
    const tags = Object.keys(GRAMMAR).filter(g => GRAMMAR[g].u === uid);
    const f = FILLS.filter(x => tags.includes(x.g)), sc = SCENES.filter(x => tags.includes(x.g));
    const j = JUDGES.filter(x => tags.includes(x.g)), o = ORDERS.filter(x => x.u === uid || tags.includes(x.g));
    const qs = [...pickN(f, 4).map(Q.fill), ...pickN(sc, 2).map(Q.scene), ...pickN(o, 2).map(Q.order), ...pickN(j, 2).map(Q.judge)];
    // 不够 8 题：用基础语法题（am/is/are、he/she、my/your……）补齐
    if (qs.length < 8) {
      const base = Object.keys(GRAMMAR).filter(g => GRAMMAR[g].u === 0);
      qs.push(...pickN([...FILLS.filter(x => base.includes(x.g)).map(Q.fill), ...SCENES.filter(x => base.includes(x.g)).map(Q.scene), ...JUDGES.filter(x => base.includes(x.g)).map(Q.judge)], 8 - qs.length));
    }
    return qs;
  }
  return u.speak.slice(0, 4).map(s => Q.speak(s, uid));
}

// ---------- 专项练习 ----------
function practiceQuestions(mod, max, diag) {
  const P = pools(max);
  if (mod === 'spell') return shuffle([...pickN(P.spellWords, 7).map(w => Q.spell(w, 'tiles', diag ? 2 : 0)), ...(diag ? pickN(P.spellWords, 3).map(w => Q.spell(w, 'type')) : [])]);
  if (mod === 'cn') return pickN(P.spellWords, 10).map(w => Q.spell(w, 'cn'));
  if (mod === 'listen') return shuffle([
    ...pickN(P.listens, 4).map(([it, u]) => Q.listenSent(it, u)), ...pickN(COMMANDS, 2).map(Q.command), ...pickN(P.dialogs, 3).map(Q.dialog),
    ...pickN(P.stories, 1).flatMap(i => [Q.story(i, 0), Q.story(i, 1)])]);
  if (mod === 'gram') return shuffle([...pickN(P.fills, 6).map(Q.fill), ...pickN(P.scenes, 2).map(Q.scene), ...pickN(P.orders, 2).map(Q.order), ...pickN(P.judges, 2).map(Q.judge)]);
  if (mod === 'speak') return pickN(P.speaks, 5).map(([s, u]) => Q.speak(s, u));
  if (mod === 'read') return shuffle([...pickN(P.picWords, 6).map(Q.readListen), ...pickN(P.picWords, 4).map(Q.readPic)]);
  return [];
}

// ---------- 全面诊断试卷（约 40 题，5 个维度） ----------
// 语法：每个已学语法点至少 2 道“对比题”，这样才能分清是真会还是蒙对
function diagnosticPaper(max, diag) {
  const P = pools(max);
  const sec = [];
  const words = pickN(P.picWords, 6);
  sec.push({ title: '一、词汇认读', dim: 'read', qs: [...words.slice(0, 4).map(Q.readListen), ...words.slice(4).map(Q.readPic)] });
  const sw = pickN(P.spellWords, 8);
  // 拼写题尽量挑“认读题里出现过的词”，才能看出“会读不会写”
  const overlap = words.filter(spellable).slice(0, 3);
  const spellList = [...overlap, ...sw.filter(w => !overlap.includes(w))].slice(0, 8);
  sec.push({ title: '二、词汇拼写', dim: 'spell', qs: spellList.map((w, i) => Q.spell(w, diag ? (i < 4 ? 'tiles' : i < 6 ? 'type' : 'cn') : 'tiles')) });
  const st = pickN(P.stories, 1);
  sec.push({ title: '三、听力理解', dim: 'listen', qs: [...pickN(P.listens, 3).map(([it, u]) => Q.listenSent(it, u)), ...pickN(COMMANDS, 1).map(Q.command), ...pickN(P.dialogs, 2).map(Q.dialog), ...st.map(i => Q.story(i, rand(2)))] });
  // 语法：be 动词三种形式（is 两道）+ 每个已学语法点 1 道；答错或答得太快时，答题时会自动追加一道对比题（followUp）
  const tags = [...new Set([...P.fills, ...P.scenes, ...P.judges].map(f => f.g))];
  const gq = [];
  for (const g of ['be_am', 'be_is', 'be_are']) gq.push(...pickN(P.fills.filter(f => f.g === g), g === 'be_is' ? 2 : 1).map(Q.fill));
  for (const g of tags.filter(g => !g.startsWith('be_'))) {
    const cand = [...P.fills.filter(x => x.g === g).map(Q.fill), ...P.scenes.filter(x => x.g === g).map(Q.scene), ...P.judges.filter(x => x.g === g).map(Q.judge)];
    gq.push(...pickN(cand, 1));
  }
  gq.push(...pickN(P.orders, 1).map(Q.order));
  sec.push({ title: '四、句型语法', dim: 'gram', qs: dedupe(gq) });
  sec.push({ title: '五、口语跟读', dim: 'speak', qs: pickN(P.speaks, 3).map(([s, u]) => Q.speak(s, u)) });
  return sec;
}
// 诊断时的追加对比题：同一个语法点，换一道没做过的题
function followUp(g, used) {
  const cand = [...FILLS.filter(x => x.g === g).map(Q.fill), ...SCENES.filter(x => x.g === g).map(Q.scene), ...JUDGES.filter(x => x.g === g).map(Q.judge)].filter(q => !used.has(q.rid));
  return cand.length ? cand[rand(cand.length)] : null;
}
function dedupe(qs) { const seen = new Set(); return qs.filter(q => !seen.has(q.rid) && seen.add(q.rid)); }

// 错题本里的题按 rid 重新生成
function rebuild(rid) {
  const [kind, ...rest] = rid.split(':'); const key = rest.join(':');
  const W = ALL_WORDS.find(w => w.w === key);
  if (kind === 'rl' && W) return Q.readListen(W);
  if (kind === 'rp' && W) return Q.readPic(W);
  if (kind.startsWith('sp') && W) return Q.spell(W, kind.slice(2));
  if (kind === 'ls') { for (const u of UNITS) { const it = u.listen.find(x => x.s === key); if (it) return Q.listenSent(it, u.id); } }
  if (kind === 'lc') { const it = COMMANDS.find(x => x.s === key); if (it) return Q.command(it); }
  if (kind === 'ld') return Q.dialog(+key);
  if (kind === 'lst') { const [i, k] = key.split(':').map(Number); return Q.story(i, k); }
  if (kind === 'gf') { const it = FILLS.find(x => x.t === key); if (it) return Q.fill(it); }
  if (kind === 'gs') { const it = SCENES.find(x => x.pic + x.t === key); if (it) return Q.scene(it); }
  if (kind === 'go') { const it = ORDERS.find(x => x.s === key); if (it) return Q.order(it); }
  if (kind === 'gj') { const it = JUDGES.find(x => x.s === key); if (it) return Q.judge(it); }
  if (kind === 'sk') { const u = UNITS.find(u => u.speak.includes(key)); return Q.speak(key, u ? u.id : 0); }
  return null;
}

// 需要录音的所有英文（生成音频用）
function allAudioTexts() {
  const t = new Set();
  ALL_WORDS.forEach(w => t.add(w.w));
  UNITS.forEach(u => { u.speak.forEach(s => t.add(s)); u.listen.forEach(it => t.add(it.s)); });
  COMMANDS.forEach(c => t.add(c.s));
  FILLS.forEach(f => t.add(f.t.replace('___', f.o[0])));
  SCENES.forEach(s => t.add(s.t.replace('___', s.o[0])));
  JUDGES.forEach(j => t.add(j.ok ? j.s : j.fix));
  ORDERS.forEach(o => t.add(o.s));
  DIALOGS.forEach(d => { t.add(d.q); });
  STORIES.forEach(s => s.qs.forEach(q => t.add(q.q)));
  return [...t];
}
if (typeof module !== 'undefined') module.exports = { allAudioTexts };
