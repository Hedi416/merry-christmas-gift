(() => {
'use strict';

/* ===================== Helpers ===================== */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

const PHOTOS = Array.from({ length: 26 }, (_, i) => `photos/photo-${String(i + 1).padStart(2, '0')}.jpeg`);
const CAPTIONS = ['Us ❤️', 'My favorite person', 'Forever yours', 'Always you', 'My Queen', 'Home is you', 'Merry us', 'Love you', 'My heart', 'Our story'];
let photoQueue = [];
const nextPhoto = () => { if (!photoQueue.length) photoQueue = shuffle(PHOTOS); return photoQueue.pop(); };

const makePolaroid = (src, caption, rot) => {
  const f = el('figure', 'polaroid');
  f.style.transform = `rotate(${rot != null ? rot : rand(-8, 8).toFixed(1)}deg)`;
  // small thumbnail for the page, full-size version only for the lightbox
  const img = new Image(); img.src = src.replace('photos/', 'photos/thumbs/'); img.dataset.full = src;
  img.alt = 'Us'; img.loading = 'lazy'; img.decoding = 'async';
  f.appendChild(img);
  f.appendChild(el('figcaption', '', caption || pick(CAPTIONS)));
  return f;
};

const params = new URLSearchParams(location.search);
const DEV = params.has('unlock');

/* ===================== Content ===================== */
const LEVELS = [
  { id: 1, type: 'puzzle', icon: '🎄', title: 'The First Snowflake', sub: 'Piece our picture back together.',
    how: 'Tap one piece, then another to swap them. Rebuild our photo!', img: 'photos/puzzle1.jpeg', cols: 3, rows: 4,
    msg: { kicker: 'Message 1 of 6', title: 'You are the missing piece',
      text: 'Like every piece of this picture, you fit perfectly into my life. Before you, I was a puzzle with missing pieces. Merry Christmas, Hosn — you are the piece I never knew I was looking for.' } },
  { id: 2, type: 'chess', icon: '♜', title: 'Checkmate Under the Tree', sub: 'Find the winning move. Mate in one!',
    how: 'You play White. Find the one move that checkmates the black king.', task: 'White to move — deliver checkmate in one move. 👑',
    pieces: ['Kg1', 'Ra1', 'Pf2', 'Pg2', 'Ph2', 'Pe4', 'kg8', 'pf7', 'pg7', 'ph7', 'pb7', 'pe5'],
    solution: ['a1', 'a8'], hint: 'The black king has no room to breathe — his own pawns trap him on the back rank.',
    msg: { kicker: 'Message 2 of 6', title: 'Checkmate, my heart',
      text: 'In chess, a king is only safe when he is protected. With you, I feel safe, at home, and completely lost in love — all at once. You checkmated my heart a long time ago, my Queen.' } },
  { id: 3, type: 'memory', icon: '🔔', title: 'Jingle Bell Memory', sub: 'Match every Christmas & love pair.',
    how: 'Flip two cards at a time. Match all 8 pairs to win.',
    msg: { kicker: 'Message 3 of 6', title: 'I would remember you in every lifetime',
      text: 'Even if I forgot everything else, I would still remember every smile, every laugh, every winter day with you. My memory holds only one name above all others: Hosn.' } },
  { id: 4, type: 'puzzle', icon: '⭐', title: 'The Star on Top', sub: 'A bigger puzzle for my brilliant girl.',
    how: 'Tap one piece, then another to swap them. This one has 20 pieces!', img: 'photos/puzzle2.jpeg', cols: 4, rows: 5,
    msg: { kicker: 'Message 4 of 6', title: 'You are my best gift',
      text: 'Santa can keep his sleigh and his presents. The best gift I have ever received has your name and your smile. Thank you for being my Christmas miracle, all year long.' } },
  { id: 5, type: 'chess', icon: '♛', title: 'The Queen’s Gambit', sub: 'A classic trap — can you spot it?',
    how: 'You play White. Your Queen and Bishop are aiming at the same weak spot…', task: 'White to move — checkmate in one! The Queen loves a good attack. 💋',
    pieces: ['Ke1', 'Qh5', 'Bc4', 'Ra1', 'Rh1', 'Nb1', 'Ng1', 'Bc1', 'Pa2', 'Pb2', 'Pc2', 'Pd2', 'Pe4', 'Pf2', 'Pg2', 'Ph2',
             'ke8', 'qd8', 'ra8', 'rh8', 'bc8', 'bf8', 'nc6', 'nf6', 'pa7', 'pb7', 'pc7', 'pd7', 'pe5', 'pf7', 'pg7', 'ph7'],
    solution: ['h5', 'f7'], hint: 'Look at the f7 pawn — it is protected only by the king. Your Bishop is already pointing at it!',
    msg: { kicker: 'Message 5 of 6', title: 'The fastest win of my life',
      text: 'Some games take forever. Falling for you took only a moment. One look at you and it was game over — happily, forever. You are my favorite opening and my forever endgame.' } },
  { id: 6, type: 'catch', icon: '❤️', title: 'Raining Hearts', sub: 'Catch 12 hearts before time runs out.',
    how: 'Tap the falling hearts! Catch 12 of them in 30 seconds.',
    msg: { kicker: 'Message 6 of 6', title: 'Every heart is yours',
      text: 'Look at all the hearts you caught. Don’t worry — they were already yours. Every beat of my heart whispers your name, under the Christmas lights and far beyond them.' } },
  { id: 7, type: 'words', icon: '💌', title: 'The Love Letter Code', sub: 'Unscramble 5 words from my heart.',
    how: 'Tap the letters in the right order to spell each hidden word. You can also type on your keyboard.',
    words: [
      { w: 'MISTLETOE', h: 'Where a kiss is always waiting for you 💋' },
      { w: 'SNOWFLAKE', h: 'Every one is unique — just like you ❄️' },
      { w: 'CHECKMATE', h: 'The final move that wins the game ♟' },
      { w: 'SWEETHEART', h: 'What you will always be to me 🍬' },
      { w: 'FOREVER', h: 'How long I want to hold your hand ♾️' },
    ],
    msg: { kicker: 'Message 7 of 7', title: 'My last move is always you',
      text: 'Mistletoe, snowflakes, checkmate, sweetheart, forever — every word leads to you. If I could write one last letter to the universe, it would simply say: “Thank you for Hosn.”' } },
];

const FINALE_LINES = [
  { t: 'Hosn, you passed every challenge — I knew you would. You are smart, strong, and the most beautiful thing that ever happened to me.' },
  { t: 'This year, you were my calm in the storm and my light in the cold. Thank you for every moment, every laugh, and every little thing you do that you think I don’t notice.' },
  { t: 'As the clock strikes midnight, I wish for just one thing: more of us. More adventures, more quiet evenings, more Christmases, and more checkmates — with you on my side of the board.' },
  { t: 'I choose you today, tomorrow, and in every year to come.' },
  { t: 'Happy New Year, my love. I love you. 🎆❤️', cls: 'final-line' },
];

const REASONS = [
  'Your smile lights up every room — brighter than any Christmas tree.',
  'You make ordinary days feel like holidays.',
  'Your kindness is the most beautiful thing about you.',
  'You listen to me like nobody else ever has.',
  'You make me want to be a better man, every single day.',
  'Your laugh is my favorite sound in the whole world.',
  'Even in silence, I feel at home with you.',
  'You are stronger than you think, and I am so proud of you.',
  'With you, every move feels like the right one.',
  'You turn cold winter days into warm memories.',
  'You believe in me, even when I doubt myself.',
  'Because you are simply you — and I love you for it.',
];

const WISHES = [
  'May every day of 2027 begin and end with you. ❤️',
  'May we laugh more, worry less, and love louder. ✨',
  'May our love be as warm as this winter is cold. 🔥',
  'May 2027 give you every dream you dare to dream. 🌟',
  'May I be the reason you smile, again and again. 😊',
  'May we win every game — as long as we play on the same side. ♟',
  'May our story get longer, softer and sweeter each year. 💖',
];

/* ===================== Progress ===================== */
const STORE = 'hosn-gift-v1';
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem(STORE) || '[]')); } catch (e) { /* ignore */ }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify([...done])); } catch (e) { /* ignore */ } };
const allDone = () => LEVELS.every(l => done.has(l.id));

