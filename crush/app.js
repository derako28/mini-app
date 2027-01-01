const ACCOUNT = "lorenzofl0w", AWAY_MS = 7000, COUNT_S = 3;
// The post that visitors open, and that their result quotes: X turns a post link at the end of the text into a quote.
const QUOTED = "https://x.com/lorenzofl0w/status/2139084910392754250";
import { PEOPLE } from "./people.js";
import { isMan } from "./names.js";
const LINES = ["You'd fight over who picks the movie.", "You'd fight over the last slice.", "You'd argue about the thermostat.",
  "You'd never agree on where to eat.", "You'd fight over who takes the window seat.", "You'd both claim the dog likes you more.",
  "You'd argue about who texted first.", "You'd fight over the good blanket."];
const $ = (id) => document.getElementById(id);
const store = (kind) => ({
  get(key) { try { return window[kind].getItem(key); } catch { return null; } },
  set(key, value) { try { window[kind].setItem(key, value); } catch { /* storage is blocked */ } },
});
const kept = store("localStorage"), tab = store("sessionStorage");
const slug = (name) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const STILL = matchMedia("(prefers-reduced-motion: reduce)").matches;
// PEOPLE holds adults only: name, "m" or "f", and where the face is in the photo (centre across, centre down, height).
const NAMES = PEOPLE.map((person) => person[0]);
const N = PEOPLE.length, TAU = Math.PI * 2;
// The wheel is much bigger than the window: 72 places go round it, and everybody passes by in turn.
const SLOTS = 72, STEP = TAU / SLOTS, PERIOD = N * STEP;
const person = (k) => ((k % N) + N) % N;

