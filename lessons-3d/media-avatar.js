// 3D Italian Lessons — Phase 2: lesson video / 3D toggle + Matteo avatar speech & lip-sync state machine.

// Lesson video slot. Set ONE of these to a real, public video from @SpeakItalianWithMatteo.
// (No public video was found on the channel when this page was built, so the placeholder shows.)
export const LESSON_VIDEO = { youtubeId: "", mp4: "" };

export function initVideoPanel({ onShow3D } = {}) {
  const frame = document.getElementById("videoFrame");
  if (frame && LESSON_VIDEO.youtubeId && /^[\w-]{11}$/.test(LESSON_VIDEO.youtubeId)) {
    frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + LESSON_VIDEO.youtubeId + '?rel=0" title="Lezione di italiano con Matteo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    frame.classList.add("has-video");
  } else if (frame && LESSON_VIDEO.mp4) {
    frame.innerHTML = '<video controls preload="metadata" src="' + LESSON_VIDEO.mp4 + '"></video>';
    frame.classList.add("has-video");
  }

  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (tab.id === "tab3d") onShow3D?.();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      select(n); n.focus();
    });
  });
  return { show3D: () => select(document.getElementById("tab3d")) };
}

// Pick the most natural Italian voice the browser offers.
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
    return s;
  };
  return voices.sort((a, b) => score(b) - score(a))[0];
}

// Turn a word into a mouth-shape sequence: vowels open the mouth, consonants half/close it.
export function visemesFor(word) {
  const seq = [];
  for (const ch of word.toLowerCase()) {
    if ("aàá".includes(ch)) seq.push("open");
    else if ("eèéoòóiìíuùú".includes(ch)) seq.push("half");
    else if ("mbp".includes(ch)) seq.push("closed");
    else if (/[a-z]/.test(ch) && seq[seq.length - 1] !== "half") seq.push("half");
  }
  return seq.length ? seq : ["half"];
}

/**
 * Avatar speaker: speechSynthesis + lip-sync state machine.
 * States: idle -> speaking -> (smile) -> idle. Emits mouth shapes "closed" | "half" | "open" | "smile".
 */
export function createAvatarSpeaker() {
  const synth = window.speechSynthesis || null;
  const listeners = { mouth: new Set(), state: new Set(), text: new Set(), voice: new Set() };
  const emit = (k, v) => listeners[k].forEach((f) => f(v));
  let current = 0, voice = null, state = "idle", queue = [], stepTimer = 0, cadenceTimer = 0, safety = 0, lastBoundary = 0;

  const refreshVoice = () => { voice = pickItalianVoice(); emit("voice", { supported: !!synth, voice }); };
  if (synth) { refreshVoice(); synth.addEventListener?.("voiceschanged", refreshVoice); setTimeout(refreshVoice, 700); }
  else setTimeout(refreshVoice, 0);

  const setState = (s) => { if (state !== s) { state = s; emit("state", s); } };
  const step = () => {
    const shape = queue.shift();
    if (shape) { emit("mouth", shape); stepTimer = setTimeout(step, 95 + Math.random() * 35); }
    else { emit("mouth", "closed"); }
  };
  const playWord = (w) => { clearTimeout(stepTimer); queue = visemesFor(w); step(); };

  // Smooth syllable cadence fallback for voices that never fire word boundaries.
  const startCadence = (words) => {
    let i = 0;
    clearInterval(cadenceTimer);
    cadenceTimer = setInterval(() => {
      if (performance.now() - lastBoundary < 450) return; // real boundaries are arriving
      if (i < words.length) playWord(words[i++]); else i = 0;
    }, 360);
  };

  const finish = () => {
    clearInterval(cadenceTimer); clearTimeout(stepTimer); clearTimeout(safety); queue = [];
    emit("mouth", "smile"); setState("idle");
    setTimeout(() => { if (state === "idle") emit("mouth", "smile"); }, 50);
  };

  function speak(text, english = "") {
    stop(true);
    emit("text", { it: text, en: english });
    const words = text.split(/\s+/).filter(Boolean);
    setState("speaking");
    lastBoundary = 0;
    const est = 700 + words.length * 380;
    if (!synth) { startCadence(words); safety = setTimeout(finish, est); return; }
    const id = ++current;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "it-IT"; if (voice) u.voice = voice;
    u.rate = 0.96; u.pitch = 1.0; u.volume = 1;
    u.onstart = () => { setState("speaking"); startCadence(words); };
    u.onboundary = (e) => {
      if (e.name && e.name !== "word") return;
      lastBoundary = performance.now();
      const w = text.slice(e.charIndex).split(/\s+/)[0] || "a";
      playWord(w);
    };
    u.onend = u.onerror = () => { if (id === current) finish(); };
    safety = setTimeout(finish, est + 6000);
    startCadence(words); // in case onstart is late
    synth.speak(u);
  }

  function stop(silent = false) {
    if (synth) synth.cancel();
    clearInterval(cadenceTimer); clearTimeout(stepTimer); clearTimeout(safety); queue = [];
    if (!silent) finish();
  }

  return {
    speak, stop,
    get state() { return state; },
    on(kind, fn) { listeners[kind].add(fn); return () => listeners[kind].delete(fn); },
  };
}
