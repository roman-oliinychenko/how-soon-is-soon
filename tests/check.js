// Run: cat docs/game.js tests/check.js > /tmp/t.js, then run it with node or jsc.
const out = typeof print === 'function' ? print : console.log;
let bad = 0, n = 0;
const is = (ok, what) => { n++; if (!ok) { bad++; out('FAIL ' + what); } };
is(P.length === 6 && ROMAN.every((s, i) => s >= 0 && s <= last(i)), 'Roman fits the scales');
is(ROMAN.map((s, i) => P[i].stops[s]).join('|') === 'in 5 minutes|7 pm|in 9 days|in 10 minutes|in an hour|never', 'Roman');
const all = new Set();
P.forEach((p, i) => { for (let a = 0; a <= last(i); a++) for (let b = 0; b <= last(i); b++) if (a !== b) for (const [x, y] of [['You', 'Anna'], ['Anna', 'Ben']]) {
  const t = line(i, {name: x, s: a}, {name: y, s: b}); all.add(t);
  is(!/undefined|\bYou (is|starts|looks|waits|comes|expects|does)\b|\b(Anna|Ben) (are|start|look|wait|come|expect|do)\b|\.\.|at at/.test(t), t);
  is(t === line(i, {name: y, s: b}, {name: x, s: a}), 'order does not matter: ' + t);
} });
is(biggest(ROMAN, ROMAN) === -1, 'no gap');
is(biggest([0, 0, 0, 0, 0, 0], [6, 8, 1, 6, 6, 7]) === 5, 'ties go to Soon');
is(biggest([0, 0, 0, 0, 0, 0], [0, 4, 1, 0, 0, 0]) === 2, 'tie at half goes to Next Friday');
for (const name of ['', 'Anna', 'Олена', 'José 😀', 'x'.repeat(50), '<img src=x onerror=alert(1)>', 'a\u202eb\nc']) {
  const c = encode([{a: ROMAN, name}]), d = decode(c);
  is(d && d.length === 1 && d[0].name === clean(name) && d[0].a.join() === ROMAN.join(), 'one ' + name);
  is(Array.from(clean(name)).length <= 20, 'short ' + name);
  const two = decode(encode([{a: ROMAN, name}, {a: [1, 2, 0, 3, 4, 5], name: 'Ben'}]));
  is(two && two.length === 2 && two[1].name === 'Ben', 'two ' + name);
  for (let k = 0; k < c.length; k++) { is(decode(c.slice(0, k)) === null, 'cut ' + k); const o = c[k] === '1' ? '2' : '1'; is(decode(c.slice(0, k) + o + c.slice(k + 1)) === null, 'edit ' + k); }
}
is(clean('you') === '' && clean('\u3164') === '' && clean('👩\u200d💻') === '👩\u200d💻', 'odd names');
const forge = s => s + '.' + check(s);
is(decode(forge('1.999999.')) === null, 'steps out of range'); is(decode(forge('1.000000.ff')) === null, 'bad letters'); is(decode('anchor') === null, 'junk');
is(pair('Anna', 'Anna').join() === 'Anna 1,Anna 2' && pair('', '').join() === 'Person 1,Person 2' && pair('Anna', '')[1] === 'Someone', 'names');
P.forEach((p, i) => is(stretch(i, 0).length === 1 && stretch(i, last(i)).length === 9, 'stretch'));
out(`${n - bad} of ${n} checks passed, ${all.size} different sentences`);
if (bad) throw new Error('failed');