/* ===================== Elements ===================== */
const levelsEl = $('#levels'), stage = $('#stage'), stageBody = $('#stageBody');
const msgOv = $('#msg'), msgCard = $('#msgCard');
let cleanup = null;

/* ===================== Levels list ===================== */
function renderLevels() {
  levelsEl.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const unlocked = DEV || i === 0 || done.has(LEVELS[i - 1].id);
    const isDone = done.has(lv.id);
    const card = el('article', 'card' + (unlocked ? '' : ' locked') + (isDone ? ' done' : ''));
    card.innerHTML = `<div class="badge">${i + 1}</div><div class="icon">${unlocked ? lv.icon : '🔒'}</div><h3>${lv.title}</h3><p>${lv.sub}</p>`;
    const actions = el('div', 'actions');
    if (isDone) {
      const read = el('button', 'btn small', 'Read my message 💌'); read.onclick = () => showMessage(lv);
      const again = el('button', 'btn small ghost', 'Play again'); again.onclick = () => openStage(lv);
      actions.append(read, again);
    } else {
      const b = el('button', 'btn small', unlocked ? 'Play ▶' : 'Locked'); b.disabled = !unlocked; b.onclick = () => openStage(lv);
      actions.append(b);
    }
    card.appendChild(actions);
    levelsEl.appendChild(card);
  });

  const fin = el('article', 'card finale-card' + (allDone() ? '' : ' locked'));
  fin.innerHTML = `<div class="badge">★</div><div class="icon">${allDone() ? '🎆' : '🔒'}</div><h3>The Final Surprise</h3><p>Finish all ${LEVELS.length} challenges to unlock it.</p>`;
  const fa = el('div', 'actions'); const fb = el('button', 'btn small', allDone() ? 'Open it 🎁' : 'Locked');
  fb.disabled = !allDone() && !DEV; fb.onclick = showFinale; fa.appendChild(fb); fin.appendChild(fa);
  levelsEl.appendChild(fin);

  const n = LEVELS.filter(l => done.has(l.id)).length;
  $('#progressBar').style.width = (n / LEVELS.length * 100) + '%';
  $('#progressText').textContent = `${n} of ${LEVELS.length} challenges completed`;
  if (allDone()) $('#finale').hidden = false;
}