// Big photos are fetched only for a result; the wheel has its own small ones.
const full = new Map(), small = new Map();
function load(cache, folder, i) {
  let image = cache.get(i);
  if (!image) {
    image = new Image();
    image.src = `${folder}/${slug(NAMES[i])}.jpg`;
    cache.set(i, image);
  }
  return image;
}
// A photo cut around the face, so that every head has about the same size, in one warm tone.
function portrait(g, i, x, y, w, h, share = 0.46) {
  const image = load(full, "photos", i);
  if (!image.complete || !image.naturalWidth) {
    g.fillStyle = "#3a1d08";
    g.fillRect(x, y, w, h);
    return;
  }
  const nw = image.naturalWidth, nh = image.naturalHeight, [, , fx, fy, fh] = PEOPLE[i];
  let sh = Math.min(nh, Math.max((fh * nh) / share, nh * 0.5)), sw = (sh * w) / h;
  if (sw > nw) { sw = nw; sh = (sw * h) / w; }
  const clamp = (v, max) => Math.max(0, Math.min(v, max));
  g.drawImage(image, clamp(fx * nw - sw / 2, nw - sw), clamp(fy * nh - sh * 0.45, nh - sh), sw, sh, x, y, w, h);
  g.save();
  g.globalCompositeOperation = "soft-light";
  g.fillStyle = "#ff9a3c8c"; g.fillRect(x, y, w, h);
  g.restore();
}
function round(g, x, y, w, h, r) {
  g.beginPath();
  g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h);
}
function gold(g, x0, y0, x1, y1) {
  const paint = g.createLinearGradient(x0, y0, x1, y1);
  for (const [at, colour] of [[0, "#fff3c4"], [0.25, "#e8a72e"], [0.5, "#fff0b0"], [0.75, "#b9740f"], [1, "#ffe08a"]]) paint.addColorStop(at, colour);
  return paint;
}
// ---- the wheel ----
const stage = $("stage"), g = stage.getContext("2d");
let W = 0, H = 0, dpr = 1, cw = 0, ch = 0, mid = 0, top = 0, cy = 0;
const cards = new Map();
// A card for the wheel, drawn when first seen; only the latest ones are kept.
function sprite(i) {
  let c = cards.get(i);
  if (c) { cards.delete(i); cards.set(i, c); return c; }
  const image = load(small, "thumbs", i);
  if (!image.complete || !image.naturalWidth) return null;
  c = document.createElement("canvas");
  c.width = cw * dpr; c.height = ch * dpr;
  const s = c.getContext("2d");
  s.scale(dpr, dpr);
  s.drawImage(image, 0, 0, cw, ch);
  s.globalCompositeOperation = "soft-light";
  s.fillStyle = "#ff9a3c8c"; s.fillRect(0, 0, cw, ch);
  s.globalCompositeOperation = "source-over";
  const shade = s.createLinearGradient(0, 0, 0, ch);
  shade.addColorStop(0, "#0007"); shade.addColorStop(0.1, "#0000"); shade.addColorStop(0.86, "#0000"); shade.addColorStop(1, "#0008");
  s.fillStyle = shade; s.fillRect(0, 0, cw, ch);
  cards.set(i, c);
  if (cards.size > 48) cards.delete(cards.keys().next().value);
  return c;
}
// Wood, drawn once: warm boards with a soft straight grain.
const wood = document.createElement("canvas");
wood.width = wood.height = 512;
{
  const w = wood.getContext("2d");
  let seed = 7;
  const chance = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  w.fillStyle = "#7a340c"; w.fillRect(0, 0, 512, 512);
  for (let n = 0; n < 260; n++) {
    const x = chance() * 512, bend = chance() * 3, phase = chance() * 6;
    w.strokeStyle = chance() > 0.45 ? `rgba(40,12,0,${0.1 + chance() * 0.25})` : `rgba(255,150,60,${0.06 + chance() * 0.16})`;
    w.lineWidth = 1 + chance() * 6;
    w.beginPath();
    for (let y = 0; y <= 512; y += 32) w.lineTo(x + Math.sin((y / 512) * Math.PI * 2 + phase) * bend, y);
    w.stroke();
  }
}
const grain = (c) => c.createPattern(wood, "repeat");
// A brass pin standing out of the wheel.
function peg(c, x, y, r) {
  c.lineCap = "round";
  c.strokeStyle = "#0009"; c.lineWidth = r * 1.7;
  c.beginPath(); c.moveTo(x + r * 0.5, y + r * 0.7); c.lineTo(x + r * 1.2, y + r * 2.1); c.stroke();
  const body = c.createLinearGradient(x - r, y, x + r, y);
  body.addColorStop(0, "#3a2002"); body.addColorStop(0.35, "#c88a1e"); body.addColorStop(0.55, "#7a4d07"); body.addColorStop(1, "#2a1601");
  c.strokeStyle = body; c.lineWidth = r * 1.35;
  c.beginPath(); c.moveTo(x, y + r * 1.5); c.lineTo(x, y); c.stroke();
  const head = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r);
  head.addColorStop(0, "#fff6cf"); head.addColorStop(0.28, "#e6ab3a"); head.addColorStop(0.75, "#8a5608"); head.addColorStop(1, "#3a2002");
  c.fillStyle = head; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
}
// All the small photos are fetched a few at a time, so that a spin finds them ready.
let next = 0;
function ahead() {
  if (next >= N) return;
  const image = load(small, "thumbs", next++);
  if (image.complete) ahead();
  else { image.addEventListener("load", ahead, { once: true }); image.addEventListener("error", ahead, { once: true }); }
}
function size() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  stage.width = W * dpr; stage.height = H * dpr;
  // A low window (a phone on its side) gets a smaller wheel, or the form would cover the faces.
  cw = Math.round(Math.max(H < 544 ? 54 : 86, Math.min(W * 0.09, H * 0.13, 170)));
  ch = Math.round(cw * 1.6);
  mid = (cw * 1.06) / STEP;
  top = Math.max(H * 0.36, document.querySelector("header").offsetHeight + cw * 2.4);
  cy = top + ch / 2 + mid;
  cards.clear();
}
addEventListener("resize", size);

let angle = 0, kick = 0, zoom = 0, lights = 0, confetti = [], winner = -1, spinning = false;
const sparks = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + 0.4, p: Math.random() * TAU }));
const under = () => Math.round(-angle / STEP);

