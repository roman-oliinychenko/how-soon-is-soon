{
const $ = id => document.getElementById(id);
const PAGE = location.href.split(/[?#]/)[0];
const ASK = '“Soon.” “ASAP.” “I’m five minutes away.” When do you think it really happens? I gave my answers. Now you, then we compare:';
const LIME = '#ebfe00', INK = '#ededea', LINE = '#85847f';
const NOTE_ASK = 'Your answers, and your name if you typed it, are inside the link. Anyone who has the link can see them. This page does not send them to anyone.';
const NOTE_BOTH = 'Both sets of answers are inside this link. Anyone who has it can see them.';
const NOTE_ROMAN = 'Roman made this page. This is his real answer.';
const BACK = 'I answered too. Here are both of us:';
let friend, roman, answers, step, locked, view, code;   // view: play, end, result, broken
let ends = null;                                        // the two people on the end screen

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const store = (kind, key, val) => { try { const s = window[kind]; if (val === undefined) return s.getItem(key); s.setItem(key, val); } catch (e) { return null; } };
const save = () => store('sessionStorage', 'soon:' + code, JSON.stringify({answers, step, locked, view}));
function show(id) { for (const k of ['play', 'end', 'broken']) $(k).hidden = k !== id; $('foot').hidden = id === 'play'; }
function open(focus) {
  // Messengers glue dots, brackets and tracking to the end of a link. The check code still has to match.
  code = location.hash.slice(1).replace(/%2E/gi, '.');
  code = (/^1(?:\.\d{6}\.[0-9a-f]*){1,2}\.[0-9a-z]{4}(?![0-9a-z])/.exec(code) || [code])[0];
  friend = null; roman = !code; answers = Array(6).fill(null); step = 0; locked = false; view = 'play';
  if (code) {
    const people = decode(code);
    if (!people) { view = 'broken'; show('broken'); if (focus) document.querySelector('#broken h1').focus(); return; }
    if (people.length === 2) {
      const [a, b] = pair(people[0].name, people[1].name);
      view = 'result'; finish({name: a, a: people[0].a}, {name: b, a: people[1].a}, focus); return;
    }
    friend = people[0];
  }
  try {
    const old = JSON.parse(store('sessionStorage', 'soon:' + code));
    const fits = (s, i) => Number.isInteger(s) && s >= 0 && s <= last(i);
    if (old && old.answers.length === 6 && Number.isInteger(old.step) && typeof old.locked === 'boolean' && (roman || !old.locked) && old.step >= 0 && old.step < 6 && old.answers.every((s, i) => s === null ? i >= old.step && !(i === old.step && old.locked) && old.view === 'play' : fits(s, i)))
      ({answers, step, locked, view} = old);
  } catch (e) {}
  view === 'end' ? done(focus) : ask(focus);
}

function ask(focus) {
  const q = P[step], n = last(step), two = n === 1;
  show('play');
  $('count').textContent = `${step + 1} of 6`;
  const f = friend && (friend.name || 'Someone');
  $('intro').textContent = !friend ? 'Six promises. When will they really happen?'
    : store('localStorage', 'soon:mine') === code ? 'This is your own link. Send it to one person.'
    : step ? 'Your answers stay with you until you send them back.'
    : `${f} answered these six promises. Now you. Then you see both. Your answers stay with you until you send them back.`;
  $('scene').textContent = $('scene-max').textContent = q.scene; $('ask').textContent = $('ask-max').textContent = q.ask;
  $('play').classList.toggle('link', !roman);
  $('say-plain').textContent = q.say.join('');
  $('say-max').textContent = q.say[0] + stretch(step, n) + q.say[2];
  $('two').hidden = !two; $('picked').hidden = two; $('play').classList.toggle('two', two);
  for (const [k, v] of [['role', two ? null : 'slider'], ['tabindex', two ? null : 0], ['aria-hidden', two || null]]) v === null ? $('scale').removeAttribute(k) : $('scale').setAttribute(k, v);
  $('scale').setAttribute('aria-valuemax', n + 1);
  
  $('two').replaceChildren(...(two ? q.stops.map((t, s) => { const b = el('button', '', t[0].toUpperCase() + t.slice(1)); b.type = 'button'; b.onclick = () => pick(s); return b; }) : []));
  $('back').hidden = roman || !step;
  $('reveal').replaceChildren();
  // room for the longest answer, so nothing moves when it appears
  const long = roman ? q.stops.map((t, s) => s === ROMAN[step] ? '' : glue(line(step, {name: 'You', s}, {name: 'Roman', s: ROMAN[step]}))).sort((x, y) => y.length - x.length)[0] : '';
  $('reveal-max').replaceChildren(...(roman ? [el('p', '', long), ...(step ? [] : [el('small', '', NOTE_ROMAN)])] : []));
  draw(); stage(); labels();
  if (focus) { scrollTo(0, 0); $('say').focus({preventScroll: true}); }
}

function draw() {
  const s = answers[step], q = P[step], set = s !== null;
  $('say-now').replaceChildren(q.say[0], el('em', '', stretch(step, s)), q.say[2]);
  $('picked').textContent = set ? q.stops[s] : 'Pull the dog by the nose';
  $('picked').className = set ? '' : 'empty';
  const sc = $('scale');
  sc.setAttribute('aria-valuenow', set ? s + 1 : 1); sc.setAttribute('aria-valuetext', set ? q.stops[s] : 'No answer yet');
  sc.setAttribute('aria-disabled', locked); if (last(step) > 1) sc.setAttribute('tabindex', locked ? -1 : 0);
  Array.from($('two').children).forEach((b, k) => { b.setAttribute('aria-pressed', k === s); b.disabled = locked; });
  const nx = $('next'); nx.disabled = !set;
  nx.textContent = roman ? (!locked ? 'That’s my answer' : step < 5 ? 'Next' : 'See all six') : step < 5 ? 'Next' : 'Show both';
  $('play').classList.toggle('locked', locked);
  const [e0, e1] = $('ends').children;
  e0.textContent = locked ? 'You: ' + q.stops[s] : q.stops[0]; e1.textContent = locked ? '' : q.stops[last(step)];
  $('his').textContent = locked ? 'Roman: ' + q.stops[ROMAN[step]] : '';
  if (locked) {
    const r = ROMAN[step];
    const out = [el('p', '', s === r ? 'Same as Roman.' : glue(line(step, {name: 'You', s}, {name: 'Roman', s: r})))];
    if (!step) out.push(el('small', '', NOTE_ROMAN));
    $('reveal').replaceChildren(...out);
  }
  labels();
}
function pick(s) { if (locked || s === answers[step]) return; answers[step] = s; save(); draw(); aim(); }

let lockedAt = 0, drag = null;
$('next').onkeydown = e => { if (e.repeat) e.preventDefault(); };
$('next').onclick = () => {
  if (answers[step] === null || (locked && Date.now() - lockedAt < 1000)) return;   // a double tap must not skip Roman's answer
  if (roman && !locked) { locked = true; drag = null; lockedAt = Date.now(); save(); draw(); aim(); const b = $('next').getBoundingClientRect().bottom - innerHeight + 16, top = $('reveal').getBoundingClientRect().top - 12; if (top < 0 || b > 16) scrollBy(0, Math.min(b, top)); return; }
  if (step === 5) { view = 'end'; save(); done(true); return; }
  step++; locked = false; save(); ask(true);
};
$('back').onclick = () => { step--; save(); ask(true); };

const sc = $('scale');
const near = x => Math.max(0, Math.min(last(step), Math.round(finger(x) * last(step))));
sc.onpointerdown = e => {
  if (locked || e.button || !e.isPrimary || last(step) === 1) return;
  const on = e.pointerType === 'mouse';
  drag = {id: e.pointerId, x: e.clientX, y: e.clientY, on};
  try { sc.setPointerCapture(e.pointerId); } catch (_) {}
  if (on) { pick(near(e.clientX)); pull(e.clientX); }
};
sc.onpointermove = e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.on) {   // a finger that goes up or down is scrolling the page, not answering
    const dx = Math.abs(e.clientX - drag.x), dy = Math.abs(e.clientY - drag.y);
    if (dx < 8 || dx <= dy) return;
    drag.on = true;
  }
  pick(near(e.clientX)); pull(e.clientX);
};
sc.onpointerup = e => { if (!drag || e.pointerId !== drag.id) return; pick(near(e.clientX)); drag = null; aim(); };
sc.onpointercancel = e => { if (drag && e.pointerId === drag.id) { drag = null; aim(); } };
sc.onkeydown = e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const s = answers[step], n = last(step);
  const to = {ArrowRight: s === null ? 0 : s + 1, ArrowUp: s === null ? 0 : s + 1, ArrowLeft: s === null ? 0 : s - 1, ArrowDown: s === null ? 0 : s - 1, Home: 0, End: n}[e.key];
  if (to === undefined) return;
  e.preventDefault(); pick(Math.max(0, Math.min(n, to)));
};