/* ===================== Stage ===================== */
const RUNNERS = {};
function openStage(lv) {
  closeStage();
  $('#stageTitle').textContent = lv.title;
  $('#stageHow').textContent = lv.how;
  stageBody.innerHTML = '';
  cleanup = RUNNERS[lv.type](lv, stageBody, () => win(lv));
  stage.classList.add('open'); stage.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeStage() {
  if (cleanup) { try { cleanup(); } catch (e) { /* ignore */ } cleanup = null; }
  stage.classList.remove('open'); stage.setAttribute('aria-hidden', 'true');
  if (!msgOv.classList.contains('open')) document.body.style.overflow = '';
}
$('#stageClose').onclick = closeStage;

function win(lv) {
  const first = !done.has(lv.id);
  done.add(lv.id); save(); burst();
  setTimeout(() => {
    closeStage();
    showMessage(lv, () => { renderLevels(); if (first && allDone()) setTimeout(showFinale, 300); });
  }, 800);
}

/* ===================== Love message ===================== */
function showMessage(lv, cb) {
  const m = lv.msg;
  const kicker = `Message ${LEVELS.indexOf(lv) + 1} of ${LEVELS.length}`;
  msgCard.innerHTML = `<div class="msg-icon">${lv.icon === '❤️' ? '💖' : '💌'}</div><p class="kicker">${kicker}</p><h2>${m.title}</h2><p class="text">${m.text}</p>`;
  msgCard.appendChild(makePolaroid(nextPhoto(), pick(CAPTIONS), rand(-5, 5).toFixed(1)));
  msgCard.appendChild(el('p', 'sign', 'With all my love ❤️'));
  const b = el('button', 'btn', 'Continue ✨');
  b.onclick = () => { msgOv.classList.remove('open'); msgOv.setAttribute('aria-hidden', 'true'); if (!stage.classList.contains('open')) document.body.style.overflow = ''; if (cb) cb(); };
  msgCard.appendChild(b);
  msgOv.classList.add('open'); msgOv.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  msgOv.scrollTop = 0; burst();
}

/* ===================== Finale ===================== */
let typeTimer;
function typeLines(box, lines) {
  clearTimeout(typeTimer); box.innerHTML = '';
  const ps = lines.map(l => { const p = el('p', l.cls || ''); box.appendChild(p); return p; });
  let li = 0, ci = 0;
  (function step() {
    if (li >= lines.length) { ps.forEach(p => p.classList.remove('typing')); return; }
    const p = ps[li], txt = lines[li].t; p.classList.add('typing');
    ci++; p.textContent = txt.slice(0, ci);
    if (ci >= txt.length) { p.classList.remove('typing'); li++; ci = 0; typeTimer = setTimeout(step, 450); }
    else typeTimer = setTimeout(step, 22);
  })();
}
function showFinale() {
  const f = $('#finale'); f.hidden = false;
  typeLines($('#finaleMsg'), FINALE_LINES);
  const g = $('#gallery'); g.innerHTML = '';
  shuffle(PHOTOS).forEach(src => g.appendChild(makePolaroid(src, pick(CAPTIONS), rand(-3, 3).toFixed(1))));
  setTimeout(() => f.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  fireworks(9000);
}
$('#replayFw').onclick = () => fireworks(7000);
let wishQueue = [];
$('#wishBtn').onclick = e => {
  if (!wishQueue.length) wishQueue = shuffle(WISHES);
  $('#wishText').textContent = wishQueue.pop();
  const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top);
};

/* ===================== RUNNER: puzzle ===================== */
RUNNERS.puzzle = (lv, body, win) => {
  const { cols, rows, img } = lv, n = cols * rows;
  let order, selected = null, moves = 0, lock = false;
  do { order = shuffle([...Array(n).keys()]); } while (order.every((p, i) => p === i));

  const info = el('div', 'game-info', 'Moves: <b>0</b>');
  const wrap = el('div', 'puzzle-wrap');
  const board = el('div', 'puzzle-board');
  board.style.setProperty('--cols', cols); board.style.setProperty('--rows', rows);
  const ref = el('div', 'puzzle-ref'); ref.style.backgroundImage = `url("${img}")`;
  wrap.append(board, ref);
  const peek = el('button', 'btn ghost small', '👀 Peek at the picture');
  let peekT; peek.onclick = () => { ref.classList.add('on'); clearTimeout(peekT); peekT = setTimeout(() => ref.classList.remove('on'), 1800); };
  const tools = el('div', 'tools'); tools.appendChild(peek);
  body.append(info, wrap, tools);

  function render() {
    board.innerHTML = '';
    order.forEach((piece, pos) => {
      const t = el('button', 'tile');
      const x = piece % cols, y = Math.floor(piece / cols);
      t.style.backgroundImage = `url("${img}")`;
      t.style.backgroundSize = `${cols * 100}% ${rows * 100}%`;
      t.style.backgroundPosition = `${cols > 1 ? x / (cols - 1) * 100 : 0}% ${rows > 1 ? y / (rows - 1) * 100 : 0}%`;
      if (piece === pos) t.classList.add('ok');
      if (pos === selected) t.classList.add('sel');
      t.setAttribute('aria-label', `Piece ${pos + 1}`);
      t.onclick = () => click(pos);
      board.appendChild(t);
    });
    info.innerHTML = `Moves: <b>${moves}</b>`;
  }
  function click(pos) {
    if (lock) return;
    if (selected === null) { selected = pos; }
    else if (selected === pos) { selected = null; }
    else {
      [order[selected], order[pos]] = [order[pos], order[selected]];
      selected = null; moves++;
      if (order.every((p, i) => p === i)) {
        lock = true; render(); board.classList.add('solved'); board.querySelectorAll('.tile').forEach(t => t.classList.remove('ok'));
        win(); return;
      }
    }
    render();
  }
  render();
  return () => clearTimeout(peekT);
};

/* ===================== RUNNER: chess ===================== */
const FILES = 'abcdefgh';
const GLYPH = { k: '♚︎', q: '♛︎', r: '♜︎', b: '♝︎', n: '♞︎', p: '♟︎' };
const isWhite = p => p === p.toUpperCase();

function movesFor(board, from) {
  const p = board[from], white = isWhite(p), t = p.toLowerCase();
  const f = FILES.indexOf(from[0]), r = +from[1] - 1, out = [];
  const ray = (df, dr, slide) => {
    let x = f + df, y = r + dr;
    while (x >= 0 && x < 8 && y >= 0 && y < 8) {
      const s = FILES[x] + (y + 1), q = board[s];
      if (q) { if (isWhite(q) !== white) out.push(s); break; }
      out.push(s); if (!slide) break; x += df; y += dr;
    }
  };
  const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]], ORTH = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  if (t === 'r') ORTH.forEach(d => ray(d[0], d[1], true));
  if (t === 'b') DIAG.forEach(d => ray(d[0], d[1], true));
  if (t === 'q') [...ORTH, ...DIAG].forEach(d => ray(d[0], d[1], true));
  if (t === 'k') [...ORTH, ...DIAG].forEach(d => ray(d[0], d[1], false));
  if (t === 'n') [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(d => ray(d[0], d[1], false));
  if (t === 'p') {
    const dir = white ? 1 : -1, startRank = white ? 1 : 6;
    const one = FILES[f] + (r + dir + 1);
    if (r + dir >= 0 && r + dir < 8 && !board[one]) {
      out.push(one);
      const two = FILES[f] + (r + 2 * dir + 1);
      if (r === startRank && !board[two]) out.push(two);
    }
    [-1, 1].forEach(df => {
      const x = f + df, y = r + dir;
      if (x < 0 || x > 7 || y < 0 || y > 7) return;
      const s = FILES[x] + (y + 1);
      if (board[s] && isWhite(board[s]) !== white) out.push(s);
    });
  }
  return out;
}

