// 英语读音：优先播放提前录好的音频（audio/*.m4a，英式发音）；没有就用手机自带朗读
const Voice = (() => {
  const a = new Audio(); a.preload = 'auto'; a.setAttribute('playsinline', '');
  let token = 0, unlocked = false;
  function unlock() {
    if (unlocked) return; unlocked = true;
    try { a.src = 'audio/' + (AUDIO['_silence'] || ''); const p = a.play(); if (p && p.catch) p.catch(() => { }); } catch (e) { }
  }
  function synth(lines, done, my) {
    const ss = window.speechSynthesis;
    if (!ss) { done && setTimeout(done, 300); return; }
    ss.cancel();
    const voices = ss.getVoices();
    const pick = female => voices.find(v => /en[-_]GB/i.test(v.lang) && (female ? /female|kate|serena|martha|libby/i.test(v.name) : /daniel|male|arthur/i.test(v.name)))
      || voices.find(v => /en[-_]GB/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
    let i = 0;
    (function next() {
      if (my !== token) return;
      if (i >= lines.length) { done && done(); return; }
      const [who, text] = lines[i++];
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB'; u.rate = 0.85; const v = pick(who === 'F'); if (v) u.voice = v;
      u.onend = () => setTimeout(next, 250); u.onerror = () => setTimeout(next, 250);
      ss.speak(u);
    })();
  }
  // key：英文句子本身，或 'dlg:3' / 'story:2'
  function play(key, done) {
    stop(); const my = ++token;
    const f = AUDIO[key];
    const lines = key.startsWith('dlg:') ? DIALOGS[+key.slice(4)].lines
      : key.startsWith('story:') ? STORIES[+key.slice(6)].text.map(t => ['F', t]) : [['M', key]];
    if (!f) return synth(lines, done, my);
    a.onended = () => { if (my === token && done) done(); };
    a.onerror = () => { if (my === token) synth(lines, done, my); };
    a.src = 'audio/' + f;
    const p = a.play(); if (p && p.catch) p.catch(() => { if (my === token) synth(lines, done, my); });
  }
  function stop() { token++; try { a.pause(); } catch (e) { } try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) { } }
  return { play, stop, unlock };
})();

// 跟读测评：能识别就按“读对了几个词”打分；不能识别就看“有没有完整读出来”（宽松，不打击小朋友）
const Speech = (() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let asrBroken = localStorage.getItem('kb2_asr_broken') === '1';
  let stream = null, ac = null;
  const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const words = s => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(Boolean)
    .flatMap(w => ({ "it's": ['it', 's'], "he's": ['he', 's'], "she's": ['she', 's'], "i'm": ['i', 'm'], "what's": ['what', 's'], "who's": ['who', 's'], "where's": ['where', 's'], "they're": ['they', 're'], "we're": ['we', 're'], "don't": ['don', 't'], "isn't": ['isn', 't'], "aren't": ['aren', 't'], "there's": ['there', 's'], "here's": ['here', 's'] }[w] || [w.replace(/'s$/, '')]));
  function near(a, b) {
    if (a === b) return true; if (Math.abs(a.length - b.length) > 1 || a.length < 4) return false;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length] <= 1;
  }
  function matchScore(expected, heard) {
    const e = words(expected).filter(w => w.length > 1 || w === 'i'), h = words(heard);
    if (!e.length) return 0;
    return e.filter(w => h.some(x => near(w, x))).length / e.length;
  }
  const mode = () => (SR && !asrBroken) ? 'asr' : canRecord() ? 'energy' : 'none';

  // 开始一次跟读；ui 回调：onLevel(0..1) 音量条；返回 { stop() } ，结束时 cb(result)
  function start(expected, cb, ui = {}) {
    const m = mode();
    if (m === 'asr') return startAsr(expected, cb, ui);
    if (m === 'energy') { startEnergy(expected, cb, ui); return { stop: () => ui._stop && ui._stop() }; }
    cb({ method: 'none', score: null }); return { stop() { } };
  }

  function startAsr(expected, cb, ui) {
    const r = new SR(); r.lang = 'en-GB'; r.interimResults = true; r.maxAlternatives = 3; r.continuous = false;
    let best = '', bestScore = 0, ended = false, timer = null;
    const finish = (err) => {
      if (ended) return; ended = true; clearTimeout(timer);
      if (err) { cb({ method: 'asr', error: err }); return; }
      cb({ method: 'asr', score: bestScore, heard: best });
    };
    r.onresult = e => {
      for (let i = 0; i < e.results.length; i++) for (let k = 0; k < e.results[i].length; k++) {
        const t = e.results[i][k].transcript, sc = matchScore(expected, t);
        if (sc >= bestScore) { bestScore = sc; best = t; }
      }
      ui.onHeard && ui.onHeard(best);
    };
    r.onerror = e => {
      if (['network', 'service-not-allowed', 'audio-capture', 'language-not-supported'].includes(e.error)) { asrBroken = true; localStorage.setItem('kb2_asr_broken', '1'); finish('broken'); }
      else if (e.error === 'not-allowed') finish('denied');
      else if (e.error === 'no-speech') finish();
    };
    r.onend = () => finish();
    try { r.start(); } catch (e) { finish('broken'); }
    timer = setTimeout(() => { try { r.stop(); } catch (e) { } }, 4000 + expected.split(' ').length * 700);
    return { stop: () => { try { r.stop(); } catch (e) { } } };
  }

  async function startEnergy(expected, cb, ui) {
    try {
      if (!stream || !stream.active) stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch (e) { cb({ method: 'energy', error: 'denied' }); return; }
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') try { await ac.resume(); } catch (e) { }
    const src = ac.createMediaStreamSource(stream), an = ac.createAnalyser(); an.fftSize = 1024; src.connect(an);
    const buf = new Float32Array(an.fftSize);
    let rec = null, chunks = [];
    try { rec = new MediaRecorder(stream); rec.ondataavailable = e => e.data.size && chunks.push(e.data); rec.start(); } catch (e) { rec = null; }
    const expectMs = Math.max(900, words(expected).length * 380);
    const t0 = performance.now(); let floor = null, voiced = 0, lastVoice = 0, done = false;
    const iv = setInterval(() => {
      an.getFloatTimeDomainData(buf); let s = 0; for (const v of buf) s += v * v; const rms = Math.sqrt(s / buf.length);
      const t = performance.now() - t0;
      if (t < 250) { floor = floor == null ? rms : Math.min(floor, rms); return; }
      const thr = Math.max(0.012, (floor || 0.005) * 3);
      ui.onLevel && ui.onLevel(Math.min(1, rms / 0.15));
      if (rms > thr) { voiced += 50; lastVoice = t; }
      if ((voiced > 300 && t - lastVoice > 1300) || t > expectMs * 2.5 + 2500) finish();
    }, 50);
    ui._stop = finish;
    function finish() {
      if (done) return; done = true; clearInterval(iv); try { src.disconnect(); } catch (e) { }
      const score = Math.min(1, voiced / (expectMs * 0.7));
      const out = url => cb({ method: 'energy', score: voiced < 200 ? 0 : score, url });
      if (rec && rec.state !== 'inactive') { rec.onstop = () => out(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/mp4' })) : null); rec.stop(); }
      else out(null);
    }
  }
  const stars = r => r.score == null ? 0 : r.score >= 0.6 ? 3 : r.score >= 0.3 ? 2 : r.score > 0 ? 1 : 0;
  return { start, mode, stars, matchScore, resetAsr() { asrBroken = false; localStorage.removeItem('kb2_asr_broken'); } };
})();
