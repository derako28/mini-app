# Your 2027 Unhinged Horoscope

Live: https://whatswaiting.cloud/horoscope

A single static page. Pick a birthday, get one of twelve characters and a full forecast for 2027.

| File | What it is |
| --- | --- |
| `src.html` | The page: markup, styles and script. Edit this one |
| `lines.js` | Characters, quotes, superpowers, traps and dangerous days |
| `forecast.js` | The long forecast: topics, months, matches and luck |
| `index.html` | The built page. Do not edit it by hand |
| `art/` | Original character pictures |
| `img/` | The same pictures with even backgrounds, made by `art.mjs` |

Build the page after any edit:

    python3 build.py

Remake `img/` and `colors.json` after changing `art/` (needs `playwright-core` and its Chromium):

    node art.mjs

The post that visitors must link to comes from `/data/horoscope.json` on the server:

    {"quote": "<post id>", "posts": ["<post id>"]}

Without that file the page opens, but it does not accept any link.