RUNNERS.chess = (lv, body, win) => {
  const board = {}; lv.pieces.forEach(s => { board[s.slice(1)] = s[0]; });
  let sel = null, targets = [], locked = false, hintShown = false, mateT;
  const bd = el('div', 'chess-board');
  const fb = el('p', 'feedback', lv.task);
  const hintBtn = el('button', 'btn ghost small', '💡 Hint');
  const tools = el('div', 'tools'); tools.appendChild(hintBtn);
  body.append(bd, fb, tools);

  const WRONG = [
    'Good try, my Queen — but that is not checkmate. Look again 💭',
    'Close! The black king still has a way out. Try another move ♟',
    'Not yet… think about which piece can deliver the final blow 👑',
    'Mmm, almost! Remember: checkmate means no escape at all ❄️',
  ];

  function render() {
    bd.innerHTML = '';
    for (let r = 8; r >= 1; r--) for (let f = 0; f < 8; f++) {
      const sq = FILES[f] + r, cell = el('button', 'sq ' + ((f + r) % 2 === 1 ? 'dark' : 'light'));
      if (r === 1) cell.dataset.f = FILES[f];
      const p = board[sq];
      if (p) cell.innerHTML = `<span class="pc ${isWhite(p) ? 'w' : 'b'}">${GLYPH[p.toLowerCase()]}</span>`;
      if (sq === sel) cell.classList.add('sel');
      if (targets.includes(sq)) cell.classList.add(p ? 'cap' : 'dot');
      if (hintShown && sq === lv.solution[0] && !locked) cell.classList.add('hint');
      cell.setAttribute('aria-label', sq);
      cell.onclick = () => click(sq);
      bd.appendChild(cell);
    }
  }
  function click(sq) {
    if (locked) return;
    const p = board[sq];
    if (sel && targets.includes(sq)) return attempt(sel, sq);
    if (p && isWhite(p)) { sel = sq; targets = movesFor(board, sq); } else { sel = null; targets = []; }
    render();
  }
  function attempt(from, to) {
    sel = null; targets = [];
    if (from === lv.solution[0] && to === lv.solution[1]) {
      locked = true; board[to] = board[from]; delete board[from]; render();
      bd.classList.add('mate'); fb.innerHTML = '♚ <b>Checkmate!</b> The king has nowhere to go. You are brilliant! 👑';
      mateT = setTimeout(win, 1500);
    } else {
      fb.textContent = pick(WRONG); bd.classList.remove('shake'); void bd.offsetWidth; bd.classList.add('shake'); render();
    }
  }
  hintBtn.onclick = () => { hintShown = true; fb.textContent = '💡 ' + lv.hint; render(); };
  render();
  return () => clearTimeout(mateT);
};

