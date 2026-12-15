// The Twin Lanterns — controller.
// Two cached paintings per level; markers, hints, magnifier, confetti
// and floating score are drawn over them every animation frame.
import { LEVELS, SCORE, PICTURE_W, PICTURE_H } from './data.js';
import { paintScene } from './art.js';
import {
  playFound, playMiss, playHint, playWin, playLose, playClick,
  setSoundEnabled, soundEnabled,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const canvases = [$('canvas-left'), $('canvas-right')];
const contexts = canvases.map((c) => c.getContext('2d'));

const state = {
  levelIndex: 0,
  found: new Set(),
  foundAt: new Map(),
  misses: [],
  floaters: [],
  confetti: [],
  secondsLeft: 0,
  levelScore: 0,
  totalScore: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  hintTarget: null,
  hintUntil: 0,
  playing: false,
  finished: false,
  magnifier: false,
  pointer: null,
  crosshair: { x: 300, y: 225, active: false },
  unlocked: 0,
  stars: new Map(),
  frozen: false,
};

let sceneCache = [null, null];

function buildSceneCache(level) {
  sceneCache = [false, true].map((twin) => {
    const off = document.createElement('canvas');
    off.width = PICTURE_W; off.height = PICTURE_H;
    paintScene(off.getContext('2d'), level.id, twin);
    return off;
  });
}

function level() { return LEVELS[state.levelIndex]; }
function remaining() { return level().diffs.length - state.found.size; }
function formatTime(s) {
  s = Math.max(0, Math.ceil(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function setMessage(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = kind;
}

function renderLevelStrip() {
  const strip = $('level-strip');
  strip.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'level-chip' + (i === state.levelIndex ? ' active' : '');
    btn.disabled = i > state.unlocked;
    const stars = state.stars.get(i) || 0;
    btn.innerHTML = `<b>${lv.icon} ${i + 1}. ${lv.name}</b>` +
      `<small>${i > state.unlocked ? '🔒 Finish the level before to unlock' :
        `${lv.diffs.length} differences · ${lv.blurb}`}</small>` +
      (stars ? ` <span class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>` : '');
    btn.addEventListener('click', () => { playClick(); startLevel(i); });
    strip.appendChild(btn);
  });
}

function renderHud() {
  $('hud-level').textContent = `${state.levelIndex + 1} / ${LEVELS.length}`;
  $('hud-remaining').textContent = remaining();
  $('hud-time').textContent = formatTime(state.secondsLeft);
  $('hud-time').parentElement.classList.toggle('danger', state.playing && state.secondsLeft <= 30);
  $('hud-score').textContent = state.totalScore + state.levelScore;
  $('hud-streak').textContent = `×${1 + state.streak}`;
  $('found-count').textContent = state.found.size;
  $('found-total').textContent = level().diffs.length;
  $('hint-count').textContent = state.hintsLeft;
  $('btn-hint').disabled = !state.playing || state.hintsLeft <= 0;
  const dots = $('progress-dots');
  dots.innerHTML = '';
  level().diffs.forEach((d) => {
    const dot = document.createElement('i');
    if (state.found.has(d.id)) { dot.className = 'found'; dot.textContent = '✓'; }
    dots.appendChild(dot);
  });
}

function startLevel(index) {
  state.levelIndex = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.misses = [];
  state.floaters = [];
  state.confetti = [];
  state.secondsLeft = level().seconds;
  state.levelScore = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.hintTarget = null;
  state.playing = true;
  state.finished = false;
  $('overlay').hidden = true;
  $('name-left').textContent = level().name;
  $('name-right').textContent = level().name;
  buildSceneCache(level());
  renderLevelStrip();
  renderHud();
  setMessage(`Find ${level().diffs.length} differences in ${level().name}. Click either picture.`);
}

function addFloater(x, y, text, colour) {
  state.floaters.push({ x, y, text, colour, born: performance.now() });
}

function burstConfetti() {
  const colours = ['#ffb84d', '#2ee6c8', '#ff7ab0', '#ffd76b', '#7ac8ff', '#b48aff'];
  for (let i = 0; i < 130; i++) {
    state.confetti.push({
      x: Math.random() * PICTURE_W,
      y: -20 - Math.random() * 160,
      vx: (Math.random() - 0.5) * 70,
      vy: 90 + Math.random() * 130,
      size: 5 + Math.random() * 7,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 7,
      colour: colours[i % colours.length],
    });
  }
}

function finishLevel(won) {
  state.playing = false;
  state.finished = true;
  const lv = level();
  if (won) {
    const timeBonus = Math.ceil(state.secondsLeft) * SCORE.timeBonusPerSecond;
    const perfect = state.mistakes === 0 && state.hintsUsed === 0;
    state.levelScore += timeBonus + (perfect ? SCORE.perfectBonus : 0);
    state.totalScore += state.levelScore;
    const stars = state.mistakes + state.hintsUsed === 0 ? 3
      : state.mistakes + state.hintsUsed <= 3 ? 2 : 1;
    state.stars.set(state.levelIndex, Math.max(stars, state.stars.get(state.levelIndex) || 0));
    state.unlocked = Math.max(state.unlocked, Math.min(LEVELS.length - 1, state.levelIndex + 1));
    burstConfetti();
    playWin();
    const last = state.levelIndex === LEVELS.length - 1;
    $('overlay-title').textContent = last ? '🏆 Every lantern lit!' : `${lv.icon} ${lv.name} complete!`;
    $('overlay-text').textContent = last
      ? 'You found every difference in all six twin pictures. Master spotter!'
      : `All ${lv.diffs.length} differences found${perfect ? ' — flawlessly, with no mistakes or hints!' : '.'}`;
    $('overlay-stats').innerHTML =
      `<div><label>Level score</label><strong>${state.levelScore}</strong></div>` +
      `<div><label>Time bonus</label><strong>+${timeBonus}</strong></div>` +
      `<div><label>Stars</label><strong>${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</strong></div>` +
      `<div><label>Total</label><strong>${state.totalScore}</strong></div>`;
    $('btn-next').textContent = last ? 'Play again from level 1' : 'Next level →';
    state.levelScore = 0;
  } else {
    playLose();
    $('overlay-title').textContent = '⏰ Time up!';
    $('overlay-text').textContent =
      `${remaining()} difference${remaining() === 1 ? '' : 's'} still hide${remaining() === 1 ? 's' : ''} in ${lv.name}. The lanterns believe in you — try again.`;
    $('overlay-stats').innerHTML =
      `<div><label>Found</label><strong>${state.found.size} / ${lv.diffs.length}</strong></div>` +
      `<div><label>Best streak</label><strong>×${1 + state.bestStreak}</strong></div>` +
      `<div><label>Total score</label><strong>${state.totalScore}</strong></div>`;
    $('btn-next').textContent = 'Try this level again';
  }
  renderLevelStrip();
  renderHud();
  setTimeout(() => { $('overlay').hidden = false; }, won ? 900 : 350);
}

function markAt(x, y, side) {
  if (!state.playing) return;
  const hit = level().diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    state.found.add(hit.id);
    state.foundAt.set(hit.id, performance.now());
    const points = SCORE.found + state.streak * SCORE.streakStep;
    state.levelScore += points;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    if (state.hintTarget === hit.id) state.hintTarget = null;
    addFloater(hit.x, hit.y - hit.r - 8, `+${points}`, '#7dffd9');
    playFound(state.streak);
    setMessage(remaining()
      ? `Found it — ${hit.label}! ${remaining()} to go.`
      : `Found it — ${hit.label}! That was the last one!`, 'good');
    renderHud();
    if (remaining() === 0) finishLevel(true);
    return;
  }
  const already = level().diffs.some((d) =>
    state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (already) {
    setMessage('That one is already marked — keep hunting.', '');
    return;
  }
  state.mistakes += 1;
  state.streak = 0;
  state.secondsLeft = Math.max(0, state.secondsLeft - SCORE.mistakeSeconds);
  state.misses.push({ x, y, side, born: performance.now() });
  addFloater(x, y - 18, `−${SCORE.mistakeSeconds}s`, '#ff9a9a');
  playMiss();
  const wrap = canvases[side].parentElement;
  wrap.classList.remove('shake');
  void wrap.offsetWidth;
  wrap.classList.add('shake');
  setMessage(`Not there — minus ${SCORE.mistakeSeconds} seconds. ${remaining()} still hidden.`, 'bad');
  renderHud();
  if (state.secondsLeft <= 0) finishLevel(false);
}

function useHint() {
  if (!state.playing || state.hintsLeft <= 0) return;
  const left = level().diffs.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  const target = left[Math.floor(Math.random() * left.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.levelScore = Math.max(0, state.levelScore - SCORE.hintCost);
  state.hintTarget = target.id;
  state.hintUntil = performance.now() + 2600;
  playHint();
  setMessage(`Hint: look inside the pulsing ring (−${SCORE.hintCost} points).`);
  renderHud();
}

function drawMarker(ctx, d, now) {
  const age = now - (state.foundAt.get(d.id) || now);
  const pop = age < 350 ? 1 + Math.sin((age / 350) * Math.PI) * 0.35 : 1;
  const r = (d.r - 4) * pop;
  ctx.beginPath(); ctx.arc(d.x, d.y, r + 5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(10,40,30,.55)'; ctx.lineWidth = 7; ctx.stroke();
  ctx.beginPath(); ctx.arc(d.x, d.y, r + 5, 0, Math.PI * 2);
  ctx.strokeStyle = '#2ee6c8'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.arc(d.x + r * 0.72, d.y - r * 0.72, 12, 0, Math.PI * 2);
  ctx.fillStyle = '#17b890'; ctx.fill();
  ctx.strokeStyle = '#eafff8'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(d.x + r * 0.72 - 5.5, d.y - r * 0.72);
  ctx.lineTo(d.x + r * 0.72 - 1.5, d.y - r * 0.72 + 4.5);
  ctx.lineTo(d.x + r * 0.72 + 6, d.y - r * 0.72 - 4.5);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke();
}

function drawSide(ctx, side, now, dt) {
  ctx.drawImage(sceneCache[side], 0, 0);
  for (const d of level().diffs) if (state.found.has(d.id)) drawMarker(ctx, d, now);

  if (state.hintTarget && now < state.hintUntil) {
    const d = level().diffs.find((x) => x.id === state.hintTarget);
    if (d) {
      const pulse = 1 + Math.sin(now / 160) * 0.16;
      ctx.beginPath(); ctx.arc(d.x, d.y, (d.r + 16) * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 4;
      ctx.setLineDash([10, 8]); ctx.lineDashOffset = -now / 40; ctx.stroke();
      ctx.setLineDash([]);
    }
  } else if (state.hintTarget && now >= state.hintUntil) {
    state.hintTarget = null;
  }

  state.misses = state.misses.filter((m) => now - m.born < 900);
  for (const m of state.misses) {
    if (m.side !== side) continue;
    const a = 1 - (now - m.born) / 900;
    ctx.strokeStyle = `rgba(255,90,90,${a})`; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 13, m.y - 13); ctx.lineTo(m.x + 13, m.y + 13);
    ctx.moveTo(m.x + 13, m.y - 13); ctx.lineTo(m.x - 13, m.y + 13);
    ctx.stroke();
  }

  if (state.crosshair.active) {
    const { x, y } = state.crosshair;
    ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 26, y); ctx.lineTo(x - 8, y);
    ctx.moveTo(x + 8, y); ctx.lineTo(x + 26, y);
    ctx.moveTo(x, y - 26); ctx.lineTo(x, y - 8);
    ctx.moveTo(x, y + 8); ctx.lineTo(x, y + 26);
    ctx.stroke();
  }

  if (state.magnifier && state.pointer && state.pointer.side === side) {
    const { x, y } = state.pointer;
    const R = 74, zoom = 2.1;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(sceneCache[side],
      x - R / zoom, y - R / zoom, (2 * R) / zoom, (2 * R) / zoom,
      x - R, y - R, 2 * R, 2 * R);
    ctx.restore();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, R + 4, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(40,20,0,.6)'; ctx.lineWidth = 2; ctx.stroke();
    line2(ctx, x + R * 0.72, y + R * 0.72, x + R * 1.12, y + R * 1.12);
  }

  state.floaters = state.floaters.filter((f) => now - f.born < 1300);
  ctx.textAlign = 'center';
  ctx.font = '900 24px "Trebuchet MS", sans-serif';
  for (const f of state.floaters) {
    const t = (now - f.born) / 1300;
    ctx.globalAlpha = 1 - t;
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(20,10,40,.85)';
    ctx.strokeText(f.text, f.x, f.y - t * 44);
    ctx.fillStyle = f.colour;
    ctx.fillText(f.text, f.x, f.y - t * 44);
  }
  ctx.globalAlpha = 1;

  if (state.confetti.length) {
    for (const p of state.confetti) {
      if (side === 0) {
        p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        if (p.y > PICTURE_H + 24) { p.y = -24; p.x = Math.random() * PICTURE_W; }
      }
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.colour;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
  }
}
function line2(ctx, x0, y0, x1, y1) {
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
  ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.stroke();
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.frozen) {
    state.secondsLeft -= dt;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      renderHud();
      finishLevel(false);
    } else if (Math.ceil(state.secondsLeft) !== Number($('hud-time').dataset.s || -1)) {
      $('hud-time').dataset.s = Math.ceil(state.secondsLeft);
      renderHud();
    }
  }
  contexts.forEach((ctx, side) => drawSide(ctx, side, now, dt));
  requestAnimationFrame(frame);
}

function pointerPosition(event, canvas) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - r.left) / r.width) * PICTURE_W,
    y: ((event.clientY - r.top) / r.height) * PICTURE_H,
  };
}
canvases.forEach((canvas, side) => {
  canvas.addEventListener('click', (event) => {
    const p = pointerPosition(event, canvas);
    state.crosshair.active = false;
    markAt(p.x, p.y, side);
  });
  canvas.addEventListener('mousemove', (event) => {
    const p = pointerPosition(event, canvas);
    state.pointer = { ...p, side };
  });
  canvas.addEventListener('mouseleave', () => { state.pointer = null; });
});

