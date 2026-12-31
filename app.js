'use strict';

/* ---------- 문구: [영어 윗줄, 영어 아랫줄, 한글] ---------- */
const PHRASES = [
  ['Happy', 'New Year', '새해 복 많이 받으세요!'],
  ['A Year', 'Of Luck', '행운 가득한 한 해 되세요!'],
  ['Have A', 'Lovely Year', '올해도 행복하게 보내길!'],
  ['To A', 'Brighter Year', '더 밝게 빛나는 한 해 되세요!'],
  ['Good Things', 'Ahead', '올 한 해 좋은 일만 가득하길!'],
  ['Let’s', 'Welcome 2027', '새해 복 많이 받으세요!'],
  ['Here’s To', 'Happiness', '행복한 순간이 더 많아지길!'],
  ['Good Vibes', 'Only', '좋은 기운만 가득하길!'],
];
const INTRO_MS = 2000;
// 다른 앱 안에서 링크가 열렸는지 스스로 알아낸다. 이름을 모르는 앱도 웹뷰 표시로 잡는다
const UA = navigator.userAgent;
const IN_APP = /KAKAOTALK|Instagram|Barcelona|FBAN|FBAV|FB_IAB|\bLine\/|NAVER\(inapp|DaumApps|Twitter|TikTok|musical_ly|Snapchat|; wv\)/i.test(UA)
  || (/iPhone|iPod/.test(UA) && !/Safari\//.test(UA));
// 앱 안에서는 02 화면 카드를 이만큼 더 작게 (1이면 사파리와 같음)
const APP_SCALE = IN_APP ? 0.88 : 1;

/* ---------- 통계 (Google Analytics 4) ----------
   몇 명이 열었고 몇 번 카드를 눌렀는지만 센다. 측정 ID가 비어 있으면 아무것도 불러오거나 보내지 않는다. */
const GA_ID = 'G-51GGWYK9X6';                       // G-XXXXXXXXXX
const OPENED_IN = /KAKAOTALK/i.test(UA) ? 'open_in_kakaotalk' : /Instagram/i.test(UA) ? 'open_in_instagram' : IN_APP ? 'open_in_other_app' : 'open_in_browser';
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
function count(name) { if (GA_ID) gtag('event', name); }
if (GA_ID) {
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(s);
  gtag('js', new Date());
  // 광고용 기능은 끈다
  gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
}
count(OPENED_IN);

/* ---------- Figma 컴포넌트 치수 ---------- */
const CW = 249, CH = 262;
const SHEEP = [[71, 59], [71, 60], [63, 47], [67, 53], [71, 55]];
// body = 물결을 뺀 도장 본체의 폭
const STAMP = [
  { w: 167, h: 78, body: 77 }, { w: 170, h: 41, body: 110 },
  { w: 176, h: 77, body: 77 }, { w: 174, h: 66, body: 106 },
];
// 카드 중심 좌표. 앞의 네 장이 Figma 02 화면이고, 이 판이 상하좌우로 끝없이 반복된다.
// 나머지는 첫 화면(짧은 폰과 앱 안의 넓어진 시야 포함)에 걸치지 않는 자리에 둔다.
// 그 자리의 카드들은 서로 조금씩(카드 넓이의 13%까지) 겹친다. 겹치는 카드는 언제나 다른 색이고
// 같은 색끼리는 300 이상 떨어져 있으니(반복되는 경계 포함), 바꿀 때 이웃을 확인할 것.
// 겹치면 아래 줄이 위로 올라오고, 처음 네 장이 가장 위다.
const WORLD = { w: 1408, h: 1432 };
const SPOTS = [
  { x: 8, y: 148, r: 8.74, color: 'red' },
  { x: 322, y: 269, r: -8.75, color: 'blue' },
  { x: 135, y: 564, r: 7.23, color: 'red' },
  { x: 256, y: 883, r: -8.3, color: 'blue' },
  { x: 634, y: 14, r: -5.2, color: 'red' },
  { x: 1073, y: 60, r: 8.2, color: 'blue' },
  { x: 891, y: 210, r: 5.3, color: 'red' },
  { x: 657, y: 238, r: 6, color: 'blue' },
  { x: 1152, y: 423, r: -5.8, color: 'red' },
  { x: 908, y: 460, r: 9.1, color: 'blue' },
  { x: 663, y: 480, r: 6.2, color: 'red' },
  { x: 1144, y: 680, r: 9.5, color: 'blue' },
  { x: 924, y: 715, r: 7.2, color: 'red' },
  { x: 695, y: 726, r: -5.7, color: 'blue' },
  { x: 1170, y: 928, r: 6.3, color: 'red' },
  { x: 957, y: 971, r: -6.6, color: 'blue' },
  { x: 728, y: 975, r: 6.9, color: 'red' },
  { x: 449, y: 1155, r: -8.2, color: 'red' },
  { x: 1249, y: 1171, r: -7.7, color: 'blue' },
  { x: 56, y: 1199, r: 5.9, color: 'red' },
  { x: 1033, y: 1268, r: -6.7, color: 'red' },
  { x: 259, y: 1272, r: -4.8, color: 'blue' },
  { x: 800, y: 1281, r: 5.9, color: 'blue' },
];

// 첫 화면 네 장의 양과 도장은 Figma 02 화면 그대로. x, y는 양은 중심, 도장은 물결까지 포함한 전체의 중심
const FIRST = [
  { sheep: { i: 0, x: 195.4, y: 210.5, r: -15.82 }, stamp: { i: 3, x: 112.8, y: 120.4, r: -14.45 } },
  { sheep: { i: 3, x: 59.9, y: 205.6, r: 37.4 }, stamp: { i: 1, x: 169.7, y: 74.7, r: -10.28 } },
  { sheep: { i: 2, x: 54.4, y: 46.6, r: -14.89 }, stamp: { i: 0, x: 183.8, y: 164, r: -12.52 } },
  { sheep: { i: 4, x: 197.5, y: 50.9, r: 8.22, flip: true }, stamp: { i: 2, x: 67.7, y: 79.1, r: 12.62 } },
];

const $ = (s) => document.querySelector(s);
const field = $('#field'), layer = $('#cards'), openEl = $('#open'), flip = $('.flip');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const rand = (a, b) => a + Math.random() * (b - a);
const mod = (a, n) => ((a % n) + n) % n;
const RAD = Math.PI / 180;

// 한 바퀴 다 나오기 전에는 같은 것이 다시 나오지 않는 랜덤
function deck(n) {
  let left = [], last = -1;
  return () => {
    if (!left.length) {
      left = [...Array(n).keys()];
      for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [left[i], left[j]] = [left[j], left[i]]; }
      if (left[n - 1] === last) left.reverse();
    }
    return (last = left.pop());
  };
}
const nextSheep = deck(SHEEP.length), nextStamp = deck(STAMP.length);
const nextPhrase = deck(PHRASES.length), nextMsgSheep = deck(SHEEP.length);

