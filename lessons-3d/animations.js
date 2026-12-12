// 3D Italian Lessons — Phase 3: animations, each built separately, then integrated.
const reduce = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const $ = (q) => document.querySelector(q);
const raf = (fn) => { const t0 = performance.now(); const loop = (now) => { fn((now - t0) / 1000); requestAnimationFrame(loop); }; requestAnimationFrame(loop); };

// 1) Avatar eye blinks (natural, irregular, sometimes double)
export function initAvatarBlink() {
  const av = $("#avatar"); if (!av) return;
  const blink = () => {
    av.classList.add("blink"); setTimeout(() => av.classList.remove("blink"), 120);
    if (Math.random() < 0.2) setTimeout(() => { av.classList.add("blink"); setTimeout(() => av.classList.remove("blink"), 110); }, 250);
    setTimeout(blink, 2400 + Math.random() * 3000);
  };
  setTimeout(blink, 1200);
}

// 2) Shoulder breathing + subtle head nod (stronger while speaking)
export function initAvatarBreathing(speaker) {
  const av = $("#avatar"), head = $("#avHead"), body = $("#avBody");
  if (!av || reduce()) return;
  let talk = 0;
  raf((t) => {
    const speaking = speaker?.state === "speaking";
    talk += ((speaking ? 1 : 0) - talk) * 0.06;
    const breath = Math.sin(t * 1.7);
    if (body) body.style.transform = "translateY(" + (-breath * 2).toFixed(2) + "px) scaleY(" + (1 + breath * 0.008).toFixed(4) + ")";
    if (head) {
      const nod = Math.sin(t * 3.1) * 2.2 * talk + Math.sin(t * 0.7) * 0.8;
      const tilt = Math.sin(t * 1.3) * 1.6 * talk + Math.sin(t * 0.5) * 0.6;
      head.style.transform = "translateY(" + (-breath * 1.2 + nod * 0.5).toFixed(2) + "px) rotate(" + tilt.toFixed(2) + "deg)";
    }
  });
}

// 3) Lip-sync + talking dots + live subtitles
export function initLipSync(speaker) {
  const av = $("#avatar"), bubble = $("#bubble"), sub = $("#subtitle"), subEn = $("#subtitleEn"), note = $("#voiceNote");
  speaker.on("mouth", (m) => av?.setAttribute("data-mouth", m));
  speaker.on("state", (s) => {
    const on = s === "speaking";
    av?.classList.toggle("is-speaking", on);
    bubble?.classList.toggle("is-speaking", on);
  });
  speaker.on("text", ({ it, en }) => { if (sub) sub.textContent = it; if (subEn) subEn.textContent = en || ""; });
  speaker.on("voice", ({ supported, voice }) => {
    if (!note) return;
    note.textContent = !supported ? "La sintesi vocale non è disponibile in questo browser: leggi i sottotitoli!"
      : voice ? "Voce: " + voice.name + " (" + voice.lang + ")" : "Voce: italiana predefinita del browser";
  });
}

// 4) Compact parrot buddy idle motion (bob, blink, flap on click)
export function initParrotBuddy(speaker) {
  const pino = $("#pino"), badge = $("#pinoBadge"); if (!pino) return;
  const blink = () => { pino.classList.add("blink"); setTimeout(() => pino.classList.remove("blink"), 120); setTimeout(blink, 2600 + Math.random() * 3400); };
  setTimeout(blink, 2000);
  badge?.addEventListener("click", () => {
    pino.classList.remove("flap"); void pino.getBoundingClientRect(); pino.classList.add("flap");
    speaker.speak("Ciao! Io sono Pino, il pappagallo di Matteo!", "Hi! I'm Pino, Matteo's parrot!");
  });
  if (reduce()) return;
  const body = pino.querySelector(".p-body");
  raf((t) => { if (body) body.style.transform = "translateY(" + (Math.sin(t * 2.2) * 3).toFixed(2) + "px)"; });
}

// 5) Lesson sync: prepositions -> 3D whiteboard + avatar speech; phrases -> avatar
export const LESSON = {
  su:      { it: "La palla è sul cubo.",         en: "The ball is on the cube." },
  in:      { it: "La palla è nel cubo.",         en: "The ball is in the cube." },
  sotto:   { it: "La palla è sotto il cubo.",    en: "The ball is under the cube." },
  vicino:  { it: "La palla è vicino al cubo.",   en: "The ball is near the cube." },
  davanti: { it: "La palla è davanti al cubo.",  en: "The ball is in front of the cube." },
  tra:     { it: "La palla è tra i due cubi.",   en: "The ball is between the two cubes." },
};
export function initLessonSync(scene, speaker) {
  const btns = [...document.querySelectorAll("#preps [data-prep]")];
  const exIt = $("#exIt"), exEn = $("#exEn");
  const select = (prep, say) => {
    const l = LESSON[prep]; if (!l) return;
    btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.prep === prep)));
    if (exIt) exIt.textContent = l.it; if (exEn) exEn.textContent = l.en;
    scene?.moveTo?.(prep);
    if (say) speaker.speak(l.it, l.en);
  };
  btns.forEach((b) => b.addEventListener("click", () => select(b.dataset.prep, true)));
  document.querySelectorAll("#pills .pill").forEach((p) => p.addEventListener("click", () => {
    document.querySelectorAll("#pills .pill").forEach((x) => x.classList.toggle("active", x === p));
    speaker.speak(p.dataset.say, p.dataset.en);
  }));
  const greet = [["Ciao! Sono Matteo. Benvenuti a Speak Italian with Matteo!", "Hi! I'm Matteo. Welcome to Speak Italian with Matteo!"],
                 ["Parliamo italiano insieme, passo dopo passo.", "Let's speak Italian together, step by step."],
                 ["Scegli una preposizione e guarda la lavagna 3D!", "Pick a preposition and watch the 3D whiteboard!"]];
  let g = 0;
  $("#avatarBtn")?.addEventListener("click", () => { const [it, en] = greet[g++ % greet.length]; speaker.speak(it, en); });
  $("#stopBtn")?.addEventListener("click", () => speaker.stop());
  select("su", false);
}

// Integration
export function initAllAnimations({ scene, speaker }) {
  initAvatarBlink();
  initAvatarBreathing(speaker);
  initLipSync(speaker);
  initParrotBuddy(speaker);
  initLessonSync(scene, speaker);
}