function done(focus) { finish({name: 'You', a: answers}, {name: roman ? 'Roman' : friend.name || 'Someone', a: roman ? ROMAN : friend.a}, focus); }
const glue = t => t.replace(/(\d) (?=[a-z])/g, '$1\u00a0');   // keeps "5 pm" on one line
const low = n => n === 'Someone' ? 'someone' : n;
const title = () => `${ends[0].name} and ${low(ends[1].name)}`;
const biggap = () => { const i = biggest(ends[0].a, ends[1].a); return i < 0 ? `No gap at all. “Soon” is safe between ${view === 'result' ? 'these' : 'you'} two.` : line(i, {name: ends[0].name, s: ends[0].a[i]}, {name: ends[1].name, s: ends[1].a[i]}); };

function finish(a, b, focus) {
  ends = [a, b];
  const result = view === 'result', i = biggest(a.a, b.a);
  show('end');
  $('who').textContent = title();
  $('order').textContent = result ? `${a.name} asked, ${low(b.name)} answered.` : ''; $('order').hidden = !result;
  $('biglabel').hidden = i < 0; $('big').textContent = glue(biggap());
  $('why').textContent = 'Now ask each other why.'; $('why').hidden = roman || i < 0;
  $('rows').replaceChildren(...P.map((p, k) => row(p, k, a, b)));
  $('nudge').hidden = !roman; $('form').hidden = result; $('savenote').hidden = !roman;
  const to = friend && friend.name;
  $('copy').textContent = roman ? 'Copy link' : to ? `Copy the result for ${to}` : 'Copy the result';
  $('note').textContent = roman ? NOTE_ASK : NOTE_BOTH;
  $('again').textContent = result ? 'Play it yourself' : 'Ask someone else the same six'; $('again').hidden = roman;
  $('status').textContent = ''; $('manual').hidden = true;
  stage();
  if (focus) { scrollTo(0, 0); $('who').focus({preventScroll: true}); }
}
function row(p, k, a, b) {
  const li = el('li'), says = el('p', 'says'), pic = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  pic.setAttribute('aria-hidden', 'true');
  const tag = (o, w) => { const sp = el('span', w); sp.append(el('i'), el('span', '', `\u2068${o.name}\u2069: ${p.stops[o.a[k]]}`)); return sp; };
  says.append(tag(a, 'a'), tag(b, 'b'));
  li.append(el('h2', '', p.id), pic, says); return li;
}