/* ===================== RUNNER: memory ===================== */
RUNNERS.memory = (lv, body, win) => {
  const SYM = ['🎄', '❤️', '♞', '🎁', '⭐', '❄️', '♛', '🔔'];
  const deck = shuffle([...SYM, ...SYM]);
  let first = null, lock = false, moves = 0, matched = 0, t;
  const info = el('div', 'game-info', 'Moves: <b>0</b>');
  const grid = el('div', 'mem-grid');
  body.append(info, grid);
  deck.forEach(sym => {
    const c = el('button', 'mem-card', `<span class="inner"><span class="face front">♥</span><span class="face back">${sym}</span></span>`);
    c.dataset.sym = sym;
    c.onclick = () => {
      if (lock || c.classList.contains('flipped')) return;
      c.classList.add('flipped');
      if (!first) { first = c; return; }
      moves++; info.innerHTML = `Moves: <b>${moves}</b>`;
      if (first.dataset.sym === c.dataset.sym) {
        first.classList.add('matched'); c.classList.add('matched'); first = null; matched++;
        if (matched === SYM.length) t = setTimeout(win, 700);
      } else {
        lock = true; const a = first; first = null;
        t = setTimeout(() => { a.classList.remove('flipped'); c.classList.remove('flipped'); lock = false; }, 850);
      }
    };
    grid.appendChild(c);
  });
  return () => clearTimeout(t);
};