/* ---------- 02: 카드 판 ---------- */
let k = 1, m = 1, vw = 0, vh = 0, tw = 0, th = 0;
let panX = 0, panY = 0;
let cards = [], topZ = SPOTS.length;

function measure() {
  vw = field.clientWidth; vh = field.clientHeight;
  // 402 x 874이면 둘 다 정확히 1. 카드 판은 Figma 한 화면이 높이까지 다 들어오도록 맞춘다
  const clamp = (v, lo) => Math.min(1.1, Math.max(lo, v));
  const framed = innerWidth >= 600 && innerHeight >= 600;
  k = clamp(Math.min(vw / 402, vh / 874), framed ? 0.5 : 0.75) * APP_SCALE;
  m = framed ? k / APP_SCALE : clamp(Math.min(vw / 402, vh / 760), 0.75);
  document.documentElement.style.setProperty('--k', k);
  document.documentElement.style.setProperty('--m', m);
}

// 회전한 사각형의 네 꼭짓점. (cx, cy)는 회전축, (l, t)-(l+w, t+h)는 회전축 기준 범위
function corners(cx, cy, l, t, w, h, deg) {
  const c = Math.cos(deg * RAD), s = Math.sin(deg * RAD);
  return [[l, t], [l + w, t], [l + w, t + h], [l, t + h]].map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
}
const box = (p) => {
  const x = p.map((q) => q[0]), y = p.map((q) => q[1]);
  return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)];
};
const outside = (b, l, t, r, bt) => Math.max(0, l - b[0]) + Math.max(0, t - b[1]) + Math.max(0, b[2] - r) + Math.max(0, b[3] - bt);
const overlap = (a, b, gap) => Math.max(0, Math.min(Math.min(a[2], b[2]) - Math.max(a[0], b[0]) + gap, Math.min(a[3], b[3]) - Math.max(a[1], b[1]) + gap));

