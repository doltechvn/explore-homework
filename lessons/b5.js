/* EXPLORE Homework — Lesson pack
 * Unit B · Lesson 5 — Tidy-up time: revision (L, S, R, W) · map: explore-unit-b/MAP-UNIT-B.md (B5, Thanh duyệt 2026-12-22)
 * Class L5 "At home revision" (slides 63 p., handout 19 p., stickers, cards): Ex1 Bingo · Ex5 Odd one out · Ex6 Let's put the toys away ·
 *   Grammar this / that / these / those (slides 26–29) · Ex7 Fill in the gap · HW Look and read ✓ ✗ · Ex8–9 Answer the questions ·
 *   Ex10 Choose the correct question & answer · Ex11 Ask and answer.
 * Pictures (assets/b5/img):
 *   item-<w> the 16 toys of the L5 slides · item-wc-<w> the word on the class card · box-* the handout Ex6 boxes with their toys ·
 *   scene-mess (slide 24 blurred, 7 big toys: explore-unit-b/scripts/scene_mess_b1.py, Thanh 12-23) / scene-tidy · g-this / g-these / g-that / g-those slides 26–29 (explore-unit-b/scripts/build_b5.py) ·
 *   nf-<form>-<w> / nt-<form>-<w>: 36 whole drawn scenes (Image Pipeline, tools/image-jobs-b5.json, Thanh 12-22 "vẽ lại, vẽ kiểu scene"):
 *   the L5 boy points at the toy(s) right next to him = this / these, or far away at the back of the room / park = that / those.
 *   nf-* = Grammar (also the speaking board), nt-* = Let's Talk.
 * Language: B1 this / that · B2 Is this / that …? · B3 these / those, What are …? · B4 Are these / those …? — all mixed.
 * Speaking words: the B1 / B3 words (same labels → the same recordings, same answer checks).
 */