async function copy(text, ok) {
  $('manual').hidden = true;
  try { await navigator.clipboard.writeText(text); $('status').textContent = ok; }
  catch (e) { $('status').textContent = 'Copy did not work. Select this link and copy it:'; const m = $('manual'); m.value = text; m.hidden = false; m.focus(); m.select(); }
}
const me = () => ({a: answers, name: $('name').value});
function askLink() { $('note').textContent = NOTE_ASK; const c = encode([me()]); store('localStorage', 'soon:mine', c); return copy(`${ASK}\n${PAGE}#${c}`, 'Copied. Now send it to one person.'); }
$('copy').onclick = () => { if (roman) return askLink(); $('note').textContent = NOTE_BOTH; return copy(`${BACK}\n${PAGE}#${encode([friend, me()])}`, 'Copied. Now send it back.'); };
$('name').oninput = () => { $('manual').hidden = true; $('status').textContent = ''; };
$('again').onclick = () => { if (view === 'result') fresh(); else askLink(); };
$('name').onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) $('copy').click(); };
function fresh() { store('sessionStorage', 'soon:', 'null'); if (location.hash) location.hash = ''; else open(true); scrollTo(0, 0); }
$('fresh').onclick = fresh;

let saving = false;
$('save').onclick = async () => { if (saving) return; saving = true; try { await savePicture(); } finally { saving = false; } };
async function savePicture() {
  await Promise.allSettled(['500 40px Geist', '400 40px Geist'].map(f => document.fonts.load(f)));
  // The picture goes to other people, so a typed name replaces "You".
  const shown = ends, nm = clean($('name').value);
  if (view !== 'result' && nm) { const [x, y] = pair(nm, ends[1].name); ends = [{...ends[0], name: x}, {...ends[1], name: y}]; }
  const c = el('canvas'), g = c.getContext('2d'), W = c.width = 1080, H = c.height = 1350, top = 432, h = 142;
  const font = (w, s) => { g.font = `${w} ${s}px Geist, system-ui, sans-serif`; if ('letterSpacing' in g) g.letterSpacing = (w > 400 ? -.035 * s : 0) + 'px'; };
  const wrap = (t, max) => { const out = []; let l = ''; for (const w of t.split(' ')) { if (l && g.measureText(l + ' ' + w).width > max) { out.push(l); l = w; } else l = l ? l + ' ' + w : w; } out.push(l); return out; };
  const fit = (t, w, s, max) => { do font(w, s); while (g.measureText(t).width > max && --s > 14); };
  const label = (name, stop) => { let a = Array.from(name), t; do { t = `\u2068${a.join('')}${a.length < Array.from(name).length ? '…' : ''}\u2069: ${stop}`; fit(t, 400, 23, 312); } while (g.measureText(t).width > 312 && a.pop()); return t; };
  const art = P.map((p, k) => `<g transform="translate(400 ${top + k * h + 14})">${twoDogs(k, 620, 48, 62)}</g>`).join('');
  const url = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${art}</svg>`], {type: 'image/svg+xml'}));
  const im = new Image(); im.src = url;
  g.fillStyle = '#0a0a09'; g.fillRect(0, 0, W, H);
  try { await im.decode(); g.drawImage(im, 0, 0, W, H); } catch (e) {}
  URL.revokeObjectURL(url);
  g.fillStyle = INK; font(500, 32); g.fillText('How soon is soon?', 60, 84);
  g.textAlign = 'right'; fit(title(), 400, 32, 580); g.fillStyle = '#b3b2ad'; g.fillText(title(), W - 60, 84); g.textAlign = 'left';
  let size = 64, rows; do { font(500, size); rows = wrap(biggap(), W - 120); size -= 2; } while ((rows.length > 4 || rows.some(t => g.measureText(t).width > W - 120)) && size > 30);
  size += 2; g.fillStyle = INK; rows.forEach((t, k) => g.fillText(t, 60, 176 + k * size * 1.08));
  P.forEach((p, k) => {
    const y = top + k * h;
    g.fillStyle = '#2b2b29'; g.fillRect(60, y, W - 120, 1.5);
    g.fillStyle = INK; font(500, 34); g.fillText(p.id, 60, y + 50);
    ends.forEach((o, j) => { const t = label(o.name, p.stops[o.a[k]]); g.fillStyle = j ? INK : LIME; g.fillText(t, 60, y + 84 + j * 31); });
  });
  g.fillStyle = '#b3b2ad'; font(400, 23); g.fillText('When will they really happen?  ' + PAGE.replace(/^https?:\/\/|\/$/g, ''), 60, H - 34);
  ends = shown;
  const blob = await new Promise(r => c.toBlob(r, 'image/png')), file = new File([blob], 'how-soon-is-soon.png', {type: 'image/png'});
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({files: [file]})) {
    try { await navigator.share({files: [file]}); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = el('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}

// The stage. Soon the dachshund is the marker: the tail stays at the start of the line, the nose is your answer.
const still = matchMedia('(prefers-reduced-motion:reduce)');
const M = {t: 0, v: 0, goal: 0, hand: null, his: null, since: 0, shock: 0, bones: 0, clock: 0};
let box = null, timer = 0, before = 0, painted = 0;
const n1 = x => Math.round(x * 10) / 10;
// Where the nose is for a wait of t (0 to 1) on a stage w wide.
const nose = (i, t, w, m, u) => { const from = m + u * 1.15, room = w - m - from; return last(i) === 1 ? from + room * (.25 + .7 * t) : from + room * t; };
const gone = (i, s) => i === 5 && s === last(5) ? 1 : 0;   // "never": the dog is a museum piece
const now = () => performance.now() / 1000;

function measure() {
  const svg = view === 'play' ? $('set') : $('hero'), W = svg.parentNode.clientWidth;
  if (!W) return;
  const low = innerHeight < 480, phone = innerWidth < 700 || low || innerHeight > innerWidth, y = phone ? 175 : 270, u = phone ? 60 : 92, m = phone ? 26 : 46, under = phone ? 9 : 12;
  const lane = view !== 'play' || roman ? u + 8 : 0, playing = view === 'play';
  let k = Math.max(.8, Math.min(1.1, W / (phone ? 340 : 1000)));
  if (playing) {   // the drawing takes the height that the words leave free
    const st = $('stage'), words = Math.max(...Array.from(st.children, c => c.offsetHeight));
    svg.style.height = $('lane').style.minHeight = $('set2').style.height = '0';
    const free = st.clientHeight - words - 20 + (lane ? $('lane').offsetHeight - 26 : 0);
    k = Math.max(low ? .6 : phone ? .74 : .54, Math.min(phone ? Math.max(1.15, Math.min(W / 290, 2)) : 1.4, free / (y + under + lane)));
  }
  box = {svg, W, k, w: W / k, y, u, m, under};
  const size = (el, h) => { el.style.height = n1(h * k) + 'px'; el.setAttribute('viewBox', `0 0 ${n1(W / k)} ${h}`); };
  size(svg, y + under + (playing ? 0 : lane + 44));
  if (playing) { size($('set2'), lane || 1); $('lane').style.minHeight = lane ? n1(lane * k + 26) + 'px' : ''; }
}

function stage() {
  measure();
  M.his = null; M.shock = 0; M.v = 0;
  if (view === 'play') { M.goal = goal(); if (still.matches) M.t = M.goal; if (locked) M.his = {x: 0, at: 0}; }
  if (view === 'end' || view === 'result') { M.t = M.goal = 0; dogRows(); const i = heroStep(); M.goal = ends[0].a[i] / last(i); M.his = {x: still.matches ? 0 : 1, at: now()}; if (still.matches) M.t = M.goal; }
  M.bones = view === 'play' ? gone(step, answers[step]) : 0;
  paint(now()); run();
}
const goal = () => answers[step] === null ? (last(step) === 1 ? .1 : still.matches ? 0 : null) : answers[step] / last(step);   // null: the dog shows how it stretches
function aim() {
  M.goal = goal();
  if (locked && !M.his) { M.his = {x: 1, at: now()}; M.shock = now() + .45; }
  if (still.matches) { M.t = M.goal; if (M.his) M.his.x = 0; }
  if (still.matches || document.hidden) paint(now());
  run();
}
const finger = x => { const r = $('set').getBoundingClientRect(), a = nose(step, 0, box.w, box.m, box.u) * box.k, b = nose(step, 1, box.w, box.m, box.u) * box.k; return (x - r.left - a) / (b - a); };
function pull(x) { M.goal = Math.max(0, Math.min(1, finger(x))); if (still.matches) { M.t = M.goal; paint(now()); } }
const heroStep = () => { const i = biggest(ends[0].a, ends[1].a); return i < 0 ? 5 : i; };

let seen = true, nap = 0;
new IntersectionObserver(l => { seen = l[l.length - 1].isIntersecting; run(); }).observe($('hero'));
const asleep = () => still.matches || document.hidden || view === 'broken' || (view !== 'play' && !seen);
function run() { clearTimeout(nap); nap = 0; if (!timer && !asleep()) { before = now(); timer = requestAnimationFrame(tick); } }
function tick() {
  timer = 0;
  if (asleep() || !box) return;
  const t = now(), dt = Math.min(.05, t - before); before = t;
  const goal = M.goal === null ? .16 - .16 * Math.cos(t * 1.7) : M.goal;
  for (let i = 0; i < 4; i++) { M.v += ((goal - M.t) * 210 - M.v * 21) * dt / 4; M.t += M.v * dt / 4; }
  const busy = Math.abs(M.v) > .004 || (M.his && M.his.x > 0) || (M.shock && t - M.shock < 1.6) || M.goal === null;
  if (M.his && M.his.x > 0) M.his.x = Math.max(0, 1 - (t - M.his.at) / .95);
  paint(t);
  if (busy) timer = requestAnimationFrame(tick); else nap = setTimeout(run, 60);
}
const blinkAt = t => { const x = t % 3.7; return x < .16 ? 1 - Math.abs(x / .08 - 1) : 0; };

function paint(t) {
  if (!box || !box.W) return;
  painted = t;
  const {svg, w, y, u, m} = box, playing = view === 'play', i = playing ? step : heroStep(), n = last(i), c = Math.max(0, Math.min(1, M.t));
  const time = still.matches ? 1.2 : t, other = playing ? (locked ? ROMAN[i] : null) : ends[1].a[i];
  const mine = playing ? answers[i] : ends[0].a[i];
  let bones = gone(i, mine) && c > .97 ? 1 : 0;
  if (bones && !M.bones) M.since = t;
  M.bones = bones;
  if (bones && !still.matches && t - M.since < .36 && Math.floor((t - M.since) / .12) === 1) bones = 0;   // one flicker, like an X-ray
  const shock = M.shock && !still.matches ? Math.max(0, Math.min(1, (t - M.shock) * 5, (1.4 - (t - M.shock)) * 3)) : 0;
  const mood = {wag: still.matches ? .3 : Math.sin(t * (c < .3 ? 11 : 2.2)) * (1 - .75 * c), breath: .5 + .5 * Math.sin(t * 1.9), blink: still.matches ? 0 : blinkAt(t)};
  const line = (at, len) => `<path d="M-900 ${at}H${n1(w + 900)}" stroke="${LINE}" stroke-width="1"/>` + Array.from({length: n + 1}, (_, s) => `<path d="M${n1(nose(i, s / n, w, m, u))} ${at}v${len}" stroke="${s === mine && playing ? LIME : LINE}" stroke-width="${s === mine && playing ? 3 : 1.5}"/>`).join('');
  const x = nose(i, M.t, w, m, u);
  const me = {tail: m, nose: Math.max(m + u * .95, x), y, h: u, wait: c, bones, beard: 0, coat: LIME, ...mood, walk: null, look: locked && playing ? -.4 : .7, shock, id: 'me'};
  const cold = other === null || !M.his ? 0 : still.matches ? 1 : Math.max(0, Math.min(1, (t - M.his.at - .95) / .7)), late = c + Math.max(0, other / n - c) * cold * cold * (3 - 2 * cold);
  const sceneT = playing ? c : Math.max(c, M.his && M.his.x ? 0 : other / n);
  svg.innerHTML = SCENES[i]({w, y, u, m, t: i === 2 ? late : sceneT, open: playing && mine === null, n, time, id: 's'}) + line(y, playing ? 7 : 0) + dog(me);
  if (other === null || !M.his) { if (playing) $('set2').replaceChildren(); return; }
  const ot = other / n, len = nose(i, ot, w, m, u) - m, k = 1 - Math.pow(M.his.x, 1.6), tail = m - (1 - k) * (len + m + 20), at = playing ? u + 5 : y + 30 + u;
  const him = `<path d="M-900 ${at}H${n1(w + 900)}" stroke="${LINE}" stroke-width="1"/>` + dog({tail, nose: tail + len, y: at, h: u * .96, wait: M.his.x ? .1 : ot, bones: M.his.x ? 0 : gone(i, other), beard: roman ? 1 : 0, coat: INK, wag: still.matches ? .3 : Math.sin(t * 5) * .6 * (1 - .7 * ot), breath: mood.breath, blink: still.matches ? 0 : blinkAt(t + 1.7), walk: M.his.x ? (tail / (u * .8) % 1 + 1) % 1 : null, look: .4, id: 'him'});
  if (playing) $('set2').innerHTML = him; else {
    svg.insertAdjacentHTML('beforeend', him);
    ends.forEach((o, j) => {   // names come from strangers, so they go in as text, never as markup
      const e = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      for (const [a, v] of [['x', box.w], ['y', (j ? at : y) + 20], ['text-anchor', 'end'], ['font-size', n1(15 / box.k)], ['fill', j ? INK : LIME]]) e.setAttribute(a, v);
      e.textContent = o.name; svg.append(e);
    });
  }
}
// Two dogs, one row each, with a dotted line across the gap.
function twoDogs(k, w, u, lane) {
  const m = u * .45;
  return ends.map((o, j) => {
    const s = o.a[k], x = nose(k, s / last(k), w, m, u), far = nose(k, Math.max(ends[0].a[k], ends[1].a[k]) / last(k), w, m, u), y = lane * (j + 1) - 6;
    return `<path d="M0 ${y}H${n1(w)}" stroke="#4a4944" stroke-width="1"/>` + (far - x > 8 ? `<path d="M${n1(x + 8)} ${n1(y - u * .42)}H${n1(far)}" stroke="${j ? INK : LIME}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" opacity=".7"/>` : '')
      + dog({tail: m, nose: x, y, h: u, wait: s / last(k), bones: gone(k, s), beard: j && roman ? 1 : 0, coat: j ? INK : LIME, wag: .3, blink: 0, breath: .5, walk: null, look: .6, id: `r${k}${j}`});
  }).join('');
}
function dogRows() {
  $('rows').querySelectorAll('svg').forEach((svg, k) => {
    const w = innerWidth > 699 ? svg.clientWidth : svg.parentNode.clientWidth, u = 44, lane = 58;
    svg.setAttribute('viewBox', `0 0 ${w} ${lane * 2}`); svg.style.height = lane * 2 + 'px'; svg.innerHTML = twoDogs(k, w, u, lane);
  });
}
// Labels under the line: the first and last stop, and after "That's my answer" the two noses.
function labels() {
  if (!box) return;
  const [first, end] = $('ends').children, n = last(step);
  for (const [e, s] of [[first, locked ? answers[step] : 0], [end, n], [$('his'), ROMAN[step]]]) {
    const at = nose(step, s / n, box.w, box.m, box.u) * box.k;
    e.style.left = n1(Math.max(0, Math.min(box.W - e.offsetWidth, at - e.offsetWidth / 2))) + 'px';
  }
}
let wide = innerWidth, tall = innerHeight;
addEventListener('resize', () => {
  if (innerWidth === wide && Math.abs(innerHeight - tall) < 120) return;   // a phone hides its address bar
  wide = innerWidth; tall = innerHeight; if (view === 'broken') return;
  measure(); labels(); if (view !== 'play') dogRows(); paint(now());
});
document.addEventListener('visibilitychange', run);
still.addEventListener('change', () => { if (view !== 'broken') stage(); });

document.fonts.ready.then(() => { if (view === 'broken') return; measure(); if (view === 'play') labels(); else dogRows(); paint(now()); });
addEventListener('hashchange', () => { open(true); scrollTo(0, 0); });
open();
}
