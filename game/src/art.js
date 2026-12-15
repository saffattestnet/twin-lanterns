// Original canvas paintings for The Twin Lanterns.
// paintScene(ctx, levelId, twin) draws the original picture when twin is
// false and the altered twin when twin is true. Every altered detail is
// guarded by `alt('<diff id>')` so it matches data.js exactly.

function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  return g;
}
function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
function rrect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function poly(ctx, points, fill) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function line(ctx, x0, y0, x1, y1, stroke, width = 3) {
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}
function cloud(ctx, x, y, s, fill) {
  ellipse(ctx, x, y, 42 * s, 17 * s, fill);
  ellipse(ctx, x - 30 * s, y + 5 * s, 28 * s, 13 * s, fill);
  ellipse(ctx, x + 32 * s, y + 5 * s, 30 * s, 14 * s, fill);
  ellipse(ctx, x + 2 * s, y - 11 * s, 27 * s, 15 * s, fill);
}
function bird(ctx, x, y, s, stroke) {
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = stroke; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round'; ctx.stroke();
}
function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function pine(ctx, x, y, s, dark, light, snow) {
  rect(ctx, x - 4 * s, y - 18 * s, 8 * s, 20 * s, '#6b4423');
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 10) * s, top = y - (96 - i * 26) * s, bot = y - (34 - i * 22) * s;
    poly(ctx, [[x - w / 2, bot], [x + w / 2, bot], [x, top]], i % 2 ? light : dark);
    if (snow) poly(ctx, [[x - w * 0.22, top + 16 * s], [x + w * 0.22, top + 16 * s], [x, top]], '#ffffff');
  }
}
function house(ctx, x, y, w, h, wall, roof) {
  rect(ctx, x, y, w, h, wall);
  poly(ctx, [[x - 8, y + 2], [x + w + 8, y + 2], [x + w / 2, y - h * 0.55]], roof);
  rrect(ctx, x + w / 2 - 9, y + h - 30, 18, 30, 7, '#6b4423');
  circle(ctx, x + w / 2 + 5, y + h - 15, 2.2, '#ffd76b');
  rect(ctx, x + 10, y + 14, 15, 15, '#ffe9a8');
  rect(ctx, x + w - 25, y + 14, 15, 15, '#ffe9a8');
  line(ctx, x + 17, y + 14, x + 17, y + 29, '#8a6a3b', 2);
  line(ctx, x + w - 17, y + 14, x + w - 17, y + 29, '#8a6a3b', 2);
}
function cat(ctx, x, y, s, body) {
  ellipse(ctx, x, y, 17 * s, 11 * s, body);
  circle(ctx, x + 15 * s, y - 9 * s, 9 * s, body);
  poly(ctx, [[x + 8 * s, y - 15 * s], [x + 11 * s, y - 24 * s], [x + 15 * s, y - 16 * s]], body);
  poly(ctx, [[x + 17 * s, y - 16 * s], [x + 22 * s, y - 24 * s], [x + 24 * s, y - 14 * s]], body);
  ctx.beginPath(); ctx.arc(x - 18 * s, y - 8 * s, 11 * s, Math.PI * 0.4, Math.PI * 1.5);
  ctx.strokeStyle = body; ctx.lineWidth = 4.5 * s; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, x + 18 * s, y - 10 * s, 1.6 * s, '#22223a');
}
function lantern(ctx, x, y, s, colour) {
  line(ctx, x, y - 26 * s, x, y - 14 * s, 'rgba(40,25,60,.8)', 2);
  ellipse(ctx, x, y, 15 * s, 18 * s, colour);
  ellipse(ctx, x - 4 * s, y - 4 * s, 6 * s, 10 * s, 'rgba(255,255,255,.45)');
  rect(ctx, x - 7 * s, y - 19 * s, 14 * s, 5 * s, '#7a3b12');
  rect(ctx, x - 7 * s, y + 14 * s, 14 * s, 5 * s, '#7a3b12');
  line(ctx, x, y + 19 * s, x, y + 28 * s, '#e8b64c', 2.5);
}
function sparkles(ctx, points, colour) {
  for (const [x, y, r] of points) star(ctx, x, y, r, colour);
}