function draw() {
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const sky = g.createRadialGradient(W / 2, top, 10, W / 2, top, Math.max(W, H) * 0.8);
  sky.addColorStop(0, "#43240a"); sky.addColorStop(1, "#221002");
  g.fillStyle = sky; g.fillRect(0, 0, W, H);

  g.save();
  g.translate(W / 2, top + ch / 2); g.scale(1 + zoom * 0.18, 1 + zoom * 0.18); g.translate(-W / 2, -(top + ch / 2) + zoom * H * 0.05);
  const inner = mid - ch / 2, edge = mid + ch / 2, band = cw * 0.72, pins = edge + cw * 0.5, out = edge + cw * 0.14 + band + cw * 0.2;
  g.translate(W / 2, cy);
  const ring = (r, width, paint) => { g.strokeStyle = paint; g.lineWidth = width; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); };
  // A raised moulding: a dark edge, the gold body and a line of light.
  const bead = (r, width) => { ring(r, width, "#2b1701"); ring(r, width * 0.68, "#8a5a0c"); ring(r + width * 0.08, width * 0.36, "#bd8a24"); ring(r + width * 0.16, width * 0.1, "#f6d57c"); };
  const seen = Math.asin(Math.min(1, (W / 2 + cw * 1.5) / mid)) + STEP;
  g.save(); g.shadowColor = "#000d"; g.shadowBlur = 40; g.shadowOffsetY = -6;
  g.fillStyle = "#2a0d04"; g.beginPath(); g.arc(0, 0, out, 0, TAU); g.fill(); g.restore();
  // The lacquered outer lip and the band that holds the pins.
  ring(out - cw * 0.11, cw * 0.22, "#3a1206");
  ring(out - cw * 0.07, cw * 0.06, "#6a2a14");
  ring(out - cw * 0.075, 2, "#b0654055");
  ring(edge + cw * 0.14 + band / 2, band, "#280c03");
  bead(edge + cw * 0.14 + band, cw * 0.1);
  bead(edge + cw * 0.19, cw * 0.09);
  ring(edge + cw * 0.07, cw * 0.14, "#150702");
  // The wide planks of the face.
  g.fillStyle = "#5a2607"; g.beginPath(); g.arc(0, 0, inner, 0, TAU); g.fill();
  const pattern = grain(g), reach = Math.max(0, cy - H - 60);
  const each = (reachAngle, paint) => {
    for (let k = Math.ceil((-reachAngle - angle) / STEP); k * STEP + angle <= reachAngle; k++) paint(k, k * STEP + angle);
  };
  each(seen * 1.6, (k, a) => {
    g.save(); g.rotate(a);
    g.beginPath(); g.arc(0, 0, inner, -TAU / 4 - STEP / 2, -TAU / 4 + STEP / 2); g.arc(0, 0, reach, -TAU / 4 + STEP / 2, -TAU / 4 - STEP / 2, true); g.closePath();
    g.fillStyle = pattern; g.fill();
    g.fillStyle = ["#00000000", "#1c080066", "#ff8a2a26", "#1c080033", "#ff7a1a14", "#1c08008c"][((k % 6) + 6) % 6]; g.fill();
    g.restore();
  });
  // The photos with narrow bars of old gold between them.
  each(seen, (k, a) => {
    const card = sprite(person(k));
    g.save(); g.rotate(a); g.translate(0, -mid);
    if (card) g.drawImage(card, -cw / 2 - 1, -ch / 2, cw + 2, ch);
    else { g.fillStyle = "#3a1d08"; g.fillRect(-cw / 2 - 1, -ch / 2, cw + 2, ch); }
    if (winner >= 0 && Math.abs(a) > STEP / 2) { g.fillStyle = `rgba(20,9,2,${zoom * 0.5})`; g.fillRect(-cw / 2 - 1, -ch / 2, cw + 2, ch); }
    g.restore();
    g.save(); g.rotate(a + STEP / 2);
    g.fillStyle = "#1c0b02"; g.fillRect(-cw * 0.045, -edge, cw * 0.09, ch);
    g.fillStyle = "#a9740f"; g.fillRect(-cw * 0.022, -edge - 2, cw * 0.044, ch + 4);
    g.restore();
  });
  ring(inner - cw * 0.04, cw * 0.08, "#150702");
  bead(inner - cw * 0.14, cw * 0.14);
  ring(inner - cw * 0.25, cw * 0.08, "#1c0a02aa");
  each(seen, (k, a) => peg(g, Math.sin(a + STEP / 2) * pins, -Math.cos(a + STEP / 2) * pins, cw * 0.1));
  // The pointer: a red tongue in a gold edge, hung from a big brass pin and knocked aside by the others.
  const p = cw * 0.44, length = cw * 1.4;
  g.translate(0, -(pins + length - cw * 0.05)); g.rotate(kick);
  const tongue = (k) => {
    g.beginPath(); g.moveTo(0, length * k + p * (1 - k) * 0.4);
    g.bezierCurveTo(-p * 0.2 * k, length * 0.72, -p * k, p * 0.75, -p * k, 0);
    g.arc(0, 0, p * k, Math.PI, 0);
    g.bezierCurveTo(p * k, p * 0.75, p * 0.2 * k, length * 0.72, 0, length * k + p * (1 - k) * 0.4);
  };
  g.shadowColor = "#000c"; g.shadowBlur = 18; g.shadowOffsetY = 10;
  tongue(1); g.fillStyle = gold(g, -p, -p, p, length); g.fill();
  g.shadowColor = "transparent";
  tongue(0.94); g.fillStyle = "#6a3c04"; g.fill();
  tongue(0.84);
  const red = g.createLinearGradient(-p, 0, p, 0);
  red.addColorStop(0, "#e0140e"); red.addColorStop(0.45, "#b90503"); red.addColorStop(1, "#7c0202");
  g.fillStyle = red; g.fill();
  g.lineWidth = 2; g.strokeStyle = "#ff8a7a66"; g.stroke();
  peg(g, 0, 0, p * 0.52);
  g.restore();
  const floor = g.createLinearGradient(0, H * 0.6, 0, H);
  floor.addColorStop(0, "#0000"); floor.addColorStop(1, "#0a030099");
  g.fillStyle = floor; g.fillRect(0, H * 0.6, W, H * 0.4);

  for (const c of confetti) {
    c.vy += 0.16; c.x += c.vx; c.y += c.vy; c.vx *= 0.99; c.turn += c.spin;
    g.save(); g.translate(c.x, c.y); g.rotate(c.turn); g.fillStyle = c.colour; g.fillRect(-4, -7, 8, 14 * Math.abs(Math.cos(c.turn))); g.restore();
  }
  confetti = confetti.filter((c) => c.y < H + 30);
}