(function () {
  /* toy words (labels as B1 / B3 → their recordings) · sayRx / nearRx: the B1 / B3 checks of the answers */
  const W = (label, img, group, say, rx, near) => ({ label, img: "item-" + img, be: true, group, say, sayRx: rx, nearRx: near });
  const WORDS = {
    teddy:   W("a teddy bear",     "teddy",   "friends", [" teddy", " tedi", " teddie"],     ["\\ba (teddy|tedi|teddie)"],  ["teddy|tedi|teddie|bear"]),
    doll:    W("a doll",           "doll",    "friends", [" doll", " dolls", " dole", " dolly"], ["\\ba (doll|dole|dolly)\\b"], ["\\b(doll|dole|dolly)\\b"]),
    robot:   W("a robot",          "robot",   "friends", [" robot", " robert", " robots"],    ["\\ba (robot|robert)"],       ["robot|robert"]),
    dino:    W("a dinosaur",       "dino",    "friends", [" dinosaur", " dino", " dinosaurs"], ["\\ba (dinosaur|dino)"],     ["dinosaur|dino"]),
    alien:   W("an alien",         "alien",   "friends", [" alien", " alian", " aliens"],     ["\\band? (alien|alian)"],     ["alien|alian"]),
    monster: W("a monster",        "monster", "friends", [" monster"],                        ["\\ba monsters?\\b"],         ["monster"]),
    puppet:  W("a puppet",         "puppet",  "friends", [" puppet", " puppets", " poppet"],  ["\\ba (puppet|poppet)"],      ["puppet|poppet"]),
    figure:  W("an action figure", "figure",  "friends", [" action figure", " action figures", " action"], ["\\band? action"], ["action"]),
    blocks:  W("building blocks",  "blocks",  "indoor",  [" building block", " blocks", " block"], null, ["block"]),
    puzzle:  W("a puzzle",         "puzzle",  "indoor",  [" puzzle", " puzzles", " pazzle"],  null, ["puzzle|pazzle"]),
    game:    W("a board game",     "game",    "indoor",  [" board game", " boardgame", " bored game"], null, ["board ?games?|bored game"]),
    kite:    W("a kite",           "kite",    "outdoor", [" kite", " kites"],                 null, ["\\bkites?\\b"]),
    balloon: W("a balloon",        "balloon", "outdoor", [" balloon", " baloon", " ballon"],  null, ["balloon|baloon|ballon"]),
    pinwheel: W("a pinwheel",      "pinwheel", "outdoor", [" pinwheel", " pin wheel"],        null, ["pin ?wheel|pin will"]),
    scooter: W("a scooter",        "scooter", "outdoor", [" scooter", " scooters"],           null, ["scooter|scuter"]),
    skate:   W("a skateboard",     "skate",   "outdoor", [" skateboard", " skate board"],     null, ["skate"])
  };
  const VOCAB = Object.keys(WORDS);
  const BARE = (w) => WORDS[w].label.replace(/^an? /, "");
  /* Put the toys away: the word printed on the class card (read the word — no toy picture), and the 3 boxes */
  const CARDS = Object.fromEntries(VOCAB.map((w) => ["s-" + w, { label: WORDS[w].label, img: "item-wc-" + w, group: WORDS[w].group }]));
  const BOXES = { "box-friends": { label: "My toy friends", img: "box-friends" }, "box-indoor": { label: "Indoor games", img: "box-indoor" }, "box-outdoor": { label: "Outdoor fun", img: "box-outdoor" } };
  /* plural words of the spoken answers (B3): the -s is checked; a missing -s gets the item's own hint (QA 12-22) */
  const PL = (label, img, rx, near) => ({ label, img: "item-" + img, be: true, say: [" " + label], sayRx: [rx], nearRx: [near] });
  const PLW = {
    "pl-scooter": PL("scooters", "scooter", "\\bscooters\\b", "scooter|scuter"),
    "pl-puppet": PL("puppets", "puppet", "\\b(puppets|poppets)\\b", "puppet|poppet")
  };
  const N = (form, w) => "nf-" + form + "-" + w;   /* Grammar scenes */
  const T = (form, w) => "nt-" + form + "-" + w;   /* Let's Talk scenes */
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  /* V-P2 read 4 words → the one that is not in the same box; Kim says why after the answer */
  const odd = (right, others, why) => ({ prompt: { text: "Odd one out!" }, opts: [right].concat(others).map((w) => ({ text: BARE(w) })), answer: 0,
    after: [{ text: why, who: "kim" }] });
  /* V-P3 bingo: listen to the word → 1 of 4 toys (the confusable toy always there) */
  const bingo = (w, a, b, c) => ({ say: WORDS[w].label, opts: [w, a, b, c].map((x) => "item-" + x), answer: 0 });
  /* G-P1 Fill in the gap (Ex7): the card + "___ is a robot." → This / That / These / Those */
  const FORMS = ["This", "That", "These", "Those"];
  const gap = (form, w, rest) => ({ prompt: { img: N(form, w), text: "___ " + rest, say: form[0].toUpperCase() + form.slice(1) + " " + rest },
    opts: FORMS.map((t) => ({ text: t })), answer: FORMS.indexOf(form[0].toUpperCase() + form.slice(1)), fixedOrder: true,
    fix: form[0].toUpperCase() + form.slice(1) + " " + rest });   /* the green sheet shows the whole sentence (the side layout hides the gap line under it) */
  /* G-P2 Look and read ✓ ✗: a wrong sentence changes ONE thing (near ↔ far, one ↔ two, or the toy) */
  const tf = (pic, text, ok, fix) => ({ prompt: { img: pic, text, say: text }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true,
    fix: ok ? null : fix, after: ok ? null : fix });
  /* F-P1 listen to the boy's question → his friend's answer. Two options fit the picture (a What answer and a Yes / No answer),
   * so the child must hear What or Is / Are; the third changes ONE thing (one ↔ two, or the toy) — QA 12-22 */
  const listen = (pic, q, right, w1, w2, full) => ({ prompt: { img: pic, say: [{ text: q, who: "boy" }] },
    opts: [{ text: right }, { text: w1 }, { text: w2 }], answer: 0, after: [{ text: full || right, who: "girl" }] });

  window.LESSON = {
    id: "B5",
    unit: "Unit B · Toys",
    title: "Tidy-up Time",
    subtitle: "Lesson 5 · Revision",
    skills: ["L", "S", "R", "W"],
    img: "assets/b5/img/",
    aud: "assets/b5/audio/",
    finishLine: "Hooray! The toys are tidy, and you know them all!",
    wordCards: "below",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "scene-tidy",  awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "g-those",     awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: T("this", "puppet"), awning: "#4aa3a2" }
    ],
    focus: {
      "scene-mess": { x: 0, y: 0, w: 100, h: 100 }, "scene-tidy": { x: 0, y: 10, w: 100, h: 90 },
      "g-this": { x: 4, y: 20, w: 70, h: 80 }, "g-these": { x: 4, y: 20, w: 74, h: 80 },
      "g-that": { x: 4, y: 0, w: 96, h: 100 }, "g-those": { x: 4, y: 0, w: 96, h: 100 }
    },
    mapDeco: [
      { img: "item-teddy", x: 74, y: 4, r: 8 },
      { img: "item-kite", x: 6, y: 44, r: -6 },
      { img: "item-blocks", x: 82, y: 78, r: 6 }
    ],
    words: Object.assign({}, WORDS, CARDS, BOXES, PLW),
    confusable: { teddy: "dino", dino: "teddy", doll: "puppet", puppet: "doll", robot: "figure", figure: "robot", alien: "monster", monster: "alien",
      kite: "pinwheel", pinwheel: "kite", balloon: "kite", scooter: "skate", skate: "scooter", puzzle: "game", game: "puzzle", blocks: "puzzle" },

    blocks: [
      /* ============================ VOCABULARY: the 16 toys in 3 boxes ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Tidy-up time!", skipLabel: "Go to the boxes ▶",
            cues: [
              { scene: "scene-mess", line: { text: "Oh no! The toys are everywhere! Let's put the toys away.", who: "kim" } },
              { scene: "scene-tidy", line: { text: "Look! Three boxes: My toy friends, Indoor games and Outdoor fun.", who: "kim" } },
              { scene: "scene-tidy", focus: { x: 0, y: 10, w: 36, h: 90 }, strip: "<b>My toy friends</b>",
                line: { text: "My toy friends: a teddy bear, a doll, a robot, a dinosaur, an alien, a monster, a puppet and an action figure." } },
              { scene: "scene-tidy", focus: { x: 32, y: 10, w: 36, h: 90 }, strip: "<b>Indoor games</b>",
                line: { text: "Indoor games: building blocks, a puzzle and a board game." } },
              { scene: "scene-tidy", focus: { x: 64, y: 10, w: 36, h: 90 }, strip: "<b>Outdoor fun</b>",
                line: { text: "Outdoor fun: a kite, a balloon, a pinwheel, a scooter and a skateboard." } },
              { scene: "scene-tidy", line: { text: "Now read the words and put the toys away!", who: "kim" } }
            ] },

          /* P1 · Reading — Put the toys away (Ex6): the WORD on a blank card (no picture) → 1 of the 3 boxes */
          { type: "sort", id: "v-p1", skill: "R", title: "Put the toys away", showWords: false, bare: true,
            intro: "Read the word. Which box is it in? Tap the right box!",
            trays: [{ id: "friends", label: "My toy friends", start: "box-friends", say: "My toy friends!" },
                    { id: "indoor", label: "Indoor games", start: "box-indoor", say: "Indoor games!" },
                    { id: "outdoor", label: "Outdoor fun", start: "box-outdoor", say: "Outdoor fun!" }],
            items: ["s-teddy", "s-doll", "s-alien", "s-puppet", "s-figure", "s-blocks", "s-puzzle", "s-game", "s-kite", "s-balloon", "s-scooter", "s-skate"],
            doneLine: "Well done! The toys are in the boxes!" },

          /* P2 · Reading — Odd one out (Ex5): read 4 toy words → the one from another box (new sets, not the class ones) */
          { type: "choose", id: "v-p2", skill: "R", title: "Odd one out",
            intro: "Read the four words. Which one is from a different box? Tap it!",
            items: [
              odd("kite", ["teddy", "robot", "monster"], "A kite goes in the Outdoor fun box. The others go in the My toy friends box!"),
              odd("scooter", ["puzzle", "game", "blocks"], "A scooter goes in the Outdoor fun box. The others go in the Indoor games box!"),
              odd("doll", ["balloon", "pinwheel", "skate"], "A doll goes in the My toy friends box. The others go in the Outdoor fun box!"),
              odd("game", ["alien", "dino", "puppet"], "A board game goes in the Indoor games box. The others go in the My toy friends box!"),
              odd("puzzle", ["kite", "scooter", "balloon"], "A puzzle goes in the Indoor games box. The others go in the Outdoor fun box!"),
              odd("blocks", ["figure", "doll", "robot"], "Building blocks go in the Indoor games box. The others go in the My toy friends box!")
            ] },

          /* P3 · Listening — Toy bingo (Ex1): listen → 1 of 4 toys; the confusable toy is always there */
          { type: "pick", id: "v-p3", skill: "L", title: "Toy bingo", instruction: "Listen. Tap the right toy!",
            intro: "Let's play Toy Bingo! Listen to the toy. Tap the right picture!",
            items: [
              bingo("puppet", "doll", "figure", "kite"), bingo("monster", "alien", "dino", "puzzle"),
              bingo("pinwheel", "kite", "balloon", "robot"), bingo("skate", "scooter", "game", "teddy"),
              bingo("game", "puzzle", "blocks", "doll"), bingo("robot", "figure", "alien", "balloon"),
              bingo("teddy", "dino", "monster", "scooter"), bingo("balloon", "kite", "pinwheel", "puppet")
            ] },

          { type: "recap", id: "v-recap", title: "Your toy words", heading: "All the toy words", words: VOCAB,
            scores: [["v-p1", "📦 Put the toys away"], ["v-p2", "🔍 Odd one out"], ["v-p3", "🎯 Toy bingo"]] }
        ]
      },

      /* ============================ GRAMMAR: this / that / these / those ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "This, that, these, those", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "g-this", line: { text: "Look! One pinwheel, near the boy." } },
              { scene: "g-this", bubble: { text: "This is a pinwheel.", x: 3, y: 4 }, strip: "<b>This</b> is a pinwheel.", line: { text: "This is a pinwheel.", who: "boy" } },
              { scene: "g-these", line: { text: "Now three pinwheels, near the boy." } },
              { scene: "g-these", bubble: { text: "These are pinwheels.", x: 3, y: 4 }, strip: "<b>These</b> are pinwheels.", line: { text: "These are pinwheels.", who: "boy" } },
              { scene: "g-that", line: { text: "Look up! One kite, far away." } },
              { scene: "g-that", bubble: { text: "That is a kite.", x: 3, y: 4 }, strip: "<b>That</b> is a kite.", line: { text: "That is a kite.", who: "boy" } },
              { scene: "g-those", line: { text: "Two kites, far away." } },
              { scene: "g-those", bubble: { text: "Those are kites.", x: 3, y: 4 }, strip: "<b>Those</b> are kites.", line: { text: "Those are kites.", who: "boy" } },
              { scene: "g-those", strip: "near: <b>this</b> is · <b>these</b> are<br>far: <b>that</b> is · <b>those</b> are",
                line: { text: "Near: this and these. Far away: that and those. Now tap a card and listen!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "This is", img: N("this", "robot"), full: "This is a robot.", short: "This is a robot." },
              { chunk: "These are", img: N("these", "puzzle"), full: "These are puzzles.", short: "These are puzzles." },
              { chunk: "That is", img: N("that", "alien"), full: "That is an alien.", short: "That is an alien." },
              { chunk: "Those are", img: N("those", "balloon"), full: "Those are balloons.", short: "Those are balloons." }
            ] },

          /* P1 · Writing — Fill in the gap (Ex7): the boy card → This / That / These / Those (new toys and pairs) */
          { type: "choose", id: "g-p1", skill: "W", title: "Fill in the gap", side: true,
            intro: "Look at the boy and the toys. Near or far? One or two? Tap the word for the gap!",
            items: [
              gap("this", "dino", "is a dinosaur."), gap("those", "kite", "are kites."), gap("that", "figure", "is an action figure."),
              gap("these", "doll", "are dolls."), gap("that", "skate", "is a skateboard."), gap("these", "puppet", "are puppets."),
              gap("those", "scooter", "are scooters."), gap("this", "balloon", "is a balloon.")
            ] },

          /* P2 · Reading — Look and read ✓ ✗ (HW p14): picture + sentence; a wrong one changes ONE thing */
          { type: "choose", id: "g-p2", skill: "R", title: "Look and read", layout: "mark",
            intro: "Look at the picture. Read the sentence. Is it right? Tap tick or cross!",
            items: [
              tf(N("these", "teddy"), "These are teddy bears.", true),
              tf(N("that", "monster"), "This is a monster.", false, "That is a monster."),
              tf(N("those", "skate"), "Those are scooters.", false, "Those are skateboards."),
              tf(N("this", "puzzle"), "This is a puzzle.", true),
              tf(N("these", "dino"), "This is a dinosaur.", false, "These are dinosaurs."),
              tf(N("those", "game"), "Those are board games.", true),
              tf(N("this", "doll"), "That is a doll.", false, "This is a doll."),
              tf(N("that", "kite"), "That is a kite.", true)
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "✏️ Fill in the gap"], ["g-p2", "📖 Look and read"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE: What is / What are / Is / Are … ? mixed ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Ask and answer", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: T("this", "puppet"), line: { text: "Look! The boy points at a toy. It is near. Listen to the boy. His friend answers." } },
              { scene: T("this", "puppet"), bubble: { text: "What is this?", x: 50, y: 3 }, strip: "<span class='q'>What is this?</span>", line: { text: "What is this?", who: "boy" } },
              { scene: T("this", "puppet"), strip: "<span class='q'>What is this?</span><br><b>It's a puppet.</b>", line: { text: "It's a puppet.", who: "girl" } },
              { scene: T("those", "puzzle"), line: { text: "Now he points far away. Two puzzles!" } },
              { scene: T("those", "puzzle"), bubble: { text: "What are those?", x: 42, y: 3 }, strip: "<span class='q'>What are those?</span>", line: { text: "What are those?", who: "boy" } },
              { scene: T("those", "puzzle"), strip: "<span class='q'>What are those?</span><br><b>They are puzzles.</b>", line: { text: "They are puzzles.", who: "girl" } },
              { scene: T("this", "alien"), bubble: { text: "Is this a robot?", x: 50, y: 3 }, strip: "<span class='q'>Is this a robot?</span>", line: { text: "Is this a robot?", who: "boy" } },
              { scene: T("this", "alien"), strip: "<span class='q'>Is this a robot?</span><br><b>No, it isn't. It's an alien.</b>", line: { text: "No, it isn't. It's an alien.", who: "girl" } },
              { scene: T("those", "pinwheel"), bubble: { text: "Are those pinwheels?", x: 30, y: 3 }, strip: "<span class='q'>Are those pinwheels?</span>", line: { text: "Are those pinwheels?", who: "boy" } },
              { scene: T("those", "pinwheel"), strip: "<span class='q'>Are those pinwheels?</span><br><b>Yes, they are!</b>", line: { text: "Yes, they are!", who: "girl" } },
              { scene: T("those", "pinwheel"), strip: "<span class='q'>What is…?</span> <b>It's a…</b><br><span class='q'>What are…?</span> <b>They are…</b><br><span class='q'>Is…?</span> <b>Yes, it is. / No, it isn't.</b><br><span class='q'>Are…?</span> <b>Yes, they are. / No, they aren't.</b>",
                line: { text: "What questions: say the toy. It's a puppet! Is and Are questions: say yes or no. Yes, they are! Now tap a card and listen!" } }
            ] },
          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: T("these", "blocks"), q: "What are these?", a: "They are building blocks.", chunk: "They are building blocks." },
              { img: T("this", "skate"), q: "Is this a skateboard?", a: "Yes, it is.", chunk: "Yes, it is." },
              { img: T("these", "robot"), q: "Are these robots?", a: "Yes, they are.", chunk: "Yes, they are." },
              { img: T("that", "dino"), q: "What is that?", a: "It's a dinosaur.", chunk: "It's a dinosaur." }
            ] },

          /* P1 · Listening — What or Is? (Ex8–9): the boy asks (sound only) → his friend's answer (her voice, she is not in the picture) */
          { type: "choose", id: "f-p1", skill: "L", title: "What or Is?", layout: "stack", side: true,
            instruction: "Listen to the question. Tap the right answer!",
            intro: "Look at the picture. Listen to the boy's question: What, or Is and Are? Tap his friend's answer!",
            items: [
              listen(T("this", "scooter"), "What is this?", "It's a scooter.", "Yes, it is.", "They are scooters."),
              listen(T("this", "figure"), "Is this a robot?", "No, it isn't.", "It's an action figure.", "Yes, it is.", "No, it isn't. It's an action figure."),
              listen(T("these", "monster"), "What are these?", "They are monsters.", "Yes, they are.", "It's a monster."),
              listen(T("those", "teddy"), "Are those teddy bears?", "Yes, they are.", "They are teddy bears.", "Yes, it is."),
              listen(T("these", "kite"), "Are these balloons?", "No, they aren't.", "They are kites.", "Yes, they are.", "No, they aren't. They are kites."),
              listen(T("that", "doll"), "What is that?", "It's a doll.", "Yes, it is.", "It's a puppet."),
              listen(T("that", "game"), "Is that a board game?", "Yes, it is.", "It's a board game.", "No, it isn't."),
              listen(T("those", "balloon"), "What are those?", "They are balloons.", "Yes, they are.", "They are kites.")
            ] },

          /* P2 · Speaking — Toy board game (Ex11, the G5 board): Kim asks the 4 kinds of question; answer → move to the toy box */
          { type: "answer", id: "f-p2", skill: "S", title: "Toy board game", board: true, home: "🧸",
            intro: "Kim asks about the boy and the toys. Is it near or far? One or two? Answer with It's, They are, or Yes and No, and get to the teddy!",
            whoLine: "Look at the boy! Near him: this is, these are. Far away: that is, those are.",
            items: [
              { q: "What is that?", s: "that", sAlt: ["it"], img: N("that", "figure"), foods: ["figure"], model: "It's an action figure.", beLine: "One action figure. It's an action figure!" },
              { q: "Are these dinosaurs?", s: "they", short: "No, they aren't.", img: N("these", "teddy") },
              { q: "What are those?", s: "those", sAlt: ["they"], img: N("those", "scooter"), foods: ["pl-scooter"], model: "They are scooters.", beLine: "Two scooters. They are scooters!" },
              { q: "Is that a skateboard?", s: "it", short: "Yes, it is.", img: N("that", "skate") },
              { q: "What is this?", s: "this", sAlt: ["it"], img: N("this", "balloon"), foods: ["balloon"], model: "It's a balloon.", beLine: "One balloon. It's a balloon!" },
              { q: "Are those kites?", s: "they", short: "Yes, they are.", img: N("those", "kite") },
              { q: "What are these?", s: "these", sAlt: ["they"], img: N("these", "puppet"), foods: ["pl-puppet"], model: "They are puppets.", beLine: "Two puppets. They are puppets!" },
              { q: "Is this a board game?", s: "it", short: "No, it isn't.", img: N("this", "puzzle") }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 What or Is?"], ["f-p2", "🎲 Toy board game"]] }
        ]
      }
    ]
  };
})();
