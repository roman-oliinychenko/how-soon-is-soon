// The rules of the game, with no page in it. Tested by tests/check.js.
const P = [
  {id: 'Five minutes', scene: 'It is 7 pm. You are at the restaurant. Your friend writes:',
   say: ['“I’m five min', 'u', 'tes away!”'], ask: 'When does your friend walk in?',
   stops: ['in 5 minutes', 'in 10 minutes', 'in 15 minutes', 'in 20 minutes', 'in 30 minutes', 'in 45 minutes', 'in an hour']},
  {id: 'End of day', scene: 'Wednesday, 10 am. You need a file. A colleague from your office writes:',
   say: ['“I’ll send it by end of d', 'a', 'y.”'], ask: 'When do you get it?',
   stops: ['3 pm', '4 pm', '5 pm', '6 pm', '7 pm', '8 pm', '10 pm', '11:59 pm', 'Thursday 9 am']},
  {id: 'Next Friday', scene: 'It is Wednesday. A friend writes:',
   say: ['“See you at dinner n', 'e', 'xt Friday!”'], ask: 'When is dinner?', stops: ['in 2 days', 'in 9 days']},
  {id: 'ASAP', scene: 'Tuesday, 11 am. You ask a colleague for help. The answer:',
   say: ['“I’ll look at it AS', 'A', 'P.”'], ask: 'When do you get help?',
   stops: ['in 10 minutes', 'in an hour', 'this afternoon', 'tomorrow', 'in 2 days', 'in a week', 'only if I ask again']},
  {id: 'Later', scene: 'It is 8 pm. The sink is full of dirty dishes. The person you live with says:',
   say: ['“I’ll do it l', 'a', 'ter.”'], ask: 'When does it happen?',
   stops: ['in 10 minutes', 'in an hour', 'before bed', 'tomorrow morning', 'tomorrow evening', 'in 3 days', 'I’ll do it myself']},
  {id: 'Soon', scene: 'You meet an old friend on the street. You talk for a minute. The friend says:',
   say: ['“Let’s have dinner so', 'o', 'n!”'], ask: 'When is this dinner?',
   stops: ['this week', 'next week', 'in 2 weeks', 'in a month', 'in 3 months', 'in 6 months', 'in a year', 'never']},
];
// Roman's own answers, given on 26 December 2026 before he saw anyone else's.
const ROMAN = [0, 4, 1, 0, 1, 7];

const last = i => P[i].stops.length - 1;
// The word grows with the wait: soon, sooon, soooooon.
const stretch = (i, s) => P[i].say[1].repeat(1 + Math.round(8 * (s || 0) / last(i)));

// One sentence about two different answers. a and b are {name, s}; the name "You" changes the verb.
function line(i, a, b) {
  const [e, l] = a.s < b.s ? [a, b] : [b, a];
  const v = (p, you, other) => p.name + ' ' + (p.name === 'You' ? you : other);
  const E = P[i].stops[e.s], L = P[i].stops[l.s], end = l.s === last(i);
  if (i === 0) return `${v(e, 'start', 'starts')} watching the door ${E}. ${v(l, 'start', 'starts')} ${L}. The friend is looking for the keys.`;
  if (i === 1) return `${v(e, 'look', 'looks')} for the file at ${E}. ${v(l, 'wait', 'waits')} until ${end ? '9 am on Thursday' : L}. The colleague has not started.`;
  if (i === 2) return `${v(e, 'are', 'is')} at the table in 2 days. ${v(l, 'come', 'comes')} a week later. The food is cold.`;
  if (i === 3) return `${v(e, 'expect', 'expects')} help ${E}. ${end ? v(l, 'expect', 'expects') + ' to ask again' : v(l, 'expect', 'expects') + ' it ' + L}. The colleague has put it on a list.`;
  if (i === 4) return `${v(e, 'expect', 'expects')} clean dishes ${E}. ${end ? v(l, 'are', 'is') + ' already washing them.' : v(l, 'expect', 'expects') + ' them ' + L + '. The dishes are in no hurry.'}`;
  return `${v(e, 'expect', 'expects')} this dinner ${E}. ${end ? v(l, 'do', 'does') + ' not expect it at all. Nobody tell the friend.' : v(l, 'expect', 'expects') + ' it ' + L + '. Nobody has picked a day.'}`;
}

// Scales have different units, so a gap is a share of its own scale. Next Friday always counts as half.
const gap = (i, a, b) => a === b ? 0 : i === 2 ? .5 : Math.abs(a - b) / last(i);
function biggest(a, b) {
  let best = -1, size = 0;
  for (const i of [5, 4, 2, 1, 0, 3]) if (gap(i, a[i], b[i]) > size) { best = i; size = gap(i, a[i], b[i]); }
  return best;
}

// Names come from strangers: no control or direction marks, 20 characters at most.
// "You" and names made of invisible characters would confuse the result, so they count as no name.
const clean = n => {
  n = Array.from(String(n || '').replace(/(?![\u200c\u200d])[\p{C}\u2028\u2029]/gu, '').replace(/\s+/g, ' ').trim()).slice(0, 20).join('').trim();
  return /^you$/i.test(n) || !/[^\p{DI}\p{Z}\u2800]/u.test(n) ? '' : n;
};

// Links: 1.<answers>.<name>.<check> asks, 1.<answers>.<name>.<answers>.<name>.<check> shows a result.
const pack = s => Array.from(unescape(encodeURIComponent(s)), c => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');
const unpack = h => decodeURIComponent(h.replace(/../g, '%$&'));
function check(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return (h % 1679616).toString(36).padStart(4, '0');
}
function encode(people) {
  const s = '1.' + people.map(p => p.a.join('') + '.' + pack(clean(p.name))).join('.');
  return s + '.' + check(s);
}
function decode(code) {
  const m = /^(1((?:\.\d{6}\.(?:[0-9a-f]{2})*){1,2}))\.([0-9a-z]{4})$/.exec(code);
  if (!m || check(m[1]) !== m[3]) return null;
  const t = m[2].slice(1).split('.'), people = [];
  try {
    for (let k = 0; k < t.length; k += 2) people.push({a: Array.from(t[k], Number), name: clean(unpack(t[k + 1]))});
  } catch (e) { return null; }
  return people.every(p => p.a.every((s, i) => s <= last(i))) ? people : null;
}
// Names for a result between two people.
function pair(a, b) {
  if (!a && !b) return ['Person 1', 'Person 2'];
  if (a === b) return [a + ' 1', b + ' 2'];
  return [a || 'Someone', b || 'Someone'];
}