/* ===================== RUNNER: catch hearts ===================== */
RUNNERS.catch = (lv, body, win) => {
  const GOAL = 12, TIME = 30;
  let score, time, over, spawnT, snowT, tickT;
  const hud = el('div', 'game-info');
  const field = el('div', 'catch-field');
  const msg = el('p', 'feedback', 'Tap the falling hearts before they disappear!');
  const retry = el('button', 'btn small', 'Try again 🔁'); retry.hidden = true;
  const tools = el('div', 'tools'); tools.appendChild(retry);
  body.append(hud, field, msg, tools);

  const stop = () => { clearInterval(spawnT); clearInterval(snowT); clearInterval(tickT); };
  const update = () => { hud.innerHTML = `<span>❤️ <b>${score}</b> / ${GOAL}</span><span>⏱ <b>${time}</b>s</span>`; };
  function spawn() {
    if (over) return;
    const h = el('button', 'faller', pick(['❤️', '❤️', '💖', '💝', '❤️', '💗']));
    h.style.left = rand(1, 86) + '%'; h.style.fontSize = rand(30, 48) + 'px'; h.style.animationDuration = rand(3.2, 5) + 's';
    h.onpointerdown = e => {
      e.preventDefault(); if (over || h.dataset.c) return; h.dataset.c = 1;
      score++; update(); h.textContent = '✨'; setTimeout(() => h.remove(), 200);
      if (score >= GOAL) finish(true);
    };
    h.addEventListener('animationend', () => h.remove());
    field.appendChild(h);
  }
  function snow() {
    const s = el('span', 'faller snow', '❄️'); s.style.left = rand(0, 95) + '%'; s.style.fontSize = rand(14, 24) + 'px'; s.style.animationDuration = rand(4, 7) + 's';
    s.addEventListener('animationend', () => s.remove()); field.appendChild(s);
  }
  function finish(ok) {
    over = true; stop();
    if (ok) { msg.innerHTML = '💖 <b>You caught my heart — again!</b> 💖'; setTimeout(win, 800); }
    else { msg.textContent = 'Time’s up! But you already have all my hearts… try once more 💕'; retry.hidden = false; }
  }
  function start() {
    stop(); field.innerHTML = ''; score = 0; time = TIME; over = false; retry.hidden = true;
    msg.textContent = 'Tap the falling hearts before they disappear!'; update();
    spawnT = setInterval(spawn, 520); snowT = setInterval(snow, 700);
    tickT = setInterval(() => { time--; update(); if (time <= 0) finish(false); }, 1000);
  }
  retry.onclick = start; start();
  return stop;
};

/* ===================== RUNNER: love words ===================== */
RUNNERS.words = (lv, body, win) => {
  let idx = 0, answer = [], pool = [], locked = false, t;
  const prog = el('div', 'word-progress'); lv.words.forEach(() => prog.appendChild(el('i')));
  const hint = el('p', 'word-hint'), slots = el('div', 'word-slots'), tiles = el('div', 'word-pool'), fb = el('p', 'feedback');
  const clear = el('button', 'btn ghost small', '↺ Clear'); const tools = el('div', 'tools'); tools.appendChild(clear);
  body.append(prog, hint, slots, tiles, fb, tools);
  const cur = () => lv.words[idx].w;

  function load() {
    locked = false; answer = []; const w = cur(); let s;
    do { s = shuffle(w.split('')); } while (s.join('') === w);
    pool = s.map(ch => ({ ch, used: false }));
    hint.textContent = '💡 ' + lv.words[idx].h; fb.textContent = `Word ${idx + 1} of ${lv.words.length}`;
    [...prog.children].forEach((d, i) => d.classList.toggle('on', i < idx));
    render();
  }
  function render() {
    slots.innerHTML = ''; tiles.innerHTML = '';
    for (let i = 0; i < cur().length; i++) {
      const s = el('button', 'slot' + (answer[i] ? ' filled' : ''), answer[i] ? answer[i].ch : '');
      s.onclick = () => removeAt(i); slots.appendChild(s);
    }
    pool.forEach(l => { const b = el('button', 'letter-tile' + (l.used ? ' used' : ''), l.ch); b.onclick = () => add(l); tiles.appendChild(b); });
  }
  function add(l) {
    if (locked || l.used || answer.length >= cur().length) return;
    l.used = true; answer.push(l); render(); check();
  }
  function removeAt(i) { if (locked || !answer[i]) return; answer[i].used = false; answer.splice(i, 1); render(); }
  function check() {
    if (answer.length < cur().length) return;
    if (answer.map(a => a.ch).join('') === cur()) {
      locked = true; idx++; [...prog.children].forEach((d, i) => d.classList.toggle('on', i < idx));
      burst(innerWidth / 2, innerHeight / 2);
      if (idx >= lv.words.length) { fb.innerHTML = '💖 <b>Every word leads to you!</b> 💖'; t = setTimeout(win, 900); }
      else { fb.innerHTML = '✨ <b>Yes!</b> Next word…'; t = setTimeout(load, 1000); }
    } else {
      locked = true; fb.textContent = 'Not quite… try again, my love 💭';
      slots.classList.remove('shake'); void slots.offsetWidth; slots.classList.add('shake');
      t = setTimeout(() => { answer.forEach(a => { a.used = false; }); answer = []; locked = false; render(); }, 650);
    }
  }
  clear.onclick = () => { if (locked) return; answer.forEach(a => { a.used = false; }); answer = []; render(); };
  const onKey = e => {
    if (locked || !stage.classList.contains('open')) return;
    if (e.key === 'Backspace') { removeAt(answer.length - 1); return; }
    if (/^[a-z]$/i.test(e.key)) { const l = pool.find(p => !p.used && p.ch === e.key.toUpperCase()); if (l) add(l); }
  };
  document.addEventListener('keydown', onKey);
  load();
  return () => { clearTimeout(t); document.removeEventListener('keydown', onKey); };
};