// ---- sound ----
let audio = null, loud = kept.get("crush-sound") !== "off", ticked = 0;
const wake = () => {
  try { audio ||= new AudioContext(); audio.resume(); } catch { /* no sound here */ }
};
function note(freq, at, length, level, type = "triangle") {
  if (!loud || !audio || audio.state !== "running") return;
  const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + at;
  o.type = type; o.frequency.value = freq;
  v.gain.setValueAtTime(level, t); v.gain.exponentialRampToValueAtTime(0.0001, t + length);
  o.connect(v).connect(audio.destination); o.start(t); o.stop(t + length);
}
$("sound").setAttribute("aria-pressed", loud);
$("sound").addEventListener("click", () => {
  loud = !loud;
  kept.set("crush-sound", loud ? "on" : "off");
  $("sound").setAttribute("aria-pressed", loud);
  wake();
});

// ---- the loop and the spin ----
let run = null, last = 0, at = 0;
function loop(now) {
  const dt = Math.min(50, now - last || 16);
  last = now;
  if (run) run(now);
  else if (!spinning && !STILL) angle += dt * 0.00006;
  lights += dt * (spinning ? 0.014 : 0.004);
  kick *= Math.pow(0.82, dt / 16);
  const here = under();
  if (here !== at) {
    at = here;
    kick = -0.34;
    if (spinning && now - ticked > 45) {
      ticked = now;
      note(1500, 0, 0.04, 0.12, "square");
      navigator.vibrate?.(6);
    }
  }
  draw(now);
  requestAnimationFrame(loop);
}

