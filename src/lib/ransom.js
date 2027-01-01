// Port of BoxText/BoxChar: skyventuree/p5cc (MIT), originally LzxHahaha/persona5 (MIT)
const RED = '#E5191C', WHITE = '#FDFDFD', BLACK = '#0F0F0F';

function seeded(s) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x6d2b79f5) >>> 0) / 4294967296;
}

export function drawRansom(canvas, text, { size = 120, font = 'Anton', gap = 5, pad = 40 } = {}) {
  if (!canvas || !text) return;
  const rnd = seeded(text);
  const ctx = canvas.getContext('2d');
  const chars = [...text];
  const red = new Set();
  for (let i = 1; i < chars.length; i += 5) {
    for (let j = i; j < i + 4 && j < chars.length; j++) {
      if (rnd() > 0.6) {
        red.add(j);
        break;
      }
    }
  }
  const items = chars.map((ch, i) => {
    if (!ch.trim()) return null;
    const first = i === 0;
    const angle = -Math.floor(rnd() * 10);
    const a = first ? angle : angle * (rnd() > 0.5 ? 1 : -1);
    const fs = size * (first ? 1.1 : 1 - Math.floor(rnd() * 3) / 10);
    ctx.font = `${fs}px ${font}`;
    const m = ctx.measureText(ch);
    const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const r = (Math.abs(a) * Math.PI) / 180;
    const k = first ? 1.4 : 1.2;
    return {
      ch,
      first,
      a,
      fs,
      m,
      w,
      h,
      red: red.has(i),
      bw: (w * Math.cos(r) + h * Math.sin(r)) * k,
      bh: (h * Math.cos(r) + w * Math.sin(r)) * k,
    };
  });
  canvas.width = Math.ceil(items.reduce((s, c) => s + (c ? c.bw + gap : gap * 4), pad * 2));
  canvas.height = Math.ceil(Math.max(size, ...items.map((c) => (c ? c.bh : 0))) + pad * 2);
  let x = pad;
  const cy = canvas.height / 2;
  const turn = (deg, cx) => {
    ctx.translate(cx, cy);
    ctx.rotate((deg * Math.PI) / 180);
    ctx.translate(-cx, -cy);
  };
  for (const c of items) {
    if (!c) {
      x += gap * 4;
      continue;
    }
    const cx = x + c.bw / 2;
    const box = (color, k) => {
      ctx.fillStyle = color;
      ctx.fillRect(cx - (c.bw * k) / 2, cy - (c.bh * k) / 2, c.bw * k, c.bh * k);
    };
    ctx.save();
    if (c.first) {
      turn(c.a - 5, cx);
      box(BLACK, 1);
      turn(c.a + 3, cx);
      box(RED, 0.85);
      turn(c.a + 2, cx);
    } else {
      turn(c.a + 1, cx);
      box(BLACK, 1);
      turn(-1, cx);
    }
    ctx.font = `${c.fs}px ${font}`;
    ctx.fillStyle = c.red && !c.first ? RED : WHITE;
    ctx.fillText(
      c.ch,
      cx - c.w / 2 + c.m.actualBoundingBoxLeft,
      cy + (c.m.actualBoundingBoxAscent - c.m.actualBoundingBoxDescent) / 2
    );
    ctx.restore();
    x += c.bw + gap;
  }
}