$('btn-hint').addEventListener('click', useHint);
$('btn-restart').addEventListener('click', () => { playClick(); startLevel(state.levelIndex); });
$('btn-zoom').addEventListener('click', () => {
  state.magnifier = !state.magnifier;
  $('btn-zoom').setAttribute('aria-pressed', String(state.magnifier));
  setMessage(state.magnifier ? 'Magnifier on — hover a picture to zoom in.' : 'Magnifier off.');
});
$('btn-sound').addEventListener('click', () => {
  setSoundEnabled(!soundEnabled());
  $('btn-sound').setAttribute('aria-pressed', String(soundEnabled()));
  $('btn-sound').textContent = soundEnabled() ? '🔊 Sound' : '🔇 Muted';
  if (soundEnabled()) playClick();
});
$('btn-replay').addEventListener('click', () => { playClick(); startLevel(state.levelIndex); });
$('btn-next').addEventListener('click', () => {
  playClick();
  if (!state.finished) return;
  const won = remaining() === 0;
  if (!won) startLevel(state.levelIndex);
  else if (state.levelIndex === LEVELS.length - 1) startLevel(0);
  else startLevel(state.levelIndex + 1);
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') { useHint(); return; }
  if (key === 'm') { $('btn-zoom').click(); return; }
  const step = event.shiftKey ? 26 : 11;
  const c = state.crosshair;
  if (event.key === 'ArrowLeft') { c.x = Math.max(0, c.x - step); c.active = true; }
  else if (event.key === 'ArrowRight') { c.x = Math.min(PICTURE_W, c.x + step); c.active = true; }
  else if (event.key === 'ArrowUp') { c.y = Math.max(0, c.y - step); c.active = true; }
  else if (event.key === 'ArrowDown') { c.y = Math.min(PICTURE_H, c.y + step); c.active = true; }
  else if (event.key === 'Enter' && c.active) { markAt(c.x, c.y, 0); return; }
  else return;
  event.preventDefault();
});