/* ===================== Effects ===================== */
function burst(x = innerWidth / 2, y = innerHeight / 2) {
  const E = ['❤️', '✨', '❄️', '⭐', '💖', '🎄', '♥️', '🎁'];
  for (let i = 0; i < 30; i++) {
    const s = el('span', 'confetti', pick(E)); const a = rand(0, Math.PI * 2), d = rand(90, 300);
    s.style.left = x + 'px'; s.style.top = y + 'px';
    s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 100 + 'px'); s.style.setProperty('--rot', rand(-360, 360) + 'deg');
    document.body.appendChild(s); setTimeout(() => s.remove(), 1600);
  }
}

// Snow
(() => {
  const c = $('#snow'), ctx = c.getContext('2d'); let W, H;
  const small = innerWidth < 700, COUNT = small ? 38 : 60;
  const resize = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
  resize(); addEventListener('resize', resize);
  // heart drawn once into a sprite (drawing text every frame is slow)
  const sprite = document.createElement('canvas'); sprite.width = sprite.height = 36;
  const sctx = sprite.getContext('2d'); sctx.font = '30px serif'; sctx.textAlign = 'center'; sctx.textBaseline = 'middle';
  sctx.fillStyle = 'rgba(255,93,143,.85)'; sctx.fillText('♥', 18, 19);
  const flakes = Array.from({ length: COUNT }, () => {
    const heart = Math.random() < .22;
    return { x: Math.random() * W, y: Math.random() * H, heart, r: heart ? rand(5, 9) : rand(1, 3.2), v: heart ? rand(.5, 1.1) : rand(.4, 1.3), s: rand(0, 6) };
  });
  let running = true;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) loop(); });
  function loop() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath();
    for (const f of flakes) {
      f.y += f.v; f.s += .01; f.x += Math.sin(f.s) * .5;
      if (f.y > H + 12) { f.y = -12; f.x = Math.random() * W; }
      if (f.heart) ctx.drawImage(sprite, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
      else { ctx.moveTo(f.x + f.r, f.y); ctx.arc(f.x, f.y, f.r, 0, 6.283); }
    }
    ctx.fill();
    requestAnimationFrame(loop);
  }
  loop();
})();

// Fireworks
let fwRunning = false;
function fireworks(ms) {
  const c = $('#fw'), ctx = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const end = performance.now() + ms; let parts = [], last = 0;
  if (fwRunning) return; fwRunning = true; c.style.display = 'block';
  const colors = ['#ff4d6d', '#ffd166', '#ffffff', '#ff8fab', '#7ae582', '#e6b84f'];
  function boom() {
    const x = rand(c.width * .15, c.width * .85), y = rand(c.height * .1, c.height * .5), col = pick(colors);
    for (let i = 0; i < 70; i++) { const a = rand(0, 6.283), v = rand(1, 5.5); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: col }); }
  }
  (function loop(t) {
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.globalCompositeOperation = 'lighter';
    if (t < end && t - last > 420) { boom(); last = t; }
    parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .06; p.vx *= .99; p.l -= .014; ctx.globalAlpha = Math.max(p.l, 0); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, 7); ctx.fill(); });
    ctx.globalAlpha = 1; parts = parts.filter(p => p.l > 0);
    if (t < end || parts.length) requestAnimationFrame(loop); else { ctx.clearRect(0, 0, c.width, c.height); c.style.display = 'none'; fwRunning = false; }
  })(performance.now());
}

