/* CAA English B1 — shared unit engine.
   Each unit page defines window.UNIT (its content) and loads this file.
   Site settings live in assets/config.js (window.CAA_CONFIG).
   Section IDs follow the series convention: mainsec-0…4 for steps,
   actsec-list / actsec-read / actsec-writ / actsec-spea for the skills. */
(function () {
  "use strict";
  const U = window.UNIT;
  const C = window.CAA_CONFIG || {};
  if (!U) { document.body.textContent = "Unit data is missing."; return; }

  /* ---------- helpers ---------- */
  function h(tag, props) {
    const e = document.createElement(tag);
    if (props) for (const k in props) {
      const v = props[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k === "text") e.textContent = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (let i = 2; i < arguments.length; i++) add(e, arguments[i]);
    return e;
  }
  function add(e, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(x => add(e, x)); return; }
    e.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const md = s => esc(s).replace(/&lt;br&gt;/g, "<br>").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  const norm = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"')
    .replace(/\s+/g, " ").replace(/\s+([?.!,])/g, "$1").trim().replace(/[.!]+$/, "").trim();
  const strip = s => s.replace(/\*/g, "");

  /* ---------- answer checking ----------
     Students work alone, so answers are compared generously: case and punctuation don't count,
     contractions equal their full forms (I'm = I am; he's = he is / he has; I'd = I would / I had),
     and in rewrite activities a name or noun phrase may be replaced by a pronoun
     (Juan is drinking = He is drinking; I gave the book to Ana = I gave it to her). */
  const PRON_S = "i|you|he|she|it|we|they|that|there|what|who|where|here|how|this";
  function expand(s) {
    s = " " + String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”"]/g, " ") + " ";
    s = s.replace(/\bcan't\b/g, "can not").replace(/\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not")
      .replace(/\bshan't\b/g, "shall not").replace(/\b(\w+)n't\b/g, "$1 not")
      .replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will")
      .replace(/\blet's\b/g, "let us");
    return s.replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  /* all readings of an answer: 's after a pronoun can be is or has, 'd can be would or had */
  function readings(s) {
    let out = [expand(s)];
    const re = new RegExp("\\b(" + PRON_S + ")'(s|d)\\b");
    for (let n = 0; n < 4; n++) {
      if (!out.some(x => re.test(x))) break;
      const next = [];
      out.forEach(x => {
        const m = x.match(re);
        if (!m) { next.push(x); return; }
        (m[2] === "s" ? ["is", "has"] : ["would", "had"]).forEach(w => next.push(x.replace(re, "$1 " + w)));
      });
      out = next;
    }
    return out;
  }
  const DET = /^(the|my|your|his|her|our|their|a|an|this|that|these|those|some|every|each|both|all)$/i;
  const NOT_NP = /^(do|does|did|don't|doesn't|didn't|is|are|was|were|am|has|have|had|can|could|will|would|should|must|may|might|shall|let|let's|please|what|where|when|why|how|who|whose|which|if|because|although|while|so|and|but|or|not|never|there|here|it|he|she|they|we|you|i|him|her|them|us|me|it's|i'm|i'd|i've|i'll|yes|no|ok|first|then|after|before|as|by|in|on|at|to|for|of|with|from|imagine|don't|wouldn't|isn't|aren't|wasn't|weren't|haven't|hasn't|can't|couldn't|won't|shouldn't)$/i;
  const VERBISH = /^(is|are|was|were|am|be|been|being|has|have|had|do|does|did|will|would|can|could|should|must|may|might|not|to|who|which|that)$/i;
  /* versions of an answer with one name / noun phrase (up to 4 words) replaced by a pronoun */
  function pronounSwaps(raw) {
    const toks = String(raw).trim().split(/\s+/);
    const out = [];
    const word = t => t.replace(/[.,!?;:"“”]+$/, "");
    for (let i = 0; i < toks.length; i++) {
      const prev = i ? toks[i - 1] : "";
      const sentStart = i === 0 || /[.!?:]["”]?$/.test(prev);
      const first = word(toks[i]);
      if (!first || NOT_NP.test(first)) continue;
      const proper = /^[A-ZÁÉÍÓÚÑ]/.test(first);
      if (!sentStart && !proper && !DET.test(first)) continue;
      for (let k = 1; k <= 4 && i + k <= toks.length; k++) {
        const span = toks.slice(i, i + k);
        if (span.slice(0, -1).some(t => /[,.!?;:]$/.test(t))) break;
        if (span.slice(1).some(t => VERBISH.test(word(t)))) break;
        const last = span[span.length - 1];
        const tail = (last.match(/[,.!?;:"”]+$/) || [""])[0];
        const poss = /'s$/i.test(word(last));
        const rest = toks.slice(i + k).join(" ");
        const head = toks.slice(0, i).join(" ");
        ["he", "she", "it", "they", "him", "her", "them"].forEach(p => {
          const rep = (sentStart ? p[0].toUpperCase() + p.slice(1) : p) + (poss ? "'s" : "") + tail;
          out.push([head, rep, rest].filter(Boolean).join(" "));
        });
      }
    }
    return out;
  }
  /* true if `got` matches one of the accepted answers. opts.swap: allow noun ↔ pronoun */
  function same(accepted, got, opts) {
    if (!String(got).trim()) return false;
    const swap = opts && opts.swap;
    const mine = new Set();
    [got].concat(swap ? pronounSwaps(got) : []).forEach(x => readings(x).forEach(r => mine.add(r)));
    return accepted.some(a => {
      if (readings(a).some(r => mine.has(r))) return true;
      if (!swap) return false;
      const one = pronounSwaps(a);
      if (one.some(x => readings(x).some(r => mine.has(r)))) return true;
      /* two changes, e.g. "I gave the book to Ana" → "I gave it to her" */
      return one.some(x => pronounSwaps(x).some(y => readings(y).some(r => mine.has(r))));
    });
  }
  /* text for the voices: no symbols read aloud (ugly - pretty, → , / , …, brackets) */
  function spoken(s) {
    return strip(String(s)).replace(/<br>/g, " ")
      .replace(/[\u{1F000}-\u{1FFFF}☀-➿️]/gu, "")
      .replace(/\s+[-–—]\s+|[–—→←↔⇒=]|\s\/\s|\//g, ", ")
      .replace(/…|\.\.\./g, ", ")
      .replace(/\(([^)]*)\)/g, ", $1, ").replace(/[\[\]{}_#]/g, " ")
      .replace(/\bsb\b/g, "someone").replace(/\bsth\b/g, "something")
      .replace(/\s+([,.!?])/g, "$1").replace(/,(\s*,)+/g, ",").replace(/,\s*([.!?])/g, "$1")
      .replace(/^[\s,]+|[\s,]+$/g, "").replace(/\s+/g, " ");
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function shuffleNotSame(arr) {
    if (arr.length < 2) return arr.slice();
    let a; let tries = 0;
    do { a = shuffle(arr); tries++; } while (tries < 10 && a.join("\u0000") === arr.join("\u0000"));
    return a;
  }

  /* ---------- saved progress (this browser only) ---------- */
  const KEY = "b1:" + U.slug;
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
  state.visited = state.visited || {}; state.done = state.done || {}; state.self = state.self || {};
  state.drafts = state.drafts || {}; state.warm = state.warm || [];
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ } }

  /* ---------- read aloud ----------
     Each speaker gets a woman's or a man's voice. Gender comes from U.speakers ({ "Name": "f" | "m" }),
     then from the SPEAKERS list below, then from titles (Mr., Mrs., Aunt…). The best-sounding
     voice of that gender on the device is used (natural / neural / Google voices first). */
  const SPEAKERS = {
    f: ["Sofía", "Valeria", "Jimena", "Valentina", "Dr. Ana", "Aunt Rosa", "Mariana", "Sara", "Host", "Andrea", "Claire", "Lucía",
      "Girl", "Woman", "Mia", "Carla", "Fernanda", "Majo", "Brenda", "Rocío", "Interviewer", "Mónica", "Iris", "Lupita", "Tania",
      "Brisa", "Lin", "Paulina", "Teacher", "Grandma", "Camila", "Daniela", "Agent", "Renata", "Ximena"],
    m: ["Daniel", "Iván", "Luis", "Omar", "Rafa", "Javier", "Pablo", "Kenji", "Marcos", "Leo", "Chef Leo", "Man", "Beto", "Rodrigo",
      "Óscar", "Ale", "Andrés", "Grandpa", "Joel", "Mateo", "Nico", "Alan", "Ernesto", "Kevin", "Dani", "Pedro", "Toño", "Gabriel",
      "Hugo", "Cook", "Dad", "Iker", "Diego", "Emilio", "Paco", "Tomás", "Student"]
  };
  function genderOf(who, i) {
    const own = U.speakers && U.speakers[who];
    if (own) return own;
    if (SPEAKERS.f.indexOf(who) >= 0) return "f";
    if (SPEAKERS.m.indexOf(who) >= 0) return "m";
    if (/^(Mrs|Ms|Miss|Aunt|Grandma|Mom|Mother|Doña)\b/i.test(who)) return "f";
    if (/^(Mr|Uncle|Grandpa|Dad|Father|Don)\b/i.test(who)) return "m";
    return i % 2 ? "m" : "f"; /* A / B and unknown names alternate */
  }
  const NOVELTY = /bad news|bahh|bells|boing|bubbles|cellos|wobble|good news|jester|junior|organ|superstar|trinoids|whisper|zarvox|grandma|grandpa|albert|fred|ralph|kathy/i;
  const FEMALE = /female|samantha|\bava\b|allison|susan|zo[eë]|karen|moira|tessa|serena|victoria|\bflo\b|sandy|shelley|aria|jenny|michelle|emma|sonia|libby|natasha|clara|nicole|joanna|salli|kimberly|\bivy\b|kendra|catherine|nancy|\bjane\b|ashley|amber|\bcora\b|elizabeth|heather|hazel|zira|linda|fiona|veena|tara|isha|martha|emily|olivia|\bruth\b|google us english/i;
  const MALE = /\bmale\b|\balex\b|daniel|\btom\b|aaron|arthur|\bguy\b|davis|andrew|brian|christopher|\beric\b|roger|ryan|thomas|eddy|reed|rocko|david|\bmark\b|george|james|oliver|rishi|\baman\b|\blee\b|gordon|evan|nathan|jason|tony|william|liam|matthew|justin|joey|kevin|steffan|brandon|christopher/i;
  function quality(v) {
    let s = 0;
    if (/natural|neural|online|premium|enhanced|siri/i.test(v.name)) s += 100;
    if (/google/i.test(v.name)) s += 50;
    if (/en[-_]US/i.test(v.lang)) s += 20; else if (/en[-_](GB|CA|AU|IE)/i.test(v.lang)) s += 10;
    return s;
  }
  const TTS = {
    ok: "speechSynthesis" in window,
    voices: { f: [], m: [], any: [] }, rate: 0.95,
    init() {
      if (!this.ok) return;
      const load = () => {
        const en = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang) && !NOVELTY.test(v.name))
          .sort((a, b) => quality(b) - quality(a));
        this.voices = {
          f: en.filter(v => FEMALE.test(v.name)),
          m: en.filter(v => !FEMALE.test(v.name) && MALE.test(v.name)),
          any: en
        };
      };
      load(); speechSynthesis.addEventListener("voiceschanged", load);
    },
    /* k = how many speakers of this gender came before, so two women get two different voices when possible */
    pick(g, k) {
      const own = this.voices[g];
      if (own.length) return { voice: own[k % own.length], pitch: 1 };
      const v = this.voices.any[0] || null; /* no voice of that gender on this device: shift the pitch instead */
      return { voice: v, pitch: g === "m" ? 0.75 : 1.25 };
    },
    play(lines, onEnd) {
      if (!this.ok) return;
      speechSynthesis.cancel();
      const cast = {}, count = { f: 0, m: 0 };
      lines.forEach(l => {
        const w = l.who || "";
        if (cast[w]) return;
        const g = w ? genderOf(w, Object.keys(cast).length) : "f";
        cast[w] = this.pick(g, count[g]++);
      });
      lines.forEach((l, i) => {
        const u = new SpeechSynthesisUtterance(spoken(l.line));
        const c = cast[l.who || ""];
        u.lang = c.voice ? c.voice.lang : "en-US"; u.rate = this.rate; u.pitch = c.pitch;
        if (c.voice) u.voice = c.voice;
        if (i === lines.length - 1 && onEnd) u.onend = onEnd;
        speechSynthesis.speak(u);
      });
    },
    stop() { if (this.ok) speechSynthesis.cancel(); }
  };
  TTS.init();

  function player(lines, audioSrc) {
    if (audioSrc) return h("div", { class: "player" }, h("audio", { controls: true, preload: "none", src: audioSrc }));
    if (!TTS.ok) return h("p", { class: "note" }, "Your browser can't read aloud. Open the transcript below and read it.");
    let slow = false;
    const status = h("span", { class: "note", "aria-live": "polite" });
    const play = h("button", { class: "btn primary", type: "button", onclick() {
      TTS.rate = slow ? 0.75 : 0.95; status.textContent = "Playing…";
      TTS.play(lines, () => { status.textContent = ""; });
    } }, "▶ Play");
    const speed = h("button", { class: "btn", type: "button", "aria-pressed": "false", onclick() {
      slow = !slow; speed.setAttribute("aria-pressed", String(slow)); speed.textContent = slow ? "Speed: slow" : "Speed: normal";
    } }, "Speed: normal");
    const stop = h("button", { class: "btn", type: "button", onclick() { TTS.stop(); status.textContent = ""; } }, "■ Stop");
    return h("div", { class: "stack", style: "gap:6px" }, h("div", { class: "player" }, play, speed, stop, status),
      h("p", { class: "note" }, "Tip: the voices sound most natural in Microsoft Edge or Google Chrome."));
  }
  function dialogue(lines) {
    return h("div", { class: "dialogue" }, lines.map(l => h("div", { class: "line" },
      l.who ? h("span", { class: "who" }, l.who) : h("span"), h("span", { html: md(l.line) }))));
  }

  /* ---------- progress ---------- */
  const STEPS = ["Presentation", "Objectives", "Explanation", "Practice", "Self-assessment"];
  const SKILLS = [
    { key: "listening", id: "actsec-list", name: "Listening" },
    { key: "reading", id: "actsec-read", name: "Reading" },
    { key: "writing", id: "actsec-writ", name: "Writing" },
    { key: "speaking", id: "actsec-spea", name: "Speaking" }
  ];
  const allActs = [];
  SKILLS.forEach(s => ((U.skills[s.key] || {}).activities || []).forEach((a, i) => allActs.push(s.key + "-" + i)));
  let refreshSkillCounts = () => {};
  function markDone(id, score, total) {
    state.done[id] = { score: score, total: total }; save(); updateProgress(); refreshSkillCounts();
  }
  function updateProgress() {
    const totalUnits = STEPS.length + allActs.length + 1;
    let got = STEPS.filter((s, i) => state.visited[i]).length;
    got += allActs.filter(id => state.done[id]).length;
    if (U.selfAssessment.every((x, i) => state.self[i])) got += 1;
    const pct = Math.round(got / totalUnits * 100);
    barFill.style.width = pct + "%"; barText.textContent = pct + "% complete";
    stepBtns.forEach((b, i) => b.classList.toggle("done", !!state.visited[i] && i !== current));
  }

  /* ---------- layout ---------- */
  const barFill = h("span");
  const barText = h("span");
  const top = h("header", { class: "topbar" }, h("div", { class: "wrap" },
    h("a", { class: "back", href: C.homeUrl || "../" }, "← All units"),
    h("span", { class: "unit-name" }, U.title),
    h("span", { class: "lvl" }, U.level),
    h("div", { class: "progress" }, h("div", { class: "bar", role: "presentation" }, barFill), barText)
  ));
  const stepNav = h("nav", { class: "steps", role: "tablist", "aria-label": "Unit steps" });
  const stepBtns = STEPS.map((name, i) => {
    const b = h("button", { class: "step-btn", type: "button", role: "tab", id: "mainbtn-" + i, "aria-controls": "mainsec-" + i, "aria-selected": "false", onclick: () => show(i) },
      h("span", { class: "n" }, i + 1), name);
    stepNav.append(b); return b;
  });
  const main = h("main", { class: "wrap" });
  const panels = STEPS.map((name, i) => h("section", { class: "panel", id: "mainsec-" + i, role: "tabpanel", "aria-labelledby": "mainbtn-" + i, hidden: true }));
  document.body.append(top, h("div", { class: "wrap" }, stepNav), main);
  panels.forEach(p => main.append(p));

  let current = 0;
  function show(i) {
    current = i; TTS.stop();
    panels.forEach((p, j) => { p.hidden = j !== i; stepBtns[j].setAttribute("aria-selected", String(j === i)); });
    state.visited[i] = true; state.step = i; save(); updateProgress();
    stepBtns[i].scrollIntoView({ block: "nearest", inline: "nearest" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function nextBtn(i) {
    if (i >= STEPS.length - 1) return null;
    return h("div", { class: "next-row" }, h("button", { class: "btn primary", type: "button", onclick: () => show(i + 1) }, "Next: " + STEPS[i + 1] + " →"));
  }

  /* ---------- activities ---------- */
  const TYPE_LABEL = { match: "Match", sort: "Sort", gap: "Complete", tiles: "Put in order", rewrite: "Rewrite", tf: "True or false", write: "Write", speak: "Speak", repeat: "Listen and repeat", chat: "Conversation" };
  const DEFAULT_PROMPT = { tiles: "Put the words in the correct order to make a sentence. Use all the words." };
  function activity(a, id, label) {
    const card = h("article", { class: "card activity", id: "act-" + id });
    card.append(h("div", { class: "activity-head" }, h("h3", { html: md(a.title) }), h("span", { class: "tag" }, label + " · " + (TYPE_LABEL[a.type] || ""))));
    const prompt = a.prompt || DEFAULT_PROMPT[a.type];
    if (prompt) card.append(h("p", { class: "muted", html: md(prompt) }));
    const fb = h("div", { class: "feedback", "aria-live": "polite" });
    const ctx = { id: id, fb: fb, result(score, total) {
      fb.className = "feedback " + (score === total ? "ok" : "part");
      fb.textContent = score === total ? "Excellent! " + score + "/" + total + " correct." : score + "/" + total + " correct. Check the red answers and try again.";
      if (id !== "check") markDone(id, score, total);
    } };
    const body = (BUILD[a.type] || (() => h("p", null, "Unknown activity type: " + a.type)))(a, ctx);
    card.append(body, fb);
    return card;
  }
  function controls(onCheck, onReset, extra) {
    return h("div", { class: "row" },
      h("button", { class: "btn primary", type: "button", onclick: onCheck }, "Check answers"),
      h("button", { class: "btn", type: "button", onclick: onReset }, "Try again"), extra || null);
  }

  /* ---------- chatbot helpers ----------
     chatPhraseRe("break a habit") also matches "broke the habit", "breaking habits"…
     "|" separates alternatives; "someone" = any person; "my" = any possessive. */
  const CHAT_IRR = { be: "am|is|are|was|were|been|being|'m|'s|'re", have: "has|had|having|'ve|'d", do: "does|did|done|doing",
    drive: "drives|drove|driven|driving", fall: "falls|fell|fallen|falling", break: "breaks|broke|broken|breaking",
    get: "gets|got|gotten|getting", keep: "keeps|kept|keeping", make: "makes|made|making", go: "goes|went|gone|going",
    take: "takes|took|taken|taking", become: "becomes|became|becoming", feel: "feels|felt|feeling", find: "finds|found|finding",
    wake: "wakes|woke|woken|waking", begin: "begins|began|begun|beginning", run: "runs|ran|running", put: "puts|putting",
    sleep: "sleeps|slept|sleeping", eat: "eats|ate|eaten|eating", bite: "bites|bit|bitten|biting", think: "thinks|thought|thinking",
    buy: "buys|bought|buying", spend: "spends|spent|spending", leave: "leaves|left|leaving", tell: "tells|told|telling", say: "says|said|saying",
    give: "gives|gave|given|giving", come: "comes|came|coming", see: "sees|saw|seen|seeing", know: "knows|knew|known|knowing",
    stop: "stops|stopped|stopping", plan: "plans|planned|planning", kick: "kicks|kicked|kicking" };
  function chatWordRe(w) {
    if (w === "someone" || w === "somebody") return "[a-z']+(?:\\s+[a-z']+)?";
    if (w === "something") return "[a-z']+(?:\\s+[a-z']+){0,2}";
    if (w === "me") return "(?:me|him|her|us|them|you|people|everyone|everybody)";
    if (w === "my" || w === "your") return "(?:my|your|his|her|our|their)";
    if (w === "a" || w === "an" || w === "the") return null;
    const e = w.replace(/[.*+?^${}()[\]\\]/g, "\\$&");
    if (CHAT_IRR[w]) return "(?:" + e + "|" + CHAT_IRR[w] + ")";
    if (/[^aeiou]y$/.test(w)) return e.slice(0, -1) + "(?:y|ies|ied|ying)";
    if (/e$/.test(w)) return e.slice(0, -1) + "(?:e|es|ed|ing)";
    if (/[^aeiou][aeiou][bdgmnprt]$/.test(w)) return e + "(?:s|ed|ing|" + w.slice(-1) + "ed|" + w.slice(-1) + "ing)?";
    return e + "(?:s|es|ed|ing)?";
  }
  function chatPhraseRe(k) {
    return k.toLowerCase().split("|").map(alt => {
      const parts = alt.trim().replace(/[’']/g, "'").replace(/-/g, " ").split(/\s+/);
      let out = "", pendingArticle = false;
      parts.forEach(w => {
        const r = chatWordRe(w);
        if (r === null) { pendingArticle = true; return; }
        out += (out ? "\\s+" : "") + (pendingArticle ? "(?:(?:a|an|the|my|your|his|her|our|their|this|that)\\s+)?" : "") + r;
        pendingArticle = false;
      });
      return "\\b" + out + "\\b";
    }).join("|");
  }
  /* Grammar the chatbot can look for. Questions in chat.js use the ids on the left ("would", "inversion"…).
     Patterns are lenient on purpose: spoken answers come without commas or periods. */
  const CHAT_GRAMMAR = {
    "will": { label: "will for typical behavior", re: /(?:\bwill|'ll)\s+(?:usually\s+|always\s+|often\s+|just\s+|normally\s+|probably\s+|typically\s+|sometimes\s+|never\s+|first\s+)?(?!be\s+\w+ing)[a-z]+|\bwon't\s+[a-z]+/ },
    "would": { label: "would for past habits", re: /\b(?:would|we'd|they'd|i'd|she'd|he'd)\s+(?:usually\s+|always\s+|often\s+|sometimes\s+|never\s+|all\s+|just\s+|also\s+)?(?!like\b|love\b|prefer\b|rather\b|have\b|say\b|be\s+(?:great|nice|good|better))[a-z]+/ },
    "used to": { label: "used to", re: /\b(?:used|use)\s+to\s+[a-z]+/ },
    "always": { label: "always / constantly + -ing", re: /\b(?:am|is|are|was|were|i'm|he's|she's|it's|they're|we're|you're|'m|'s|'re)\s+(?:always|constantly|forever|continually)\s+[a-z]+ing\b/ },
    "keep": { label: "keep + -ing", re: /\b(?:keep|keeps|kept|keeping)\s+(?:on\s+)?[a-z]+ing\b/ },
    "plan": { label: "a plan (going to / will / trying to)", re: /\b(?:going to|gonna|will|i'll|we'll|i'm trying to|trying to|try to|plan to|want to|i'd like to|would like to|i could|i should|i need to)\b/ },
    "because": { label: "giving reasons (because…)", re: /\b(?:because|since|so|that's why|that is why|as a result|the reason|the main reason|reason is|reason why|due to)\b/ },
    "opinion": { label: "giving your opinion", re: /\b(?:i think|i believe|in my opinion|in my view|personally|i feel|i'd say|i would say|for me|to me|i'm convinced|i agree|i disagree|i don't think)\b/ },
    "ing-to": { label: "verb + -ing or to (remember, stop, try…)", re: /\b(?:remember|remembers|remembered|forget|forgot|forgotten|stop|stops|stopped|try|tries|tried|regret|regrets|regretted|mean|meant|go on|went on|goes on)\s+(?:not\s+)?(?:[a-z]+ing\b|to\s+[a-z]+)/ },
    "high time": { label: "it's (high) time + past", re: /\b(?:it's|it is)\s+(?:high\s+|about\s+)?time\b/ },
    "would rather": { label: "would rather", re: /\b(?:would|i'd|we'd|they'd|he'd|she'd)\s+rather\b/ },
    "as if": { label: "as if / as though", re: /\bas\s+(?:if|though)\b/ },
    "seem to": { label: "seem / appear + to", re: /\b(?:seem|seems|seemed|appear|appears|appeared)\s+(?:not\s+)?to\b/ },
    "perfect inf": { label: "to have + participle", re: /\bto\s+have\s+(?:been\s+)?[a-z]+(?:ed|en|t|wn|ne|ng|de|ld|ht|un)\b/ },
    "past perfect cont": { label: "past perfect continuous (had been …-ing)", re: /\b(?:had|i'd|we'd|they'd|he'd|she'd)\s+(?:not\s+|never\s+|just\s+)?been\s+[a-z]+ing\b/ },
    "past perfect": { label: "past perfect (had + participle)", re: /\b(?:had|hadn't|i'd|we'd|they'd|he'd|she'd)\s+(?:not\s+|never\s+|already\s+|just\s+)?(?:been|[a-z]+ed|gone|done|seen|left|taken|made|forgotten|lost|broken|written|known|met|found|told|eaten|got|gotten|bought|heard|thought|come|become|begun|given|spent|won|felt|kept|sold|run|stolen|eaten|flown|grown|fallen|chosen|driven|woken|spoken|worn|hidden|bought|heard|thought|paid|sent|built|caught|taught|brought|slept|stood|understood)\b/ },
    "past continuous": { label: "past continuous (was …-ing)", re: /\b(?:was|were)\s+(?:just\s+|still\s+)?[a-z]+ing\b/ },
    "future in past": { label: "future in the past (was going to / supposed to…)", re: /\b(?:was|were|wasn't|weren't)\s+(?:going to|gonna|about to|supposed to|due to|meant to|planning to)\b|\b(?:i|we|they|he|she|it)\s+(?:thought|knew|hoped|expected)\s+(?:that\s+)?(?:\w+\s+)?would\b/ },
    "about to": { label: "was about to", re: /\b(?:was|were|am|is|are|i'm|'m|'s|'re)\s+(?:just\s+)?about\s+to\b/ },
    "mixed past": { label: "mixed conditional (if I had… I would… now)", re: /\bif\b.*\b(?:had|hadn't|i'd)\b.*\b(?:would|wouldn't|i'd|we'd|could|might)\s+(?!have\b)(?:not\s+)?[a-z]+/ },
    "mixed present": { label: "mixed conditional (if I were… I would have…)", re: /\bif\s+(?:i|we|he|she|they|you|my\s+\w+|people)\s+(?:weren't|were|wasn't|was|didn't|did|spoke|knew|lived|could|had|liked|wanted|cared)\b.*\b(?:would|wouldn't|could|might|i'd|we'd|they'd)\s+(?:not\s+)?have\b/ },
    "conditional": { label: "conditionals (if…, would…)", re: /\bif\b.*\b(?:would|wouldn't|'d|could|might|will|'ll)\b/ },
    "inversion": { label: "inversion (Never have I…)", re: /\bnever\s+(?:before\s+)?(?:have|had|did|do|would|will|was|could)\s+(?:i|we|you|they|he|she|anyone)\b|\b(?:rarely|seldom)\s+(?:do|does|did|have|has|had|is|are|was|will|can)\b|\bnot only\s+(?:was|were|did|do|does|is|are|had|have|could|would)\b|\bno sooner\s+(?:had|did)\b|\b(?:hardly|scarcely|barely)\s+had\b|\blittle\s+(?:did|do|does)\b|\bonly\s+(?:when|after|then|later|now|once|by)\b.*\b(?:did|do|does|was|were|had|have|could|would)\s+(?:i|we|you|they|he|she)\b|\bnot until\b.*\b(?:did|do|was|had|could)\s+(?:i|we|you|they|he|she)\b|\b(?:at no time|under no circumstances|not once)\b/ },
    "participle": { label: "participle clauses (Having…, Walking…)", re: /\bhaving\s+(?:been\s+)?[a-z]+(?:ed|en|t|wn|ne|de|ng|ld|ht|un)?\b|\bnot\s+(?:knowing|wanting|having|being|realizing|realising)\b|^\s*[a-z]+ing\s|\b(?:built|written|born|made|painted|covered|abandoned|known|located|surrounded|founded|published|designed|filled|hidden|left|lost|raised)\s+(?:in|by|with|on|at|for|from)\b/ },
    "condition": { label: "conditions (provided that, as long as…)", re: /\b(?:provided|providing|as long as|so long as|on condition that|unless|only if|on the understanding that)\b/ },
    "reporting": { label: "reporting verbs (told me to, refused to, warned…)", re: /\b(?:told|tell|tells|asked|warned|advised|reminded)\s+(?:me|him|her|us|them|my\s+\w+)\s+(?:not\s+)?to\b|\b(?:accused|insisted|admitted|denied|refused|agreed|offered|threatened|encouraged|urged|persuaded|warned|apologized|apologised|promised|suggested|pointed out|claimed|explained|reminded|advised|congratulated|convinced|begged|blamed|complained|announced|recommended|invited)\b/ },
    "passive": { label: "the passive", re: /\b(?:is|are|was|were|be|been|being|isn't|aren't|wasn't|weren't)\s+(?:not\s+|still\s+|already\s+|often\s+|widely\s+)?(?:[a-z]+ed|built|made|done|seen|known|found|given|taken|written|thought|said|shown|grown|sold|chosen|kept|held|led|paid|told|brought|caught|taught|spent|won|lost|left|hidden|stolen|eaten|driven|run|begun|broken|forgotten)\b/ },
    "passive reporting": { label: "passive reporting (It is believed that…)", re: /\bit\s+(?:is|was|has been|'s)\s+(?:widely\s+|often\s+|generally\s+|now\s+)?(?:said|believed|thought|known|reported|claimed|estimated|expected|understood|assumed|considered|suggested)\b|\b(?:is|are|was|were)\s+(?:widely\s+|often\s+|generally\s+|also\s+)?(?:said|believed|thought|known|reported|claimed|estimated|expected|supposed|considered|rumored|rumoured)\s+to\b/ },
    "future forms": { label: "advanced future forms (about to, due to, set to…)", re: /\b(?:about to|on the point of|on the verge of|due to|set to|bound to|will have|'ll have|will be [a-z]+ing|'ll be [a-z]+ing)\b/ },
    "future perfect cont": { label: "future perfect continuous (will have been …-ing)", re: /\b(?:will|'ll|won't)\s+have\s+been\s+[a-z]+ing\b/ },
    "certainty": { label: "degrees of certainty (bound to, may well…)", re: /\b(?:bound to|certain to|sure to|may well|might well|could well|chances are|(?:a |no |little |very little |good |strong |real )chance|highly unlikely|highly likely|unlikely|likely to|definitely|almost certainly|certainly|probably|there's no way|i doubt)\b/ },
    "cleft": { label: "cleft sentences (What I need is… / It was… that)", re: /\bwhat\s+[a-z' ]{1,50}?\s(?:is|was|are|were)\b|\bit(?:\s+is|\s+was|'s)\s+[a-z' ]{1,50}?\s(?:that|who)\b|\ball\s+(?:you|i|we|they|it)\s+(?:need|have to|do|did|want|takes)\b|\bthe\s+(?:thing|reason|only thing|one thing|person|moment|place)\s+(?:that|why|who|which|i|you|we)\b/ },
    "passive adv": { label: "advanced passives (needs to be done, being tested…)", re: /\b(?:must|should|could|can|will|may|might|would|need to|needs to|has to|have to|ought to)\s+(?:not\s+|also\s+|still\s+)?be\s+(?:[a-z]+ed|[a-z]+en|done|made|found|built|sold|grown|known|seen|taught|given|used|shown|cured|kept|put|paid)\b|\bto\s+be\s+(?:[a-z]+ed|[a-z]+en|done|made|found|built|sold|grown|known|seen|taught|given|used|shown)\b|\bbeing\s+(?:[a-z]+ed|[a-z]+en|done|made|told|given|taught|shown|seen)\b|\b(?:must|should|could|can|will|may|might|would|has|have|had)\s+(?:not\s+)?(?:have\s+)?been\s+(?:[a-z]+ed|[a-z]+en|done|made|found|built|saved|given|taught|shown|seen|used|tested)\b/ },
    "past modal": { label: "past modals (must have, should have…)", re: /\b(?:must|might|may|could|couldn't|can't|should|shouldn't|would|wouldn't|needn't|need not)\s+(?:not\s+)?have\s+[a-z]+/ },
    "needn't": { label: "needn't have / didn't need to", re: /\b(?:needn't|need not)\s+have\b|\b(?:didn't|did not)\s+need\s+to\b/ },
    "relative": { label: "advanced relative clauses (in which, whose…)", re: /\b(?:in|on|at|to|from|for|during|through|with|by|of|about|under|without)\s+(?:which|whom)\b|\bwhom\b|\bwhose\b|\bwhereby\b|\b(?:most|many|some|all|few|none|both|each|several|half)\s+of\s+(?:which|whom)\b|\bwhich\s+(?:means|meant|would mean|is why|was why|made|makes)\b/ },
    "contrast": { label: "contrast linkers (whereas, nevertheless…)", re: /\b(?:whereas|nevertheless|nonetheless|even so|much as|although|even though|despite|in spite of|on the other hand|while|whilst)\b/ },
    "dependent prep": { label: "words + prepositions (accused of, guilty of…)", re: /\b(?:accused|convicted|guilty|innocent|suspected|capable|deprived|aware|afraid|proud|ashamed|tired)\s+of\b|\b(?:charged|provided|faced)\s+with\b|\b(?:sentenced|responsible|blamed|punished|known|famous)\s+(?:to|for)\b|\b(?:rely|relies|relied|depend|depends|depended|focus|insist|insisted)\s+on\b|\bplead(?:ed|s)?\s+(?:guilty|innocent|not guilty)\b|\bsentenc(?:e|es|ed|ing)\s+(?:[a-z]+\s+){0,2}to\b|\b(?:a ban on|the cause of|a reason for|access to|an effect on|an impact on|a solution to)\b/ },
    "short answer": { label: "short answers (I think so, I'd love to…)", re: /\bi\s+(?:think|hope|guess|suppose|expect|believe)\s+(?:so|not)\b|\bi'm\s+afraid\s+(?:so|not)\b|\b(?:probably|certainly|definitely|of course|maybe)\s+not\b|\bi\s+don't\s+think\s+so\b|\bi'd\s+(?:love|like)\s+to\b|\bi\s+(?:have|did|would|will|do|haven't|didn't|wouldn't|won't|don't|can|can't)\s*(?:actually|though|really)?\s*$|\bi\s+(?:have|did|would|will|do|haven't|didn't|wouldn't|won't|don't)\s+(?:actually|though)\b|\bdo so\b/ },
    "quantifier": { label: "quantifiers (each of, hardly any, a great many…)", re: /\b(?:each of|either|neither|both|the whole|a great deal of|a great many|a handful of|hardly any|none of|almost all|all of|most of|every single|the majority of)\b/ },
    "formal linker": { label: "formal linkers (furthermore, consequently…)", re: /\b(?:moreover|furthermore|in addition|what is more|what's more|consequently|as a consequence|thus|hence|owing to|on account of|as a result|therefore|firstly|secondly|in conclusion|otherwise)\b/ },
    "causative": { label: "causatives (have it repaired, get someone to…)", re: /\b(?:have|has|had|having|get|gets|got|getting)\s+(?:my|our|his|her|their|the|a|it|them|some|this|these)\s+(?:[a-z]+\s+){0,2}?(?:[a-z]+ed|done|made|cut|fixed|taken|altered|shortened|sewn|dyed|mended|repaired|cleaned|taken in|let out|washed|ironed)\b|\b(?:got|get|gets|getting)\s+(?:[a-z]+\s+){1,2}to\s+[a-z]+|\b(?:had|have|has)\s+(?:the|my|a|him|her|them|someone|somebody)\s+(?:[a-z]+\s+)?(?:fix|make|repair|take|do|help|sew|clean|check|alter)\b|\bmade\s+(?:me|him|her|them|us)\s+[a-z]+/ },
    "wish past": { label: "wish + past (I wish I could…)", re: /\bwish\s+(?:that\s+)?(?:i|we|you|they|he|she|it|there|people|everyone|my\s+\w+|the\s+\w+)\s+(?:could|were|was|had|didn't|did|knew|lived|weren't|wasn't|lived|spoke|felt|cared|wasn't|[a-z]+ed)\b/ },
    "wish perfect": { label: "wish + past perfect (I wish I had…)", re: /\bwish\s+(?:that\s+)?(?:i|we|you|they|he|she|people|my\s+\w+|the\s+\w+)\s+(?:had|hadn't|'d)\s+/ },
    "wish would": { label: "wish + would (I wish people would…)", re: /\bwish\s+(?:[a-z]+\s+){1,3}(?:would|wouldn't)\b/ },
    "if only": { label: "if only", re: /\bif only\b/ },
    "unreal": { label: "otherwise / but for / in case / what if", re: /\b(?:otherwise|or else|but for|without|in case|supposing|suppose|what if|imagine if)\b/ },
    "both sides": { label: "presenting both sides", re: /\b(?:on the one hand|on the other hand|supporters|opponents|some people|others argue|it is often argued|it's often argued|it could be argued|while some|critics|proponents)\b/ },
    "extreme": { label: "extreme adjectives (absolutely stunning…)", re: /\b(?:absolutely|utterly|completely|totally|really|simply)\s+(?:stunning|brilliant|amazing|fantastic|awful|terrible|outstanding|superb|heartbreaking|hilarious|incredible|unforgettable|gorgeous|wonderful|perfect|magnificent|astonishing|devastating|horrible|ridiculous|spectacular|exhausting|furious|delighted|terrifying|freezing|boiling|starving|enormous|tiny|exhilarating|breathtaking|dreadful|fascinating|gripping|loved|hated|adore|adored)\b/ },
    "collocation adv": { label: "adverb + adjective (deeply moving, highly recommended…)", re: /\b(?:highly\s+recommend(?:ed)?|deeply\s+(?:moving|moved|disappointed|touching|emotional)|bitterly\s+disappointed|painfully\s+(?:slow|boring|obvious)|thought[\s-]provoking|beautifully\s+[a-z]+|brilliantly\s+[a-z]+|incredibly\s+[a-z]+|strikingly\s+[a-z]+|hugely\s+[a-z]+|genuinely\s+[a-z]+|surprisingly\s+[a-z]+)\b/ },
    "emphatic": { label: "emphasis (I do love…, the very…, at all…)", re: /\b(?:i|we|you|they|he|she|it|people)\s+(?:do|does|did)\s+(?:love|like|want|need|study|work|help|enjoy|feel|think|make|have|know|believe|care|try|listen|practice|practise|go|read|exercise|sleep|eat|cook|clean|remember|understand|appreciate)\b|\bthe very\b|\bat all\b|\bwhatsoever\b|\bin the slightest\b|\b(?:myself|himself|herself|ourselves|themselves)\b|\bsuch\s+(?:a|an)\b|\bso\s+[a-z]+\s+that\b/ },
    "ever": { label: "-ever words / no matter", re: /\b(?:whatever|whoever|whichever|however|wherever|whenever|no matter)\b/ },
    "collocation": { label: "collocations with make / do / take / have", re: /\b(?:make|makes|made|making)\s+(?:a\s+|an\s+|real\s+|good\s+|big\s+)?(?:difference|progress|profit|living|money|impression|mistake|decision|effort|sense|it clear|point|choice|choices|friends|use of|deal)\b|\b(?:do|does|did|doing|done)\s+(?:serious\s+|some\s+|a lot of\s+|my\s+|their\s+|your\s+|more\s+|real\s+)?(?:harm|damage|research|good|business|best|homework|favor|favour)\b|\b(?:take|takes|took|taking|taken)\s+(?:advantage of|into account|responsibility|care|risks?|part|action|(?:it\s+|this\s+|that\s+)?seriously|a break)\b|\b(?:have|has|had|having)\s+(?:a|an)\s+(?:[a-z]+\s+)?(?:impact|effect|influence|role)\b/ },
    "verb pattern": { label: "verb patterns (let me…, allow them to…, prevent… from…)", re: /\b(?:let|lets|make|makes|made|help|helps|helped)\s+(?:me|you|them|us|him|her|it|people|companies|apps|others|users|kids|(?:my|our|the|their|your|this|that|these|those|some|all)\s+(?:[a-z]+\s+){0,2}?[a-z]+)\s+(?!to\b|and\b|is\b|are\b)[a-z]+|\b(?:allow|allows|allowed|want|wants|wanted|require|requires|ask|asks|asked|persuade|encourage|force|forces|tell|told|expect|enable|enables)\s+(?:[a-z]+\s+){1,2}to\s+[a-z]+|\bprevent(?:s|ed|ing)?\s+(?:[a-z]+\s+){1,3}from\b|\b(?:can't stand|cannot stand|don't mind|hate|imagine|noticed?|saw|see)\s+(?:[a-z]+\s+){1,2}[a-z]+ing\b/ },
    "discourse": { label: "discourse markers (to be honest, actually…)", re: /\b(?:to be honest|actually|admittedly|mind you|by the way|apparently|anyway|frankly|speaking of which|as i was saying|that reminds me|honestly|to be fair|in fact|having said that|believe it or not)\b/ },
    "change": { label: "verbs and nouns of change (rose sharply…)", re: /\b(?:rose|rise|rises|risen|rising|increased?|increasing|fell|fall|falls|fallen|falling|dropped|drop|declined?|decreased?|peaked|peak|level(?:l)?ed off|leveling off|fluctuated|fluctuates|doubled|halved|soared|plummeted|went up|gone up|went down|gone down|grew|growth|hit a low|stabilized|stabilised)\b/ },
    "change adverb": { label: "adverbs of change (dramatically, steadily…)", re: /\b(?:dramatic(?:ally)?|sharp(?:ly)?|steady|steadily|gradual(?:ly)?|slight(?:ly)?|significant(?:ly)?|considerabl[ey]|rapid(?:ly)?|steep(?:ly)?|moderate(?:ly)?|sudden(?:ly)?)\b/ },
    "number": { label: "numbers and percentages", re: /\d|\b(?:percent|per cent|half|a third|a quarter|thousand|million|hundred|twice|double)\b/ },
    "partitive": { label: "partitives (a piece of advice, a bit of…)", re: /\b(?:piece|pieces|bit|bits|item|items|word|great deal|lot|amount)\s+of\s+(?:advice|information|research|news|equipment|time|furniture|evidence|help|work|knowledge|progress|data|luggage)\b/ },
    "concede": { label: "conceding (Granted…, I accept that…)", re: /\b(?:i accept that|granted|it's true that|it is true that|admittedly|i agree that|that's a valid point|that's a fair point|fair enough|i admit|i'll admit|of course)\b/ },
    "counter": { label: "counter-arguing (That may be so, but…)", re: /\b(?:that may be so|that might be true|even if|but|however|nevertheless|on the other hand|that doesn't necessarily mean|that does not necessarily mean|yet)\b/ },
    "challenge": { label: "challenging (Where's the evidence?)", re: /\b(?:where's the evidence|where is the evidence|what evidence|that doesn't necessarily mean|that does not necessarily mean|sweeping generali[sz]ation|is that really true|how do we know|how do you know|that's not always true|not necessarily)\b/ },
    "hedge": { label: "softening language (I'd say, a bit, perhaps…)", re: /\b(?:might|could|perhaps|maybe|possibly|it seems|i'd say|i would say|to some extent|sort of|kind of|a bit|slightly|not very|not particularly|a little|i'm not sure|it might be worth|tend to|arguably)\b/ },
    "negative question": { label: "negative questions (Didn't you…?)", re: /\b(?:didn't|don't|doesn't|isn't|aren't|wasn't|weren't|haven't|hasn't|won't|wouldn't|can't|couldn't|shouldn't)\s+(?:you|we|it|they|he|she|that|this|there)\b/ },
    "echo": { label: "echo questions (You did? Are you?)", re: /\b(?:you|she|he|they|it|we)\s+(?:did|do|are|have|were|was|is|can|will|haven't|didn't|aren't|don't)(?:\s*\?|\s+(?:really|wow|oh|that's|how|what|no way|seriously)\b|\s*$)|\b(?:did|are|have|were|was|is|do|can|will)\s+(?:you|they|she|he|it)\s*(?:\?|$|really\b)/ },
    "tag": { label: "special tags (…, shall we? / …, will you?)", re: /\b(?:shall we|will you|would you|could you|won't you|can you|can't you)\s*\??\s*$|\b(?:let's|let us)\b.*\bshall we\b/ },
    "rhetorical": { label: "rhetorical questions", re: /\?|\b(?:why|what|how|who|is it|was it|do we|can we|should we|are we|isn't it|don't we|wasn't it|did we)\b/ },
    "call to action": { label: "a call to action", re: /\b(?:i ask you|join us|join me|let's|let us|i invite you|i urge you|together we|don't wait|start today|help us|we must|we need to|i call on|we call on|please)\b/ },
    "antithesis": { label: "contrast (This is not…; it is…)", re: /\b(?:is|was|are|were|it's|that's|this's)\s+not\s+(?:just\s+|only\s+|about\s+)?[a-z' ]{1,40}?\b(?:but|it is|it's|it was|we are|we're|they are|this is)\b|\bnot\s+[a-z' ]{1,30}?\bbut\b/ },
    "doubt": { label: "certainty and doubt (I doubt whether, undoubtedly…)", re: /\b(?:there's no doubt|there is no doubt|undeniabl[ey]|highly likely|highly unlikely|likely|unlikely|probable|in all likelihood|i doubt|doubtful|questionable|skeptical|sceptical|undoubtedly|presumably|conceivably|definitely|certainly|clearly|apparently|allegedly|supposedly)\b/ },
    "nominal": { label: "nominalization (the reduction of…, a lack of…)", re: /\b[a-z]{3,}(?:tion|sion|ment|ness|ity|ance|ence)\s+of\b|\b(?:the|a)\s+(?:lack|loss|growth|rise|increase|reduction|protection|improvement|development|implementation|expansion|education|destruction)\s+of\b|\b(?:poverty|inequality|unemployment|cooperation|access to)\b/ },
    "subjunctive": { label: "subjunctive (I recommend that he be…)", re: /\b(?:suggest|suggests|suggested|recommend|recommends|recommended|propose|proposes|proposed|insist|insists|insisted|demand|demands|request|requests|requested|essential|vital|important|crucial|necessary|imperative|advisable)\s+that\b/ },
    "second conditional": { label: "second conditional (If I were…, I would…)", re: /\bif\s+(?:i|we|you|they|he|she|it|people|everyone|my\s+\w+)\s+(?:were|was|had|could|didn't|did|lived|knew|spoke|went|made|won|met|got|found|saw|bought|became|ran|left|took|gave|lost|came|had|wanted|[a-z]+ed)\b.*\b(?:would|wouldn't|i'd|we'd|could|might)\b/ },
    "third conditional": { label: "third conditional (If I had…, I would have…)", re: /\bif\b.*\b(?:had|hadn't|i'd)\b.*\b(?:would|wouldn't|could|might|i'd)\s+(?:not\s+)?have\b/ },
    "question tag": { label: "question tags (…, isn't it?)", re: /\b(?:isn't|aren't|don't|doesn't|didn't|wasn't|weren't|haven't|hasn't|won't|can't|wouldn't|shouldn't|aren't)\s+(?:it|you|they|he|she|we|i|there)\b|\b(?:is|are|do|does|did|was|were|have|has|will|can)\s+(?:it|you|they|he|she|we|there)\s*(?:\?|$)/ },
    "so do i": { label: "agreeing (So do I / Neither do I / Me too)", re: /\b(?:so|neither|nor)\s+(?:do|am|have|did|can|was|would|will|does|is|are)\s+(?:i|we)\b|\bme\s+(?:too|neither|either)\b|\bsame here\b|\bi\s+(?:do|am|have|did|can)\s+too\b/ },
    "adj prep": { label: "adjective + preposition (proud of, good at…)", re: /\b(?:afraid|scared|frightened|terrified|good|bad|great|terrible|interested|proud|tired|worried|excited|bored|fed up|keen|fond|jealous|angry|annoyed|disappointed|embarrassed|nervous|crazy|famous|responsible|aware|happy|sad|upset|surprised|shocked|thrilled|grateful|sorry|ashamed|confused|furious)\s+(?:of|at|in|about|with|by|on|for)\b/ },
    "present perfect cont": { label: "present perfect continuous (I've been …-ing)", re: /\b(?:have|has|i've|we've|you've|they've|he's|she's|it's|haven't|hasn't|'ve)\s+(?:not\s+|just\s+|always\s+|really\s+|recently\s+)?been\s+[a-z]+ing\b/ },
    "present perfect": { label: "present perfect (I have done…)", re: /\b(?:have|has|i've|we've|you've|they've|he's|she's|haven't|hasn't|'ve)\s+(?:not\s+|never\s+|already\s+|just\s+|ever\s+|recently\s+|finally\s+|always\s+)?(?:been|[a-z]+ed|gone|done|seen|made|taken|had|met|found|eaten|got|gotten|bought|written|read|learned|learnt|won|lost|become|known|tried|started|visited|left|spent|given|heard|felt|kept|grown|taught|thought|come|run|begun|broken|forgotten|sent)\b/ },
    "for since": { label: "for / since", re: /\b(?:for|since)\s+(?:\d+|a|an|one|two|three|four|five|six|seven|eight|nine|ten|many|several|ages|years|months|weeks|days|hours|last|i|we|the|my|january|february|march|april|may|june|july|august|september|october|november|december|yesterday|then|childhood|high|primary|school|monday|tuesday|wednesday|thursday|friday|saturday|sunday|this|about|almost|nearly|over|more)\b/ },
    "time linker": { label: "time linkers (as soon as, by the time, while…)", re: /\b(?:as soon as|by the time|until|till|while|during|eventually|in the end|at last|meanwhile|after that|a few minutes later|at first)\b/ },
    "verb ing": { label: "verb + -ing (enjoy, avoid, don't mind…)", re: /\b(?:enjoy|enjoys|enjoyed|avoid|avoids|avoided|mind|minds|consider|considering|considered|stand|love|loves|like|likes|hate|hates|prefer|miss|misses|finish|finished|keep|practice|practise|imagine|suggest|recommend|can't stand|cannot stand)\s+[a-z]+ing\b|\b(?:interested in|good at|bad at|tired of|fond of|keen on|thinking about|thinking of|instead of|before|after|without|by)\s+[a-z]+ing\b/ },
    "verb to": { label: "verb + to (want to, hope to, plan to…)", re: /\b(?:want|wants|wanted|hope|hopes|hoped|decide|decided|plan|plans|planning|planned|would like|'d like|need|needs|learn|learning|try|trying|tried|expect|promise|promised|agree|agreed|refuse|refused|offer|offered|manage|managed|afford|choose|chose|dream|intend|intending)\s+(?:not\s+)?to\s+[a-z]+/ },
    "formal": { label: "formal phrases (I am writing to…, I would like to…)", re: /\b(?:i am writing to|i would like to|i would be grateful|i am currently|i have experience|i look forward|thank you for your time|thank you for considering|please find|do not hesitate|i believe i am|good morning|good afternoon|dear|yours sincerely|yours faithfully|i am interested in|i am available)\b/ },
    "indirect question": { label: "indirect questions (Could you tell me…?)", re: /\b(?:could|can|would)\s+you\s+(?:please\s+)?tell\s+me\b|\b(?:do you know|i was wondering|i'd like to know|i would like to know|could you explain|can you tell me|do you have any idea)\s+(?:if|whether|what|when|where|how|why|who|which)\b|\btell me\s+(?:if|whether|what|when|where|how|why|who|which)\b/ },
    "be used to": { label: "be / get used to", re: /\b(?:am|is|are|was|were|i'm|he's|she's|it's|we're|they're|you're|'m|'s|'re|be|been|get|got|getting|gets|become|isn't|aren't|wasn't|not)\s+(?:not\s+|really\s+|very\s+|quite\s+|completely\s+|already\s+|still\s+|totally\s+)?used\s+to\b/ },
    "past obligation": { label: "past obligation and permission (had to, were allowed to…)", re: /\b(?:had to|didn't have to|did not have to|was allowed to|were allowed to|wasn't allowed to|weren't allowed to|could|couldn't|needed to|didn't need to|were supposed to|was supposed to|made us|made me|let us|let me)\b/ },
    "so such": { label: "so… that / such a… that", re: /\bso\s+(?:[a-z]+\s+){1,2}that\b|\bsuch\s+(?:a|an)\s+(?:[a-z]+\s+){1,3}that\b|\bso\s+(?:much|many)\b|\bsuch\s+(?:a|an)\b|\bso\s+(?:very\s+)?(?:tired|angry|bad|good|hot|cold|long|expensive|crowded|scared|happy|late|slow|stressful|beautiful|big|small|nervous|excited|dirty|noisy|terrible|awful|frustrated|upset|annoyed|worried|boring|delayed|full|rude)\b/ },
    "supposed to": { label: "customs (supposed to, allowed to, it's polite to…)", re: /\b(?:supposed to|allowed to|polite to|rude to|normal to|common to|usual to|considered rude|considered polite|it's polite|it's rude|it's normal|it's common|you should|you shouldn't|you have to|you don't have to|you mustn't|you can't)\b/ },
    "comparative": { label: "comparatives (much cheaper than, not as… as)", re: /\b(?:[a-z]+er|more\s+[a-z]+|less\s+[a-z]+|better|worse)\s+than\b|\b(?:not nearly|nowhere near|not as|not so|just as|as)\s+[a-z]+\s+as\b|\bthe\s+(?:more|less|[a-z]+er)\b.*\bthe\s+(?:more|less|[a-z]+er)\b/ },
    "relative basic": { label: "relative clauses (who, which, where, whose)", re: /\b[a-z]+\s+(?:who|which|where|whose)\s+[a-z']+|\bthe\s+(?:[a-z]+\s+){1,2}that\s+[a-z']+/ },
    "few little": { label: "quantifiers (a few, a little, hardly any…)", re: /\b(?:a few|few|a little|little|plenty of|hardly any|a great deal of|a lot of|lots of|too much|too many|not much|not many|very few|very little|enough|a couple of)\b/ },
    "advice": { label: "giving advice (should, had better, If I were you…)", re: /\b(?:should|shouldn't|ought to|had better|'d better|if i were you|why don't you|you could try|you could|try to|my advice)\b/ },
    "deduction": { label: "deduction (must be, might be, can't be)", re: /\b(?:must|might|may|could|can't|cannot|couldn't)\s+(?:not\s+)?(?:be|have|feel|need|want|know|like|live|work|think|go|get|own|mean|love|hate|enjoy|study|sleep)\b/ },
    "purpose": { label: "purpose (to…, in order to, so that…)", re: /\bin order (?:not )?to\b|\bso as (?:not )?to\b|\bso that\b|\b(?:i|we|you|they|he|she)\s+(?:[a-z']+\s+){1,4}?to\s+(?:sleep|relax|rest|fall|feel|wake|stay|be|have|get|keep|calm|avoid|help|make|save|study|remember|stop|switch|reduce|finish|do|watch|read|see|meet|play|work|clean|check|take|pay|buy|learn|practice|enjoy|talk|call|think)\b/ },
    "first conditional": { label: "first conditional (If it rains, I'll…)", re: /\bif\b.*\b(?:will|won't|'ll|going to|can|might|may)\b|\bunless\b.*\b(?:will|won't|'ll|can)\b|\b(?:will|won't|'ll)\b.*\b(?:if|unless)\b/ },
    "zero conditional": { label: "zero conditional (If you heat ice, it melts)", re: /\b(?:if|when)\s+(?:you|we|people|it|they|the\s+\w+|there)\s+(?:[a-z']+\s+){0,4}?(?:is|are|isn't|aren't|get|gets|becomes|become|happens|dies|die|grow|grows|rise|rises|fall|falls|need|needs|don't|doesn't|have|has|use|uses|cut|cuts)\b/ },
    "reported": { label: "reported speech (She said that…, He told me…)", re: /\b(?:said|told|explained|mentioned|admitted|claimed|replied|announced|whispered)\s+(?:me\s+|him\s+|her\s+|us\s+|them\s+|everyone\s+)?(?:that\s+)?(?:he|she|they|it|i|we|you|his|her|their|my|there|the)\b/ },
    "reported question": { label: "reported questions (He asked me if…)", re: /\b(?:asked|wanted to know|wondered|asks)\s+(?:me\s+|him\s+|her\s+|us\s+|them\s+|(?:my|his|her|our|their|the)\s+[a-z]+\s+)?(?:if|whether|what|where|when|why|how|who|which)\b/ },
    "suggestion": { label: "suggestions (How about…, Why don't we…, I suggest…)", re: /\b(?:how about|what about|why don't we|why don't you|let's|shall we|i suggest|i recommend|we could|we should|i propose)\b/ },
    "agree": { label: "agreeing and disagreeing politely", re: /\b(?:i totally agree|i agree|i partly agree|i see your point|i'm afraid i disagree|i disagree|that's a fair point|that's not always true|you're right|i don't agree|fair enough|i see what you mean|that's a good idea|good idea|great idea|i'm not sure about that|i'm not sure)\b/ },
    "prefer": { label: "preferences (prefer… to, would rather)", re: /\b(?:prefer|prefers|preferred|would prefer|'d prefer|would rather|'d rather)\b/ },
    "time clause": { label: "future time clauses (as soon as you…, it will…)", re: /\b(?:when|as soon as|before|after|until|once)\b.*\b(?:will|'ll|won't|can)\b|\b(?:will|'ll|won't)\b.*\b(?:when|as soon as|before|after|until|once)\b/ },
    "polite request": { label: "polite requests (Would you mind…?, Could you possibly…?)", re: /\b(?:would you mind|could you possibly|i was wondering if|i'd like to complain|i would like to complain|i'd like to make a complaint|i'm afraid|could you please|would it be possible|i'd like a refund|i would like a refund)\b/ },
    "signpost": { label: "signposting (First…, Now let's move on…, To sum up…)", re: /\b(?:first|firstly|first of all|next|after that|finally|to sum up|in conclusion|let's move on|moving on|as you can see|i'm going to talk about|to start with|secondly)\b/ },
    "future cont": { label: "future continuous (I'll be working…)", re: /\b(?:will|'ll|won't)\s+(?:probably\s+|still\s+|definitely\s+|hopefully\s+|not\s+)?be\s+[a-z]+ing\b/ },
    "future perfect": { label: "future perfect (I'll have finished…)", re: /\b(?:will|'ll|won't)\s+(?:probably\s+|already\s+|definitely\s+|hopefully\s+|not\s+)?have\s+(?:[a-z]+ed|[a-z]+en|done|made|bought|got|become|finished|graduated|saved|learned|learnt|found|met|paid|started|moved|traveled|travelled|won|written|built|had|gone|been|set)\b/ },
    "imagine": { label: "persuasive language (Imagine…, Just think…)", re: /\b(?:imagine|just think|picture this|don't miss|you won't regret|don't wait)\b/ },
    "sequence": { label: "sequencing (first, then, once, after that)", re: /\b(?:first|then|next|after that|once|finally|now)\b/ }
  };

  const BUILD = {
    match(a, ctx) {
      const lefts = a.pairs.map((p, i) => ({ t: p[0], i: i }));
      const rights = shuffleNotSame(a.pairs.map((p, i) => ({ t: p[1], i: i })));
      const map = {}; let sel = null;
      const wrap = h("div", { class: "match" });
      const L = h("div", { class: "col" }), R = h("div", { class: "col" });
      const lb = lefts.map(l => h("button", { type: "button", onclick: () => clickL(l.i) }));
      const rb = rights.map(r => h("button", { type: "button", "data-i": r.i, onclick: () => clickR(r.i) }));
      function draw() {
        const order = Object.keys(map).map(Number);
        lefts.forEach((l, k) => { const b = lb[k]; b.className = (sel === l.i ? "sel" : "") + (l.i in map ? " paired" : "");
          b.innerHTML = (l.i in map ? '<span class="pairno">' + (order.indexOf(l.i) + 1) + "</span>" : "") + md(l.t); });
        rights.forEach((r, k) => { const b = rb[k]; const owner = order.find(x => map[x] === r.i);
          b.className = owner != null ? "paired" : "";
          b.innerHTML = (owner != null ? '<span class="pairno">' + (order.indexOf(owner) + 1) + "</span>" : "") + md(r.t); });
      }
      function clickL(i) { if (i in map) { delete map[i]; sel = null; } else sel = sel === i ? null : i; draw(); }
      function clickR(i) {
        const owner = Object.keys(map).map(Number).find(x => map[x] === i);
        if (owner != null) { delete map[owner]; draw(); return; }
        if (sel == null) { ctx.fb.className = "feedback part"; ctx.fb.textContent = "First choose an item on the left."; return; }
        map[sel] = i; sel = null; ctx.fb.textContent = ""; draw();
      }
      lb.forEach(b => L.append(b)); rb.forEach(b => R.append(b)); wrap.append(L, R); draw();
      return h("div", { class: "stack" }, h("p", { class: "hint" }, "Choose an item on the left, then its match on the right. Choose a pair again to undo."), wrap,
        controls(() => {
          let s = 0; lefts.forEach((l, k) => { const ok = map[l.i] === l.i; if (ok) s++; lb[k].classList.toggle("is-right", ok); lb[k].classList.toggle("is-wrong", !ok); });
          ctx.result(s, lefts.length);
        }, () => { for (const k in map) delete map[k]; sel = null; lb.forEach(b => b.classList.remove("is-right", "is-wrong")); draw(); ctx.fb.textContent = ""; }));
    },

    sort(a, ctx) {
      let sel = null;
      const pool = h("div", { class: "pool", "aria-label": "Items to sort" });
      const chips = a.items.map((it, i) => {
        const c = h("span", { class: "chipitem", draggable: "true", tabindex: "0", role: "button", "data-i": i, html: md(it.text) });
        c.addEventListener("click", e => { e.stopPropagation(); select(c); });
        c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(c); } });
        c.addEventListener("dragstart", e => { sel = c; e.dataTransfer.setData("text/plain", String(i)); });
        return c;
      });
      function select(c) { if (sel) sel.classList.remove("sel"); sel = sel === c ? null : c; if (sel) sel.classList.add("sel"); }
      function drop(target) { if (!sel) return; sel.classList.remove("sel", "is-right", "is-wrong"); target.append(sel); sel = null; }
      function zone(el, target) {
        el.addEventListener("click", () => drop(target));
        el.addEventListener("dragover", e => { e.preventDefault(); el.classList.add("over"); });
        el.addEventListener("dragleave", () => el.classList.remove("over"));
        el.addEventListener("drop", e => { e.preventDefault(); el.classList.remove("over"); drop(target); });
      }
      zone(pool, pool);
      const bins = a.bins.map((name, b) => { const items = h("div", { class: "items" }); const el = h("div", { class: "bin", "data-b": b, tabindex: "0" }, h("h4", { html: md(name) }), items);
        el.addEventListener("keydown", e => { if (e.key === "Enter") drop(items); }); zone(el, items); el._items = items; return el; });
      function reset() { shuffle(chips).forEach(c => { c.classList.remove("sel", "is-right", "is-wrong"); pool.append(c); }); sel = null; ctx.fb.textContent = ""; }
      reset();
      return h("div", { class: "stack" }, h("p", { class: "hint" }, "Drag each card to a box, or tap a card and then tap the box."), pool, h("div", { class: "bins" }, bins),
        controls(() => {
          let s = 0; chips.forEach(c => { const binEl = c.closest(".bin"); const ok = binEl && Number(binEl.dataset.b) === a.items[c.dataset.i].bin;
            if (ok) s++; c.classList.toggle("is-right", !!ok); c.classList.toggle("is-wrong", !ok); });
          ctx.result(s, chips.length);
        }, reset));
    },

    gap(a, ctx) {
      const inputs = [];
      const ol = h("ol", { class: "gaps" }, a.items.map(line => {
        const li = h("li");
        line.split(/\[\[(.+?)\]\]/).forEach((part, k) => {
          if (k % 2 === 0) { if (part) li.append(h("span", { html: md(part) })); return; }
          const ans = part.split("|");
          const inp = h("input", { class: "gap", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Answer " + (inputs.length + 1) });
          inp.style.width = Math.max(5, Math.max.apply(null, ans.map(x => x.length)) + 2) + "ch";
          inp._ans = ans; inputs.push(inp); li.append(inp);
        });
        return li;
      }));
      const bank = a.bank ? h("div", { class: "bank", "aria-label": "Word bank" }, shuffle(a.bank === true ? inputs.map(i => i._ans[0]) : a.bank).map(w => h("span", null, w))) : null;
      const show = h("button", { class: "btn", type: "button", hidden: true, onclick() { inputs.forEach(i => { if (!i.classList.contains("is-right")) { i.value = i._ans[0]; i.classList.remove("is-wrong"); } }); } }, "Show answers");
      return h("div", { class: "stack" }, bank, ol, controls(() => {
        let s = 0; inputs.forEach(i => { const ok = same(i._ans, i.value); if (ok) s++; i.classList.toggle("is-right", ok); i.classList.toggle("is-wrong", !ok); });
        show.hidden = false; ctx.result(s, inputs.length);
      }, () => { inputs.forEach(i => { i.value = ""; i.classList.remove("is-right", "is-wrong"); }); show.hidden = true; ctx.fb.textContent = ""; }, show));
    },

    tiles(a, ctx) {
      const rows = a.items.map(it => {
        const words = it.a.split(" ");
        const line = h("div", { class: "answer-line", "aria-label": "Your sentence" });
        const bank = h("div", { class: "tile-bank" });
        const sol = h("div", { class: "solution", hidden: true });
        const tiles = shuffleNotSame(words).map(w => h("button", { class: "tile", type: "button", onclick(e) {
          const t = e.currentTarget; (t.parentNode === bank ? line : bank).append(t); row.classList.remove("is-right", "is-wrong"); sol.hidden = true;
        } }, w));
        tiles.forEach(t => bank.append(t));
        const row = h("div", { class: "tiles-item" }, it.hint ? h("span", { class: "hint", html: md(it.hint) }) : null, line, bank, sol);
        return { row: row, line: line, bank: bank, tiles: tiles, it: it, sol: sol };
      });
      return h("div", { class: "stack" }, h("p", { class: "hint" }, "Tap the words in the right order. Tap a word again to send it back."), rows.map(r => r.row), controls(() => {
        let s = 0; rows.forEach(r => {
          const got = [...r.line.children].map(t => t.textContent).join(" ");
          const ok = same([r.it.a].concat(r.it.alt || []), got) && r.bank.children.length === 0;
          if (ok) s++; r.row.classList.toggle("is-right", ok); r.row.classList.toggle("is-wrong", !ok);
          r.sol.hidden = ok; r.sol.textContent = ok ? "" : "Answer: " + r.it.a;
        });
        ctx.result(s, rows.length);
      }, () => { rows.forEach(r => { shuffleNotSame(r.tiles).forEach(t => r.bank.append(t)); r.row.classList.remove("is-right", "is-wrong"); r.sol.hidden = true; }); ctx.fb.textContent = ""; }));
    },

    rewrite(a, ctx) {
      const rows = a.items.map((it, i) => {
        const inp = h("input", { type: "text", autocomplete: "off", spellcheck: "false", "aria-label": "Your answer for sentence " + (i + 1) });
        const sol = h("div", { class: "solution", hidden: true });
        return { el: h("div", { class: "rw" }, h("span", { class: "q", html: (i + 1) + ". " + md(it.q) }), it.hint ? h("span", { class: "hint", html: md(it.hint) }) : null, inp, sol), inp: inp, sol: sol, it: it };
      });
      return h("div", { class: "stack" }, rows.map(r => r.el), controls(() => {
        let s = 0; rows.forEach(r => { const ok = same(r.it.a, r.inp.value, { swap: !a.strictPronouns }); if (ok) s++;
          r.inp.classList.toggle("is-right", ok); r.inp.classList.toggle("is-wrong", !ok); r.sol.hidden = ok; r.sol.textContent = "Answer: " + r.it.a[0]; });
        ctx.result(s, rows.length);
      }, () => { rows.forEach(r => { r.inp.value = ""; r.inp.classList.remove("is-right", "is-wrong"); r.sol.hidden = true; }); ctx.fb.textContent = ""; }));
    },

    tf(a, ctx) {
      const rows = a.items.map(it => {
        let val = null;
        const opts = [true, false].map(v => h("button", { type: "button", "aria-pressed": "false", onclick() { val = v; opts.forEach(o => o.setAttribute("aria-pressed", String(o === this))); row.classList.remove("is-right", "is-wrong"); } }, v ? "True" : "False"));
        const row = h("div", { class: "tf" }, h("span", { html: md(it.s) }), h("div", { class: "opts" }, opts));
        return { row: row, get: () => val, it: it, opts: opts };
      });
      return h("div", { class: "stack" }, h("div", null, rows.map(r => r.row)), controls(() => {
        let s = 0; rows.forEach(r => { const ok = r.get() === r.it.a; if (ok) s++; r.row.classList.toggle("is-right", ok); r.row.classList.toggle("is-wrong", !ok); });
        ctx.result(s, rows.length);
      }, () => { rows.forEach(r => { r.opts.forEach(o => o.setAttribute("aria-pressed", "false")); r.row.classList.remove("is-right", "is-wrong"); }); ctx.fb.textContent = ""; }));
    },

    write(a, ctx) {
      state.wscore = state.wscore || {};
      const W = state.wscore[ctx.id] = state.wscore[ctx.id] || {};
      const ta = h("textarea", { class: "write", id: "write-" + ctx.id, "aria-label": "Your text", placeholder: "Write your text here…", spellcheck: "true" });
      ta.value = state.drafts[ctx.id] || "";
      const counter = h("span", { class: "counter" });
      const words = () => (ta.value.trim().match(/\S+/g) || []).length;
      function count() { const n = words(); counter.textContent = n + " words · aim for " + a.minWords + "–" + (a.maxWords || a.minWords + 30); }
      ta.addEventListener("input", () => { state.drafts[ctx.id] = ta.value; save(); count(); });
      count();
      const steps = h("ol", { class: "write-steps" },
        h("li", { html: "Read the task and the <strong>model text</strong>. Don't copy it: write about <strong>your own</strong> life and ideas." }),
        h("li", { html: "Write your text in the box. The <strong>useful language</strong> buttons add phrases for you." }),
        h("li", { html: "Press <strong>Check my writing</strong>. You get a score out of 10 and tips. Correct your text and check again as many times as you want." }),
        h("li", { html: "When you are happy with your score, write your name and group and <strong>send</strong> or <strong>download</strong> your text for your adviser." }));
      const bank = a.bank ? h("div", { class: "stack" }, h("span", { class: "hint" }, "Useful language (tap to add):"),
        h("div", { class: "pick" }, a.bank.map(w => h("button", { type: "button", onclick() {
          const s = ta.selectionStart || ta.value.length; const pre = ta.value.slice(0, s); const sep = pre && !/\s$/.test(pre) ? " " : "";
          ta.value = pre + sep + w.replace(/…/g, "").trim() + " " + ta.value.slice(s); ta.focus(); ta.dispatchEvent(new Event("input"));
        } }, w)))) : null;
      const checklist = a.checklist ? h("div", { class: "stack" }, h("strong", null, "Before you send, check:"),
        h("ul", { class: "checklist" }, a.checklist.map((c, i) => h("li", null, h("label", null, h("input", { type: "checkbox", id: "chk-" + ctx.id + "-" + i }), h("span", { html: md(c) })))))) : null;

      /* ---- automatic check ---- */
      const results = h("div", { class: "checks", "aria-live": "polite" });
      const gramOut = h("div", { class: "grammar", "aria-live": "polite" });
      const scoreBox = h("div", { class: "scorebox" });
      const lower = t => " " + t.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ") + " ";
      const count1 = (re, t, distinct) => {
        const m = t.match(new RegExp(re, "gi")) || [];
        return distinct ? new Set(m.map(x => x.trim().toLowerCase())).size : m.length;
      };
      const sentences = t => (t.replace(/\b(Mr|Mrs|Ms|Dr|St|a\.m|p\.m|e\.g|i\.e|etc|vs)\./gi, m => m.replace(/\./g, "․"))
        .match(/[^.!?\n]+[.!?]*["”]?/g) || []).map(s => s.trim()).filter(s => /[a-z]/i.test(s));
      function bankRe(item) {
        /* "He / She seemed…" → (he|she) seemed ; "…" = any words */
        const parts = item.toLowerCase().replace(/[’‘]/g, "'").replace(/-ing\b/g, "").split("…").map(p => p.trim()).filter(Boolean);
        if (!parts.length) return null;
        const part = parts.sort((x, y) => y.length - x.length)[0]
          .replace(/[.,!?:;()]/g, " ").trim()
          .replace(/[-[\]{}*+^$|\\]/g, "\\$&")
          .replace(/\b(he|she)\b/g, "(?:he|she)").replace(/\b(him|her)\b/g, "(?:him|her|them)")
          .replace(/(\S+)\s+\/\s+(\S+)/g, "(?:$1|$2)").replace(/\s+that$/, "(?:\\s+that)?").replace(/\s+/g, "[\\s,;:]+");
        return part.length > 2 ? "\\b" + part + "\\b" : null;
      }
      function runChecks() {
        const raw = ta.value.trim();
        const t = lower(raw);
        const n = words();
        const out = [];
        const max = a.maxWords || a.minWords + 30;
        out.push(n >= a.minWords
          ? { ok: true, pts: 2, label: "Length", msg: n + " words." + (n > max + 20 ? " A little long: try to stay near " + max + "." : "") }
          : { ok: n >= a.minWords * 0.8, part: true, pts: 2, got: Math.round(2 * Math.min(1, n / a.minWords) * 10) / 10, label: "Length", msg: "You have " + n + " words. Write at least " + a.minWords + "." });
        const sents = sentences(raw);
        const low = sents.filter(s => /^["“(]?[a-z]/.test(s));
        /* the last real sentence must end with punctuation (a signature like "Ana Morales" or "Love, Me" doesn't count) */
        const lastText = raw.split(/\n+/).map(x => x.trim()).filter(Boolean).reverse().find(x => (x.match(/\S+/g) || []).length > 4) || raw;
        const endOk = /[.!?]["”)]?$/.test(lastText);
        out.push(low.length ? { ok: false, pts: 1, label: "Capital letters", msg: "Begin every sentence with a capital letter: “" + low[0].slice(0, 50) + "…”" }
          : / i[ ']/.test(" " + raw + " ") ? { ok: false, pts: 1, label: "Capital letters", msg: "The word I is always written with a capital letter." }
          : !endOk ? { ok: false, pts: 1, label: "Punctuation", msg: "End your last sentence with a period (.), a question mark (?) or an exclamation mark (!)." }
          : { ok: true, pts: 1, label: "Capitals and punctuation", msg: "Sentences begin with a capital letter and end with punctuation." });
        if (a.bank) {
          const used = a.bank.filter(b => { const r = bankRe(b); return r && new RegExp(r, "i").test(t); });
          const need = Math.min(2, a.bank.length);
          out.push(used.length >= need ? { ok: true, pts: 1, label: "Useful language", msg: "You used: " + used.map(x => x.replace(/…/g, "")).join(" · ") }
            : { ok: false, pts: 1, label: "Useful language", msg: "Use at least " + need + " phrases from the useful language box." + (used.length ? " Now you use: " + used[0] : "") });
        }
        (a.rubric || []).forEach(r => {
          let ok, msg;
          if (r.type === "few") { const c = count1(r.re, t); ok = c <= (r.max || 0); msg = ok ? (r.ok || "No problems found.") : r.tip; }
          else if (r.type === "paras") { const p = raw.split(/\n\s*\n|\n/).filter(x => x.trim()).length; ok = p >= r.min; msg = ok ? p + " paragraphs." : "I found " + p + ". " + r.tip; }
          else if (r.type === "title") { const first = raw.split("\n")[0].trim(); ok = first && (first.match(/\S+/g) || []).length <= 12 && !/[.]$/.test(first) && raw.indexOf("\n") > 0; msg = ok ? "“" + first + "”" : r.tip; }
          else if (r.type === "multi") { const c = r.res.filter(x => new RegExp(x, "i").test(t)).length; ok = c >= r.min; msg = ok ? "You used " + c + " different structures." : "I found " + c + ". " + r.tip; }
          else { const c = count1(r.re, t, r.distinct); ok = c >= (r.min || 1); msg = ok ? "Found " + c + "." : (c ? "I found " + c + ". " : "") + r.tip; }
          out.push({ ok: ok, pts: r.pts || 1, label: r.label, msg: msg });
        });
        const s = out.reduce((x, r) => x + (r.ok && !r.part ? r.pts : (r.got || 0)), 0);
        const m = out.reduce((x, r) => x + r.pts, 0);
        return { out: out, s: Math.round(s * 10) / 10, m: m, n: n };
      }
      function grade() {
        if (!W.rubric) return null;
        const r = W.rubric.s / W.rubric.m;
        return Math.round((W.acc == null ? r * 10 : r * 7 + W.acc / 5 * 3) * 10) / 10;
      }
      function showScore() {
        const g = grade();
        scoreBox.innerHTML = "";
        if (g == null) return;
        const lvl = g >= 9 ? "Excellent!" : g >= 7 ? "Very good!" : g >= 5 ? "Good start: improve the points marked ✗." : "Keep working: follow the tips below.";
        scoreBox.append(h("div", { class: "score " + (g >= 7 ? "good" : g >= 5 ? "ok" : "bad") },
          h("div", { class: "big" }, g.toFixed(1), h("small", null, " / 10")),
          h("div", null, h("strong", null, lvl), h("p", { class: "note" },
            "Task and language: " + W.rubric.s + " / " + W.rubric.m + " points" +
            (W.acc != null ? " · Grammar and spelling: " + W.acc + " / 5" : W.gramFail ? " · The grammar check is not available now, so your score is based on the task." : " · Checking grammar and spelling…")))));
      }
      function accuracy(errors, n) {
        const per100 = errors * 100 / Math.max(n, 1);
        return per100 <= 1 ? 5 : per100 <= 3 ? 4 : per100 <= 5 ? 3 : per100 <= 8 ? 2 : per100 <= 12 ? 1 : 0;
      }
      function grammar(text, n) {
        gramOut.innerHTML = "";
        if (C.grammarCheck === false) { W.gramFail = true; save(); showScore(); return; }
        gramOut.append(h("p", { class: "note" }, "Checking grammar and spelling…"));
        fetch(C.grammarApi || "https://api.languagetool.org/v2/check", { method: "POST", body: new URLSearchParams({ text: text, language: "en-US" }) })
          .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
          .then(j => {
            const ms = (j.matches || []).filter(m => !/^(EN_QUOTES|DASH_RULE|WHITESPACE_RULE|PUNCTUATION_PARAGRAPH_END|UPPERCASE_SENTENCE_START)$/.test(m.rule && m.rule.id)).map(m => {
              const w = text.substr(m.offset, m.length);
              m.isName = m.rule && m.rule.issueType === "misspelling" && /^[A-ZÁÉÍÓÚÑ]/.test(w);
              m.isStyle = m.rule && /^(style|register|locale-violation|typographical)$/.test(m.rule.issueType || "");
              m.word = w; return m;
            });
            const counted = ms.filter(m => !m.isName && !m.isStyle);
            W.acc = accuracy(counted.length, n); W.gramFail = false; save();
            gramOut.innerHTML = "";
            gramOut.append(h("h4", null, "Grammar and spelling"),
              ms.length ? h("p", { class: "note" }, ms.length + " possible problem" + (ms.length > 1 ? "s" : "") + ". Read each one: is it really a mistake? Correct your text and check again. (Names of people and places are not counted.)")
                : h("p", { class: "feedback ok" }, "No grammar or spelling problems found."),
              h("ol", { class: "lt" }, ms.slice(0, 20).map(m => h("li", null,
                h("strong", null, "“" + m.word + "”"), " " + m.message,
                m.replacements && m.replacements.length ? h("span", { class: "note" }, " Try: " + m.replacements.slice(0, 3).map(x => x.value).join(" / ")) : null))));
            finish();
          })
          .catch(() => { W.gramFail = true; save(); gramOut.innerHTML = ""; gramOut.append(h("p", { class: "note" }, "The grammar check needs an internet connection. Your score is based on the task for now; try again later.")); finish(); });
      }
      function finish() { showScore(); const g = grade(); if (g != null) { W.score = g; save(); markDone(ctx.id, g, 10); } }
      function check() {
        const R = runChecks();
        results.innerHTML = ""; gramOut.innerHTML = "";
        if (R.n < 20) { results.append(h("p", { class: "feedback part" }, "Write your text first (at least " + a.minWords + " words), then check it.")); return; }
        W.rubric = { s: R.s, m: R.m }; W.acc = null; W.gramFail = false; W.text = ta.value; save();
        results.append(h("h4", null, "Automatic check"), h("ul", { class: "checklist-auto" }, R.out.map(r =>
          h("li", { class: r.ok ? "ok" : "no" }, h("span", { class: "mark", "aria-hidden": "true" }, r.ok ? "✓" : "✗"),
            h("div", null, h("strong", null, r.label), h("span", { class: "pts" }, " " + (r.ok && !r.part ? r.pts : (r.got || 0)) + "/" + r.pts), h("div", { class: "note" }, r.msg))))));
        showScore();
        grammar(ta.value.trim(), R.n);
      }
      if (W.rubric && W.text === ta.value) showScore();

      /* ---- send / download ---- */
      const name = h("input", { type: "text", id: "name-" + ctx.id, autocomplete: "name" });
      const group = h("input", { type: "text", id: "group-" + ctx.id, placeholder: "e.g. 412" });
      try { name.value = localStorage.getItem("caa:name") || ""; group.value = localStorage.getItem("caa:group") || ""; } catch (e) { /* ignore */ }
      const msg = h("span", { class: "note", "aria-live": "polite" });
      const endpoint = C.writingEndpoint;
      const scoreLine = () => { const g = grade(); return g == null ? "Automatic score: not checked" : "Automatic score: " + g.toFixed(1) + "/10" + (W.text === ta.value ? "" : " (text changed after the check)"); };
      function text() { return "Name: " + name.value + "\nGroup: " + group.value + "\nUnit: " + U.title + "\nTask: " + strip(a.title) + "\n" + scoreLine() + "\n\n" + ta.value.trim(); }
      function ready() {
        if (!name.value.trim() || !group.value.trim()) { msg.textContent = "Write your name and group first."; return false; }
        if (a.minWords && words() < a.minWords) { msg.textContent = "Your text has " + words() + " words. Write at least " + a.minWords + "."; return false; }
        try { localStorage.setItem("caa:name", name.value.trim()); localStorage.setItem("caa:group", group.value.trim()); } catch (e) { /* ignore */ }
        return true;
      }
      const send = endpoint ? h("button", { class: "btn primary", type: "button", onclick() {
        if (!ready()) return;
        send.disabled = true; msg.textContent = "Sending…";
        fetch(endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ date: new Date().toISOString(), name: name.value.trim(), group: group.value.trim(), unit: U.title, level: U.level, task: strip(a.title), words: words(), score: grade(), text: scoreLine() + "\n\n" + ta.value.trim() }) })
          .then(() => { msg.textContent = "Sent! Your adviser will receive your text."; })
          .catch(() => { msg.textContent = "Your text was not sent. Check your internet connection and try again, or download it."; })
          .finally(() => { send.disabled = false; });
      } }, "Send to my adviser") : null;
      return h("div", { class: "stack" },
        h("div", { class: "card sunk stack" }, h("strong", null, "How to do this task"), steps),
        a.model ? h("div", { class: "model" }, h("div", { class: "eyebrow" }, "Model text"), h("p", { html: md(a.model) })) : null,
        bank, ta, counter,
        h("div", { class: "row" }, h("button", { class: "btn primary", type: "button", onclick: check }, "Check my writing")),
        scoreBox, results, gramOut, checklist,
        h("div", { class: "fields" }, h("label", { class: "field", for: name.id }, "Your name", name), h("label", { class: "field", for: group.id }, "Group", group)),
        h("div", { class: "row" }, send,
          h("button", { class: "btn", type: "button", onclick() { if (!ready()) return; download(text(), U.slug + "-writing.txt"); msg.textContent = endpoint ? "Downloaded." : "Downloaded. Give this file to your adviser."; } }, "Download my text"),
          h("button", { class: "btn", type: "button", onclick() { copyText(text(), msg); } }, "Copy"), msg),
        endpoint ? null : h("p", { class: "note" }, "Online sending is not set up yet. Download your text and give it to your adviser."));
    },
    /* Listen to a sentence, say it, and get a score from the browser's speech recognition.
       The score is the share of the sentence's words the browser understood, in order. */
    repeat(a, ctx) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      state.rep = state.rep || {};
      const best = state.rep[ctx.id] = state.rep[ctx.id] || {};
      const PASS = 70;
      let busy = null;
      const rows = a.items.map((text, i) => {
        const words = text.split(/\s+/).map(w => h("span", { class: "rp-w" }, w));
        const heard = h("p", { class: "note", "aria-live": "polite" });
        const badge = h("span", { class: "rp-score", hidden: true });
        const listen = (rate) => { TTS.rate = rate; TTS.play([{ line: text }]); TTS.rate = 0.95; };
        const say = SR ? h("button", { class: "btn primary", type: "button", onclick() { start(i); } }, "🎤 Say it") : null;
        const el = h("li", { class: "rp-item" },
          h("div", { class: "rp-text" }, words, badge),
          h("div", { class: "row" },
            TTS.ok ? h("button", { class: "btn", type: "button", onclick: () => listen(0.9) }, "🔊 Listen") : null,
            TTS.ok ? h("button", { class: "btn", type: "button", onclick: () => listen(0.6) }, "🐢 Slow") : null, say),
          heard);
        return { text: text, words: words, heard: heard, badge: badge, say: say, el: el };
      });
      function show(r, pct, marks) {
        r.badge.hidden = false;
        r.badge.textContent = pct + "%";
        r.badge.className = "rp-score " + (pct >= 90 ? "top" : pct >= PASS ? "ok" : "low");
        if (marks) r.words.forEach((w, k) => { w.className = "rp-w " + (marks[k] ? "hit" : "miss"); });
      }
      function finish() {
        const done = rows.filter((r, i) => best[i] != null).length;
        if (done < rows.length) return;
        const passed = rows.filter((r, i) => best[i] >= PASS).length;
        ctx.fb.className = "feedback " + (passed === rows.length ? "ok" : "part");
        ctx.fb.textContent = passed === rows.length
          ? "Excellent! You said all " + rows.length + " sentences clearly."
          : "You passed " + passed + " of " + rows.length + " sentences (" + PASS + "% or more). Listen again and repeat the red words.";
        markDone(ctx.id, passed, rows.length);
      }
      function start(i) {
        const r = rows[i];
        if (busy) { busy.abort(); return; }
        TTS.stop();
        const rec = new SR();
        rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5; rec.continuous = false;
        busy = rec; r.say.textContent = "■ Listening… (tap to stop)"; r.el.classList.add("rp-live"); r.heard.textContent = "Speak now.";
        let got = false;
        rec.onresult = e => {
          got = true;
          const alts = [...e.results[0]].map(x => x.transcript);
          let top = { pct: -1 };
          alts.forEach(t => { const s = scoreSpeech(r.text, t); if (s.pct > top.pct) top = Object.assign(s, { said: t }); });
          show(r, top.pct, top.marks);
          r.heard.textContent = "We heard: “" + top.said + "”. " + (top.pct >= 90 ? "Excellent!" : top.pct >= PASS ? "Good! Try again for a better score." : "Listen again and repeat the red words.");
          if (best[i] == null || top.pct > best[i]) { best[i] = top.pct; save(); }
          finish();
        };
        rec.onerror = e => {
          got = true;
          r.heard.textContent = e.error === "not-allowed" || e.error === "service-not-allowed"
            ? "The microphone is blocked. Allow it in your browser settings and try again."
            : e.error === "no-speech" ? "We didn't hear you. Tap 🎤 and speak a little louder."
            : e.error === "network" ? "Pronunciation check needs an internet connection."
            : e.error === "aborted" ? "" : "Something went wrong. Try again.";
        };
        rec.onend = () => {
          busy = null; r.say.textContent = "🎤 Say it"; r.el.classList.remove("rp-live");
          if (!got) r.heard.textContent = "We didn't hear you. Tap 🎤 and try again.";
        };
        try { rec.start(); } catch (err) { busy = null; r.say.textContent = "🎤 Say it"; r.el.classList.remove("rp-live"); }
      }
      rows.forEach((r, i) => { if (best[i] != null) show(r, best[i], null); });
      const parts = [];
      if (SR) parts.push(h("p", { class: "hint" }, "Tap 🔊 to listen, then tap 🎤 and say the sentence. Green words were clear; red words need more practice. You need " + PASS + "% to pass each sentence."));
      else parts.push(h("p", { class: "note rp-warn" }, "Your browser can't check pronunciation. Open this page in Google Chrome, Microsoft Edge or Safari to get a score. You can still listen and repeat here, and record yourself below."));
      parts.push(h("ol", { class: "rp-list" }, rows.map(r => r.el)));
      if (!SR) {
        parts.push(recorder({ seconds: 90 }, ctx));
        const chk = h("input", { type: "checkbox", id: "rp-done-" + ctx.id });
        chk.checked = !!state.done[ctx.id];
        chk.addEventListener("change", () => { if (chk.checked) markDone(ctx.id, 1, 1); });
        parts.push(h("label", { class: "row", for: chk.id, style: "cursor:pointer" }, chk, "I practiced all the sentences"));
      }
      parts.push(h("p", { class: "note" }, "This is practice, not an exam: the score shows how well the browser understood you. Chrome and Edge use an online service to recognize your voice."));
      setTimeout(finish, 0);
      return h("div", { class: "stack" }, parts);
    },

    /* Guided conversation with a bot (no AI). Content comes from window.CHAT in the unit's chat.js.
       Questions are read aloud; the student answers by voice (Web Speech API) or by typing.
       Each answer is checked for words (keywords), grammar (CHAT_GRAMMAR) and length. */
    chat(a, ctx) {
      const D = window.CHAT;
      if (!D || !D.questions) return h("p", { class: "note" }, "The conversation for this unit is not ready yet.");
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const bot = D.bot || { name: "Leo", initials: "L", voice: "m" };
      const who = bot.name;
      if (U.speakers) U.speakers[who] = bot.voice || "m"; else U.speakers = { [who]: bot.voice || "m" };
      const MAX_TRIES = 3; /* first answer + 2 retries */
      const lowerT = s => " " + String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/(\w)[-‐–](?=\w)/g, "$1 ").replace(/[,;:.!](?!\d)/g, " ").replace(/[“”]/g, '"').replace(/\s+/g, " ") + " ";
      const nWords = s => (String(s).match(/[A-Za-zÀ-ÿ0-9']+/g) || []).length;
      const kwRes = (D.questions.reduce((m, q) => m.concat(q.keywords || []), []).concat(D.vocab || []));
      const reCache = {};
      const kwRe = k => reCache[k] || (reCache[k] = new RegExp(chatPhraseRe(k), "i"));
      const hasKw = (k, t) => kwRe(k).test(t);
      const label = k => k.split("|")[0];

      /* conversation state (kept while the page is open) */
      let qi = -1, tries = 0, log = [], results = [], studentName = "", lastReact = "", busy = null, finished = false;

      const thread = h("div", { class: "chat-thread", "aria-live": "polite" });
      const status = h("p", { class: "note chat-status", "aria-live": "polite" });
      const input = h("textarea", { class: "chat-input", rows: "2", placeholder: SR ? "Tap 🎤 to speak, or type…" : "Type your answer here…", "aria-label": "Your answer" });
      let usedVoice = false;
      const sendBtn = h("button", { class: "btn primary chat-send", type: "button", onclick: () => submit(input.value, usedVoice ? "spoken" : "typed") }, "Send ➤");
      const micBtn = SR ? h("button", { class: "chat-mic", type: "button", "aria-label": "Speak your answer", onclick: toggleMic }, "🎤") : null;
      const composer = h("div", { class: "chat-composer", hidden: true }, micBtn, input, sendBtn);
      input.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendBtn.click(); } });
      const summary = h("div", { class: "chat-summary", hidden: true });

      function avatar() { return h("span", { class: "chat-avatar", "aria-hidden": "true" }, bot.initials || who[0]); }
      let gen = 0;
      function botSay(lines, then, tag) {
        lines = [].concat(lines);
        const g = gen;
        let called = false;
        const done = () => { if (called || g !== gen) return; called = true; if (then) then(); };
        lines.forEach((l, i) => {
          log.push({ who: who, text: (tag && i === 0 ? "(" + tag + ") " : "") + l });
          thread.append(h("div", { class: "chat-msg bot" }, avatar(),
            h("div", { class: "chat-bubble" }, h("span", { class: "chat-name" }, who, tag && i === 0 ? h("span", { class: "chat-tag" }, tag) : null), h("p", { html: md(l) }),
              TTS.ok ? h("button", { class: "chat-replay", type: "button", "aria-label": "Listen again", onclick: () => TTS.play([{ who: who, line: l }]) }, "🔊 Listen again") : null)));
        });
        scroll();
        if (!TTS.ok || !voiceOn) { setTimeout(done, 700); return; }
        TTS.play(lines.map(l => ({ who: who, line: l })), done);
        /* some browsers never report the end of the speech: don't let the chat get stuck */
        setTimeout(() => { if (!speechSynthesis.speaking && !speechSynthesis.pending) done(); }, 1500);
        setTimeout(done, 2500 + lines.join(" ").length * 85);
      }
      function meSay(text, how) {
        log.push({ who: studentName, text: text, how: how });
        thread.append(h("div", { class: "chat-msg me" }, h("div", { class: "chat-bubble" },
          h("span", { class: "chat-name" }, studentName + (how === "typed" ? " (typed)" : "")), h("p", { text: text }))));
        scroll();
      }
      function scroll() { requestAnimationFrame(() => { thread.scrollTop = thread.scrollHeight; }); }

      function check(q, text) {
        const t = lowerT(text);
        const found = (q.keywords || []).filter(k => hasKw(k, t));
        const need = q.minKeywords == null ? (q.keywords && q.keywords.length ? 1 : 0) : q.minKeywords;
        const gram = (q.grammar || []).map(g => ({ id: g, ok: (CHAT_GRAMMAR[g] || { re: g }).re && new RegExp((CHAT_GRAMMAR[g] || { re: g }).re, "i").test(t) }));
        const long = nWords(text) >= (q.minWords || 6);
        const crit = [long, found.length >= need].concat(gram.map(g => g.ok)).filter((x, i) => i !== 1 || need > 0);
        return { long: long, found: found, kwOk: found.length >= need, need: need, gram: gram, met: crit.filter(Boolean).length, total: crit.length };
      }
      function hintFor(q, r) {
        const g = r.gram.find(x => !x.ok);
        if (g) return q.hint || ("Try to use " + ((CHAT_GRAMMAR[g.id] || {}).label || g.id) + ".");
        if (!r.kwOk) return "Can you use one of these expressions: *" + (q.keywords || []).slice(0, 4).map(label).join("*, *") + "*?";
        return "Try to develop your idea a bit more. Add an example or a reason (two or three sentences).";
      }
      function react(q) {
        const pool = (q.reactions || []).concat(D.reactions || ["Great!"]);
        let r; do { r = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && r === lastReact);
        lastReact = r; return r;
      }

      function ask() {
        qi++; tries = 0;
        if (qi >= D.questions.length) return end();
        setBusy(true);
        botSay(D.questions[qi].ask, () => setBusy(false), "Question " + (qi + 1) + " of " + D.questions.length);
      }
      function submit(text, how) {
        text = String(text || "").trim();
        if (!text || finished || qi < 0) return;
        stopMic(); TTS.stop();
        input.value = ""; usedVoice = false;
        meSay(text, how);
        const q = D.questions[qi];
        const r = check(q, text);
        tries++;
        const prev = results[qi];
        if (!prev || r.met > prev.met) results[qi] = Object.assign(r, { answer: text });
        results[qi].tries = tries;
        if (r.met === r.total) { setBusy(true); botSay(react(q), () => ask()); return; }
        if (tries >= MAX_TRIES) { setBusy(true); botSay("No problem. Let's move on!", () => ask()); return; }
        setBusy(true);
        botSay(hintFor(q, r) + (tries === MAX_TRIES - 1 ? " (Last try!)" : ""), () => setBusy(false));
      }
      function setBusy(b) {
        sendBtn.disabled = b; if (micBtn) micBtn.disabled = b;
        status.textContent = b ? who + " is talking…" : (SR ? "Your turn: tap 🎤, answer, and tap ■ to send. You can also type." : "Your turn: type your answer and press Send ➤.");
      }

      /* ---- microphone ---- */
      let heard = "", tappedStop = false;
      const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
      function toggleMic() { if (busy) { tappedStop = true; busy.stop(); return; } startMic(); }
      function stopMic() { if (busy) { try { busy.abort(); } catch (e) { /* ignore */ } busy = null; micOff(); } }
      function micOff() { if (micBtn) { micBtn.classList.remove("live"); micBtn.textContent = "🎤"; micBtn.setAttribute("aria-label", "Speak your answer"); } }
      function startMic() {
        if (!navigator.onLine) { status.textContent = "You seem to be offline. Voice recognition needs internet: connect, or type your answer."; return; }
        TTS.stop();
        const rec = new SR();
        rec.lang = "en-US"; rec.interimResults = true; rec.continuous = !mobile; rec.maxAlternatives = 1;
        busy = rec; heard = ""; tappedStop = false; let errored = false;
        const before = input.value.trim();
        micBtn.classList.add("live"); micBtn.textContent = "■"; micBtn.setAttribute("aria-label", "Stop and send");
        status.textContent = "Listening… speak now. Tap ■ to send your answer.";
        rec.onresult = e => {
          let fin = "", tmp = "";
          for (let i = 0; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) fin += t + " "; else tmp += t; }
          heard = (fin + tmp).replace(/\s+/g, " ").trim();
          input.value = (before ? before + " " : "") + heard; usedVoice = true;
        };
        rec.onerror = e => {
          errored = true;
          status.textContent = e.error === "not-allowed" || e.error === "service-not-allowed"
            ? "The microphone is blocked. Allow it for this page (lock icon next to the address), or type your answer."
            : e.error === "no-speech" ? "We didn't hear you. Tap 🎤 and speak a little louder, closer to the microphone."
            : e.error === "network" ? "Voice recognition needs an internet connection. Check your connection, or type your answer."
            : e.error === "audio-capture" ? "No microphone was found. Connect one, or type your answer."
            : e.error === "aborted" ? "" : "Something went wrong with the microphone. Try again, or type your answer.";
        };
        rec.onend = () => {
          const was = busy === rec; busy = null; micOff();
          if (!was) return;
          if (heard && tappedStop) submit(input.value, "spoken");
          else if (heard) status.textContent = "Check your answer, then tap Send ➤ (or tap 🎤 to add more).";
          else if (!errored) status.textContent = "We didn't hear you. Tap 🎤 and try again, or type your answer.";
        };
        try { rec.start(); } catch (err) { busy = null; micOff(); status.textContent = "The microphone could not start. Try again, or type your answer."; }
      }

      /* ---- end and summary ---- */
      function end() {
        finished = true; composer.hidden = true; status.textContent = "";
        botSay(D.goodbye || "Thanks for the chat!");
        const met = results.reduce((s, r) => s + (r ? r.met : 0), 0);
        const total = D.questions.reduce((s, q, i) => s + (results[i] ? results[i].total : 2 + (q.grammar || []).length), 0);
        const pct = total ? Math.round(met / total * 100) : 0;
        const all = lowerT(results.map(r => r ? r.answer : "").join(" ") + " " + log.filter(l => l.who !== who).map(l => l.text).join(" "));
        const vocab = (D.vocab || []);
        const used = vocab.filter(k => hasKw(k, all)), missing = vocab.filter(k => !hasKw(k, all));
        const gIds = [...new Set(D.questions.reduce((m, q) => m.concat(q.grammar || []), []))];
        const gUsed = gIds.filter(g => CHAT_GRAMMAR[g] && new RegExp(CHAT_GRAMMAR[g].re, "i").test(all));
        const gMissing = gIds.filter(g => gUsed.indexOf(g) < 0);
        const S = { pct: pct, met: met, total: total, used: used.map(label), missing: missing.map(label),
          gUsed: gUsed.map(g => CHAT_GRAMMAR[g].label), gMissing: gMissing.filter(g => CHAT_GRAMMAR[g]).map(g => CHAT_GRAMMAR[g].label) };
        state.chat = state.chat || {}; state.chat[ctx.id] = { summary: S, text: transcript(S) }; save();
        markDone(ctx.id, met, total);
        showSummary(S);
      }
      function transcript(S) {
        const d = new Date();
        const lines = ["CAA English " + U.level + " — Speaking: conversation with " + who, "Name: " + studentName, "Unit " + U.number + ": " + U.title,
          "Date: " + d.toLocaleDateString("en-GB") + " " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
          "Score: " + S.pct + "% (" + S.met + "/" + S.total + " criteria)", "", "CONVERSATION"];
        log.forEach(l => lines.push(l.who + (l.how === "typed" ? " (typed)" : "") + ": " + strip(l.text)));
        lines.push("", "SUMMARY", "Unit vocabulary used: " + (S.used.join(", ") || "none"), "Unit vocabulary not used yet: " + (S.missing.join(", ") || "none"),
          "Grammar used: " + (S.gUsed.join(", ") || "none"), "Grammar to practice: " + (S.gMissing.join(", ") || "none"),
          "", "(typed) = the student typed this answer instead of speaking.");
        return lines.join("\n");
      }
      function showSummary(S, saved) {
        summary.hidden = false; summary.innerHTML = "";
        const text = saved || transcript(S);
        const msg = h("span", { class: "note", "aria-live": "polite" });
        const file = (studentName || "student").replace(/[^\wÀ-ÿ-]+/g, "-") + "-" + U.slug + "-speaking-" + new Date().toISOString().slice(0, 10) + ".txt";
        summary.append(
          h("div", { class: "scorebox" }, h("div", { class: "score " + (S.pct >= 70 ? "good" : S.pct >= 50 ? "ok" : "bad") },
            h("div", { class: "big" }, S.pct + "%"),
            h("div", null, h("strong", null, S.pct >= 90 ? "Excellent conversation!" : S.pct >= 70 ? "Very good!" : S.pct >= 50 ? "Good start!" : "Keep practicing!"),
              h("p", { class: "note" }, "You met " + S.met + " of " + S.total + " criteria (words, grammar and length).")))),
          h("div", { class: "chat-lists" },
            h("div", null, h("h4", null, "Unit vocabulary you used"), S.used.length ? h("div", { class: "chat-chips" }, S.used.map(w => h("span", { class: "chat-chip ok" }, "✓ " + w))) : h("p", { class: "note" }, "None yet.")),
            h("div", null, h("h4", null, "Vocabulary to try next time"), S.missing.length ? h("div", { class: "chat-chips" }, S.missing.map(w => h("span", { class: "chat-chip" }, w))) : h("p", { class: "note" }, "You used them all!")),
            h("div", null, h("h4", null, "Grammar you used"), S.gUsed.length ? h("div", { class: "chat-chips" }, S.gUsed.map(w => h("span", { class: "chat-chip ok" }, "✓ " + w))) : h("p", { class: "note" }, "None yet.")),
            S.gMissing.length ? h("div", null, h("h4", null, "Grammar to practice"), h("div", { class: "chat-chips" }, S.gMissing.map(w => h("span", { class: "chat-chip" }, w)))) : null),
          h("div", { class: "row" },
            h("button", { class: "btn primary", type: "button", onclick() { download(text, file); msg.textContent = "Downloaded. Send this file to your adviser."; } }, "⬇ Download my conversation"),
            h("button", { class: "btn", type: "button", onclick() { copyText(text, msg); } }, "Copy"),
            h("button", { class: "btn", type: "button", onclick: restart }, "↻ Start again"), msg));
      }
      function restart() {
        gen++; TTS.stop(); stopMic(); thread.innerHTML = ""; summary.hidden = true; log = []; results = []; qi = -1; finished = false; input.value = ""; usedVoice = false;
        composer.hidden = false; setBusy(true); botSay(D.hello || [], ask);
      }

      /* ---- start screen ---- */
      const nameIn = h("input", { type: "text", id: "chatname-" + ctx.id, autocomplete: "name", placeholder: "Your full name" });
      try { nameIn.value = localStorage.getItem("caa:name") || ""; } catch (e) { /* ignore */ }
      const startMsg = h("span", { class: "note", "aria-live": "polite" });
      const startBox = h("div", { class: "card sunk stack chat-start" },
        h("div", { class: "row" }, avatar(), h("div", null, h("strong", null, "Talk with " + who),
          h("p", { class: "note" }, who + " will ask you " + D.questions.length + " questions. Answer each one by speaking (or typing). Use the words and grammar of this unit."))),
        h("label", { class: "field", for: nameIn.id }, "Your name (for your transcript)", nameIn),
        h("div", { class: "row" }, h("button", { class: "btn primary big-btn", type: "button", onclick() {
          if (!nameIn.value.trim()) { startMsg.textContent = "Write your name first."; nameIn.focus(); return; }
          studentName = nameIn.value.trim();
          try { localStorage.setItem("caa:name", studentName); } catch (e) { /* ignore */ }
          startBox.hidden = true; win.hidden = false; restart();
        } }, "▶ Start the conversation"), startMsg));
      nameIn.addEventListener("keydown", e => { if (e.key === "Enter") startBox.querySelector(".big-btn").click(); });

      const warn = !SR ? h("div", { class: "note rp-warn" }, h("p", null, "To talk with " + who + " by voice, use Google Chrome (computer or Android) or Safari on iPhone. In this browser you can type your answers."),
        h("p", { lang: "es" }, h("em", null, "Para hablar con el chatbot usa Google Chrome (computadora o Android) o Safari en iPhone. En este navegador puedes escribir tus respuestas."))) : null;
      const help = h("details", { class: "chat-help" }, h("summary", null, "Help: the microphone doesn't work"),
        h("ul", null,
          h("li", null, "When the browser asks, choose ", h("strong", null, "Allow"), " for the microphone. If you blocked it, tap the lock icon next to the address and allow the microphone."),
          h("li", null, h("strong", null, "iPhone / iPad:"), " use Safari and turn on Siri and Dictation: Settings → Siri (turn on Siri) and Settings → General → Keyboard → Enable Dictation."),
          h("li", null, h("strong", null, "Android / computer:"), " use Google Chrome. Voice recognition needs an internet connection."),
          h("li", null, "Speak clearly, close to the microphone, in a quiet place. Tap ■ when you finish your answer."),
          h("li", null, "If nothing works, type your answers: your teacher will see them marked as (typed).")));
      let voiceOn = true;
      const voiceBtn = TTS.ok ? h("button", { class: "btn chat-voice", type: "button", "aria-pressed": "true", onclick() {
        voiceOn = !voiceOn; voiceBtn.setAttribute("aria-pressed", String(voiceOn)); voiceBtn.textContent = voiceOn ? "🔊 Voice: on" : "🔇 Voice: off"; if (!voiceOn) TTS.stop();
      } }, "🔊 Voice: on") : null;
      const win = h("div", { class: "chat-window", hidden: true },
        h("div", { class: "chat-head" }, avatar(), h("div", null, h("strong", null, who), h("span", { class: "note chat-sub" }, " · Unit " + U.number + " conversation")), voiceBtn),
        thread, status, composer);
      const old = state.chat && state.chat[ctx.id];
      const prevBox = old ? h("div", { class: "card sunk stack" }, h("strong", null, "Your last conversation: " + old.summary.pct + "%"),
        h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick() { download(old.text, U.slug + "-speaking.txt"); } }, "⬇ Download it again"))) : null;
      return h("div", { class: "stack" }, warn, startBox, prevBox, win, summary, help);
    },

    speak(a, ctx) {
      const parts = [];
      if (a.cards) parts.push(h("div", { class: "cards" }, a.cards.map(c => h("div", { class: "role" }, h("span", { class: "role-name" }, c.name),
        c.situation ? h("p", { html: md(c.situation) }) : null, c.tasks ? h("ul", null, c.tasks.map(t => h("li", { html: md(t) }))) : null))));
      if (a.language) parts.push(h("div", { class: "stack" }, h("strong", null, "Useful language"), h("div", { class: "bank" }, a.language.map(l => h("span", { html: md(l) })))));
      if (a.model) parts.push(h("details", null, h("summary", null, "Listen to a model"), h("div", { class: "stack", style: "margin-top:12px" }, player(a.model), dialogue(a.model))));
      parts.push(recorder(a, ctx));
      if (a.checklist) parts.push(h("div", { class: "stack" }, h("strong", null, "Listen to your recording. Did you…"),
        h("ul", { class: "checklist" }, a.checklist.map((c, i) => h("li", null, h("label", null, h("input", { type: "checkbox", id: "sp-" + ctx.id + "-" + i }), h("span", { html: md(c) })))))));
      const upId = "up-" + ctx.id;
      const up = h("input", { type: "checkbox", id: upId });
      up.checked = !!state.done[ctx.id];
      up.addEventListener("change", () => { if (up.checked) markDone(ctx.id, 1, 1); else { delete state.done[ctx.id]; save(); updateProgress(); refreshSkillCounts(); } });
      const platform = C.speakingPlatformUrl
        ? h("a", { href: C.speakingPlatformUrl, target: "_blank", rel: "noopener" }, C.speakingPlatformName || "your course platform")
        : (C.speakingPlatformName || "your course platform");
      parts.push(h("div", { class: "card sunk stack" }, h("strong", null, "Send your evidence"),
        h("p", null, "Download your recording and upload it to ", platform, ". Name the file with your name and the unit."),
        h("label", { class: "row", for: upId, style: "cursor:pointer" }, up, "I uploaded my recording")));
      return h("div", { class: "stack" }, parts);
    }
  };

  function recorder(a, ctx) {
    const max = a.seconds || 90;
    const box = h("div", { class: "recorder" });
    const can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    if (!can) { box.append(h("p", { class: "note" }, "Recording is not available in this browser. Use the voice recorder on your phone instead.")); return box; }
    let rec = null, chunks = [], t0 = 0, tick = null, stream = null;
    const timer = h("span", { class: "timer" }, "0:00 / " + fmt(max));
    const dot = h("span", { class: "rec-dot", hidden: true });
    const out = h("div", { class: "row" });
    const btn = h("button", { class: "btn primary", type: "button", onclick: toggle }, "● Record");
    function fmt(s) { return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0"); }
    function toggle() {
      if (rec && rec.state === "recording") { rec.stop(); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(s => {
        stream = s; chunks = []; rec = new MediaRecorder(s);
        rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
        rec.onstop = () => {
          clearInterval(tick); dot.hidden = true; btn.textContent = "● Record again"; stream.getTracks().forEach(t => t.stop());
          const type = rec.mimeType || "audio/webm"; const ext = /mp4|aac/.test(type) ? "m4a" : /ogg/.test(type) ? "ogg" : "webm";
          const url = URL.createObjectURL(new Blob(chunks, { type: type }));
          out.innerHTML = ""; out.append(h("audio", { controls: true, src: url }), h("a", { class: "btn", href: url, download: U.slug + "-speaking-" + ctx.id + "." + ext }, "Download recording"));
        };
        rec.start(); t0 = Date.now(); dot.hidden = false; btn.textContent = "■ Stop";
        tick = setInterval(() => { const s = (Date.now() - t0) / 1000; timer.textContent = fmt(s) + " / " + fmt(max); if (s >= max) rec.stop(); }, 250);
      }).catch(() => { out.innerHTML = ""; out.append(h("p", { class: "note" }, "The microphone is blocked. Allow it in your browser settings, or record with your phone.")); });
    }
    box.append(btn, dot, timer, out);
    return box;
  }

  /* ---------- pronunciation score ----------
     Both the sentence and what the browser heard are normalized (contractions, numbers, homophones),
     then matched word by word in order (longest common subsequence). marks[k] says if word k of the sentence was heard. */
  const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
    "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function numWords(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
    if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + numWords(n % 100) : "");
    if (n < 1000000) return numWords(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + numWords(n % 1000) : "");
    return String(n);
  }
  const SAME = { too: "to", two: "to", four: "for", ate: "eight", won: "one", their: "there", write: "right", here: "hear",
    know: "no", buy: "by", bye: "by", wear: "where", whether: "weather", meat: "meet", sea: "see", sun: "son", weak: "week",
    our: "hour", okay: "ok", mr: "mister", mrs: "missus", ms: "miss", dr: "doctor", st: "street", oh: "o", zero: "o" };
  function speechTokens(s) {
    s = String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\*/g, "")
      .replace(/(\d),(\d{3})/g, "$1$2").replace(/(\d)([a-z])/g, "$1 $2").replace(/([a-z])(\d)/g, "$1 $2")
      .replace(/\bcan't\b/g, "can not").replace(/\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not")
      .replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will").replace(/'d\b/g, " would")
      .replace(/\blet's\b/g, "let us")
      .replace(/\b(he|she|it|that|what|where|who|how|there|here|this)'s\b/g, "$1 is")
      .replace(/[^a-z0-9' ]+/g, " ");
    const out = [];
    s.split(/\s+/).forEach(t => {
      t = t.replace(/^'+|'+$/g, "");
      if (!t) return;
      if (/^\d+$/.test(t)) { numWords(parseInt(t, 10)).split(" ").forEach(x => out.push(SAME[x] || x)); return; }
      t = t.replace(/'s$/, "s").replace(/'/g, "");
      out.push(SAME[t] || t);
    });
    return out;
  }
  function scoreSpeech(target, said) {
    const shown = target.split(/\s+/);
    /* tokens of each shown word, so we can color the words the student sees */
    const owner = [], T = [];
    shown.forEach((w, k) => speechTokens(w).forEach(t => { T.push(t); owner.push(k); }));
    const S = speechTokens(said);
    const L = Array.from({ length: T.length + 1 }, () => new Array(S.length + 1).fill(0));
    for (let i = T.length - 1; i >= 0; i--) for (let j = S.length - 1; j >= 0; j--)
      L[i][j] = T[i] === S[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const hit = new Array(T.length).fill(false);
    for (let i = 0, j = 0; i < T.length && j < S.length;) {
      if (T[i] === S[j]) { hit[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
    }
    const matched = hit.filter(Boolean).length;
    /* extra words the student added lower the score a little */
    const extra = Math.max(0, S.length - matched - 1);
    const pct = T.length ? Math.max(0, Math.round((matched - extra * 0.5) / T.length * 100)) : 0;
    const marks = shown.map((w, k) => { const mine = hit.filter((x, i) => owner[i] === k); return mine.length ? mine.every(Boolean) : true; });
    return { pct: Math.min(100, pct), marks: marks };
  }

  /* ---------- 1. Presentation ---------- */
  (function () {
    const P = U.presentation, p = panels[0];
    p.append(h("div", { class: "hero" },
      h("div", null,
        h("div", { class: "eyebrow" }, "Unit " + (U.number ? U.number + " · " : "· ") + U.level + " · about " + U.minutes + " minutes"),
        h("h1", null, U.title),
        h("p", { class: "muted", html: md(P.situation) }),
        h("div", { class: "facts" }, (U.focus || []).map(f => h("span", null, f)))
      ),
      h("div", { class: "scene", "aria-hidden": "true" }, P.scene)
    ));
    if (P.warmup) {
      const msg = h("p", { class: "note", "aria-live": "polite" });
      const btns = P.warmup.options.map(o => h("button", { type: "button", "aria-pressed": String(state.warm.indexOf(o) >= 0), onclick(ev) {
        const b = ev.currentTarget, on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", String(on));
        state.warm = on ? state.warm.concat(o) : state.warm.filter(x => x !== o); save(); say();
      } }, o));
      function say() { msg.textContent = state.warm.length ? (P.warmup.response || "Great!") + " (" + state.warm.length + " selected)" : ""; }
      say();
      p.append(h("div", { class: "card stack" }, h("div", { class: "eyebrow" }, "Warm-up"), h("h3", { html: md(P.warmup.prompt) }), h("div", { class: "pick" }, btns), msg));
    }
    if (P.dialogue) {
      p.append(h("div", { class: "card stack" }, h("div", { class: "eyebrow" }, "Listen and read"),
        h("h3", null, P.dialogueTitle || "In context"), player(P.dialogue, P.audio), dialogue(P.dialogue)));
    }
    p.append(nextBtn(0));
  })();

  /* ---------- 2. Objectives ---------- */
  panels[1].append(
    h("div", { class: "stack" }, h("h2", null, "By the end of this unit…"),
      h("ol", { class: "objectives" }, U.objectives.map((o, i) => h("li", null, h("b", null, i + 1), h("span", { html: md(o) }))))),
    h("p", { class: "note" }, "You will rate these same skills in the self-assessment at the end."),
    nextBtn(1));

  /* ---------- 3. Explanation ---------- */
  (function () {
    const E = U.explanation, p = panels[2];
    p.append(h("h2", null, "Explanation"));
    if (E.vocab) p.append(h("div", { class: "card stack" }, h("h3", null, E.vocabTitle || "Vocabulary"),
      h("p", { class: "note" }, TTS.ok ? "Tap a word to hear it." : ""),
      h("div", { class: "vocab" }, E.vocab.map(v => h("button", { type: "button", onclick: () => TTS.play([{ line: v.say || v.word }]) },
        h("span", { class: "ico", "aria-hidden": "true" }, v.icon || ""), h("span", { class: "w" }, v.word), TTS.ok ? h("span", { class: "say" }, "🔊 listen") : null)))));
    (E.grammar || []).forEach(g => p.append(h("div", { class: "card stack" }, h("h3", null, g.title),
      g.intro ? h("p", { html: md(g.intro) }) : null,
      h("div", { class: "table-wrap" }, h("table", null,
        h("thead", null, h("tr", null, (g.head || ["Form", "Example"]).map(x => h("th", null, x)))),
        h("tbody", null, g.rows.map(r => h("tr", null, r.map(c => h("td", { html: md(c) }))))))),
      g.note ? h("p", { class: "note", html: md(g.note) }) : null)));
    if (E.watchOut) p.append(h("div", { class: "card stack" }, h("h3", null, "Watch out!"),
      h("div", { class: "watch" }, E.watchOut.map(w => h("div", null, h("span", { class: "wrong", html: md(w[0]) }), h("span", { class: "right", html: md(w[1]) }))))));
    if (E.check) p.append(activity(E.check, "check", "Quick check"));
    p.append(nextBtn(2));
  })();

  /* ---------- 4. Practice ---------- */
  (function () {
    const p = panels[3];
    p.append(h("div", { class: "stack" }, h("h2", null, "Practice"), h("p", { class: "muted" }, "Do the four skills in any order. Your progress is saved on this device.")));
    const bar = h("div", { class: "skills", role: "tablist", "aria-label": "Skills" });
    const counts = {};
    const subpanels = SKILLS.map((s, i) => {
      const S = U.skills[s.key] || { activities: [] };
      const small = h("small"); counts[s.key] = small;
      const b = h("button", { class: "skill-btn", type: "button", role: "tab", id: s.id + "-btn", "aria-controls": s.id, "aria-selected": String(i === 0), onclick: () => pick(i) }, s.name, small);
      bar.append(b);
      const sec = h("section", { class: "stack", id: s.id, role: "tabpanel", "aria-labelledby": s.id + "-btn", hidden: i !== 0 });
      if (S.intro) sec.append(h("p", { class: "muted", html: md(S.intro) }));
      if (S.script) sec.append(h("div", { class: "card source" }, h("div", { class: "eyebrow" }, "Audio"),
        h("h3", null, S.title || "Listen"), player(S.script, S.audio),
        h("details", null, h("summary", null, "Read the transcript (after you finish the activities)"), h("div", { style: "margin-top:12px" }, dialogue(S.script)))));
      if (S.text) sec.append(h("div", { class: "card source" }, h("div", { class: "eyebrow" }, "Read"), h("h3", null, S.title || "Reading"),
        h("div", { class: "reading-text" }, S.text.map(t => t.author
          ? h("div", { class: "post" }, h("div", { class: "author" }, t.author), h("p", { html: md(t.body) }))
          : h("p", { html: md(t.body || t) })))));
      S.activities.forEach((a, j) => sec.append(activity(a, s.key + "-" + j, s.name + " · Activity " + (j + 1))));
      return { btn: b, sec: sec };
    });
    function pick(i) {
      TTS.stop();
      subpanels.forEach((x, j) => { x.sec.hidden = j !== i; x.btn.setAttribute("aria-selected", String(j === i)); });
    }
    refreshSkillCounts = () => SKILLS.forEach(s => {
      const acts = (U.skills[s.key] || { activities: [] }).activities;
      const d = acts.filter((a, j) => state.done[s.key + "-" + j]).length;
      counts[s.key].textContent = d + " of " + acts.length + " done";
    });
    refreshSkillCounts();
    p.append(bar); subpanels.forEach(x => p.append(x.sec)); p.append(nextBtn(3));
  })();

  /* ---------- 5. Self-assessment ---------- */
  (function () {
    const p = panels[4], S = U.selfAssessment;
    p.append(h("div", { class: "stack" }, h("h2", null, "How well can you do it?"),
      h("p", { class: "muted" }, "Rate each statement. Be honest: this is for you, not for a grade.")));
    const list = h("div", { class: "card" }, h("div", { class: "legend" }, h("span", null, "1 = not yet"), h("span", null, "5 = I can do it well")));
    S.forEach((item, i) => {
      const scale = h("div", { class: "scale", role: "group", "aria-label": "Rating for: " + strip(item.can) });
      for (let n = 1; n <= 5; n++) scale.append(h("button", { type: "button", "aria-pressed": String(state.self[i] === n), onclick() {
        state.self[i] = n; save();
        [...scale.children].forEach((b, k) => b.setAttribute("aria-pressed", String(k + 1 === n)));
        summarize(); updateProgress();
      } }, n));
      list.append(h("div", { class: "can" }, h("span", { html: md(item.can) }), scale));
    });
    const avg = h("div", { class: "big" }, "–");
    const msg = h("div", { class: "stack" });
    const summaryCard = h("div", { class: "card summary" }, h("div", null, avg, h("div", { class: "note" }, "average out of 5")), msg);
    function summarize() {
      const vals = S.map((x, i) => state.self[i]).filter(Boolean);
      msg.innerHTML = "";
      if (!vals.length) { avg.textContent = "–"; msg.append(h("p", { class: "muted" }, "Your summary appears here when you rate the statements.")); return; }
      const a = vals.reduce((x, y) => x + y, 0) / vals.length;
      avg.textContent = a.toFixed(1);
      const low = S.filter((x, i) => state.self[i] && state.self[i] <= 2);
      const high = S.filter((x, i) => state.self[i] >= 4);
      const practiced = allActs.filter(id => state.done[id]).length;
      msg.append(h("p", null, "Activities completed: ", h("strong", null, practiced + " of " + allActs.length)));
      if (vals.length < S.length) msg.append(h("p", { class: "muted" }, "Rate all " + S.length + " statements to finish the unit."));
      if (high.length) msg.append(h("p", null, h("strong", null, "Strong: "), high.map(x => strip(x.can).replace(/^I can /, "")).join("; ") + "."));
      if (low.length) msg.append(h("div", null, h("strong", null, "Review next: "), h("ul", null, low.map(x => h("li", null, x.review || strip(x.can))))));
      else if (vals.length === S.length) msg.append(h("p", null, "Well done! You are ready for the next unit."));
    }
    summarize();
    const copyMsg = h("span", { class: "note", "aria-live": "polite" });
    function resultText() {
      const lines = ["CAA English B1 — " + U.title + " (" + U.level + ")", new Date().toLocaleDateString("en-GB"), ""];
      S.forEach((x, i) => lines.push((state.self[i] || "-") + "/5  " + strip(x.can)));
      lines.push("", "Activities completed: " + allActs.filter(id => state.done[id]).length + " of " + allActs.length);
      return lines.join("\n");
    }
    p.append(list, summaryCard, h("div", { class: "row" },
      h("button", { class: "btn", type: "button", onclick() { copyText(resultText(), copyMsg); } }, "Copy my results"),
      h("button", { class: "btn", type: "button", onclick() { download(resultText(), U.slug + "-self-assessment.txt"); } }, "Download my results"),
      h("a", { class: "btn primary", href: C.homeUrl || "../" }, "Back to all units"), copyMsg));
  })();

  function copyText(text, msgEl) {
    const done = () => { msgEl.textContent = "Copied."; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => { msgEl.textContent = "Copy didn't work. Use Download instead."; });
    else msgEl.textContent = "Copy isn't available here. Use Download instead.";
  }
  function download(text, name) {
    const a = h("a", { href: URL.createObjectURL(new Blob([text], { type: "text/plain" })), download: name });
    document.body.append(a); a.click(); a.remove();
  }

  /* ---------- start ---------- */
  document.title = U.title + " · CAA English B1";
  show(typeof state.step === "number" ? state.step : 0);
})();
