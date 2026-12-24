/* EXPLORE Homework — Lesson pack
 * Unit B · Lesson 4 — Read and Write: Indoor & outdoor fun (Reading & Writing) · map: explore-unit-b/MAP-UNIT-B.md (B4, Thanh duyệt 2026-12-21)
 * Skills R, W only (decision #34): the word / sentence is read aloud only after the answer (decision #36).
 * Class L4 (slides 102 p., handout 9 p., cards, puzzles): Ex3 Complete the puzzle · Ex4 Unscramble · HW Fill in the blanks · Plural nouns
 *   · Grammar Are these / those …s? — Yes, they are! / No, they aren't. (slides 86–89) · Ex6 / HW Complete the answers · Ex8 Write answers.
 * Pictures (explore-unit-b/scripts/build_b4.py → assets/b4/img): puz-<w> the class puzzle cards (word label cut off) ·
 *   hand-point-these-<w> / hand-point-those-<w> the class "cards" convention of L4: the boy points at the toys next to him = THESE,
 *   the boy looks far away + an arrow to the toys = THOSE (cut-outs of the cards PDF) · g-room-* / g-park-* slides 86–89.
 *   The toys of the Watch / Explore: B3 (@b3/img). No generated pictures.
 * Voices: in the scenes the boy asks in the room and the girl in the park (as the slides); on the cards the girl asks, the boy answers.
 */
