// 3D Italian Lessons — Phase 3: animations, built one at a time, then integrated.
const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const $ = (s) => document.querySelector(s);

// 1) Gentle floating + subtle hover tilt on Matteo's moon portrait
export function initPortraitFloat() {
  const el = $("#portrait"); if (!el || reduceMotion()) return;
  let tx = 0, ty = 0, cx = 0, cy = 0;
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 8;
    ty = ((e.clientY - r.top) / r.height - 0.5) * -8;
  });
  el.addEventListener("pointerleave", () => { tx = 0; ty = 0; });
  const start = performance.now();
  (function loop(now) {
    const t = (now - start) / 1000;
    cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
    el.style.transform = "perspective(900px) translateY(" + (Math.sin(t * 1.1) * 6).toFixed(2) + "px) rotateY(" + cx.toFixed(2) + "deg) rotateX(" + cy.toFixed(2) + "deg)";
    requestAnimationFrame(loop);
  })(start);
}

// 2) Parrot idle: breathing/bobbing + natural, irregular eye blinks
export function initParrotIdle() {
  const svg = $("#parrot"); if (!svg) return;
  const body = svg.querySelector(".p-body");
  const blink = () => {
    svg.classList.add("blink");
    setTimeout(() => svg.classList.remove("blink"), 120);
    if (Math.random() < 0.25) setTimeout(() => { svg.classList.add("blink"); setTimeout(() => svg.classList.remove("blink"), 110); }, 260);
    setTimeout(blink, 2200 + Math.random() * 3200);
  };
  setTimeout(blink, 1500);
  if (reduceMotion() || !body) return;
  const start = performance.now();
  (function loop(now) {
    const t = (now - start) / 1000;
    const s = 1 + Math.sin(t * 2.0) * 0.018;
    body.style.transform = "translateY(" + (Math.sin(t * 2.0) * 2.2).toFixed(2) + "px) scale(" + (1 / s).toFixed(4) + "," + s.toFixed(4) + ")";
    requestAnimationFrame(loop);
  })(start);
}

// 3) Talking dots + bubble pulse, synced with natural Italian speech synthesis
export function pickItalianVoice() {
  const synth = window.speechSynthesis; if (!synth) return null;
  const voices = synth.getVoices().filter((v) => /^it([-_]|$)/i.test(v.lang));
  if (!voices.length) return null;
  const prefs = [/natural/i, /enhanced|premium/i, /google/i, /alice/i, /federica/i, /luca/i, /elsa|isabella|diego|giuseppe/i, /microsoft/i, /apple/i];
  const score = (v) => {
    let s = 0;
    prefs.forEach((re, i) => { if (re.test(v.name)) s += (prefs.length - i) * 10; });
    if (/compact|espeak/i.test(v.name)) s -= 100;
    if (/it-IT/i.test(v.lang)) s += 5;
    if (v.localService === false) s += 2;
    return s;
  };
  return voices.sort((a, b) => score(b) - score(a))[0];
}

export function initTalkingDots() {
  const bubble = $("#bubble"), text = $("#bubbleText"), parrot = $("#parrot"), note = $("#voiceNote");
  const synth = window.speechSynthesis;
  let voice = null, fallbackTimer = 0;
  const refresh = () => {
    voice = pickItalianVoice();
    if (note) note.textContent = synth ? (voice ? "Voice: " + voice.name + " (" + voice.lang + ")" : "Voice: your browser's default Italian voice") : "Speech is not supported in this browser — read along with Pino!";
  };
  if (synth) { refresh(); synth.addEventListener?.("voiceschanged", refresh); setTimeout(refresh, 600); } else refresh();

  const setSpeaking = (on) => { bubble?.classList.toggle("is-speaking", on); parrot?.classList.toggle("is-speaking", on); };

  return function speak(phrase, display) {
    if (text) text.textContent = display || phrase;
    clearTimeout(fallbackTimer);
    const est = 900 + phrase.length * 70;
    if (!synth) { setSpeaking(true); fallbackTimer = setTimeout(() => setSpeaking(false), est); return; }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(phrase);
    u.lang = "it-IT"; if (voice) u.voice = voice;
    u.rate = 0.96; u.pitch = 1.0; u.volume = 1;
    u.onstart = () => setSpeaking(true);
    u.onend = u.onerror = () => { clearTimeout(fallbackTimer); setSpeaking(false); };
    setSpeaking(true);
    fallbackTimer = setTimeout(() => setSpeaking(false), est + 4000); // safety net
    synth.speak(u);
  };
}

// 4) Chalkboard: chalk-writing reveal of the lavagna text when it comes into view
export function initChalkboard() {
  const board = $("#chalkboard"); if (!board || reduceMotion()) return;
  board.classList.add("writing");
  const write = () => requestAnimationFrame(() => { board.classList.remove("writing"); board.classList.add("written"); });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { write(); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(board);
  } else write();
}

// 5) Lesson sync: preposition buttons -> 3D scene + parrot speech + talking dots
export const LESSON = {
  su:      { it: "La sfera è sul cubo.",         en: "The sphere is on the cube." },
  in:      { it: "La sfera è nel cubo.",         en: "The sphere is in the cube." },
  sotto:   { it: "La sfera è sotto il cubo.",    en: "The sphere is under the cube." },
  vicino:  { it: "La sfera è vicino al cubo.",   en: "The sphere is near the cube." },
  davanti: { it: "La sfera è davanti al cubo.",  en: "The sphere is in front of the cube." },
  tra:     { it: "La sfera è tra i due cubi.",   en: "The sphere is between the two cubes." },
};

export function initLessonSync(scene, speak) {
  const buttons = [...document.querySelectorAll("#preps [data-prep]")];
  const exIt = $("#exIt"), exEn = $("#exEn");
  let current = "su";
  const select = (prep, say = true) => {
    const l = LESSON[prep]; if (!l) return;
    current = prep;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.prep === prep)));
    if (exIt) exIt.textContent = l.it;
    if (exEn) exEn.textContent = l.en;
    scene?.moveTo?.(prep);
    if (say) speak(l.it);
  };
  buttons.forEach((b) => b.addEventListener("click", () => select(b.dataset.prep)));
  $("#listenBtn")?.addEventListener("click", () => speak(LESSON[current].it));

  document.querySelectorAll("#pills .pill").forEach((p) => p.addEventListener("click", () => {
    document.querySelectorAll("#pills .pill").forEach((x) => x.classList.toggle("active", x === p));
    speak(p.dataset.say, p.dataset.say + (p.dataset.en ? " — " + p.dataset.en : ""));
  }));

  const greetings = ["Ciao! Io sono Pino. Benvenuti a Speak with Matteo!", "Dov'è la sfera? Clicca una preposizione!", "Parliamo italiano insieme!", "Che bella luna, vero?"];
  let g = 0;
  $("#parrotBtn")?.addEventListener("click", () => { speak(greetings[g % greetings.length]); g++; });
  select("su", false);
}

// Integration: everything, in order
export function initAllAnimations(scene) {
  initPortraitFloat();
  initParrotIdle();
  const speak = initTalkingDots();
  initChalkboard();
  initLessonSync(scene, speak);
}