// The same name and birthday give the same person.
function pick(who) {
  let hash = 2166136261;
  for (const c of `${who.name.toLowerCase()}|${who.month}|${who.day}|${who.year}`) hash = Math.imul(hash ^ c.charCodeAt(0), 16777619) >>> 0;
  const part = (n) => (Math.imul(hash ^ n, 2654435761) >>> 16) % 100;
  // A man's name gets a man; any other name can get anyone.
  const pool = PEOPLE.map((_, i) => i).filter((i) => !isMan(who.name) || PEOPLE[i][1] === "m");
  return { person: pool[hash % pool.length], line: LINES[(hash >>> 8) % LINES.length], match: 82 + part(1) % 18,
    stats: [["Love", 70 + part(2) % 31], ["Friends", 70 + part(3) % 31], ["Business", 60 + part(4) % 40]] };
}

for (let i = 1; i <= 12; i++) $("month").add(new Option(new Date(2000, i - 1).toLocaleString("en-US", { month: "long" }), i));
for (let i = 1; i <= 31; i++) $("day").add(new Option(i, i));
for (let i = 2008; i >= 1930; i--) $("year").add(new Option(i, i));

// ---- the picture of the result ----
let who = null;
// A deep frame of old gold, stepping down to the photo.
function frame(c, i, x, y, w, h) {
  const t = w * 0.085;
  const amber = (x0, y0, x1, y1) => {
    const paint = c.createLinearGradient(x0, y0, x1, y1);
    for (const [at, colour] of [[0, "#ffc65a"], [0.22, "#b86f0a"], [0.5, "#f2a92e"], [0.74, "#754204"], [1, "#d08a1c"]]) paint.addColorStop(at, colour);
    return paint;
  };
  c.save();
  c.shadowColor = "#000e"; c.shadowBlur = t; c.shadowOffsetY = t * 0.4;
  c.fillStyle = "#4a2802"; round(c, x, y, w, h, t * 0.55); c.fill();
  c.restore();
  const steps = [[0.04, amber(x, y, x + w, y + h)], [0.3, "#3f2101"], [0.4, amber(x + w, y + h, x, y)], [0.62, "#5a3303"],
    [0.7, amber(x, y + h, x + w, y)], [0.86, "#2c1600"], [0.92, "#c98a1e"]];
  for (const [at, paint] of steps) {
    const d = t * at;
    c.fillStyle = paint; round(c, x + d, y + d, w - d * 2, h - d * 2, t * 0.45 * (1 - at) + 2); c.fill();
  }
  c.save(); c.beginPath(); c.rect(x + t, y + t, w - t * 2, h - t * 2); c.clip();
  portrait(c, i, x + t, y + t, w - t * 2, h - t * 2, 0.44);
  c.restore();
}
const FONT = '"Bricolage Grotesque", ui-rounded, "Segoe UI", system-ui, sans-serif';