function paintHarbor(ctx, alt) {
  rect(ctx, 0, 0, 600, 450, grad(ctx, 0, 0, 0, 450, [[0, '#2b3a7a'], [.45, '#c65d8f'], [.72, '#ffb26b'], [1, '#ffd9a0']]));
  const sunColour = alt('sun') ? '#b8f1ff' : '#ffd76b';
  circle(ctx, 498, 80, 52, alt('sun') ? 'rgba(140,220,255,.35)' : 'rgba(255,190,90,.4)');
  circle(ctx, 498, 80, 34, sunColour);
  circle(ctx, 486, 68, 10, 'rgba(255,255,255,.55)');
  cloud(ctx, 250, 64, 1, 'rgba(255,205,190,.85)');
  cloud(ctx, 400, 130, .75, 'rgba(255,190,180,.7)');
  cloud(ctx, 120, 52, .8, 'rgba(230,200,230,.75)');
  bird(ctx, 352, 70, 1, '#33335e'); bird(ctx, 448, 118, .8, '#33335e');
  if (!alt('bird')) bird(ctx, 402, 86, 1.1, '#26264a');
  // sea
  rect(ctx, 0, 300, 600, 150, grad(ctx, 0, 300, 0, 450, [[0, '#e8876b'], [.25, '#7a5aa8'], [1, '#2c3e7a']]));
  for (let i = 0; i < 26; i++) {
    const x = (i * 67) % 590 + 8, y = 314 + ((i * 37) % 122);
    line(ctx, x, y, x + 22 + (i % 4) * 7, y, i % 3 ? 'rgba(255,220,170,.55)' : 'rgba(160,230,255,.5)', 3);
  }
  ellipse(ctx, 498, 352, 34, 7, 'rgba(255,200,110,.65)');
  ellipse(ctx, 498, 382, 24, 5, 'rgba(255,200,110,.45)');
  // headland + lighthouse
  poly(ctx, [[0, 450], [0, 268], [70, 238], [150, 262], [205, 318], [215, 450]], '#3d3468');
  poly(ctx, [[0, 450], [0, 330], [90, 306], [180, 356], [215, 450]], '#2e2852');
  for (let i = 0; i < 5; i++) {
    const y = 150 + i * 24, w = 34 - i * 1.6;
    poly(ctx, [[92 - w / 2, y + 24], [92 + w / 2, y + 24], [92 + (w - 3) / 2, y], [92 - (w - 3) / 2, y]], i % 2 ? '#f4ede0' : '#e04f5f');
  }
  rect(ctx, 74, 138, 36, 10, '#33335e');
  rrect(ctx, 80, 106, 24, 34, 4, '#33335e');
  circle(ctx, 92, 118, 10, alt('lamp') ? '#5a5a7a' : '#ffe98a');
  if (!alt('lamp')) {
    circle(ctx, 92, 118, 22, 'rgba(255,233,138,.4)');
    poly(ctx, [[104, 110], [250, 74], [252, 128], [104, 128]], 'rgba(255,240,170,.28)');
  }
  poly(ctx, [[76, 106], [108, 106], [92, 84]], '#e04f5f');
  rect(ctx, 86, 238, 13, 22, '#4a2f1d');
  // cottages
  house(ctx, 168, 238, 58, 48, '#f7e3c2', alt('roof') ? '#2e9e8f' : '#c94f6d');
  house(ctx, 238, 252, 48, 40, '#e8d7f2', '#5a4a9e');
  pine(ctx, 150, 300, .8, '#274a5e', '#2f6b6e', false);
  pine(ctx, 300, 306, .65, '#274a5e', '#2f6b6e', false);
  // big sailboat
  line(ctx, 318, 218, 318, 338, '#4a2f1d', 5);
  poly(ctx, [[324, 226], [324, 322], [392, 322]], alt('sail') ? '#2ee6c8' : '#fff3d6');
  poly(ctx, [[312, 238], [312, 322], [258, 322]], alt('sail') ? '#17b890' : '#ffb26b');
  circle(ctx, 348, 282, 13, alt('sail') ? '#fff3d6' : '#e04f5f');
  poly(ctx, [[252, 330], [398, 330], [372, 360], [278, 360]], '#8a4a2b');
  rect(ctx, 252, 326, 146, 8, '#a85f36');
  ellipse(ctx, 325, 372, 70, 7, 'rgba(255,255,255,.3)');
  // little boat
  line(ctx, 462, 292, 462, 352, '#4a2f1d', 4);
  if (!alt('flag')) poly(ctx, [[462, 292], [490, 300], [462, 310]], '#e04f5f');
  poly(ctx, [[467, 306], [467, 348], [504, 348]], '#e8f6ff');
  poly(ctx, [[457, 314], [457, 348], [428, 348]], '#ffd76b');
  poly(ctx, [[420, 354], [512, 354], [492, 376], [440, 376]], '#5a4a9e');
  ellipse(ctx, 466, 386, 48, 6, 'rgba(255,255,255,.28)');
  // dock + cat + barrels
  rect(ctx, 40, 404, 210, 12, '#6b4423');
  for (let i = 0; i < 6; i++) rect(ctx, 56 + i * 38, 416, 9, 30, '#54341c');
  rrect(ctx, 66, 374, 30, 32, 5, '#a85f36'); line(ctx, 66, 384, 96, 384, '#6b4423', 3); line(ctx, 66, 396, 96, 396, '#6b4423', 3);
  rrect(ctx, 196, 378, 26, 28, 5, '#8a5a34'); line(ctx, 196, 388, 222, 388, '#5e3a1e', 3);
  if (!alt('cat')) cat(ctx, 150, 392, 1, '#26264a');
  lantern(ctx, 236, 372, .8, '#ffb84d');
  sparkles(ctx, [[60, 60, 5], [180, 96, 4], [560, 170, 5], [330, 150, 4]], 'rgba(255,255,255,.85)');
}

