/* EXPLORE Homework — Lesson pack
 * Unit B · Lesson 1 — Toys: this / that (Listening & Speaking) · map: explore-unit-b/MAP-UNIT-B.md (approved 2026-12-16)
 * Pictures: slides B1 (Canva, 100 p.) → assets/b1/img/ (explore-unit-b/scripts/build_b1.py, approved 2026-12-16):
 *   item-<w>  the toy as on the vocab slides (Watch / Explore / recap) · item-<w>-<n> other faces of the same toy (practice: new faces)
 *   this-<face> / that-<face>  the class convention of slides 41–64: a pointing hand on the left, the toy right at the fingertip = THIS,
 *              the same toy far away on the right = THAT (same size) · scene-this / scene-that = slide 66 (the boy holds a monster / points at a robot on the shelf)
 *   scene-shelf  Kim's toy shelf, built from the vocab faces (Explore). The slides' action figure was Spider-Man → left out (figure-1 = star hero, figure-2 drawn).
 * Language (sheet B1): "What is this / that?" → "This / That is a …" or "It's a …" (both taught) · a / an: an alien, an action figure.
 * Voice: no recordings yet → browser TTS until the Voice Pipeline makes lessons/b1.voice.js.
 */
(function () {
  /* sayRx: the answer must keep the article (a / an is a B1 STS error); nearRx: the bare word → "Full sentence" hint, not "Look again" */
  const W = (label, img, say, rx, near) => ({ label, img: "item-" + img, be: true, say, sayRx: rx, nearRx: near })   /* be: no verb → model "This is a robot." (QA 12-16) */;
  /* listen → 1 of 3 toys (new faces; the confusable toy is always there) */
  const p3 = (say, a, b, c) => ({ say, opts: [a, b, c], answer: 0 });
  /* this / that card */
  const TH = (near, face) => (near ? "this-" : "that-") + face;
  const qa = (q, a) => [{ text: q }, { text: a, who: "kim" }];
  /* listen to a question + answer → the card that fits (near / far + toy) */
  const pickQA = (q, a, right, wrong1, wrong2) => ({ prompt: { say: qa(q, a) }, opts: [right, wrong1, wrong2].map((k) => ({ img: k })), answer: 0 });
  const AN = "Full sentence, please! Don't forget: an alien, an action figure.";

  window.LESSON = {
    id: "B1",
    unit: "Unit B · Toys",
    title: "Kim's Toy Shelf",
    subtitle: "Lesson 1 · This and that",
    skills: ["L", "S"],
    img: "assets/b1/img/",
    aud: "assets/b1/audio/",
    finishLine: "Hooray! You know all the toys on the shelf!",
    wordCards: "below",   /* the toys are already in the shelf picture → the word cards sit in a row under it (as Unit G, decision #60) */

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "item-teddy",  awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "scene-this",  awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "scene-that",  awning: "#4aa3a2" }
    ],
    focus: {
      "scene-shelf": { x: 2, y: 4, w: 96, h: 92 },
      "scene-this": { x: 6, y: 18, w: 88, h: 70 }, "scene-that": { x: 6, y: 10, w: 88, h: 72 },
      "box-1": { x: 0, y: 0, w: 100, h: 100 }
    },
    mapDeco: [
      { img: "item-monster", x: 74, y: 4, r: 8 },
      { img: "item-robot", x: 6, y: 44, r: -6 },
      { img: "item-dino", x: 82, y: 78, r: 6 }
    ],

    /* ---------- Vocabulary: 8 toy friends (Set 1). Keywords with a leading space = whole word ---------- */
    words: {
      teddy:   W("a teddy bear",     "teddy",   [" teddy", " tedi", " teddie"],            ["\\ba (teddy|tedi|teddie)"],       ["teddy|tedi|teddie|bear"]),
      monster: W("a monster",        "monster", [" monster"],                               ["\\ba monsters?\\b"],               ["monster"]),
      robot:   W("a robot",          "robot",   [" robot", " robert", " robots"],           ["\\ba (robot|robert)"],             ["robot|robert"]),
      alien:   W("an alien",         "alien",   [" alien", " alian", " aliens"],            ["\\band? (alien|alian)"],             ["alien|alian"]),
      doll:    W("a doll",           "doll",    [" doll", " dolls", " dole", " dolly"], ["\\ba (doll|dole|dolly)\\b"], ["\\b(doll|dole|dolly)\\b"]),
      dino:    W("a dinosaur",       "dino",    [" dinosaur", " dino", " dinosaurs"],       ["\\ba (dinosaur|dino)"],            ["dinosaur|dino"]),
      puppet:  W("a puppet",         "puppet",  [" puppet", " puppets", " poppet"],         ["\\ba (puppet|poppet)"],            ["puppet|poppet"]),
      figure:  W("an action figure", "figure",  [" action figure", " action figures", " action figur", " action", " knight"], ["\\band? action", "\\ba (knight|night)\\b"], ["action|knight"])
    },
    /* the pairs the class mixes up (sheet B5 Ex5 groups: faces / friends): alien ↔ monster, doll ↔ puppet, robot ↔ action figure, teddy ↔ dinosaur */
    confusable: { alien: "monster", monster: "alien", doll: "puppet", puppet: "doll", robot: "figure", figure: "robot", teddy: "dino", dino: "teddy" },

    /* Mental model: Kim's toy shelf, two shelves of four */
    street: {
      scene: "scene-shelf",
      name: "Toy shelf",
      carts: [
        { id: "top", name: "Top shelf",    scene: "scene-shelf", focus: { x: 2, y: 4, w: 96, h: 48 },  foods: ["teddy", "robot", "doll", "puppet"],   hot: { x: 3, y: 8, w: 94, h: 40 } },
        { id: "bot", name: "Bottom shelf", scene: "scene-shelf", focus: { x: 2, y: 50, w: 96, h: 48 }, foods: ["monster", "alien", "dino", "figure"], hot: { x: 3, y: 54, w: 94, h: 40 } }
      ]
    },

    blocks: [
      {
        id: "vocab",
        name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Kim's toy shelf", skipLabel: "Go to the shelf ▶",
            cues: [
              { scene: "box-1", line: { text: "Hello! Look at my toys. Let's put them on the shelf!", who: "kim" } },
              { scene: "scene-shelf", focus: { x: 3, y: 8, w: 24, h: 40 }, clear: true, food: "teddy", wordFirst: true, line: { text: "Here is a teddy bear." } },
              { scene: "scene-shelf", focus: { x: 26, y: 8, w: 24, h: 40 }, clear: true, food: "robot", wordFirst: true, line: { text: "Here is a robot." } },
              { scene: "scene-shelf", focus: { x: 49, y: 8, w: 24, h: 40 }, clear: true, food: "doll", wordFirst: true, line: { text: "Here is a doll." } },
              { scene: "scene-shelf", focus: { x: 72, y: 8, w: 25, h: 40 }, clear: true, food: "puppet", wordFirst: true, line: { text: "Here is a puppet." } },
              { scene: "scene-shelf", focus: { x: 3, y: 54, w: 24, h: 40 }, clear: true, food: "monster", wordFirst: true, line: { text: "Here is a monster." } },
              { scene: "scene-shelf", focus: { x: 26, y: 54, w: 24, h: 40 }, clear: true, food: "alien", wordFirst: true, line: { text: "Here is an alien." } },
              { scene: "scene-shelf", focus: { x: 49, y: 54, w: 24, h: 40 }, clear: true, food: "dino", wordFirst: true, line: { text: "Here is a dinosaur." } },
              { scene: "scene-shelf", focus: { x: 72, y: 54, w: 25, h: 40 }, clear: true, food: "figure", wordFirst: true, line: { text: "Here is an action figure." } },
              { scene: "scene-shelf", clear: true, line: { text: "Now it's your turn. Tap the shelves!", who: "kim" } }
            ] },

          { type: "explore", id: "v-explore", title: "Kim's toy shelf", instruction: "Tap a shelf. Then tap the toys and listen.", readyWhen: "always" },

          /* P1 · Listening — Tap the toy (Ex1 Choose the correct objects, 2 → 3 options): new faces, the confusable toy always there */
          { type: "pick", id: "v-p1", skill: "L", title: "Tap the toy", instruction: "Listen. Tap the toy!",
            intro: "Listen to the toy. Then tap it!",
            items: [
              p3("a teddy bear", "item-teddy-2", "item-dino-2", "item-monster-2"),
              p3("a monster", "item-monster-2", "item-alien-2", "item-teddy-2"),
              p3("a robot", "item-robot-3", "item-figure-2", "item-doll-2"),
              p3("an alien", "item-alien-2", "item-monster-2", "item-robot-3"),
              p3("a doll", "item-doll-2", "item-puppet-2", "item-figure-2"),
              p3("a dinosaur", "item-dino-2", "item-teddy-2", "item-alien-3"),
              p3("a puppet", "item-puppet-3", "item-doll-3", "item-robot-3"),
              p3("an action figure", "item-figure-2", "item-robot-3", "item-puppet-2")
            ] },

          /* P2 · Speaking — Toy race! (Ex3 Let the race begin: cheer for your toy by saying its name) */
          { type: "say", id: "v-p2", skill: "S", title: "Toy race!", instruction: "Look at the toy. Say its name!",
            intro: "It's a toy race! Say the toy's name. Cheer for it! I'm listening!",
            ask: "Say the name!", doneLine: "Well done! Your toys won the race!",
            items: ["alien", "puppet", "figure", "dino", "monster"] },

          { type: "recap", id: "v-recap", title: "Your toy words", heading: "Toy words" }
        ]
      },

      /* ============================ GRAMMAR: This is … (near) / That is … (far) ============================ */
      {
        id: "grammar",
        name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "This and that", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-this", focus: { x: 30, y: 18, w: 62, h: 64 }, line: { text: "Look! The monster is in his hand. It's near." } },
              { scene: "scene-this", focus: { x: 30, y: 18, w: 62, h: 64 }, strip: "<b>This</b> is a monster.", line: { text: "This is a monster." } },
              { scene: "scene-that", focus: { x: 40, y: 10, w: 56, h: 66 }, line: { text: "Now look! The robot is on the shelf. It's far away." } },
              { scene: "scene-that", focus: { x: 40, y: 10, w: 56, h: 66 }, strip: "<b>That</b> is a robot.", line: { text: "That is a robot." } },
              { scene: "this-teddy-1", strip: "<b>This</b> is a teddy bear.", line: { text: "The teddy bear is near the hand. This is a teddy bear." } },
              { scene: "that-teddy-1", strip: "<b>That</b> is a teddy bear.", line: { text: "The teddy bear is far away. That is a teddy bear." } },
              { scene: "scene-shelf", strip: "near → <b>this</b> · far → <b>that</b>",
                line: { text: "Near: this. Far away: that. Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "This is", img: "hand-point-this-doll-1", full: "This is a doll.", short: "This is a doll." },
              { chunk: "That is", img: "hand-point-that-doll-1", full: "That is a doll.", short: "That is a doll." },
              { chunk: "This is", img: "hand-point-this-alien-1", full: "This is an alien.", short: "This is an alien." },
              { chunk: "That is", img: "hand-point-that-alien-1", full: "That is an alien.", short: "That is an alien." }
            ] },

          /* P1 · Listening — Near or far? (Ex4 This / That): one sentence → 1 of 3 cards. Each wrong card changes ONE thing: near ↔ far, or the toy */
          { type: "pick", id: "g-p1", skill: "L", title: "Near or far?", instruction: "Listen. Tap the right picture!",
            intro: "Listen! This or that? Near or far? Tap the right picture!",
            items: [
              p3("That is a doll.", TH(0, "doll-2"), TH(1, "doll-2"), TH(0, "puppet-2")),
              p3("This is a robot.", TH(1, "robot-1"), TH(0, "robot-1"), TH(1, "figure-2")),
              p3("This is an alien.", TH(1, "alien-2"), TH(0, "alien-2"), TH(1, "monster-2")),
              p3("That is a dinosaur.", TH(0, "dino-2"), TH(1, "dino-2"), TH(0, "teddy-2")),
              p3("That is a puppet.", TH(0, "puppet-3"), TH(1, "puppet-3"), TH(0, "doll-3")),
              p3("This is a teddy bear.", TH(1, "teddy-2"), TH(0, "teddy-2"), TH(1, "dino-2"))
            ] },

          /* P2 · Speaking — This or that? (Ex4 + Ex6): a hand card → "This is a … / That is a …". this ↔ that mixed up → its own hint */
          { type: "answer", id: "g-p2", skill: "S", title: "This or that?",
            intro: "Look at the hand and the toy. Near or far? Say: This is a… or That is a…",
            whoLine: "Look at the hand! Near: this. Far away: that.",
            beLine: "Full sentence, please! This is a… That is a…",
            items: [
              { s: "this", img: TH(1, "monster-2"), foods: ["monster"], q: "Near or far? Say it!" },
              { s: "that", img: TH(0, "robot-3"), foods: ["robot"], q: "Near or far? Say it!" },
              { s: "that", img: TH(0, "alien-3"), foods: ["alien"], q: "Near or far? Say it!", beLine: AN },
              { s: "this", img: TH(1, "doll-3"), foods: ["doll"], q: "Near or far? Say it!" },
              { s: "this", img: TH(1, "figure-2"), foods: ["figure"], q: "Near or far? Say it!", beLine: AN },
              { s: "that", img: TH(0, "teddy-2"), foods: ["teddy"], q: "Near or far? Say it!" }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Near or far?"], ["g-p2", "🗣️ This or that?"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk): What is this / that? — This / That is a … · It's a … ======================= */
      {
        id: "fl",
        name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "What is this?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-this", focus: { x: 30, y: 18, w: 62, h: 64 }, strip: "<span class='q'>What is this?</span>", line: { text: "What is this?" } },
              { scene: "scene-this", focus: { x: 30, y: 18, w: 62, h: 64 }, strip: "<span class='q'>What is this?</span><br><b>This is a monster.</b>", line: { text: "This is a monster.", who: "kim" } },
              { scene: "scene-that", focus: { x: 40, y: 10, w: 56, h: 66 }, strip: "<span class='q'>What is that?</span>", line: { text: "What is that?" } },
              { scene: "scene-that", focus: { x: 40, y: 10, w: 56, h: 66 }, strip: "<span class='q'>What is that?</span><br><b>That is a robot.</b>", line: { text: "That is a robot.", who: "kim" } },
              { scene: "that-dino-1", strip: "<span class='q'>What is that?</span>", line: { text: "What is that?" } },
              { scene: "that-dino-1", strip: "<span class='q'>What is that?</span><br><b>It's a dinosaur.</b>", line: { text: "It's a dinosaur.", who: "kim" } },
              { scene: "scene-shelf", strip: "<span class='q'>What is this / that?</span><br><b>This is a …</b> · <b>That is a …</b> · <b>It's a …</b>",
                line: { text: "You can say: This is a… That is a… Or: It's a… Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "hand-point-this-puppet-1", q: "What is this?", a: "This is a puppet.", chunk: "This is a puppet." },
              { img: "hand-point-that-figure-1", q: "What is that?", a: "That is an action figure.", chunk: "That is an action figure." },
              { img: "hand-point-that-teddy-1", q: "What is that?", a: "It's a teddy bear.", chunk: "It's a teddy bear." }
            ] },

          /* P1 · Listening — Which picture? (Ex5 Choose the correct pictures and questions): question + answer → the card (near / far + toy) */
          { type: "choose", id: "f-p1", skill: "L", title: "Which picture?",
            instruction: "Listen to the question and the answer. Tap the picture!",
            intro: "Listen to the question and the answer. Which picture is it? Tap it!",
            items: [
              pickQA("What is that?", "It's an alien.", TH(0, "alien-2"), TH(1, "alien-2"), TH(0, "monster-1")),
              pickQA("What is this?", "This is a robot.", TH(1, "robot-3"), TH(0, "robot-3"), TH(1, "figure-1")),
              pickQA("What is this?", "It's a doll.", TH(1, "doll-2"), TH(0, "doll-2"), TH(1, "puppet-1")),
              pickQA("What is that?", "That is a dinosaur.", TH(0, "dino-1"), TH(1, "dino-1"), TH(0, "teddy-1")),
              pickQA("What is that?", "It's a puppet.", TH(0, "puppet-2"), TH(1, "puppet-2"), TH(0, "doll-1")),
              pickQA("What is this?", "This is a monster.", TH(1, "monster-1"), TH(0, "monster-1"), TH(1, "alien-1"))
            ] },

          /* P2 · Speaking — Answer Kim (Ex6 Ask & answer): "What is this / that?" → "This / That is a …" or "It's a …" (sAlt) */
          { type: "answer", id: "f-p2", skill: "S", title: "Answer Kim",
            intro: "I ask: What is this? What is that? You answer: This is a… That is a… or It's a…",
            whoLine: "Look at the hand! Near: this. Far away: that.",
            beLine: "Full sentence, please! It's a…",
            items: [
              { s: "that", sAlt: ["it"], img: TH(0, "doll-1"), foods: ["doll"], q: "What is that?" },
              { s: "this", sAlt: ["it"], img: TH(1, "dino-2"), foods: ["dino"], q: "What is this?" },
              { s: "that", sAlt: ["it"], img: TH(0, "figure-1"), foods: ["figure"], q: "What is that?", beLine: AN },
              { s: "this", sAlt: ["it"], img: TH(1, "alien-1"), foods: ["alien"], q: "What is this?", beLine: AN },
              { s: "that", sAlt: ["it"], img: TH(0, "puppet-1"), foods: ["puppet"], q: "What is that?" },
              { s: "this", sAlt: ["it"], img: TH(1, "robot-1"), foods: ["robot"], q: "What is this?" }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Which picture?"], ["f-p2", "💬 Answer Kim"]] }
        ]
      }
    ]
  };
})();