// 카드 안의 네모(corners로 만든 네 꼭짓점)에서 위에 겹친 카드에 가려지는 정도. 5 x 5 점 중 몇 개인지 센다
function covered(card, [a, b, , d]) {
  const near = (v, n) => v - n * Math.round(v / n);
  const c = Math.cos(card.spot.r * RAD), s = Math.sin(card.spot.r * RAD);
  let hit = 0;
  for (const o of card.over) {
    const dx = near(o.x - card.x, tw), dy = near(o.y - card.y, th), oc = Math.cos(o.spot.r * RAD), os = Math.sin(o.spot.r * RAD);
    for (let n = 0; n < 25; n++) {
      const p = (n % 5) / 4, q = Math.floor(n / 5) / 4;
      const u = a[0] + (b[0] - a[0]) * p + (d[0] - a[0]) * q - CW / 2, v = a[1] + (b[1] - a[1]) * p + (d[1] - a[1]) * q - CH / 2;
      const x = u * c - v * s - dx, y = u * s + v * c - dy;
      if (Math.abs(x * oc + y * os) < CW / 2 + 3 && Math.abs(y * oc - x * os) < CH / 2 + 3) hit++;
    }
  }
  return hit;
}

/* 양과 도장의 자리를 랜덤으로 뽑는다.
   카드 밖으로 나가거나 서로 겹치는 자리는 버리고, 첫 화면에 걸쳐 있는 카드는
   화면에 보이는 부분 안에서 고른다. 물결 끝은 Figma처럼 카드 끝에서 잘릴 수 있다. */
function decorate(card) {
  const { spot, x, y } = card;
  if (card.first) {
    const { sheep, stamp } = card.first, st = STAMP[stamp.i], d = (st.body - st.w) / 2;
    paint(card, sheep.i, sheep, stamp.i, { x: stamp.x + d * Math.cos(stamp.r * RAD), y: stamp.y + d * Math.sin(stamp.r * RAD), r: stamp.r });
    return;
  }
  const sx = x + panX, sy = y + panY;               // 첫 화면에서의 카드 중심
  const W = vw / k, H = vh / k;
  const onScreen = sx > -110 && sx < W + 110 && sy > -115 && sy < H + 115;
  const toScreen = (p) => {
    const c = Math.cos(spot.r * RAD), s = Math.sin(spot.r * RAD);
    return p.map(([a, b]) => { const u = a - CW / 2, v = b - CH / 2; return [sx + u * c - v * s, sy + u * s + v * c]; });
  };
  const title = [34, 41, 226, 135];
  const si = nextSheep(), ti0 = nextStamp();
  const [sw, sh] = SHEEP[si];
  let best = null;
  for (let n = 0; n < 400; n++) {
    const ti = n < 200 ? ti0 : Math.floor(Math.random() * STAMP.length);
    const st = STAMP[ti];
    // 양은 네 모서리 중 한 곳. 기울인 양의 끝이 카드 끝에서 13~21px 안쪽에 온다
    const a = { r: rand(-28, 28), flip: Math.random() < 0.5 };
    const tilt = box(corners(0, 0, -sw / 2, -sh / 2, sw, sh, a.r));
    a.x = Math.random() < 0.5 ? rand(13, 21) + tilt[2] : CW - rand(13, 21) - tilt[2];
    a.y = Math.random() < 0.5 ? rand(13, 21) + tilt[3] : CH - rand(13, 21) - tilt[3];
    const b = { x: rand(50, CW - 50), y: rand(34, CH - 34), r: rand(-15, 15) };
    const sheep = corners(a.x, a.y, -sw / 2, -sh / 2, sw, sh, a.r);
    const body = corners(b.x, b.y, -st.body / 2, -st.h / 2, st.body, st.h, b.r);
    const tail = corners(b.x, b.y, st.body / 2, -st.h / 2 + 6, st.w - st.body, st.h - 12, b.r);
    const bs = box(sheep), bb = box(body), bt = box(tail);
    let bad = outside(bs, 13, 13, CW - 13, CH - 13) + outside(bb, 13, 13, CW - 13, CH - 13) + 3 * overlap(bs, bb, 6) + overlap(bs, bt, 0);
    const hid = card.over.length ? covered(card, sheep) + covered(card, body) : 0;
    bad = bad * 50 + 200 * hid;                                      // 카드 안에서 겹치지 않는 것이 화면에 보이는 것보다 먼저
    if (onScreen) {
      const s1 = box(toScreen(sheep)), s2 = box(toScreen(body));
      bad += 4 * outside(s1, 5, 5, W - 5, H - 5) + 3 * outside(s2, 5, 5, W - 5, H - 5);
      if (sx < 420) bad += 0.6 * overlap(s1, title, 0) + 0.3 * overlap(s2, title, 0);
    }
    bad += 0.25 * Math.max(0, bt[2] - CW - 45);
    if (!best || bad < best.bad) best = { bad, a, b, ti, hit: overlap(bs, bb, 0) + overlap(bs, bt, 0), hid };
    if (bad === 0) break;
  }
  card.hit = best.hit; card.hid = best.hid;
  paint(card, si, best.a, best.ti, best.b);
}