function paintForest(ctx, alt) {
  rect(ctx, 0, 0, 600, 450, grad(ctx, 0, 0, 0, 450, [[0, '#173a4a'], [.55, '#2e6b5e'], [1, '#7ab86b']]));
  circle(ctx, 70, 62, 26, '#f4f1d8'); circle(ctx, 58, 54, 22, '#173a4a');
  sparkles(ctx, [[150, 50, 5], [260, 78, 4], [420, 44, 5], [540, 90, 4], [350, 130, 4]], '#ffeeb8');
  for (const [x, s] of [[36, 1.15], [560, 1.2], [486, .9], [150, .8]]) pine(ctx, x, 330, s, '#14403a', '#1d5c4a', false);
  ellipse(ctx, 300, 452, 360, 92, '#4a8f57');
  ellipse(ctx, 90, 440, 190, 62, '#5da368');
  // pond
  ellipse(ctx, 492, 402, 96, 34, '#3fa8c9');
  ellipse(ctx, 492, 396, 82, 26, '#6fd3e8');
  ellipse(ctx, 462, 392, 26, 6, 'rgba(255,255,255,.6)');
  circle(ctx, 530, 404, 9, '#3f9e6b'); circle(ctx, 448, 410, 7, '#3f9e6b');
  circle(ctx, 530, 400, 4, '#ff9ecb');
  // giant toadstools
  const mushroom = (x, y, s, cap) => {
    poly(ctx, [[x - 13 * s, y], [x + 13 * s, y], [x + 8 * s, y - 62 * s], [x - 8 * s, y - 62 * s]], '#f7ead2');
    ctx.beginPath(); ctx.arc(x, y - 60 * s, 46 * s, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = cap; ctx.fill();
    for (const [dx, dy, r] of [[-24, -82, 8], [4, -96, 10], [26, -76, 7], [-6, -70, 6]])
      circle(ctx, x + dx * s, y + dy * s, r * s, 'rgba(255,250,238,.9)');
  };
  mushroom(96, 300, 1.25, alt('cap') ? '#7a4fd0' : '#e04f5f');
  mushroom(548, 316, .95, '#f08a2e');
  mushroom(180, 352, .62, '#2e9e8f');
  // cottage
  rect(ctx, 222, 238, 150, 112, '#f7e3c2');
  rect(ctx, 222, 238, 150, 14, '#e8cfa4');
  poly(ctx, [[206, 244], [388, 244], [297, 168]], '#8a4a5e');
  poly(ctx, [[226, 232], [368, 232], [297, 176]], '#a85a72');
  rect(ctx, 312, 176, 20, 42, '#9a8a7a');
  if (!alt('smoke')) {
    circle(ctx, 324, 158, 11, 'rgba(255,255,255,.85)');
    circle(ctx, 338, 138, 15, 'rgba(255,255,255,.75)');
    circle(ctx, 318, 118, 12, 'rgba(255,255,255,.6)');
  }
  rrect(ctx, 248, 282, 40, 68, 16, alt('door') ? '#7a4fd0' : '#2e9e8f');
  circle(ctx, 280, 318, 4, '#ffd76b');
  circle(ctx, 348, 272, 17, '#6b4423');
  circle(ctx, 348, 272, 13, alt('window') ? '#3a3a55' : '#ffe98a');
  line(ctx, 335, 272, 361, 272, '#6b4423', 3); line(ctx, 348, 259, 348, 285, '#6b4423', 3);
  circle(ctx, 297, 216, 12, '#6b4423'); circle(ctx, 297, 216, 8.5, '#ffe98a');
  for (let i = 0; i < 7; i++) circle(ctx, 232 + i * 22, 356, 6, i % 2 ? '#ff9ecb' : '#ffd76b');
  // owl branch
  line(ctx, 470, 168, 556, 150, '#5e3a1e', 9);
  if (!alt('owl')) {
    ellipse(ctx, 508, 132, 17, 21, '#a8763e');
    ellipse(ctx, 508, 140, 11, 13, '#f0dcba');
    circle(ctx, 501, 124, 6.5, '#fff'); circle(ctx, 515, 124, 6.5, '#fff');
    circle(ctx, 501, 124, 3, '#26264a'); circle(ctx, 515, 124, 3, '#26264a');
    poly(ctx, [[504, 132], [512, 132], [508, 138]], '#f08a2e');
    poly(ctx, [[494, 114], [498, 104], [503, 114]], '#a8763e');
    poly(ctx, [[513, 114], [518, 104], [522, 114]], '#a8763e');
  }
  // path + stones + lantern
  poly(ctx, [[272, 450], [330, 450], [306, 352], [282, 352]], '#d9c49a');
  ellipse(ctx, 296, 372, 20, 7, '#b8a888');
  if (!alt('stone')) ellipse(ctx, 300, 406, 24, 8, '#a89a7c');
  ellipse(ctx, 298, 434, 28, 9, '#b8a888');
  line(ctx, 430, 352, 430, 282, '#4a2f1d', 6);
  lantern(ctx, 430, 300, 1, alt('lantern') ? '#2ee6c8' : '#ffb84d');
  // flowers + fireflies
  const petal = alt('flowers') ? '#7ac8ff' : '#ff7ab0';
  for (let i = 0; i < 12; i++) {
    const x = 62 + (i % 6) * 24, y = 380 + Math.floor(i / 6) * 26;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * 6, y + Math.sin(a) * 6, 5, petal);
    }
    circle(ctx, x, y, 4, '#ffe98a');
  }
  for (const [x, y] of [[160, 200], [420, 220], [90, 250], [500, 260], [380, 160], [210, 130]]) {
    circle(ctx, x, y, 7, 'rgba(255,240,150,.35)'); circle(ctx, x, y, 2.6, '#fff3a0');
  }
  cat(ctx, 404, 392, .9, '#f0a04b');
}