(function () {
  const B3 = (n) => "@b3/img/" + n;
  /* spell: the tricky letters in [ ] (class "Fill in the blanks") */
  const W = (label, spell, img) => ({ label, spell, img: B3("item-" + img), be: true });
  const WORDS = {
    balloon:  W("a balloon",       "a b[a]ll[oo]n",        "balloon"),
    kite:     W("a kite",          "a k[i]t[e]",           "kite"),
    pinwheel: W("a pinwheel",      "a p[i]nwh[ee]l",       "pinwheel"),
    scooter:  W("a scooter",       "a sc[oo]t[er]",        "scooter"),
    skate:    W("a skateboard",    "a sk[a]t[e]b[oa]rd",   "skate"),
    puzzle:   W("a puzzle",        "a p[u][zz]le",         "puzzle"),
    game:     W("a board game",    "a b[oa]rd g[a]m[e]",   "game"),
    blocks:   W("building blocks", "b[ui]lding bl[o]cks",  "blocks")
  };
  const VOCAB = Object.keys(WORDS);
  const BARE = (w) => WORDS[w].label.replace(/^an? /, "");
  const PL = { balloon: "balloons", kite: "kites", pinwheel: "pinwheels", scooter: "scooters", skate: "skateboards", puzzle: "puzzles", game: "board games", blocks: "building blocks" };
  /* gap words of Complete the conversation (only read, never pictured) */
  const X = (label) => ({ label });
  const GAPW = {
    "x-these": X("these"), "x-those": X("those"), "x-are": X("are"), "x-is": X("is"), "x-arent": X("aren't"),
    "x-are-c": X("Are"), "x-is-c": X("Is"), "x-they": X("they"), "x-it": X("it"),
    "x-pinwheels": X("pinwheels"), "x-pinwheel": X("pinwheel"), "x-games": X("games"), "x-game": X("game")
  };
  const CARD = (near, w) => (near ? "hand-point-these-" : "hand-point-those-") + w;

  /* V-P1 the puzzle picture → 1 of 3 words (the confusable word always there; skateboard ↔ board game share "board") */
  const puz = (w, a, b) => ({ prompt: { img: "puz-" + w, say: { word: w } }, opts: [w, a, b].map((x) => ({ text: BARE(x) })), answer: 0, tray: "puz-" + w });
  /* G-P1 read the question → Yes, they are. / No, they aren't. / the singular trap (Yes, it is. / No, it isn't.) — a "No" question names the confusable toy */
  const yn = (near, w, ask) => {
    const q = `Are ${near ? "these" : "those"} ${PL[ask]}?`, ok = ask === w;
    return { prompt: { img: CARD(near, w), text: q, say: [{ text: q, who: "girl" }, { text: ok ? "Yes, they are." : "No, they aren't. They are " + PL[w] + ".", who: "boy" }] },
             opts: [{ text: "Yes, they are." }, { text: "No, they aren't." }, { text: ok ? "Yes, it is." : "No, it isn't." }], answer: ok ? 0 : 1, fixedOrder: true, tray: CARD(near, w) };
  };
  /* F-P1 read the question → the answer (the wrong ones change ONE thing: the toy, they ↔ it, or the kind of answer) */
  const ask = (pic, q, right, wrong1, wrong2) => ({ prompt: { img: pic, text: q, say: [{ text: q, who: "girl" }, { text: right, who: "boy" }] },
    opts: [{ text: right }, { text: wrong1 }, { text: wrong2 }], answer: 0, tray: pic });
  const TOYS = B3("scene-toys");

  window.LESSON = {
    id: "B4",
    unit: "Unit B · Toys",
    title: "Read and Write: Indoor & Outdoor Fun",
    subtitle: "Lesson 4 · Are these / those …? (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/b4/img/",
    aud: "assets/b4/audio/",
    finishLine: "Hooray! You can read and write about indoor and outdoor toys!",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: "puz-kite",                awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "g-room-yes",              awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "hand-point-those-balloon", awning: "#4aa3a2" }
    ],
    focus: {
      [TOYS]: { x: 0, y: 0, w: 100, h: 100 },
      "g-room-yes": { x: 4, y: 8, w: 92, h: 88 }, "g-room-no": { x: 4, y: 8, w: 92, h: 88 },
      "g-park-yes": { x: 4, y: 4, w: 92, h: 92 }, "g-park-no": { x: 4, y: 4, w: 92, h: 92 }
    },
    mapDeco: [
      { img: B3("item-kite"), x: 74, y: 4, r: 8 },
      { img: B3("item-puzzle"), x: 6, y: 44, r: -6 },
      { img: B3("item-scooter"), x: 82, y: 78, r: 6 }
    ],
    words: Object.assign({}, WORDS, GAPW),
    confusable: { balloon: "kite", kite: "pinwheel", pinwheel: "kite", scooter: "skate", skate: "scooter", puzzle: "game", game: "puzzle", blocks: "puzzle" },
    wordCards: "below",
    /* B3's indoor | outdoor picture, now with the words to read */
    street: {
      scene: TOYS,
      name: "Indoor and outdoor",
      carts: [
        { id: "in",  name: "Indoor",  scene: TOYS, focus: { x: 0, y: 30, w: 42, h: 70 },  foods: ["blocks", "puzzle", "game"], hot: { x: 1, y: 40, w: 38, h: 58 } },
        { id: "out", name: "Outdoor", scene: TOYS, focus: { x: 40, y: 0, w: 60, h: 100 }, foods: ["kite", "balloon", "scooter", "skate", "pinwheel"], hot: { x: 42, y: 4, w: 56, h: 92 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read the 8 toy words, the tricky letters, one → many (-s) ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the toy words", skipLabel: "Go to the toys ▶",
            cues: [
              { scene: TOYS, line: { text: "Let's read the toy words! Look at the tricky letters.", who: "kim" } },
              { scene: TOYS, focus: { x: 0, y: 66, w: 24, h: 34 }, clear: true, food: "blocks", wordFirst: true, line: { text: "Building blocks. U and I in building. O in blocks." } },
              { scene: TOYS, focus: { x: 18, y: 66, w: 24, h: 34 }, clear: true, food: "puzzle", wordFirst: true, line: { text: "Puzzle. Double Z in the middle." } },
              { scene: TOYS, focus: { x: 6, y: 40, w: 30, h: 34 }, clear: true, food: "game", wordFirst: true, line: { text: "Board game. Two words. O and A in board." } },
              { scene: TOYS, focus: { x: 40, y: 2, w: 24, h: 38 }, clear: true, food: "kite", wordFirst: true, line: { text: "Kite. An I in the middle, an E at the end." } },
              { scene: TOYS, focus: { x: 58, y: 2, w: 24, h: 38 }, clear: true, food: "balloon", wordFirst: true, line: { text: "Balloon. Double L and double O." } },
              { scene: TOYS, focus: { x: 40, y: 60, w: 24, h: 40 }, clear: true, food: "scooter", wordFirst: true, line: { text: "Scooter. Double O, then E and R." } },
              { scene: TOYS, focus: { x: 58, y: 66, w: 26, h: 34 }, clear: true, food: "skate", wordFirst: true, line: { text: "Skateboard. Skate and board, one word!" } },
              { scene: TOYS, focus: { x: 78, y: 60, w: 22, h: 40 }, clear: true, food: "pinwheel", wordFirst: true, line: { text: "Pinwheel. Pin and wheel. Double E in wheel." } },
              { scene: TOYS, clear: true, strip: "a kite → kite<b>s</b> · a balloon → balloon<b>s</b>", line: { text: "One kite, two kites. For two or more, add an S!" } },
              { scene: TOYS, clear: true, line: { text: "Now tap inside or outside. Read and listen!", who: "kim" } }
            ] },
          { type: "explore", id: "v-explore", title: "Read the toys", instruction: "Tap inside or outside. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Complete the puzzles (class Ex3 + the puzzle cards): picture → 1 of 3 words (B2 was word → picture) */
          { type: "choose", id: "v-p1", skill: "R", title: "Complete the puzzles",
            intro: "Look at the puzzle. Read the words. Tap the right word!",
            items: [
              puz("kite", "pinwheel", "balloon"), puz("skate", "scooter", "game"), puz("puzzle", "game", "blocks"), puz("balloon", "kite", "pinwheel"),
              puz("scooter", "skate", "kite"), puz("game", "skate", "puzzle"), puz("pinwheel", "kite", "balloon"), puz("blocks", "puzzle", "game")
            ] },

          /* P2 · Writing — Missing letters (HW Fill in the blanks): the gaps sit on the tricky letters, not where the handout put them */
          { type: "spell", id: "v-p2", skill: "W", title: "Missing letters",
            intro: "Some letters are missing. Tap the letters to finish the word!",
            items: [
              { word: "balloon", gaps: [1, 4, 5], decoys: "eu" },
              { word: "pinwheel", gaps: [1, 5, 6], decoys: "ya" },
              { word: "scooter", gaps: [2, 3, 5, 6], decoys: "ua" },
              { word: "skate", gaps: [2, 4, 6, 7], decoys: "io" },
              { word: "puzzle", gaps: [1, 2, 3], decoys: "as" },
              { word: "blocks", gaps: [1, 2, 11], decoys: "ae" }
            ] },

          { type: "recap", id: "v-recap", title: "Your toy words", heading: "Toy words to read", words: VOCAB,
            scores: [["v-p1", "🧩 Complete the puzzles"], ["v-p2", "🔤 Missing letters"]] }
        ]
      },

      /* ============================ GRAMMAR: Are these / those …s? — Yes, they are. / No, they aren't. ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Are these blocks?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "g-room-yes", line: { text: "Look! The building blocks are near. He asks: Are these…?" } },
              { scene: "g-room-yes", bubble: { text: "Are these building blocks?", x: 3, y: 6 }, strip: "<span class='q'>Are these building blocks?</span>", line: { text: "Are these building blocks?", who: "boy" } },
              { scene: "g-room-yes", bubble: { text: "Yes, they are!", x: 58, y: 6 }, strip: "<span class='q'>Are these building blocks?</span><br><b>Yes, they are!</b>", line: { text: "Yes, they are!", who: "girl" } },
              { scene: "g-room-no", bubble: { text: "Are these puzzles?", x: 3, y: 6 }, strip: "<span class='q'>Are these puzzles?</span>", line: { text: "Are these puzzles?", who: "boy" } },
              { scene: "g-room-no", bubble: { text: "No, they aren't.", x: 58, y: 6 }, strip: "<span class='q'>Are these puzzles?</span><br><b>No, they aren't.</b>", line: { text: "No, they aren't.", who: "girl" } },
              { scene: "g-park-no", line: { text: "Now look up! The balloons are far away. She asks: Are those…?" } },
              { scene: "g-park-no", bubble: { text: "Are those kites?", x: 3, y: 6 }, strip: "<span class='q'>Are those kites?</span>", line: { text: "Are those kites?", who: "girl" } },
              { scene: "g-park-no", bubble: { text: "No, they aren't.", x: 40, y: 6 }, strip: "<span class='q'>Are those kites?</span><br><b>No, they aren't.</b>", line: { text: "No, they aren't.", who: "boy" } },
              { scene: "g-park-yes", bubble: { text: "Are those balloons?", x: 3, y: 6 }, strip: "<span class='q'>Are those balloons?</span>", line: { text: "Are those balloons?", who: "girl" } },
              { scene: "g-park-yes", bubble: { text: "Yes, they are!", x: 40, y: 6 }, strip: "<span class='q'>Are those balloons?</span><br><b>Yes, they are!</b>", line: { text: "Yes, they are!", who: "boy" } },
              { scene: "g-park-yes", strip: "<b>Are these</b> …s? · <b>Are those</b> …s?<br><b>Yes, they are.</b> · <b>No, they aren't.</b>",
                line: { text: "Are these…? Are those…? Yes, they are. No, they aren't. Now tap a card and listen!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "Are these", img: CARD(1, "kite"), full: "Are these kites? Yes, they are.", short: "Are these kites?", rest: "Yes, they are." },
              { chunk: "No, they aren't.", img: CARD(1, "game"), full: "Are these puzzles? No, they aren't.", short: "Are these puzzles?", rest: "No, they aren't." },
              { chunk: "Are those", img: CARD(0, "scooter"), full: "Are those skateboards? No, they aren't.", short: "Are those skateboards?", rest: "No, they aren't." },
              { chunk: "Yes, they are.", img: CARD(0, "balloon"), full: "Are those balloons? Yes, they are.", short: "Are those balloons?", rest: "Yes, they are." }
            ] },

          /* P1 · Reading — Yes or no? (the class cards: the boy + the toys + a question): a "No" question names the confusable toy; the 3rd answer is the singular trap */
          { type: "choose", id: "g-p1", skill: "R", title: "Yes or no?",
            intro: "Look at the boy and the toys. Read the question. Tap the right answer!",
            items: [
              yn(1, "puzzle", "puzzle"), yn(0, "kite", "pinwheel"), yn(1, "scooter", "skate"), yn(0, "game", "game"),
              yn(1, "balloon", "balloon"), yn(0, "blocks", "puzzle"), yn(1, "pinwheel", "kite"), yn(0, "skate", "skate")
            ] },

          /* P2 · Writing — Write the question (class Ex7 / HW): the answer is given, build the question; traps: these ↔ those, is ↔ are, the missing -s */
          { type: "build", id: "g-p2", skill: "W", title: "Write the question",
            intro: "Look at the boy and the toys. Read the answer. Build the question!",
            items: [
              { img: CARD(0, "pinwheel"), question: "Yes, they are.", tiles: ["Are", "those", "pinwheels?"], decoys: ["these", "Is"],
                whyWrong: { "these": "Look! The pinwheels are far away. Those!", "Is": "Pinwheels — two of them. Are!" } },
              { img: CARD(1, "blocks"), question: "Yes, they are.", tiles: ["Are", "these", "building blocks?"], decoys: ["those", "Is"],
                whyWrong: { "those": "Look! The building blocks are near. These!", "Is": "Building blocks — many blocks. Are!" } },
              { img: CARD(1, "skate"), question: "Yes, they are.", tiles: ["Are", "these", "skateboards?"], decoys: ["those", "skateboard?"],
                whyWrong: { "those": "Look! The skateboards are near. These!", "skateboard?": "Two skateboards — add an S!" } },
              { img: CARD(0, "game"), question: "They are board games.", tiles: ["What", "are", "those?"], decoys: ["these?", "is"],
                whyWrong: { "these?": "Look! The board games are far away. Those!", "is": "The answer is: They are board games. So ask: What are those?" } },
              { img: CARD(0, "kite"), question: "Yes, they are.", tiles: ["Are", "those", "kites?"], decoys: ["Is", "kite?"],
                whyWrong: { "Is": "Kites — two of them. Are!", "kite?": "Two kites — add an S!" } },
              { img: CARD(1, "balloon"), question: "They are balloons.", tiles: ["What", "are", "these?"], decoys: ["those?", "is"],
                whyWrong: { "those?": "Look! The balloons are near. These!", "is": "The answer is: They are balloons. So ask: What are these?" } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Yes or no?"], ["g-p2", "🧱 Write the question"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (short R&W review, decision #35): What are …? / Are …? mixed ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: CARD(1, "puzzle"), q: "What are these?", a: "They are puzzles.", chunk: "They are puzzles." },
              { img: CARD(0, "kite"), q: "Are those kites?", a: "Yes, they are.", chunk: "Yes, they are." },
              { img: CARD(0, "pinwheel"), q: "Are those kites?", a: "No, they aren't. They are pinwheels.", chunk: "No, they aren't." },
              { img: CARD(1, "scooter"), q: "What are these?", a: "They are scooters.", chunk: "They are scooters." }
            ] },

          /* P1 · Reading — Write answers (HW Complete the answers): What / Are questions → the answer */
          { type: "choose", id: "f-p1", skill: "R", title: "Write answers", layout: "stack",
            intro: "Read the question. Tap the right answer!",
            items: [
              ask(CARD(1, "game"), "What are these?", "They are board games.", "They are puzzles.", "Yes, they are."),
              ask(CARD(0, "balloon"), "Are those balloons?", "Yes, they are.", "No, they aren't.", "Yes, it is."),
              ask(CARD(0, "skate"), "What are those?", "They are skateboards.", "It is a skateboard.", "They are scooters."),
              ask(CARD(1, "kite"), "Are these pinwheels?", "No, they aren't.", "Yes, they are.", "No, it isn't."),
              ask(CARD(1, "blocks"), "What are these?", "They are building blocks.", "They are board games.", "No, they aren't."),
              ask(CARD(0, "puzzle"), "Are those puzzles?", "Yes, they are.", "No, they aren't.", "Yes, it is.")   /* not "They are puzzles." — also true (QA 12-21) */
            ] },

          /* P2 · Writing — Complete the conversation (the picture is small here → conv cards: bigger far toys, QA 12-21) (gaptext, ≤3 gaps a page, decision #55): these / those, are / aren't, the -s */
          { type: "gaptext", id: "f-p2", skill: "W", title: "Complete the conversation", heading: "Complete the conversation", wordsOnly: true, showPic: true,
            intro: "Look at the picture. Read the question and the answer. Tap the word that fits the gap!",
            pages: [
              { img: "hand-point-conv-those-pinwheel", text: "Are {x-those|x-these} kites? No, they {x-arent|x-are}. They are {x-pinwheels|x-pinwheel}.", line: "Are those kites? No, they aren't. They are pinwheels." },
              { img: CARD(1, "game"), text: "What are {x-these|x-those}? They {x-are|x-is} board {x-games|x-game}.", line: "What are these? They are board games." },
              { img: "hand-point-conv-those-scooter", text: "{x-are-c|x-is-c} those scooters? Yes, {x-they|x-it} {x-are|x-is}!", line: "Are those scooters? Yes, they are!" }
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Write answers"], ["f-p2", "✏️ Complete the conversation"]] }
        ]
      }
    ]
  };
})();
