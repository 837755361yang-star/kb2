// 把题库里的“图片写法”画成小卡片（emoji + CSS，不需要图片文件）
function pic(spec, size) {
  const cls = 'pc' + (size ? ' ' + size : '');
  if (!spec) return `<div class="${cls}"></div>`;
  let m;
  if ((m = spec.match(/^c:(#[0-9a-f]{6})$/i))) return `<div class="${cls}"><span class="swatch" style="background:${m[1]}"></span></div>`;
  if ((m = spec.match(/^n:(\d+)$/))) return `<div class="${cls}"><span class="numcard">${m[1]}</span></div>`;
  if ((m = spec.match(/^(\d+)\*(.+)$/))) return `<div class="${cls}"><span class="multi">${Array(+m[1]).fill(m[2]).map(e => `<i>${e}</i>`).join('')}</span></div>`;
  if ((m = spec.match(/^p:([^:]+):(.+)$/))) return `<div class="${cls}"><span class="person"><i>${m[1]}</i><b>${m[2]}</b></span></div>`;
  if ((m = spec.match(/^(tall|short):(.+)$/))) return `<div class="${cls}"><span class="height ${m[1]}"><i>${m[2]}</i></span></div>`;
  if ((m = spec.match(/^(near|far):(.+)$/))) {
    const inner = m[2].match(/^(\d+)\*(.+)$/), objs = inner ? Array(+inner[1]).fill(inner[2]).join('') : m[2];
    return `<div class="${cls}"><span class="nf ${m[1]}"><i class="hand">👉</i><span class="dots">${m[1] === 'far' ? '· · · ·' : ''}</span><i class="obj">${objs}</i></span></div>`;
  }
  if ((m = spec.match(/^btw:([^:]+):([^:]+):(.+)$/))) return `<div class="${cls}"><span class="btw"><i>${m[2]}</i><i class="mid">${m[1]}</i><i>${m[3]}</i></span></div>`;
  if ((m = spec.match(/^prep:(in|on|under|next|behind|front):([^:]+):(.+)$/))) return `<div class="${cls}">${prepScene(m[1], m[2], m[3])}</div>`;
  return `<div class="${cls}"><span class="emo">${spec}</span></div>`;
}

// 方位图：ref 可以是 box（纸箱）、table（桌子）或者一个 emoji
function prepScene(rel, obj, ref) {
  const refHtml = ref === 'box' ? '<span class="box3d"><span class="bk"></span><span class="fr"></span></span>'
    : ref === 'table' ? '<span class="tbl"><span class="top"></span><span class="lg l"></span><span class="lg r"></span></span>'
      : `<i class="refemo">${ref}</i>`;
  return `<span class="prep ${rel} ref-${ref === 'box' || ref === 'table' ? ref : 'emo'}">${refHtml}<i class="obj">${obj}</i></span>`;
}

const PIC_CSS = `
.pc{display:flex;align-items:center;justify-content:center;min-height:86px;font-size:52px;line-height:1}
.pc.sm{min-height:64px;font-size:40px}
.pc.lg{min-height:120px;font-size:72px}
.pc .emo{letter-spacing:4px}
.swatch{width:1.15em;height:1.15em;border-radius:50%;border:3px solid #00000022;box-shadow:inset 0 -6px 0 #00000018}
.numcard{font-family:"Arial Rounded MT Bold","Helvetica Neue",Arial,sans-serif;font-weight:bold;font-size:.9em;color:#2f6fd0;background:#eef4ff;border-radius:16px;padding:4px 16px;border:3px solid #c7dbff}
.multi{display:flex;flex-wrap:wrap;justify-content:center;max-width:5.2em;font-size:.62em;gap:2px}
.multi i,.person i,.height i,.nf i,.btw i,.prep i{font-style:normal}
.person{position:relative;display:inline-block}
.person b{position:absolute;right:-.42em;bottom:-.1em;font-size:.52em;background:#fff;border-radius:50%;padding:2px;box-shadow:0 2px 4px #0002}
.height{display:flex;align-items:flex-end;height:1.6em;border-bottom:3px solid #c8b89a;padding:0 .3em}
.height i{display:inline-block;transform-origin:bottom center}
.height.tall i{transform:scaleY(1.45)}
.height.short i{transform:scaleY(.68)}
.nf{display:flex;align-items:flex-end;gap:2px}
.nf .hand{font-size:.62em}
.nf.near .obj{font-size:1em}
.nf.far .obj{font-size:.45em;margin-bottom:.15em}
.nf .dots{font-size:.25em;color:#999;letter-spacing:1px;margin-bottom:.6em}
.btw{display:flex;gap:2px;align-items:flex-end;font-size:.72em}
.btw .mid{font-size:1.05em}
.prep{position:relative;display:inline-block;width:2.8em;height:1.9em}
.prep .obj{position:absolute;font-size:.5em;line-height:1;z-index:4}
.refemo{position:absolute;left:30%;bottom:0;font-size:.95em;line-height:1;z-index:3}
.box3d{position:absolute;left:28%;bottom:0;width:44%;height:45%}
.box3d .bk{position:absolute;inset:0;background:#9a6634;border-radius:3px;z-index:1}
.box3d .fr{position:absolute;left:0;right:0;bottom:0;height:62%;background:#d4995a;border-radius:2px;z-index:5;border-top:2px solid #8a5a2a}
.tbl{position:absolute;left:18%;bottom:0;width:64%;height:55%}
.tbl .top{position:absolute;left:0;right:0;top:0;height:14%;background:#8a5a2a;border-radius:3px}
.tbl .lg{position:absolute;top:10%;bottom:0;width:7%;background:#8a5a2a}
.tbl .lg.l{left:8%}.tbl .lg.r{right:8%}
.prep.in.ref-box .obj{left:40%;bottom:22%;z-index:2}
.prep.in.ref-emo .obj{left:43%;bottom:15%;font-size:.38em}
.prep.on.ref-box .obj{left:40%;bottom:45%}
.prep.on.ref-table .obj{left:40%;bottom:55%}
.prep.on.ref-emo .obj{left:42%;bottom:30%}
.prep.under .obj{left:40%;bottom:0}
.prep.next .obj{left:75%;bottom:0}
.prep.behind .obj{left:55%;bottom:10%;z-index:2;font-size:.44em}
.prep.front .obj{left:33%;bottom:-8%;font-size:.6em;z-index:6}
`;
