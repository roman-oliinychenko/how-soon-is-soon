# How soon is soon?

A one-minute game for two and one very long dachshund. Six promises ("I'm five minutes away!", "I'll look at it ASAP."). You pull the dog by the nose to the moment when you think each one really happens, and after each answer you see mine. Then you send a link to one person. They answer without seeing yours, see both sets, and send the result back to you.

**[Play it](https://roman-oliinychenko.github.io/how-soon-is-soon/)**

[![How soon is soon?](docs/preview.jpg)](https://roman-oliinychenko.github.io/how-soon-is-soon/)

## How it works

- Plain HTML, CSS and JavaScript. No build step, no libraries, no accounts, no analytics.
- Your answers travel inside the link, after the `#`. Browsers do not send that part to a server. Anyone who has the link can read them.
- If the part after the `#` is edited or cut short, the link is refused, so nobody gets half a result.
- Your answers stay in the browser tab until you close it, so a reload does not lose them. The page also keeps the last link you made in this browser, with the answers and the name inside it, to tell you if you open your own.
- The scales have different units, so a gap is measured as a share of its own scale. "Next Friday" has only two answers, so a different answer there always counts as half.
- The marker is Soon, a dachshund. You pull the nose, and the dog gets as long as the wait. "Next Friday" has only two answers, so there you press a button. The dog and the six sets behind it are functions that return SVG, so there are no image files for them, and the saved picture uses the same drawings.
- If your system asks for less motion, nothing moves by itself.

`docs/dog.js` draws the dog, `docs/scenes.js` draws the sets, `docs/page.js` runs the screen. `docs/game.js` holds the rules and every sentence. `tests/check.js` goes through every pair of different answers:

```bash
cat docs/game.js tests/check.js > /tmp/soon.js && node /tmp/soon.js
```

## Credits

Idea and words by [Roman Oliinychenko](https://github.com/roman-oliinychenko), built with Claude Code. Two pages gave me the idea: [Is My Blue Your Blue?](https://ismy.blue/) by Patrick Mineault and [How likely is 'likely'?](https://probability.kucharski.io/) by Adam Kucharski.

The fonts are Geist and Geist Mono from the [Geist font project](https://github.com/vercel/geist-font), under the [Open Font License](docs/geist-OFL.txt). The code is under the [MIT License](LICENSE).