function paint(card, si, a, ti, b) {
  const { spot } = card, st = STAMP[ti], [sw, sh] = SHEEP[si];
  const dots = spot.color === 'red'
    ? '<svg width="249" height="262" fill="none"><rect x="7" y="8" width="234.47" height="246.71" rx="10" stroke="#a1bfd7" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 10"/></svg>'
    : '<svg width="249" height="262" fill="none"><rect x="9" y="9" width="231.25" height="243.32" rx="10" stroke="#020202" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 10"/></svg>';
  card.el.innerHTML = dots +
    `<img src="assets/stamp-${ti + 1}.svg" alt="" draggable="false" width="${st.w}" height="${st.h}" style="left:${b.x - st.body / 2}px;top:${b.y - st.h / 2}px;transform-origin:${st.body / 2}px 50%;transform:rotate(${b.r}deg)">` +
    `<img src="assets/sheep-${si + 1}.svg" alt="" draggable="false" width="${sw}" height="${sh}" style="left:${a.x - sw / 2}px;top:${a.y - sh / 2}px;transform:rotate(${a.r}deg) scaleX(${a.flip ? -1 : 1})">`;
}

function build() {
  // 화면이 판보다 크면(PC) 판을 여러 장 이어 붙인다
  const nx = Math.ceil((vw / k + 380) / WORLD.w), ny = Math.ceil((vh / k + 380) / WORLD.h);
  if (tw === nx * WORLD.w && th === ny * WORLD.h) return;
  tw = nx * WORLD.w; th = ny * WORLD.h;
  layer.textContent = '';
  cards = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) for (const spot of SPOTS) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = `card ${spot.color}`;
    el.setAttribute('aria-label', spot.color === 'red' ? '빨간 카드 열기' : '파란 카드 열기');
    const at = SPOTS.indexOf(spot);
    const card = { el, spot, first: i || j ? null : FIRST[at], x: spot.x + i * WORLD.w, y: spot.y + j * WORLD.h };
    const p = place(card);                          // 이어진 판에서 실제로 보이는 자리
    card.x = p.x - panX; card.y = p.y - panY;
    el.style.zIndex = card.z = at < FIRST.length ? SPOTS.length : at;
    el.addEventListener('click', () => { if (!moved) openCard(card); });
    el.addEventListener('focus', () => { if (el.matches(':focus-visible')) reveal(card); });
    layer.append(el);
    cards.push(card);
  }
  const far = (v, n) => Math.abs(v - n * Math.round(v / n));
  for (const c of cards) {
    c.over = cards.filter((o) => o.z > c.z && far(o.x - c.x, tw) < 350 && far(o.y - c.y, th) < 350);
    decorate(c);
  }
}
const place = (c) => ({ x: mod(c.x + panX + 190, tw) - 190, y: mod(c.y + panY + 190, th) - 190 });
const cardTransform = (x, y, r) => `translate3d(${x * k}px,${y * k}px,0) rotate(${r}deg) scale(${k}) translate(${-CW / 2}px,${-CH / 2}px)`;