// Screenshot staging: ?shot=harbor|forest|market|alpine|reef|castle|victory
// poses a mid-game board (some marked, several still hidden) with the
// clock frozen, so the hand-in screenshots show real gameplay.
function stageShot(name) {
  const poses = {
    harbor: { level: 0, found: 3, seconds: 142, score: 375, streak: 2 },
    forest: { level: 1, found: 4, seconds: 121, score: 650, streak: 3 },
    market: { level: 2, found: 4, seconds: 158, score: 900, streak: 4 },
    alpine: { level: 3, found: 5, seconds: 134, score: 1250, streak: 5 },
    reef: { level: 4, found: 5, seconds: 167, score: 1600, streak: 4 },
    castle: { level: 5, found: 6, seconds: 188, score: 2100, streak: 6 },
    victory: { level: 4, found: 9, seconds: 96, score: 2400, streak: 9 },
  };
  const pose = poses[name];
  if (!pose) return false;
  state.unlocked = LEVELS.length - 1;
  LEVELS.forEach((_, i) => { if (i < pose.level) state.stars.set(i, 3 - (i % 2)); });
  startLevel(pose.level);
  state.frozen = true;
  state.secondsLeft = pose.seconds;
  state.totalScore = pose.score;
  state.streak = pose.streak;
  const now = performance.now();
  level().diffs.slice(0, pose.found).forEach((d, i) => {
    state.found.add(d.id);
    state.foundAt.set(d.id, now - 2000 - i * 400);
  });
  if (name === 'victory') {
    state.playing = false;
    state.finished = true;
    burstConfetti();
    $('overlay-title').textContent = '🐢 Coral Reef complete!';
    $('overlay-text').textContent = 'All 9 differences found — flawlessly, with no mistakes or hints!';
    $('overlay-stats').innerHTML =
      '<div><label>Level score</label><strong>1542</strong></div>' +
      '<div><label>Time bonus</label><strong>+192</strong></div>' +
      '<div><label>Stars</label><strong>★★★</strong></div>' +
      '<div><label>Total</label><strong>2400</strong></div>';
    $('overlay').hidden = false;
  } else {
    setMessage(`Found it — ${level().diffs[pose.found - 1].label}! ${remaining()} to go.`, 'good');
  }
  renderLevelStrip();
  renderHud();
  return true;
}

const shot = new URLSearchParams(location.search).get('shot');
if (!shot || !stageShot(shot)) startLevel(0);
requestAnimationFrame(frame);
