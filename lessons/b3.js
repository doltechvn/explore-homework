/* EXPLORE Homework — Lesson pack
 * Unit B · Lesson 3 — Indoor & outdoor fun: plurals, these / those (Listening & Speaking) · map: explore-unit-b/MAP-UNIT-B.md (B3, approved 2026-12-18)
 * Pictures: slides Unit 2 Lesson 3 (Canva, 92 p.) → assets/b3/img/ (explore-unit-b/scripts/build_b3.py):
 *   item-<w> the toy as on the vocab slides · item-<w>-2 the practice face (mirrored, other colours) · one-<w> / two-<w> (One or two?)
 *   sketch-<w> pencil drawing (Pictionary, as Ex3) · q-these-<w>[-2] / q-those-<w>[-2]: the class convention of B1/B2 — pointing hand on the left,
 *   the group right at the fingertip = THESE, far right = THOSE · scene-these / scene-those (slides 63–64) · fl-* (slides 74–89, bottom ✦ strip cut)
 * Plurals: the Grammar / Let's Talk answers use their own plural words (pl-*): "These are kite." does not pass — the -s is checked with no engine change.
 */
(function () {
  const W = (label, img, say, near) => ({ label, img: "item-" + img, be: true, say, nearRx: near });
  /* plural words: the answer must have the -s; the bare / singular word → the "Full sentence" hint (beLine) */
  const PL = (label, img, rx, near) => ({ label, img: "q-these-" + img, be: true, say: [" " + label], sayRx: [rx], nearRx: [near] });
  /* Pictionary: the same word (same label → same recording), drawn in pencil */
  const SK = (w) => ({ label: WORDS[w].label, img: "sketch-" + w, say: WORDS[w].say });
  const p3 = (say, a, b, c) => ({ say, opts: [a, b, c], answer: 0 });
  const TS = (near, w, two) => (near ? "q-these-" : "q-those-") + w + (two ? "-2" : "");
  /* square answer cards (Which picture?, QA 12-19): bigger on a phone; far = the toys up in the far corner */
  const SQ = (near, w) => (near ? "opt-these-" : "opt-those-") + w + "-2";
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  /* listen ✓/✗: a wrong sentence changes ONE thing — near ↔ far (these / those), or the toy */
  const tf = (pic, say, ok, fix) => ({ prompt: { img: pic, say }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix, after: ok ? null : fix });
  /* the girl asks, the boy answers (the B2 voices) → the card that fits */
  const pickQA = (q, a, right, w1, w2) => ({ prompt: { say: [{ text: q, who: "girl" }, { text: a, who: "boy" }] }, opts: [right, w1, w2].map((k) => ({ img: k })), answer: 0 });

  const WORDS = {
    balloon:  W("a balloon",       "balloon",  [" balloon", " baloon", " ballon"],                     ["balloon|baloon|ballon"]),
    kite:     W("a kite",          "kite",     [" kite", " kites", " kight"],                          ["\\bkites?\\b"]),
    pinwheel: W("a pinwheel",      "pinwheel", [" pinwheel", " pin wheel", " pinwheels", " pin will"], ["pin ?wheel|pin will"]),
    scooter:  W("a scooter",       "scooter",  [" scooter", " scooters", " scuter"],                   ["scooter|scuter"]),
    skate:    W("a skateboard",    "skate",    [" skateboard", " skate board", " skateboards"],        ["skate"]),
    puzzle:   W("a puzzle",        "puzzle",   [" puzzle", " puzzles", " pazzle"],                     ["puzzle|pazzle"]),
    game:     W("a board game",    "game",     [" board game", " boardgame", " bored game", " board games"], ["board ?games?|bored game"]),
    blocks:   W("building blocks", "blocks",   [" building block", " blocks", " block"],               ["block"])
  };
  const VOCAB = Object.keys(WORDS);
  /* Pop the balloons: the practice faces (QA 12-19) — same label → same recording, new picture */
  const BB = Object.fromEntries(VOCAB.map((w) => ["bb-" + w, Object.assign({}, WORDS[w], { img: "item-" + w + "-2" })]));

  window.LESSON = {
    id: "B3",
    unit: "Unit B · Toys",
    title: "Indoor & Outdoor Fun",
    subtitle: "Lesson 3 · These and those",
    skills: ["L", "S"],
    img: "assets/b3/img/",
    aud: "assets/b3/audio/",
    finishLine: "Hooray! You know all the inside and outside toys!",
    wordCards: "below",   /* the toys are already in the picture → the word cards sit under it (as B1) */

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "item-kite",     awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "scene-these",   awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "fl-park-those", awning: "#4aa3a2" }
    ],
    focus: {
      "scene-toys": { x: 0, y: 0, w: 100, h: 100 },
      "scene-these": { x: 4, y: 6, w: 70, h: 92 }, "scene-those": { x: 4, y: 6, w: 94, h: 92 }
    },
    mapDeco: [
      { img: "item-balloon", x: 74, y: 4, r: 8 },
      { img: "item-pinwheel", x: 6, y: 44, r: -6 },
      { img: "item-blocks", x: 82, y: 78, r: 6 }
    ],

    /* ---------- Vocabulary: 8 indoor & outdoor toys (Set 2) + the plural words of the answers + the pencil drawings ---------- */
    words: Object.assign({}, WORDS, {
      "pl-balloon":  PL("balloons",       "balloon",  "\\bballoons\\b", "balloon"),
      "pl-kite":     PL("kites",          "kite",     "\\bkites\\b", "\\bkites?\\b"),
      "pl-pinwheel": PL("pinwheels",      "pinwheel", "pin ?wheels\\b", "pin ?wheel"),
      "pl-scooter":  PL("scooters",       "scooter",  "\\bscooters\\b", "scooter"),
      "pl-skate":    PL("skateboards",    "skate",    "skate ?boards\\b", "skate"),
      "pl-puzzle":   PL("puzzles",        "puzzle",   "\\bpuzzles\\b", "puzzle"),
      "pl-game":     PL("board games",    "game",     "(board|bored) ?games\\b", "board ?game|bored game|\\bgames?\\b"),
      "pl-blocks":   PL("building blocks", "blocks",  "\\bblocks\\b", "block"),
      "sk-balloon": SK("balloon"), "sk-kite": SK("kite"), "sk-pinwheel": SK("pinwheel"), "sk-scooter": SK("scooter"),
      "sk-skate": SK("skate"), "sk-puzzle": SK("puzzle"), "sk-game": SK("game"), "sk-blocks": SK("blocks")
    }, BB),
    /* the pairs the class mixes up: kite ↔ pinwheel (wind toys), scooter ↔ skateboard (wheels), puzzle ↔ board game / building blocks (table toys) */
    confusable: { balloon: "kite", kite: "pinwheel", pinwheel: "kite", scooter: "skate", skate: "scooter", puzzle: "game", game: "puzzle", blocks: "puzzle",
      "bb-balloon": "bb-kite", "bb-kite": "bb-pinwheel", "bb-pinwheel": "bb-kite", "bb-scooter": "bb-skate", "bb-skate": "bb-scooter", "bb-puzzle": "bb-game", "bb-game": "bb-puzzle", "bb-blocks": "bb-puzzle" },

    /* Mental model: indoor (the living room) | outdoor (the park) */
    street: {
      scene: "scene-toys",
      name: "Indoor and outdoor",
      carts: [
        { id: "in",  name: "Indoor",  scene: "scene-toys", focus: { x: 0, y: 30, w: 42, h: 70 },  foods: ["blocks", "puzzle", "game"], hot: { x: 1, y: 40, w: 38, h: 58 } },
        { id: "out", name: "Outdoor", scene: "scene-toys", focus: { x: 40, y: 0, w: 60, h: 100 }, foods: ["kite", "balloon", "scooter", "skate", "pinwheel"], hot: { x: 42, y: 4, w: 56, h: 92 } }
      ]
    },

    blocks: [
      {
        id: "vocab",
        name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Indoor and outdoor fun", skipLabel: "Go to the toys ▶",
            cues: [
              { scene: "scene-toys", line: { text: "Hello! Let's play! Some toys are for inside. Some toys are for outside.", who: "kim" } },
              { scene: "scene-toys", focus: { x: 0, y: 66, w: 24, h: 34 }, clear: true, food: "blocks", wordFirst: true, line: { text: "Look! Building blocks." } },
              { scene: "scene-toys", focus: { x: 18, y: 66, w: 24, h: 34 }, clear: true, food: "puzzle", wordFirst: true, line: { text: "Here is a puzzle." } },
              { scene: "scene-toys", focus: { x: 6, y: 40, w: 30, h: 34 }, clear: true, food: "game", wordFirst: true, line: { text: "Here is a board game." } },
              { scene: "scene-toys", focus: { x: 40, y: 2, w: 24, h: 38 }, clear: true, food: "kite", wordFirst: true, line: { text: "Here is a kite." } },
              { scene: "scene-toys", focus: { x: 58, y: 2, w: 24, h: 38 }, clear: true, food: "balloon", wordFirst: true, line: { text: "Here is a balloon." } },
              { scene: "scene-toys", focus: { x: 40, y: 60, w: 24, h: 40 }, clear: true, food: "scooter", wordFirst: true, line: { text: "Here is a scooter." } },
              { scene: "scene-toys", focus: { x: 58, y: 66, w: 26, h: 34 }, clear: true, food: "skate", wordFirst: true, line: { text: "Here is a skateboard." } },
              { scene: "scene-toys", focus: { x: 78, y: 60, w: 22, h: 40 }, clear: true, food: "pinwheel", wordFirst: true, line: { text: "Here is a pinwheel." } },
              { scene: "scene-toys", clear: true, line: { text: "Now it's your turn. Tap inside or outside!", who: "kim" } }
            ] },

          { type: "explore", id: "v-explore", title: "Indoor and outdoor", instruction: "Tap inside or outside. Then tap the toys and listen.", readyWhen: "always" },

          /* P1 · Listening — Pop the balloons (Ex1 Listen & tick): the confusable toy is always there */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Pop the balloons", instruction: "Listen. Pop the right balloon!",
            intro: "Listen to the toy. Then pop the right balloon!",
            targets: Object.keys(BB), pool: Object.keys(BB), options: 3 },

          /* P2 · Speaking — Pictionary (Ex3): a pencil drawing → say the toy */
          { type: "say", id: "v-p2", skill: "S", title: "Pictionary", instruction: "Look at the drawing. What is it? Say it!",
            intro: "Let's play Pictionary! Look at the drawing. Say the toy! I'm listening!",
            ask: "What is it? Say it!", doneLine: "Well done! You guessed all the drawings!",
            items: ["sk-kite", "sk-scooter", "sk-puzzle", "sk-pinwheel", "sk-game", "sk-balloon"] },

          /* P3 · Listening — One or two? (Ex3 1 toy / 2 toys): "a kite" or "kites" → 1 of 3 cards. A wrong card changes ONE thing: how many, or the toy */
          { type: "pick", id: "v-p3", skill: "L", title: "One or two?", instruction: "Listen. One or two? Tap the picture!",
            intro: "Listen! One toy or two toys? Kite or kites? Tap the right picture!",
            items: [
              p3("kites", "two-kite", "one-kite", "two-pinwheel"),
              p3("a scooter", "one-scooter", "two-scooter", "one-skate"),
              p3("balloons", "two-balloon", "one-balloon", "two-kite"),
              p3("a pinwheel", "one-pinwheel", "two-pinwheel", "one-kite"),
              p3("skateboards", "two-skate", "one-skate", "two-scooter"),
              p3("a puzzle", "one-puzzle", "two-puzzle", "one-game"),
              p3("board games", "two-game", "one-game", "two-puzzle"),
              p3("a balloon", "one-balloon", "two-balloon", "one-pinwheel")
            ] },

          { type: "recap", id: "v-recap", title: "Your toy words", heading: "Toy words", words: VOCAB }
        ]
      },

      /* ============================ GRAMMAR: These are … (near) / Those are … (far) ============================ */
      {
        id: "grammar",
        name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "These and those", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-these", line: { text: "Look! Two skateboards. The girl is near them." } },
              { scene: "scene-these", bubble: { text: "These are skateboards.", x: 34, y: 8 }, strip: "<b>These</b> are skateboards.", line: { text: "These are skateboards.", who: "girl" } },
              { scene: "scene-those", line: { text: "Now look! The girl is far away from the skateboards." } },
              { scene: "scene-those", bubble: { text: "Those are skateboards.", x: 50, y: 8 }, strip: "<b>Those</b> are skateboards.", line: { text: "Those are skateboards.", who: "girl" } },
              { scene: "q-these-kite", strip: "<b>These</b> are kites.", line: { text: "The kites are near the hand. These are kites." } },
              { scene: "q-those-kite", strip: "<b>Those</b> are kites.", line: { text: "The kites are far away. Those are kites." } },
              { scene: "scene-toys", strip: "near → <b>these</b> · far → <b>those</b> · kite → kite<b>s</b>",
                line: { text: "Near: these. Far away: those. One kite, two kites! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "These are", img: "hand-point-these-balloon", full: "These are balloons.", short: "These are balloons." },
              { chunk: "Those are", img: "hand-point-those-balloon", full: "Those are balloons.", short: "Those are balloons." },
              { chunk: "These are", img: "hand-point-these-scooter", full: "These are scooters.", short: "These are scooters." },
              { chunk: "Those are", img: "hand-point-those-scooter", full: "Those are scooters.", short: "Those are scooters." }
            ] },

          /* P1 · Listening — Right or silly? (Ex4 These or those?): the card + a sentence → ✓ / ✗ */
          { type: "choose", id: "g-p1", skill: "L", title: "Right or silly?", layout: "mark",
            intro: "Listen to the sentence. Look at the hand. Is it right, or silly? Tap tick or cross!",
            items: [
              tf(TS(1, "puzzle", 1), "These are puzzles.", true),
              tf(TS(0, "kite", 1), "These are kites.", false, "Those are kites."),
              tf(TS(1, "pinwheel", 1), "These are kites.", false, "These are pinwheels."),
              tf(TS(0, "game", 1), "Those are board games.", true),
              tf(TS(1, "blocks", 1), "Those are building blocks.", false, "These are building blocks."),
              tf(TS(0, "skate", 1), "Those are scooters.", false, "Those are skateboards."),
              tf(TS(1, "balloon", 1), "These are balloons.", true),
              tf(TS(0, "scooter", 1), "Those are scooters.", true)
            ] },

          /* P2 · Speaking — These or those? (Ex4 + Ex7): a hand card → "These are … / Those are …" (+ -s). these ↔ those mixed up → its own hint */
          { type: "answer", id: "g-p2", skill: "S", title: "These or those?",
            intro: "Look at the hand and the toys. Near or far? Say: These are… or Those are…",
            whoLine: "Look at the hand! Near: these. Far away: those.",
            beLine: "Full sentence, please! These are… Those are… One kite, two kites!",
            items: [
              { s: "these", img: TS(1, "kite", 1), foods: ["pl-kite"], q: "Near or far? Say it!" },
              { s: "those", img: TS(0, "puzzle", 1), foods: ["pl-puzzle"], q: "Near or far? Say it!" },
              { s: "those", img: TS(0, "pinwheel", 1), foods: ["pl-pinwheel"], q: "Near or far? Say it!" },
              { s: "these", img: TS(1, "skate", 1), foods: ["pl-skate"], q: "Near or far? Say it!" },
              { s: "those", img: TS(0, "balloon", 1), foods: ["pl-balloon"], q: "Near or far? Say it!" },
              { s: "these", img: TS(1, "game", 1), foods: ["pl-game"], q: "Near or far? Say it!" }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Right or silly?"], ["g-p2", "🗣️ These or those?"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk): What are these / those? — They are … ======================= */
      {
        id: "fl",
        name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "What are these?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "fl-garage-these", line: { text: "Look! The girl points at the scooters. They are near." } },
              { scene: "fl-garage-these", bubble: { text: "What are these?", x: 3, y: 6 }, strip: "<span class='q'>What are these?</span>", line: { text: "What are these?", who: "girl" } },
              { scene: "fl-garage-these", bubble: { text: "They are scooters.", x: 46, y: 6 }, strip: "<span class='q'>What are these?</span><br><b>They are scooters.</b>", line: { text: "They are scooters.", who: "boy" } },
              { scene: "fl-room-those", line: { text: "Now she points at the board games. They are far away, on the top shelf." } },
              { scene: "fl-room-those", bubble: { text: "What are those?", x: 46, y: 6 }, strip: "<span class='q'>What are those?</span>", line: { text: "What are those?", who: "girl" } },
              { scene: "fl-room-those", bubble: { text: "They are board games.", x: 46, y: 26 }, strip: "<span class='q'>What are those?</span><br><b>They are board games.</b>", line: { text: "They are board games.", who: "boy" } },
              { scene: "fl-park-those", line: { text: "In the park, the boy points at the kites. They are far away, in the sky." } },
              { scene: "fl-park-those", bubble: { text: "What are those?", x: 46, y: 6 }, strip: "<span class='q'>What are those?</span>", line: { text: "What are those?", who: "boy" } },
              { scene: "fl-park-those", bubble: { text: "They are kites.", x: 46, y: 26 }, strip: "<span class='q'>What are those?</span><br><b>They are kites.</b>", line: { text: "They are kites.", who: "girl" } },
              { scene: "scene-toys", strip: "<span class='q'>What are these / those?</span><br><b>They are …s.</b> · <b>These are …s.</b> · <b>Those are …s.</b>",
                line: { text: "You can say: They are… These are… Those are… Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "hand-point-these-puzzle", q: "What are these?", a: "They are puzzles.", chunk: "They are puzzles." },
              { img: "hand-point-those-pinwheel", q: "What are those?", a: "They are pinwheels.", chunk: "They are pinwheels." },
              { img: "hand-point-these-blocks", q: "What are these?", a: "These are building blocks.", chunk: "These are building blocks." },
              { img: "hand-point-those-skate", q: "What are those?", a: "Those are skateboards.", chunk: "Those are skateboards." }
            ] },

          /* P1 · Listening — Which picture? (Ex5): the girl asks, the boy answers → the card (near / far + toy) */
          { type: "choose", id: "f-p1", skill: "L", title: "Which picture?",
            instruction: "Listen to the question and the answer. Tap the picture!",
            intro: "Listen to the question and the answer. Which picture is it? Tap it!",
            items: [
              pickQA("What are those?", "They are kites.", SQ(0, "kite"), SQ(1, "kite"), SQ(0, "pinwheel")),
              pickQA("What are these?", "They are scooters.", SQ(1, "scooter"), SQ(0, "scooter"), SQ(1, "skate")),
              pickQA("What are these?", "They are board games.", SQ(1, "game"), SQ(0, "game"), SQ(1, "puzzle")),
              pickQA("What are those?", "They are balloons.", SQ(0, "balloon"), SQ(1, "balloon"), SQ(0, "kite")),
              pickQA("What are those?", "They are building blocks.", SQ(0, "blocks"), SQ(1, "blocks"), SQ(0, "puzzle")),
              pickQA("What are these?", "They are pinwheels.", SQ(1, "pinwheel"), SQ(0, "pinwheel"), SQ(1, "kite"))
            ] },

          /* P2 · Speaking — Answer the question (Ex7 Ask & answer): "What are these / those?" → "They are …s." (or These / Those are …s.) */
          { type: "answer", id: "f-p2", skill: "S", title: "Answer the question",
            intro: "Look at the picture. I ask: What are these? What are those? You answer: They are…",
            whoLine: "Look again! Near: these. Far away: those.",
            beLine: "Full sentence, please! They are… One kite, two kites!",
            items: [
              { s: "these", sAlt: ["they"], img: "fl-park-these", foods: ["pl-pinwheel"], model: "They are pinwheels.", q: "What are these?" },
              { s: "these", sAlt: ["they"], img: TS(1, "puzzle"), foods: ["pl-puzzle"], model: "They are puzzles.", q: "What are these?", whoLine: "Look at the hand! Near: these. Far away: those." },
              { s: "these", sAlt: ["they"], img: "fl-bedroom", foods: ["pl-blocks"], model: "They are building blocks.", q: "What are these?" },
              { s: "those", sAlt: ["they"], img: "fl-kites", foods: ["pl-kite"], model: "They are kites.", q: "What are those?" },
              { s: "those", sAlt: ["they"], img: TS(0, "skate"), foods: ["pl-skate"], model: "They are skateboards.", q: "What are those?", whoLine: "Look at the hand! Near: these. Far away: those." },
              { s: "these", sAlt: ["they"], img: TS(1, "balloon"), foods: ["pl-balloon"], model: "They are balloons.", q: "What are these?", whoLine: "Look at the hand! Near: these. Far away: those." }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Which picture?"], ["f-p2", "💬 Answer the question"]] }
        ]
      }
    ]
  };
})();