function paintMarket(ctx, alt) {
  rect(ctx, 0, 0, 600, 450, grad(ctx, 0, 0, 0, 450, [[0, '#160f38'], [.6, '#3a1c5e'], [1, '#6b2d5e']]));
  sparkles(ctx, [[60, 50, 5], [160, 90, 4], [380, 46, 5], [460, 120, 4], [250, 40, 4], [90, 150, 4]], '#ffeeb8');
  circle(ctx, 520, 70, 30, '#f7ead2');
  circle(ctx, alt('moon') ? 536 : 504, 62, 26, '#1d1445');
  // rooftops
  poly(ctx, [[0, 210], [0, 150], [70, 118], [140, 150], [140, 210]], '#241447');
  poly(ctx, [[430, 210], [430, 140], [510, 108], [600, 146], [600, 210]], '#241447');
  for (const [x, y] of [[36, 168], [86, 168], [478, 158], [540, 166]]) rect(ctx, x, y, 18, 22, '#ffd76b');
  // string lights
  const stringLights = (x0, y0, x1, y1, sag, skipAt) => {
    ctx.beginPath(); ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
    ctx.strokeStyle = 'rgba(20,12,40,.9)'; ctx.lineWidth = 2.5; ctx.stroke();
    const colours = ['#ffb84d', '#ff7ab0', '#2ee6c8', '#ffd76b', '#7ac8ff'];
    for (let i = 1; i < 10; i++) {
      const t = i / 10;
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
      const out = skipAt === i;
      circle(ctx, x, y + 7, 9, out ? 'rgba(90,90,120,.25)' : 'rgba(255,220,150,.3)');
      circle(ctx, x, y + 7, 4.5, out ? '#55556e' : colours[i % colours.length]);
    }
  };
  stringLights(10, 84, 300, 70, 44, alt('bulb') ? 6 : -1);
  stringLights(300, 70, 596, 92, 44, -1);
  // festival banner
  line(ctx, 236, 104, 364, 104, '#e8b64c', 3);
  if (!alt('banner')) {
    rrect(ctx, 252, 104, 96, 48, 6, '#c94f6d');
    rrect(ctx, 258, 110, 84, 36, 4, '#e86a8a');
    star(ctx, 300, 128, 15, '#ffe98a');
    for (let i = 0; i < 5; i++) poly(ctx, [[258 + i * 18, 152], [272 + i * 18, 152], [265 + i * 18, 164]], '#ffb84d');
  }
  lantern(ctx, 452, 168, 1.05, alt('lantern') ? '#2ee6c8' : '#ff7ab0');
  lantern(ctx, 180, 150, .85, '#ffb84d');
  lantern(ctx, 540, 226, .9, '#ffd76b');
  // ground
  rect(ctx, 0, 392, 600, 58, '#2a1748');
  for (let i = 0; i < 12; i++) ellipse(ctx, 30 + i * 50, 416 + (i % 2) * 18, 22, 6, 'rgba(255,214,150,.14)');
  // left fruit stall
  rect(ctx, 52, 268, 156, 124, '#7a4a2b');
  rect(ctx, 52, 268, 156, 16, '#96603a');
  for (let i = 0; i < 6; i++)
    poly(ctx, [[40 + i * 30, 238], [70 + i * 30, 238], [62 + i * 30, 196], [48 + i * 30, 196]],
      i % 2 ? (alt('awning') ? '#2e9e8f' : '#f4ede0') : (alt('awning') ? '#f4ede0' : '#e04f5f'));
  rect(ctx, 58, 238, 8, 44, '#5e3a1e'); rect(ctx, 194, 238, 8, 44, '#5e3a1e');
  const fruit = alt('fruit') ? '#7ac84f' : '#f08a2e';
  for (let row = 0; row < 3; row++)
    for (let i = 0; i < 6 - row; i++)
      circle(ctx, 86 + i * 20 + row * 10, 330 - row * 17, 10, row % 2 ? fruit : (alt('fruit') ? '#a8e063' : '#ffb84d'));
  rrect(ctx, 66, 342, 128, 34, 4, '#96603a');
  for (let i = 0; i < 5; i++) circle(ctx, 88 + i * 24, 359, 9, i % 2 ? '#e04f5f' : '#c94f6d');
  // middle sweet stall
  rect(ctx, 248, 292, 118, 100, '#5e3a6e');
  poly(ctx, [[236, 296], [378, 296], [348, 252], [266, 252]], '#2e9e8f');
  for (let i = 0; i < 4; i++) poly(ctx, [[266 + i * 22, 252], [282 + i * 22, 252], [292 + i * 22, 296], [262 + i * 22, 296]], i % 2 ? '#f4ede0' : '#2e9e8f');
  for (let i = 0; i < 4; i++) {
    rrect(ctx, 262 + i * 27, 316, 20, 34, 5, 'rgba(220,240,255,.75)');
    circle(ctx, 272 + i * 27, 338, 7, ['#ff7ab0', '#ffd76b', '#2ee6c8', '#b48aff'][i]);
    circle(ctx, 268 + i * 27, 328, 5, ['#ffd76b', '#ff7ab0', '#b48aff', '#2ee6c8'][i]);
  }
  rect(ctx, 248, 356, 118, 10, '#7a4a8a');
  // right tea stall
  rect(ctx, 404, 282, 150, 110, '#6e3a2b');
  poly(ctx, [[392, 286], [566, 286], [532, 240], [426, 240]], '#7a4fd0');
  for (let i = 0; i < 4; i++) poly(ctx, [[426 + i * 28, 240], [446 + i * 28, 240], [462 + i * 28, 286], [420 + i * 28, 286]], i % 2 ? '#f4ede0' : '#7a4fd0');
  rrect(ctx, 438, 262, 64, 48, 7, '#f7ead2');
  if (!alt('sign')) {
    rrect(ctx, 458, 282, 26, 16, 4, '#2e9e8f');
    ctx.beginPath(); ctx.arc(488, 290, 7, -1.2, 1.2); ctx.strokeStyle = '#2e9e8f'; ctx.lineWidth = 3.5; ctx.stroke();
    line(ctx, 464, 276, 464, 268, '#b8a888', 3); line(ctx, 476, 276, 476, 268, '#b8a888', 3);
  } else {
    star(ctx, 470, 286, 12, '#e8b64c');
  }
  for (let i = 0; i < 3; i++) {
    ellipse(ctx, 436 + i * 42, 356, 15, 18, ['#ff7ab0', '#ffb84d', '#2ee6c8'][i]);
    rect(ctx, 430 + i * 42, 332, 12, 7, '#7a3b12');
  }
  rect(ctx, 404, 378, 150, 10, '#96603a');
  if (!alt('cat')) cat(ctx, 316, 356, .95, '#26264a');
  else cat(ctx, 226, 404, .95, '#26264a');
  lantern(ctx, 96, 420, .7, '#ff7ab0');
  lantern(ctx, 566, 420, .7, '#2ee6c8');
}