// The picture to save and post: the winner framed on the wheel, between the neighbours, and the verdict under it.
const beside = [-2, -1, 1, 2];
function wheel(c, i) {
  const mid = 1600, w = 232, h = 340, step = (w + 14) / mid;
  c.fillStyle = grain(c); c.fillRect(0, 0, 1080, 1350);
  c.save();
  c.translate(540, 390 + mid);
  const ring = (r, width, paint) => { c.strokeStyle = paint; c.lineWidth = width; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); };
  ring(mid + h / 2 + 125, 150, "#2a0d04");
  ring(mid + h / 2 + 196, 12, "#6a2a14");
  ring(mid + h / 2 + 52, 20, "#8a5a0c"); ring(mid + h / 2 + 54, 6, "#f6d57c");
  ring(mid - h / 2 - 22, 22, "#8a5a0c"); ring(mid - h / 2 - 20, 6, "#f6d57c");
  for (let n = -5; n <= 5; n++) {
    const a = (n + 0.5) * step * 0.72;
    peg(c, Math.sin(a) * (mid + h / 2 + 118), -Math.cos(a) * (mid + h / 2 + 118), 17);
  }
  for (const k of [-3, ...beside, 3]) {
    const image = load(small, "thumbs", person(i + k));
    c.save(); c.rotate(k * step); c.translate(0, -mid);
    c.fillStyle = "#1c0b02"; c.fillRect(-w / 2 - 7, -h / 2 - 7, w + 14, h + 14);
    if (image.complete && image.naturalWidth) c.drawImage(image, -w / 2, -h / 2, w, h);
    c.fillStyle = "#2a10004d"; c.fillRect(-w / 2, -h / 2, w, h);
    c.restore();
  }
  c.restore();
  const dusk = c.createLinearGradient(0, 640, 0, 960);
  dusk.addColorStop(0, "#14070000"); dusk.addColorStop(1, "#140700f2");
  c.fillStyle = dusk; c.fillRect(0, 640, 1080, 710);
}
function card(found) {
  const c = $("card").getContext("2d");
  wheel(c, found.person);
  frame(c, found.person, 245, 135, 590, 745);
  c.textBaseline = "alphabetic"; c.textAlign = "left";
  c.save(); c.shadowColor = "#000"; c.shadowBlur = 12;
  c.fillStyle = "#fff6e6"; c.font = `800 46px ${FONT}`; c.fillText(`@${ACCOUNT}`, 48, 76);
  c.restore();
  c.fillStyle = "#fff6e6"; c.font = `800 230px ${FONT}`; c.fillText(`${found.match}%`, 46, 1080, 580);
  c.textAlign = "right"; c.font = `800 84px ${FONT}`;
  const words = NAMES[found.person].split(" "), rest = words.slice(1).join(" ");
  c.fillText(words[0], 1030, rest ? 990 : 1060, 380);
  if (rest) c.fillText(rest, 1030, 1078, 380);
  c.textAlign = "left";
  found.stats.forEach(([label, value], i) => {
    const x = 50 + i * 340;
    c.fillStyle = "#fff6e6"; c.font = `800 62px ${FONT}`; c.fillText(`${value}%`, x, 1166);
    const after = c.measureText(`${value}%`).width + 10;
    c.font = `500 34px ${FONT}`; c.fillText(label, x + after, 1166, 300 - after);
    c.fillStyle = "#ffffff30"; round(c, x, 1188, 300, 12, 6); c.fill();
    c.fillStyle = gold(c, x, 0, x + 300, 0); round(c, x, 1188, 3 * value, 12, 6); c.fill();
  });
  c.fillStyle = "#fff6e6"; c.font = `800 44px ${FONT}`; c.fillText(found.line, 50, 1262, 980);
  c.textAlign = "center"; c.fillStyle = "#d9ae72"; c.font = `600 32px ${FONT}`;
  c.fillText(location.host.startsWith("localhost") ? "just for fun" : location.host, 540, 1322, 980);
}

// The same result laid out for a wide screen: the portrait in its frame, the rest as text beside it.
function wide(name, found) {
  const c = $("face").getContext("2d");
  c.clearRect(0, 0, 760, 960);
  frame(c, found.person, 20, 10, 720, 900);
  $("whose").textContent = `${name}'s 2027 crush`;
  // The first name on its own line, as big as the column allows.
  $("crush").textContent = NAMES[found.person].replace(" ", "\n");
  $("line").textContent = found.line;
  $("stats").replaceChildren(...found.stats.map(([label, value]) => {
    const item = document.createElement("li"), number = document.createElement("b"), text = document.createElement("span"), bar = document.createElement("i");
    number.textContent = `${value}%`;
    text.textContent = label;
    bar.style.setProperty("--value", `${value}%`);
    item.append(number, text, bar);
    return item;
  }));
  const start = performance.now(), count = (now) => {
    const t = STILL ? 1 : Math.min(1, (now - start) / 1400);
    $("percent").textContent = `${Math.round(found.match * ease(t))}%`;
    if (t < 1) requestAnimationFrame(count);
  };
  requestAnimationFrame(count);
}