function draw() {
  for (const c of cards) { const p = place(c); c.el.style.transform = cardTransform(p.x, p.y, c.spot.r); }
}

/* 끌기, 관성, 휠, 방향키 */
let drag = null, moved = false, vx = 0, vy = 0, raf = 0, prev = 0;
function glide(t) {
  const dt = Math.min(40, t - prev || 16); prev = t;
  panX += vx * dt; panY += vy * dt;
  const f = Math.exp(-dt / 325); vx *= f; vy *= f;
  draw();
  raf = Math.hypot(vx, vy) > 0.02 ? requestAnimationFrame(glide) : 0;
}
function startGlide() { cancelAnimationFrame(raf); prev = performance.now(); raf = requestAnimationFrame(glide); }
function stopGlide() { cancelAnimationFrame(raf); raf = 0; vx = vy = 0; }

field.addEventListener('pointerdown', (e) => {
  if (drag || e.button) return;
  moved = Math.hypot(vx, vy) > 0.15;                // 미끄러지는 판을 멈추려고 누른 것은 탭이 아니다
  stopGlide();
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: e.timeStamp };
});
addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.on) {
    if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 7) return;
    drag.on = moved = true;
    field.classList.add('drag');
  }
  const dx = (e.clientX - drag.x) / k, dy = (e.clientY - drag.y) / k, dt = Math.max(1, e.timeStamp - drag.t);
  panX += dx; panY += dy;
  vx = vx * 0.6 + (dx / dt) * 0.4; vy = vy * 0.6 + (dy / dt) * 0.4;
  drag.x = e.clientX; drag.y = e.clientY; drag.t = e.timeStamp;
  draw();
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const fling = drag.on && e.timeStamp - drag.t < 80 && !calm.matches;
  drag = null;
  field.classList.remove('drag');
  if (fling) startGlide(); else vx = vy = 0;
}
addEventListener('pointerup', endDrag);
addEventListener('pointercancel', endDrag);
field.addEventListener('dragstart', (e) => e.preventDefault());
field.addEventListener('wheel', (e) => {
  e.preventDefault();
  stopGlide();
  const u = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? vh : 1;
  panX -= (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * u / k;
  panY -= (e.shiftKey && !e.deltaX ? 0 : e.deltaY) * u / k;
  draw();
}, { passive: false });
function reveal(card) {
  const p = place(card), W = vw / k, H = vh / k;
  if (p.x > 130 && p.x < W - 130 && p.y > 140 && p.y < H - 140) return;
  stopGlide();
  panX += W / 2 - p.x; panY += H / 2 - p.y;
  draw();
}

/* ---------- 03: 카드 열기 ---------- */
const msg = $('.message'), eng = $('.eng'), kor = $('.kor'), msgSheep = $('.message .sheep');
let current = null, busy = false, pushed = false;

// 어떻게 적든 단어 첫 글자만 대문자, 나머지는 소문자 (Figma message 컴포넌트의 Title case)
const titleCase = (t) => t.toLowerCase().replace(/(^|\s)\S/g, (s) => s.toUpperCase());

function fillMessage(color) {
  const [a, b, ko] = PHRASES[nextPhrase()];
  const low = Math.random() < 0.5;                  // 글이 위·양이 아래 / 글이 아래·양이 위
  const i = nextMsgSheep(), [w, h] = SHEEP[i];
  msg.className = `face message ${color}${low ? ' low' : ''}`;
  eng.style.fontSize = '40px';
  eng.replaceChildren(...[a, b].map((t) => Object.assign(document.createElement('span'), { textContent: titleCase(t) + ' ' })));
  kor.textContent = ko;
  const wide = Math.max(...[...eng.children].map((s) => s.offsetWidth));
  if (wide > 201) eng.style.fontSize = `${40 * 201 / wide}px`;   // 긴 문구만 카드 폭에 맞춰 줄인다
  msgSheep.src = `assets/sheep-${i + 1}.svg`;
  msgSheep.width = w; msgSheep.height = h;
  msgSheep.style.cssText = low
    ? `left:${187.6 - w / 2}px;top:${55.9 - h / 2}px;transform:rotate(32.43deg)`
    : `left:24px;top:${234.5 - h}px`;
}
const fromCard = (c) => {
  const p = place(c);
  return `translate(${p.x * k - vw / 2}px,${p.y * k - vh / 2}px) rotate(${c.spot.r}deg) scale(${k}) rotateY(-180deg)`;
};
const atRest = () => `translate(0px,0px) rotate(-4.69deg) scale(${m}) rotateY(0deg)`;

function play(from, to, back) {
  const ms = calm.matches ? 1 : 750, fill = 'both';
  $('.dots').animate({ opacity: back ? [1, 0] : [0, 1] }, { duration: ms * 0.7, easing: 'ease', fill });
  return flip.animate({ transform: [from, to] }, { duration: ms, easing: 'cubic-bezier(.3,.8,.3,1)', fill }).finished;
}
async function openCard(card) {
  if (busy || current) return;
  busy = true; current = card;
  stopGlide();
  openEl.style.setProperty('--dot', card.spot.color === 'red' ? '#a1bfd7' : '#a32f37');
  openEl.hidden = false;
  fillMessage(card.spot.color);
  count(`card_${card.spot.color}`);                 // card_red / card_blue
  const copy = card.el.cloneNode(true);
  copy.tabIndex = -1; copy.setAttribute('aria-hidden', 'true');
  $('.front').replaceChildren(copy);
  card.el.style.visibility = 'hidden';
  card.el.style.zIndex = ++topZ;                    // 집어 든 카드는 맨 위에 다시 놓는다
  field.inert = true;
  try { history.pushState({ card: true }, ''); pushed = true; } catch { pushed = false; }
  await play(fromCard(card), atRest());
  flip.style.transform = atRest();
  openEl.focus({ preventScroll: true });
  busy = false;
}
async function closeCard() {
  if (!current) return;
  if (busy) { setTimeout(closeCard, 60); return; }
  busy = true;
  const card = current;
  await play(atRest(), fromCard(card), true);
  card.el.style.visibility = '';
  openEl.hidden = true;
  field.inert = false;
  card.el.focus({ preventScroll: true });
  current = null; busy = false;
}
const goBack = () => { if (busy || !current) return; if (pushed) history.back(); else closeCard(); };
openEl.addEventListener('click', goBack);
addEventListener('popstate', () => { pushed = false; closeCard(); });
addEventListener('keydown', (e) => {
  if (current) { if (e.key === 'Escape') goBack(); return; }
  const d = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
  if (d) { stopGlide(); panX += d[0] * 80; panY += d[1] * 80; draw(); }
});

/* ---------- 시작 ---------- */
measure();
panX = (vw / k - 402) / 2;                          // Figma 402px 화면을 가운데에 맞춘다
build();
draw();
// 인앱 브라우저는 창 크기 이벤트 없이 높이가 바뀌기도 해서 화면 요소를 직접 지켜본다
new ResizeObserver(() => {
  if (field.clientWidth === vw && field.clientHeight === vh) return;
  measure(); build(); draw();
  if (current && !busy) { flip.getAnimations().forEach((a) => a.cancel()); flip.style.transform = atRest(); }
}).observe(field);

field.inert = true;
const fonts = document.fonts;
['italic 40px ABeeZee', '500 16px "Asta Sans"'].forEach((f) => fonts.load(f, 'A가'));
Promise.race([
  Promise.all([fonts.load('500 16px "Pretendard Intro"', '카드'), fonts.load('15px ABeeZee', 'Tap')]).catch(() => {}),
  new Promise((r) => setTimeout(r, 1000)),
]).then(() => setTimeout(() => { $('#intro').classList.add('done'); field.inert = false; }, INTRO_MS));