function paintAlpine(ctx, alt) {
  rect(ctx, 0, 0, 600, 450, grad(ctx, 0, 0, 0, 450, [[0, '#7ac8ff'], [.55, '#cdeffd'], [1, '#fff3d6']]));
  circle(ctx, 84, 66, 30, '#ffd76b'); circle(ctx, 84, 66, 44, 'rgba(255,215,107,.35)');
  cloud(ctx, 240, 58, .9, 'rgba(255,255,255,.95)');
  cloud(ctx, 430, 96, .7, 'rgba(255,255,255,.9)');
  bird(ctx, 272, 104, .9, '#3a4a6e');
  if (!alt('bird')) bird(ctx, 330, 84, 1.05, '#2c3a5e');
  // mountains
  const mountain = (x, peak, w, rock) => {
    poly(ctx, [[x - w / 2, 320], [x + w / 2, 320], [x, peak]], rock);
    poly(ctx, [[x - w * 0.17, peak + 52], [x + w * 0.17, peak + 52], [x, peak]], '#ffffff');
    poly(ctx, [[x - w * 0.1, peak + 52], [x, peak + 34], [x + w * 0.05, peak + 52]], '#e8f4ff');
  };
  mountain(120, 120, 300, '#7a86b8');
  mountain(330, 84, 340, '#66739f');
  mountain(512, 70, 260, '#7a86b8');
  line(ctx, 512, 70, 512, 44, '#4a2f1d', 3.5);
  poly(ctx, [[512, 44], [540, 51], [512, 60]], alt('flag') ? '#2e9e8f' : '#e04f5f');
  ellipse(ctx, 300, 462, 380, 110, '#eef7ff');
  ellipse(ctx, 80, 440, 200, 66, '#ffffff');
  pine(ctx, 64, 330, 1.05, '#1d5c4a', '#2e7d5b', !alt('pine'));
  pine(ctx, 566, 340, .95, '#1d5c4a', '#2e7d5b', true);
  pine(ctx, 410, 322, .7, '#1d5c4a', '#2e7d5b', true);
  // station
  rect(ctx, 452, 226, 118, 92, '#c9854f');
  poly(ctx, [[440, 230], [582, 230], [511, 182]], '#8a4a3a');
  rect(ctx, 492, 268, 34, 50, '#6b4423');
  rect(ctx, 464, 244, 24, 24, '#ffe9a8'); rect(ctx, 536, 244, 24, 24, '#ffe9a8');
  circle(ctx, 500, 214, 19, '#f7ead2');
  ctx.beginPath(); ctx.arc(500, 214, 19, 0, Math.PI * 2); ctx.strokeStyle = '#6b4423'; ctx.lineWidth = 4; ctx.stroke();
  line(ctx, 500, 214, 500, 201, '#33335e', 3.5);
  if (alt('clock')) line(ctx, 500, 214, 490, 222, '#33335e', 3.5);
  else line(ctx, 500, 214, 511, 218, '#33335e', 3.5);
  circle(ctx, 500, 214, 3, '#e04f5f');
  rect(ctx, 440, 318, 142, 12, '#9a8a7a');
  // track
  rect(ctx, 0, 368, 600, 10, '#8a8a9a');
  for (let i = 0; i < 16; i++) rect(ctx, 8 + i * 38, 376, 24, 8, '#6b4423');
  line(ctx, 0, 366, 600, 366, '#55556e', 4);
  // smoke
  circle(ctx, 128, 226, 15, 'rgba(255,255,255,.95)');
  circle(ctx, 146, 208, 19, 'rgba(255,255,255,.9)');
  if (!alt('smoke')) circle(ctx, 168, 196, 15, 'rgba(255,255,255,.85)');
  circle(ctx, 196, 184, 12, 'rgba(255,255,255,.7)');
  // engine
  const engine = alt('engine') ? '#2e9e8f' : '#c94f4f';
  rrect(ctx, 66, 282, 150, 58, 12, engine);
  rrect(ctx, 168, 246, 58, 94, 8, engine);
  rect(ctx, 160, 238, 74, 14, '#33335e');
  rect(ctx, 180, 258, 34, 32, '#cdeffd');
  rect(ctx, 112, 244, 26, 42, '#33335e');
  rect(ctx, 104, 236, 42, 12, '#55556e');
  circle(ctx, 96, 268, 13, '#ffd76b');
  rect(ctx, 56, 326, 196, 14, '#33335e');
  poly(ctx, [[56, 340], [30, 366], [72, 366]], '#8a4a2b');
  for (const [x, r] of [[92, 21], [150, 21], [202, 17]]) {
    circle(ctx, x, 356, r, '#33335e'); circle(ctx, x, 356, r * .45, '#c9c9d9');
    line(ctx, x - r, 356, x + r, 356, '#8a8a9a', 4);
  }
  // carriage
  rrect(ctx, 240, 262, 150, 78, 10, '#3a6ea8');
  rect(ctx, 232, 250, 166, 16, '#2c4a7a');
  for (let i = 0; i < 4; i++) {
    const dark = alt('window') && i === 1;
    rrect(ctx, 254 + i * 36, 282, 26, 30, 5, dark ? '#2c3a55' : '#ffe9a8');
    if (!dark) circle(ctx, 267 + i * 36, 300, 6, '#8a5a3b');
  }
  rect(ctx, 240, 326, 150, 14, '#2c4a7a');
  for (const x of [272, 356]) { circle(ctx, x, 356, 17, '#33335e'); circle(ctx, x, 356, 8, '#c9c9d9'); }
  line(ctx, 226, 322, 240, 322, '#55556e', 6);
  // signal
  line(ctx, 392, 356, 392, 238, '#55556e', 6);
  rrect(ctx, 378, 232, 28, 60, 8, '#33335e');
  circle(ctx, 392, 248, 8, alt('signal') ? '#55556e' : '#ff5a5a');
  circle(ctx, 392, 274, 8, alt('signal') ? '#3fe08a' : '#55556e');
  // luggage + snowman
  rrect(ctx, 438, 372, 46, 34, 6, alt('case') ? '#7a4fd0' : '#c94f6d');
  line(ctx, 438, 389, 484, 389, 'rgba(0,0,0,.3)', 4);
  rrect(ctx, 452, 362, 18, 12, 5, '#6b4423');
  rrect(ctx, 486, 382, 36, 26, 5, '#2e9e8f');
  circle(ctx, 96, 414, 20, '#ffffff'); circle(ctx, 96, 386, 14, '#ffffff');
  circle(ctx, 91, 384, 2.2, '#33335e'); circle(ctx, 101, 384, 2.2, '#33335e');
  poly(ctx, [[96, 388], [112, 392], [96, 394]], '#f08a2e');
  rect(ctx, 82, 366, 28, 6, '#33335e'); rect(ctx, 87, 350, 18, 17, '#33335e');
  line(ctx, 78, 410, 56, 396, '#6b4423', 4); line(ctx, 114, 410, 136, 398, '#6b4423', 4);
  for (let i = 0; i < 22; i++) circle(ctx, (i * 83) % 600, 30 + ((i * 47) % 330), 2.6, 'rgba(255,255,255,.9)');
}