const ease = (t) => 1 - (1 - t) ** 4;
function spin() {
  if (spinning || !who) return;
  spinning = true;
  winner = -1;
  document.body.classList.add("spinning");
  document.activeElement?.blur();
  document.body.classList.remove("typing");
  scrollTo(0, 0);
  const found = pick(who), from = angle % PERIOD;
  load(full, "photos", found.person);
  // Six full turns or more, then the chosen card stops under the pointer.
  let to = -found.person * STEP;
  // The next time this person comes round after four turns of the wheel.
  while (to < from + TAU * 4) to += PERIOD;
  const length = STILL ? 1 : 8000, start = performance.now();
  run = (now) => {
    const t = Math.min(1, (now - start) / length), late = Math.max(0, (t - 0.82) / 0.18);
    // A little past the card and back, as a heavy wheel settles.
    angle = from + (to - from) * ease(t) + Math.sin(late * Math.PI) * STEP * 0.32;
    zoom = STILL ? 0 : Math.max(0, (t - 0.6) / 0.4) ** 2;
    if (t < 1) return;
    run = null;
    angle = to;
    winner = found.person;
    [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.11, 0.7, 0.16));
    navigator.vibrate?.([30, 60, 80]);
    if (!STILL) {
      confetti = Array.from({ length: 180 }, () => ({ x: W / 2, y: top + ch / 2, vx: (Math.random() - 0.5) * 17, vy: -Math.random() * 11 - 2,
        turn: Math.random() * TAU, spin: (Math.random() - 0.5) * 0.3, colour: ["#ffd66b", "#e0a53a", "#d3121f", "#fff4dc", "#ff8a5c"][Math.random() * 5 | 0] }));
    }
    setTimeout(async () => {
      await Promise.all([load(full, "photos", found.person), ...beside.map((k) => load(small, "thumbs", person(found.person + k)))]
        .map((image) => image.decode().catch(() => {})));
      card(found);
      wide(who.name, found);
      $("result").hidden = false;
      $("result").scrollTop = 0;
      $("result").dataset.text = `My 2027 celebrity crush is ${NAMES[found.person]} 😳 ${found.match}% match. Who is yours?\n${location.origin}${location.pathname}\n${QUOTED}`;
    }, STILL ? 0 : 1500);
  };
}

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = ["name", "month", "day", "year"].map($);
  for (const field of fields) field.classList.toggle("bad", !field.value.trim());
  if (fields.some((field) => !field.value.trim())) return;
  wake();
  who = Object.fromEntries(fields.map((field) => [field.id, field.value.trim()]));
  tab.set("crush-who", JSON.stringify(who));
  if (kept.get("crush-unlocked") === "yes") spin();
  else $("gate").showModal();
});
// While the form is being filled in on a phone, it stays clear of the keyboard (see the style).
$("form").addEventListener("focusin", (e) => { if (e.target.matches("input")) document.body.classList.add("typing"); });
// A moment's wait: a tap on "Spin" has to land before the form goes back down.
$("form").addEventListener("focusout", () => setTimeout(() => {
  if ($("form").contains(document.activeElement)) return;
  document.body.classList.remove("typing");
  scrollTo(0, 0);
}, 350));
// A flick of the wheel spins it too.
let grabbed = null;
stage.addEventListener("pointerdown", (e) => { grabbed = e.clientX; });
stage.addEventListener("pointerup", (e) => {
  if (grabbed !== null && Math.abs(e.clientX - grabbed) > 50) $("form").requestSubmit();
  grabbed = null;
});
$("again").addEventListener("click", () => {
  $("result").hidden = true;
  document.body.classList.remove("spinning");
  spinning = false;
  winner = -1;
  zoom = 0;
});
const picture = () => new Promise((done) => $("card").toBlob(done, "image/png"));
let ready = null;
async function save() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(await picture());
  a.download = "my-2027-crush.png";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
$("save").addEventListener("click", save);
// The picture goes to the clipboard, so that it can be pasted into the post. This has to start right at the click.
async function copy(png) {
  try {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
    return true;
  } catch { return false; /* this browser does not let a page copy a picture */ }
}
// "Post my result" first shows the picture; the button under it copies it and opens X.
const onPhone = () => matchMedia("(pointer: coarse)").matches;
$("post").addEventListener("click", async () => {
  ready = await picture();
  URL.revokeObjectURL($("preview").src);
  $("preview").src = URL.createObjectURL(ready);
  $("send").href = `https://x.com/intent/post?text=${encodeURIComponent($("result").dataset.text)}`;
  $("paste").textContent = onPhone() ? "In the post, hold your finger and choose Paste to add the picture." : "Press Ctrl+V in the post to add the picture.";
  $("share").showModal();
});
$("send").addEventListener("click", async (e) => {
  const copied = copy(ready);
  // A phone only follows a link that was tapped, not a window opened a moment later: there the link does it by itself.
  if (!onPhone()) e.preventDefault();
  const done = await copied;
  if (!onPhone()) window.open($("send").href, "_blank", "noopener,noreferrer");
  if (done) return;
  $("paste").textContent = "Could not copy. Tap Save picture and attach it to your post.";
  if (!onPhone()) await save();
});
$("keep").addEventListener("click", save);
$("share-close").addEventListener("click", () => $("share").close());