/* ===================== Random photos on the page ===================== */
function placePhotos() {
  // Hero: floating polaroids in random photos / random tilt
  const slots = [{ t: '7%', l: '3%' }, { t: '9%', r: '3%' }, { t: '37%', l: '1.5%' }, { t: '36%', r: '1.5%' }, { b: '3%', l: '17%' }, { b: '3%', r: '17%' }];
  const hp = $('#heroPhotos');
  slots.forEach(s => {
    const p = makePolaroid(nextPhoto(), pick(CAPTIONS));
    ['t:top', 'l:left', 'r:right', 'b:bottom'].forEach(k => { const [a, b] = k.split(':'); if (s[a]) p.style[b] = s[a]; });
    hp.appendChild(p);
  });
  // Memory wall: more random photos at random sizes and angles
  const wall = $('#wall');
  Array.from({ length: 8 }, nextPhoto).forEach(src => {
    const p = makePolaroid(src, pick(CAPTIONS)); p.style.marginTop = rand(0, 26).toFixed(0) + 'px'; wall.appendChild(p);
  });
}

// Lightbox
const lb = $('#lightbox');
document.addEventListener('click', e => {
  if (e.target.matches('.polaroid img')) { $('img', lb).src = e.target.dataset.full || e.target.src; lb.classList.add('open'); }
});
lb.onclick = () => lb.classList.remove('open');
addEventListener('keydown', e => { if (e.key === 'Escape') { lb.classList.remove('open'); if (stage.classList.contains('open')) closeStage(); } });

$('#resetBtn').onclick = () => { if (confirm('Start the whole game again?')) { done.clear(); save(); $('#finale').hidden = true; renderLevels(); } };

// Countdown to New Year 2027
(() => {
  const box = $('#countdown'), target = new Date(2027, 0, 1, 0, 0, 0);
  const cd = (n, l) => `<div class="cd"><b>${String(n).padStart(2, '0')}</b><small>${l}</small></div>`;
  function tick() {
    const d = target - new Date();
    if (d <= 0) { box.innerHTML = '<span class="cd-done">It’s 2027 — Happy New Year, my love ❤️</span>'; return; }
    const s = Math.floor(d / 1000);
    box.innerHTML = '<div class="cd-label">Until our New Year ❤️</div>' + cd(Math.floor(s / 86400), 'days') + cd(Math.floor(s % 86400 / 3600), 'hours') + cd(Math.floor(s % 3600 / 60), 'min') + cd(s % 60, 'sec');
  }
  tick(); setInterval(tick, 1000);
})();

// Reasons I love you
(() => {
  const grid = $('#reasons');
  REASONS.forEach((txt, i) => {
    const c = el('button', 'reason', `<span class="inner"><span class="face front"><i>❤</i><em>Reason #${i + 1}</em></span><span class="face back">${txt}</span></span>`);
    c.onclick = () => { c.classList.toggle('flipped'); if (c.classList.contains('flipped')) { const r = c.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); } };
    grid.appendChild(c);
  });
})();

// Heart trail under the mouse
(() => {
  let last = 0;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.timeStamp - last < 70) return; last = e.timeStamp;
    const s = el('span', 'trail', pick(['♥', '♥', '❤', '✦']));
    s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.style.fontSize = rand(10, 18) + 'px'; s.style.setProperty('--tx', rand(-24, 24) + 'px');
    document.body.appendChild(s); setTimeout(() => s.remove(), 1100);
  });
})();

// Envelope intro (once per browser session, skipped for preview links)
(() => {
  const intro = $('#intro'); let seen = false;
  try { seen = !!sessionStorage.getItem('hosn-intro'); } catch (e) { /* ignore */ }
  if (seen || [...params].length) { intro.remove(); return; }
  document.body.style.overflow = 'hidden';
  $('#openGift').onclick = () => {
    $('#envelope').classList.add('open'); $('#openGift').style.visibility = 'hidden'; burst();
    try { sessionStorage.setItem('hosn-intro', '1'); } catch (e) { /* ignore */ }
    setTimeout(() => intro.classList.add('gone'), 1900);
    setTimeout(() => { intro.remove(); if (!stage.classList.contains('open') && !msgOv.classList.contains('open')) document.body.style.overflow = ''; }, 2900);
  };
})();

placePhotos();
renderLevels();
// Preview helpers: ?open=2 opens a challenge, ?message=3 shows a message, ?finale shows the finale
if (params.get('open')) openStage(LEVELS[+params.get('open') - 1]);
if (params.get('message')) showMessage(LEVELS[+params.get('message') - 1]);
if (params.has('finale')) showFinale();
})();