function paintReef(ctx, alt) {
  rect(ctx, 0, 0, 600, 450, grad(ctx, 0, 0, 0, 450, [[0, '#3fd3e8'], [.5, '#1d8fc9'], [1, '#14507e']]));
  for (let i = 0; i < 5; i++)
    poly(ctx, [[70 + i * 115, 0], [120 + i * 115, 0], [70 + i * 115, 450], [10 + i * 115, 450]], 'rgba(255,255,240,.10)');
  ellipse(ctx, 300, 470, 380, 96, '#f2d492');
  ellipse(ctx, 90, 452, 190, 58, '#f7e0a8');
  // seaweed
  const weed = (x, h, colour) => {
    ctx.beginPath(); ctx.moveTo(x, 430);
    ctx.bezierCurveTo(x - 16, 430 - h * .35, x + 16, 430 - h * .65, x - 4, 430 - h);
    ctx.strokeStyle = colour; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.stroke();
  };
  weed(36, 150, '#2e9e6b'); weed(62, 110, '#3fbf7f'); weed(566, 140, '#2e9e6b'); weed(540, 96, '#3fbf7f');
  // coral branches
  const coral = (x, y, s, colour) => {
    ctx.strokeStyle = colour; ctx.lineCap = 'round';
    const branch = (bx, by, len, ang, w, depth) => {
      const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      line(ctx, bx, by, ex, ey, colour, w);
      circle(ctx, ex, ey, w * .55, colour);
      if (depth > 0) {
        branch(ex, ey, len * .72, ang - .55, w * .72, depth - 1);
        branch(ex, ey, len * .72, ang + .5, w * .72, depth - 1);
      }
    };
    branch(x, y, 52 * s, -Math.PI / 2, 13 * s, 3);
  };
  coral(520, 428, 1.15, alt('coral') ? '#7a4fd0' : '#ff7a6b');
  coral(110, 436, .8, '#ff9ecb');
  ellipse(ctx, 210, 420, 34, 20, '#b48aff');
  ellipse(ctx, 430, 428, 40, 22, '#ff9e6b');
  for (let i = 0; i < 6; i++) circle(ctx, 190 + i * 9, 412 - (i % 2) * 8, 5, '#d9c2ff');
  // turtle
  ellipse(ctx, 150, 138, 62, 40, '#3f9e6b');
  ellipse(ctx, 150, 130, 52, 33, '#57b87a');
  for (const [dx, dy, r] of [[-28, -8, 11], [2, -16, 13], [30, -4, 10], [-8, 10, 10], [22, 14, 8]])
    if (!(alt('turtle') && dx === 2)) circle(ctx, 150 + dx, 130 + dy, r, '#2e7d52');
  circle(ctx, 222, 122, 17, '#7ac88f');
  circle(ctx, 228, 118, 3, '#173a2e');
  ctx.beginPath(); ctx.arc(230, 128, 6, .2, 1.6); ctx.strokeStyle = '#2e7d52'; ctx.lineWidth = 2.5; ctx.stroke();
  ellipse(ctx, 112, 176, 24, 11, '#57b87a', .6);
  ellipse(ctx, 196, 172, 24, 11, '#57b87a', -.5);
  ellipse(ctx, 92, 112, 20, 9, '#7ac88f', -.7);
  // fish school
  const fish = (x, y, s, colour, flip = 1) => {
    ellipse(ctx, x, y, 22 * s, 12 * s, colour);
    poly(ctx, [[x - 20 * s * flip, y], [x - 36 * s * flip, y - 13 * s], [x - 36 * s * flip, y + 13 * s]], colour);
    circle(ctx, x + 12 * s * flip, y - 3 * s, 3 * s, '#173a4a');
    ctx.beginPath(); ctx.arc(x + 4 * s * flip, y, 10 * s, -1.1, 1.1);
    ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 3 * s; ctx.stroke();
  };
  fish(386, 92, .9, '#ffd76b'); fish(452, 84, .8, '#ff9e6b');
  fish(420, 110, 1, alt('fish') ? '#b48aff' : '#ffd76b');
  fish(492, 122, .75, '#ff7ab0'); fish(356, 132, .7, '#ff9e6b');
  fish(250, 220, .85, '#7ac8ff', -1); fish(310, 248, .65, '#ffd76b', -1);
  // seahorse
  ctx.save();
  ctx.translate(84, 286); ctx.scale(alt('seahorse') ? -1 : 1, 1);
  ctx.beginPath(); ctx.arc(0, 6, 30, Math.PI * .15, Math.PI * 1.65);
  ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 17; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, 16, -26, 14, '#ffb84d');
  rrect(ctx, 24, -32, 22, 10, 5, '#f08a2e');
  circle(ctx, 18, -29, 3, '#5e3a1e');
  poly(ctx, [[-4, -38], [4, -54], [12, -38]], '#f08a2e');
  ellipse(ctx, -18, -2, 15, 8, '#ffd76b', -.6);
  ctx.beginPath(); ctx.arc(-6, 38, 13, 0, Math.PI * 1.6);
  ctx.strokeStyle = '#f08a2e'; ctx.lineWidth = 9; ctx.stroke();
  ctx.restore();
  // octopus
  ellipse(ctx, 392, 332, 40, 34, '#b48aff');
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.arc(362 + i * 15, 366, 11, Math.PI, Math.PI * 2.1);
    ctx.strokeStyle = '#9a6fe0'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.stroke();
  }
  circle(ctx, 378, 326, 6, '#fff'); circle(ctx, 406, 326, 6, '#fff');
  circle(ctx, 378, 327, 3, '#2c1c4a'); circle(ctx, 406, 327, 3, '#2c1c4a');
  ctx.beginPath(); ctx.arc(392, 340, 8, .3, Math.PI - .3); ctx.strokeStyle = '#5e3a8a'; ctx.lineWidth = 3; ctx.stroke();
  circle(ctx, 364, 340, 6, 'rgba(255,158,203,.8)'); circle(ctx, 420, 340, 6, 'rgba(255,158,203,.8)');
  if (!alt('hat')) {
    rect(ctx, 366, 288, 52, 9, '#33335e'); rect(ctx, 376, 262, 32, 28, '#33335e');
    rect(ctx, 376, 282, 32, 8, '#e04f5f');
  }
  // treasure chest
  rrect(ctx, 254, 382, 92, 48, 7, '#8a5a34');
  rect(ctx, 254, 382, 92, 12, '#6b4423');
  if (alt('chest')) {
    ctx.beginPath(); ctx.arc(300, 382, 46, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#a86f42'; ctx.fill();
    rect(ctx, 254, 376, 92, 10, '#6b4423');
  } else {
    ctx.save(); ctx.translate(254, 382); ctx.rotate(-.5);
    ctx.beginPath(); ctx.arc(46, 0, 46, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#a86f42'; ctx.fill();
    ctx.restore();
    for (let i = 0; i < 8; i++) circle(ctx, 272 + i * 8, 376 - (i % 3) * 6, 7, '#ffd76b');
    sparkles(ctx, [[286, 348, 7], [318, 356, 6]], '#fff3a0');
  }
  rrect(ctx, 290, 390, 20, 24, 4, '#ffd76b'); circle(ctx, 300, 400, 4, '#8a6a1e');
  // clam + pearl
  ctx.beginPath(); ctx.arc(170, 414, 34, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#ff9ecb'; ctx.fill();
  ellipse(ctx, 170, 416, 36, 13, '#e87ab0');
  if (!alt('pearl')) { circle(ctx, 170, 402, 11, '#ffffff'); circle(ctx, 166, 398, 4, '#e8f6ff'); }
  // starfish
  if (!alt('star')) {
    star(ctx, 452, 402, 26, '#ff9e4f');
    circle(ctx, 452, 402, 5, '#e87a2e');
    for (const [dx, dy] of [[-13, -6], [13, -6], [-8, 12], [8, 12], [0, -15]]) circle(ctx, 452 + dx, 402 + dy, 2.6, '#fff3d6');
  }
  // bubbles
  const bubble = (x, y, r) => {
    circle(ctx, x, y, r, 'rgba(220,250,255,.28)');
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2; ctx.stroke();
    circle(ctx, x - r * .35, y - r * .35, r * .22, 'rgba(255,255,255,.9)');
  };
  bubble(512, 224, 11); bubble(528, 198, 8);
  if (!alt('bubbles')) { bubble(512, 190, 13); bubble(496, 162, 8); bubble(520, 140, 6); }
  bubble(120, 210, 8); bubble(138, 186, 6); bubble(300, 90, 7);
  fish(540, 262, .6, '#7ac8ff', -1);
}

function paintCastle(ctx, alt) {
  rect(ctx, 0, 0, 600, 450, grad(ctx, 0, 0, 0, 450, [[0, '#8fd8ff'], [.55, '#d8f2ff'], [1, '#fff0d0']]));
  circle(ctx, 548, 58, 28, '#ffd76b'); circle(ctx, 548, 58, 42, 'rgba(255,215,107,.35)');
  cloud(ctx, 150, 54, .85, 'rgba(255,255,255,.95)');
  cloud(ctx, 390, 44, .7, 'rgba(255,255,255,.9)');
  bird(ctx, 250, 84, .85, '#3a5a7a');
  // balloons + kite
  const balloon = (x, y, colour) => {
    ellipse(ctx, x, y, 21, 26, colour);
    ellipse(ctx, x - 7, y - 9, 7, 11, 'rgba(255,255,255,.5)');
    poly(ctx, [[x - 5, y + 25], [x + 5, y + 25], [x, y + 33]], colour);
    ctx.beginPath(); ctx.moveTo(x, y + 33);
    ctx.quadraticCurveTo(x + 10, y + 52, x - 4, y + 72);
    ctx.strokeStyle = 'rgba(60,60,90,.7)'; ctx.lineWidth = 2; ctx.stroke();
  };
  if (!alt('balloon')) balloon(486, 110, '#ff7ab0');
  balloon(532, 158, '#2ee6c8');
  poly(ctx, [[420, 168], [448, 196], [420, 232], [392, 196]], alt('kite') ? '#2e9e8f' : '#e04f5f');
  poly(ctx, [[420, 168], [448, 196], [420, 196]], alt('kite') ? '#7ac8ff' : '#ffd76b');
  line(ctx, 420, 232, 398, 286, 'rgba(60,60,90,.65)', 2);
  for (let i = 0; i < 3; i++) poly(ctx, [[410 - i * 5, 248 + i * 14], [424 - i * 5, 252 + i * 14], [412 - i * 5, 260 + i * 14]], ['#ffb84d', '#2ee6c8', '#ff7ab0'][i]);
  // castle
  rect(ctx, 196, 196, 208, 150, '#e8dcc8');
  rect(ctx, 196, 196, 208, 18, '#d8c8ac');
  for (let i = 0; i < 7; i++) rect(ctx, 202 + i * 30, 178, 18, 22, '#e8dcc8');
  const tower = (x, flagColour) => {
    rect(ctx, x, 150, 64, 196, '#f0e4d0');
    rect(ctx, x, 150, 64, 14, '#d8c8ac');
    poly(ctx, [[x - 8, 154], [x + 72, 154], [x + 32, 96]], '#7a4fd0');
    line(ctx, x + 32, 96, x + 32, 66, '#4a2f1d', 3.5);
    poly(ctx, [[x + 32, 66], [x + 62, 74], [x + 32, 84]], flagColour);
    rrect(ctx, x + 22, 186, 20, 30, 9, '#ffe9a8');
    rrect(ctx, x + 22, 248, 20, 30, 9, '#ffe9a8');
  };
  tower(86, alt('flag') ? '#2e9e8f' : '#e04f5f');
  tower(450, '#ffb84d');
  rrect(ctx, 182, 216, 28, 34, 13, alt('window') ? '#3a3a55' : '#ffe98a');
  // clock
  circle(ctx, 300, 128, 42, '#f7ead2');
  ctx.beginPath(); ctx.arc(300, 128, 42, 0, Math.PI * 2); ctx.strokeStyle = '#b8862e'; ctx.lineWidth = 7; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 300 + Math.cos(a) * 33, 128 + Math.sin(a) * 33, i % 3 ? 2 : 3.4, '#6b4a1e');
  }
  line(ctx, 300, 128, 300, 100, '#33335e', 5);
  if (alt('clock')) line(ctx, 300, 128, 278, 142, '#33335e', 5);
  else line(ctx, 300, 128, 324, 138, '#33335e', 5);
  circle(ctx, 300, 128, 5, '#e04f5f');
  poly(ctx, [[252, 196], [348, 196], [300, 162]], '#c94f6d');
  // gate + windows
  ctx.beginPath(); ctx.arc(300, 300, 34, Math.PI, 0); ctx.lineTo(334, 346); ctx.lineTo(266, 346); ctx.closePath();
  ctx.fillStyle = '#6b4423'; ctx.fill();
  line(ctx, 300, 268, 300, 346, '#4a2f1d', 4);
  circle(ctx, 288, 312, 4, '#ffd76b'); circle(ctx, 312, 312, 4, '#ffd76b');
  for (const x of [226, 356]) rrect(ctx, x, 238, 24, 36, 11, '#ffe9a8');
  // gear
  ctx.save(); ctx.translate(392, 272);
  ctx.fillStyle = alt('gear') ? '#2e9e8f' : '#e8a83e';
  for (let i = 0; i < 8; i++) {
    ctx.save(); ctx.rotate((i / 8) * Math.PI * 2);
    ctx.fillRect(-6, -34, 12, 16); ctx.restore();
  }
  circle(ctx, 0, 0, 25, alt('gear') ? '#2e9e8f' : '#e8a83e');
  circle(ctx, 0, 0, 11, '#fff0d0');
  ctx.restore();
  // grounds
  ellipse(ctx, 300, 470, 380, 104, '#6fbf6b');
  ellipse(ctx, 80, 446, 190, 60, '#83cc7a');
  poly(ctx, [[272, 450], [328, 450], [314, 352], [286, 352]], '#e8d9b0');
  // fountain
  ellipse(ctx, 300, 398, 86, 24, '#9a8a7a');
  ellipse(ctx, 300, 392, 76, 19, alt('fountain') ? '#ff9ecb' : '#6fd3e8');
  rect(ctx, 292, 340, 16, 52, '#b8a888');
  ellipse(ctx, 300, 340, 34, 11, '#9a8a7a');
  ellipse(ctx, 300, 336, 27, 8, alt('fountain') ? '#ff9ecb' : '#6fd3e8');
  const jet = alt('fountain') ? 'rgba(255,158,203,.85)' : 'rgba(140,225,255,.9)';
  for (const dx of [-38, -18, 0, 18, 38]) {
    ctx.beginPath(); ctx.moveTo(300, 330);
    ctx.quadraticCurveTo(300 + dx, 296, 300 + dx * 1.7, 384);
    ctx.strokeStyle = jet; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke();
  }
  sparkles(ctx, [[262, 330, 6], [338, 322, 6], [300, 306, 7]], '#ffffff');
  // banner poles
  const bannerPole = (x, colour, show) => {
    line(ctx, x, 398, x, 292, '#6b4423', 6);
    circle(ctx, x, 288, 6, '#ffd76b');
    if (show) {
      poly(ctx, [[x, 296], [x + 52, 306], [x + 44, 348], [x, 340]], colour);
      star(ctx, x + 24, 322, 11, '#ffe98a');
    }
  };
  bannerPole(104, '#c94f6d', !alt('banner'));
  bannerPole(452, '#2e9e8f', true);
  // hedge animal
  ellipse(ctx, 92, 408, 44, 24, '#2e7d4f');
  if (alt('hedge')) {
    circle(ctx, 132, 392, 17, '#2e7d4f');
    poly(ctx, [[124, 380], [128, 362], [136, 378]], '#2e7d4f');
    poly(ctx, [[138, 378], [146, 362], [148, 380]], '#2e7d4f');
  } else {
    circle(ctx, 134, 398, 15, '#2e7d4f');
    ellipse(ctx, 150, 404, 12, 7, '#2e7d4f');
    poly(ctx, [[126, 386], [118, 368], [134, 382]], '#2e7d4f');
  }
  circle(ctx, 136, 394, 2.6, '#173a2e');
  for (let i = 0; i < 8; i++) circle(ctx, 62 + i * 10, 398 - (i % 3) * 7, 4, i % 2 ? '#ff9ecb' : '#ffd76b');
  // flower beds + cat
  for (let i = 0; i < 10; i++) {
    const x = 400 + (i % 5) * 26, y = 424 + Math.floor(i / 5) * 16;
    circle(ctx, x, y, 6, ['#ff7ab0', '#ffd76b', '#b48aff', '#ff9e6b'][i % 4]);
    circle(ctx, x, y, 2.4, '#fff3d6');
  }
  if (!alt('cat')) cat(ctx, 500, 392, .95, '#f0a04b');
  pine(ctx, 36, 380, .8, '#2e7d4f', '#3f9e63', false);
  pine(ctx, 572, 386, .75, '#2e7d4f', '#3f9e63', false);
}

const PAINTERS = {
  harbor: paintHarbor,
  forest: paintForest,
  market: paintMarket,
  alpine: paintAlpine,
  reef: paintReef,
  castle: paintCastle,
};

export function paintScene(ctx, levelId, twin) {
  ctx.clearRect(0, 0, 600, 450);
  // The twin changes every listed difference, so alt(id) is true for
  // each guarded detail exactly when painting the twin picture.
  PAINTERS[levelId](ctx, () => twin);
}