size();
addEventListener("load", () => { for (let i = 0; i < 4; i++) ahead(); });
document.fonts?.ready.then(size);
requestAnimationFrame(loop);

// The way in: a link to a post, then a follow. Only the shape of the link and the time away can be checked.
const POST = new RegExp(`^(https?://)?(www\\.|mobile\\.)?(x|twitter)\\.com/${ACCOUNT}/status/\\d{5,25}([/?#]\\S*)?$`, "i");
$("link").addEventListener("input", () => {
  const text = $("link").value.trim(), right = POST.test(text);
  $("next").disabled = !right;
  $("note").classList.toggle("wrong", !!text && !right);
  $("note").textContent = right ? "Got it. Press Next." : text ? `That is not a link to a post of @${ACCOUNT}.` : "On X tap Share, then Copy link.";
});
// A phone shows no keyboard for the link: it is pasted with the button, or by holding the field.
if (matchMedia("(pointer: coarse)").matches) $("link").inputMode = "none";
// A button for the link, for phones where the field's own "Paste" does not come up.
$("paste-link").addEventListener("click", async () => {
  let text = "";
  try { text = (await navigator.clipboard.readText()).trim(); } catch { /* not allowed, or this browser cannot */ }
  if (!text) {
    $("note").classList.add("wrong");
    $("note").textContent = "Could not read the clipboard. Hold the field and choose Paste.";
    $("link").focus();
    return;
  }
  // Only the link is taken, if other words came with it.
  $("link").value = text.match(/\S*(x|twitter)\.com\/\S+/i)?.[0] ?? text;
  $("link").dispatchEvent(new Event("input"));
});
function second() {
  $("first").hidden = true;
  $("second").hidden = false;
}
$("next").addEventListener("click", second);
$("gate-close").addEventListener("click", () => $("gate").close());

let tappedAt = Number(tab.get("crush-tapped")) || 0, gone = false, counting = false;
$("follow").addEventListener("click", () => {
  tappedAt = Date.now();
  tab.set("crush-tapped", tappedAt);
  $("wait").classList.remove("wrong");
  $("wait").textContent = "Follow on X, then come back here.";
  window.open(`https://x.com/intent/follow?screen_name=${ACCOUNT}`, "_blank", "noopener,noreferrer");
});
function back() {
  if (!gone || !tappedAt || counting) return;
  gone = false;
  if (Date.now() - tappedAt < AWAY_MS) {
    tappedAt = 0;
    tab.set("crush-tapped", 0);
    $("wait").classList.add("wrong");
    $("wait").textContent = "That was quick. Tap Follow again and follow on X before coming back.";
    return;
  }
  counting = true;
  if (!$("gate").open) $("gate").showModal();
  $("follow").hidden = true;
  $("count").hidden = false;
  $("wait").textContent = "";
  let left = COUNT_S;
  const tick = () => {
    if (left) {
      $("count").textContent = left--;
      setTimeout(tick, 1000);
      return;
    }
    kept.set("crush-unlocked", "yes");
    $("gate").close();
    spin();
  };
  tick();
}
addEventListener("blur", () => { gone = true; });
addEventListener("focus", back);
addEventListener("pageshow", back);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) gone = true;
  else back();
});

// The page was loaded anew on the way back from X: the form and step 2 are put back.
if (tappedAt && kept.get("crush-unlocked") !== "yes") {
  try {
    who = JSON.parse(tab.get("crush-who"));
    for (const [id, value] of Object.entries(who)) $(id).value = value;
    second();
    $("gate").showModal();
    gone = true;
    back();
  } catch { who = null; }
}
