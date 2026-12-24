/* EXPLORE Homework — Lesson pack
 * Unit B · Lesson 2 — Read and Write: Toy Friends (Reading & Writing) · map: explore-unit-b/MAP-UNIT-B.md (B2, Thanh duyệt 2026-12-18)
 * Skills R, W only (decision #34): the word / sentence is read aloud only after the answer (decision #36).
 * Class L2 (slides "At home – Revision", handout 13 p., cards): Ex3 Let's match · Ex4 Unscramble · Ex5 What is it? It's a/an …
 *   · Grammar Is this / that a / an …? — Yes, it is. / No, it isn't. · Ex7 Write the questions · HW Write answers.
 * Pictures: the toys, the shelf and the this / that cards of B1 (@b1/img/…, class convention: toy next to the fingertip = this, far right = that)
 *   + 4 living-room scenes from slides 50–56 (assets/b2/img), B2 hand cards q-this/q-that (same convention, hand and toy on the bottom edge).
 *   No generated pictures, no Spider-Man. Voices: the girl in the scenes asks ("girl"), the boy answers ("boy") — not Kim (QA 12-18).
 */
(function () {
  const B1 = (n) => "@b1/img/" + n;
  /* group: "a" / "an" (Vocab sort) · spell: the tricky letters in [ ] */
  const W = (label, spell, img, group) => ({ label, spell, img: B1("item-" + img), group, be: true });
  const words = {
    teddy:   W("a teddy bear",     "a t[e]ddy b[ea]r",      "teddy",   "a"),
    monster: W("a monster",        "a m[o]nst[er]",         "monster", "a"),
    robot:   W("a robot",          "a r[o]b[o]t",           "robot",   "a"),
    alien:   W("an alien",         "an [a]l[ie]n",          "alien",   "an"),
    doll:    W("a doll",           "a d[o][ll]",            "doll",    "a"),
    dino:    W("a dinosaur",       "a din[o]s[au]r",        "dino",    "a"),
    puppet:  W("a puppet",         "a p[u]pp[e]t",          "puppet",  "a"),
    figure:  W("an action figure", "an [a]ct[io]n fig[u]re", "figure", "an")
  };
  const CONF = { alien: "monster", monster: "alien", doll: "puppet", puppet: "doll", robot: "figure", figure: "robot", teddy: "dino", dino: "teddy" };
  /* B1 faces (the primary item-<w> is used in the Watch / Explore; practice uses the other faces) */
  const FACE = { teddy: ["teddy-2"], monster: ["monster-2"], robot: ["robot-3", "robot-1"], alien: ["alien-2", "alien-1"], doll: ["doll-2", "doll-3"],
                 dino: ["dino-2"], puppet: ["puppet-2", "puppet-3"], figure: ["figure-2"] };
  const face = (w, k = 0) => FACE[w][k % FACE[w].length];
  const ITEM = (f) => B1("item-" + f.replace(/-1$/, ""));   /* B1 saved face 1 of each toy as item-<w> */
  const TH = (near, f) => (near ? "q-this-" : "q-that-") + f;   /* B2 cards (build_b2.py): hand + toy on the bottom edge, the speaker button never covers the hand */
  const word = (w) => words[w].label.replace(/^an? /, "");
  const art = (w) => words[w].group;

  /* P1 read a word → its picture (the right toy + its confusable + one more) */
  const others = (w) => Object.keys(words).filter((x) => x !== w && x !== CONF[w]);
  const readPick = (w, k, extra) => ({ prompt: { text: words[w].label, say: { word: w } }, opts: [w, CONF[w], extra].map((x, n) => ({ img: ITEM(face(x, n ? 0 : k)) })), answer: 0, tray: ITEM(face(w, k)) });
  /* G-P1 read the question → Yes, it is. / No, it isn't. (a "No" question names the confusable toy: ONE thing changes) */
  const YES = { text: "Yes, it is." }, NO = { text: "No, it isn't." };
  const yn = (near, w, k, ask) => {
    const q = `Is ${near ? "this" : "that"} ${words[ask].label}?`, ok = ask === w;
    return { prompt: { img: TH(near, face(w, k)), text: q, say: [q, { text: ok ? "Yes, it is." : "No, it isn't. It's " + words[w].label + ".", who: "kim" }] },
             opts: [YES, NO], answer: ok ? 0 : 1, fixedOrder: true, tray: TH(near, face(w, k)) };
  };
  /* F-P1 read the question → the answer (the wrong ones change ONE thing: the toy, a / an, or the kind of answer) */
  const ask = (pic, q, right, wrong1, wrong2) => ({ prompt: { img: pic, text: q, say: [q, { text: right, who: "kim" }] }, opts: [{ text: right }, { text: wrong1 }, { text: wrong2 }], answer: 0, tray: pic });
  const ISTHIS = "scene-isthis-1", ISTHAT = "scene-isthat-1";

  window.LESSON = {
    id: "B2",
    unit: "Unit B · Toys",
    title: "Toy Friends",
    subtitle: "Lesson 2 · Read and write: toy friends (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/b2/img/",
    aud: "assets/b2/audio/",
    finishLine: "Hooray! You can read and write about your toy friends!",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: B1("item-dino"),  awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "scene-isthis-2", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "scene-isthat-2", awning: "#4aa3a2" }
    ],
    focus: {
      [B1("scene-shelf")]: { x: 2, y: 4, w: 96, h: 92 },
      "scene-isthis-1": { x: 6, y: 12, w: 54, h: 80 }, "scene-isthis-2": { x: 6, y: 12, w: 54, h: 80 },
      "scene-isthat-1": { x: 6, y: 10, w: 90, h: 82 }, "scene-isthat-2": { x: 6, y: 10, w: 90, h: 82 }
    },
    mapDeco: [
      { img: B1("item-alien"), x: 74, y: 4, r: 8 },
      { img: B1("item-teddy"), x: 6, y: 44, r: -6 },
      { img: B1("item-puppet"), x: 82, y: 78, r: 6 }
    ],
    words,
    confusable: CONF,
    wordCards: "below",
    /* Kim's toy shelf of B1, now with the words to read */
    street: {
      scene: B1("scene-shelf"),
      name: "Toy shelf",
      carts: [
        { id: "top", name: "Top shelf",    scene: B1("scene-shelf"), focus: { x: 2, y: 4, w: 96, h: 48 },  foods: ["teddy", "robot", "doll", "puppet"],   hot: { x: 3, y: 8, w: 94, h: 40 } },
        { id: "bot", name: "Bottom shelf", scene: B1("scene-shelf"), focus: { x: 2, y: 50, w: 96, h: 48 }, foods: ["monster", "alien", "dino", "figure"], hot: { x: 3, y: 54, w: 94, h: 40 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read the 8 toy words, the tricky letters, a / an ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the toy words", skipLabel: "Go to the shelf ▶",
            cues: [
              { scene: B1("scene-shelf"), line: { text: "Let's read the toy words on the shelf!", who: "kim" } },
              { scene: B1("scene-shelf"), focus: { x: 3, y: 8, w: 24, h: 40 }, clear: true, food: "teddy", wordFirst: true, line: { text: "Teddy bear. Two words. Bear has an E and an A." } },
              { scene: B1("scene-shelf"), focus: { x: 26, y: 8, w: 24, h: 40 }, clear: true, food: "robot", wordFirst: true, line: { text: "Robot. Two O's." } },
              { scene: B1("scene-shelf"), focus: { x: 49, y: 8, w: 24, h: 40 }, clear: true, food: "doll", wordFirst: true, line: { text: "Doll. Double L at the end." } },
              { scene: B1("scene-shelf"), focus: { x: 72, y: 8, w: 25, h: 40 }, clear: true, food: "puppet", wordFirst: true, line: { text: "Puppet. Double P in the middle." } },
              { scene: B1("scene-shelf"), focus: { x: 3, y: 54, w: 24, h: 40 }, clear: true, food: "monster", wordFirst: true, line: { text: "Monster. E and R at the end." } },
              { scene: B1("scene-shelf"), focus: { x: 26, y: 54, w: 24, h: 40 }, clear: true, food: "alien", wordFirst: true, line: { text: "Alien. I and E together. An alien!" } },
              { scene: B1("scene-shelf"), focus: { x: 49, y: 54, w: 24, h: 40 }, clear: true, food: "dino", wordFirst: true, line: { text: "Dinosaur. An A and a U together." } },
              { scene: B1("scene-shelf"), focus: { x: 72, y: 54, w: 25, h: 40 }, clear: true, food: "figure", wordFirst: true, line: { text: "Action figure. Two words. An action figure!" } },
              { scene: B1("scene-shelf"), clear: true, strip: "<b>an</b> alien · <b>an</b> action figure", line: { text: "Alien and action figure start with an A. So we say: an alien, an action figure!" } },
              { scene: B1("scene-shelf"), clear: true, line: { text: "Now tap a shelf. Read and listen!", who: "kim" } }
            ] },
          { type: "explore", id: "v-explore", title: "Read on the shelf", instruction: "Tap a shelf. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Let's match (handout Ex3): word → 1 of 3 pictures, new faces, the confusable toy always there */
          { type: "choose", id: "v-p1", skill: "R", title: "Let's match",
            intro: "Read the word. Tap the right picture!",
            items: [
              readPick("monster", 0, "robot"), readPick("alien", 0, "doll"), readPick("doll", 0, "dino"), readPick("puppet", 1, "teddy"),
              readPick("robot", 0, "monster"), readPick("figure", 0, "puppet"), readPick("teddy", 0, "alien"), readPick("dino", 0, "figure")
            ] },

          /* P2 · Writing — Mixed-up letters (class Ex4 Unscramble + the letter cards) */
          { type: "spell", id: "v-p2", skill: "W", title: "Mixed-up letters",
            intro: "Make the word! Tap the letters in the right order.",
            /* short words: all letters mixed up · teddy bear, dinosaur: only the tricky letters (9 / 8 mixed letters are too many at 5–6, QA 12-18) */
            items: [{ word: "monster", gaps: "all" }, { word: "alien", gaps: "all" }, { word: "puppet", gaps: "all" }, { word: "robot", gaps: "all" },
              { word: "dino", gaps: [3, 5, 6], decoys: "oe" }, { word: "teddy", gaps: [1, 7, 8], decoys: "ai" }] },

          /* P3 · Reading — a or an? (choose; 4 "an" + 4 "a", so tapping one button every time cannot pass — QA 12-18). The word shows without its a / an. */
          { type: "choose", id: "v-p3", skill: "R", title: "A or an?",
            intro: "Read the word. A or an? Tap the right one!",
            items: [["alien", 0], ["robot", 0], ["figure", 0], ["doll", 0], ["alien", 1], ["puppet", 0], ["figure", 0, "figure-1"], ["monster", 0]].map(([w, k, f]) => {
              const pic = ITEM(f || face(w, k));
              return { prompt: { img: pic, text: "___ " + word(w), say: { word: w } }, opts: [{ text: "a" }, { text: "an" }], answer: art(w) === "an" ? 1 : 0, fixedOrder: true,
                       fix: words[w].label, after: art(w) === "an" ? [word(w).charAt(0).toUpperCase() + word(w).slice(1) + " starts with an A… an " + word(w) + "!"] : null, tray: pic };
            }) },

          { type: "recap", id: "v-recap", title: "Your toy words", heading: "Toy words to read",
            scores: [["v-p1", "📖 Let's match"], ["v-p2", "🔤 Mixed-up letters"], ["v-p3", "🅰️ A or an?"]] }
        ]
      },

      /* ============================ GRAMMAR: Is this / that a / an …? — Yes, it is. / No, it isn't. ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Is this a robot?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-isthis-1", line: { text: "Look! The robot is near. She asks: Is this…?" } },
              { scene: "scene-isthis-1", bubble: { text: "Is this an action figure?", x: 3, y: 15 }, strip: "<span class='q'>Is this an action figure?</span>", line: { text: "Is this an action figure?", who: "girl" } },
              { scene: "scene-isthis-1", bubble: { text: "No, it isn't.", x: 36, y: 22 }, strip: "<span class='q'>Is this an action figure?</span><br><b>No, it isn't.</b>", line: { text: "No, it isn't.", who: "boy" } },
              { scene: "scene-isthis-2", bubble: { text: "Is this a robot?", x: 3, y: 15 }, strip: "<span class='q'>Is this a robot?</span>", line: { text: "Is this a robot?", who: "girl" } },
              { scene: "scene-isthis-2", bubble: { text: "Yes, it is.", x: 36, y: 22 }, strip: "<span class='q'>Is this a robot?</span><br><b>Yes, it is.</b>", line: { text: "Yes, it is.", who: "boy" } },
              { scene: "scene-isthat-1", line: { text: "Now the monster is far away. She asks: Is that…?" } },
              { scene: "scene-isthat-1", bubble: { text: "Is that an alien?", x: 3, y: 15 }, strip: "<span class='q'>Is that an alien?</span>", line: { text: "Is that an alien?", who: "girl" } },
              { scene: "scene-isthat-1", bubble: { text: "No, it isn't.", x: 36, y: 22 }, strip: "<span class='q'>Is that an alien?</span><br><b>No, it isn't.</b>", line: { text: "No, it isn't.", who: "boy" } },
              { scene: "scene-isthat-2", bubble: { text: "Is that a monster?", x: 3, y: 15 }, strip: "<span class='q'>Is that a monster?</span>", line: { text: "Is that a monster?", who: "girl" } },
              { scene: "scene-isthat-2", bubble: { text: "Yes, it is.", x: 36, y: 22 }, strip: "<span class='q'>Is that a monster?</span><br><b>Yes, it is.</b>", line: { text: "Yes, it is.", who: "boy" } },
              { scene: "scene-isthat-2", strip: "<b>Is this</b> a / an …? · <b>Is that</b> a / an …?<br><b>Yes, it is.</b> · <b>No, it isn't.</b>",
                line: { text: "Is this…? Is that…? Yes, it is. No, it isn't. Now tap and read!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "Is this", img: "crop-isthis-2", full: "Is this a robot? Yes, it is.", short: "Is this a robot?", rest: "Yes, it is." },
              { chunk: "No, it isn't.", img: "crop-isthis-1", full: "Is this an action figure? No, it isn't.", short: "Is this an action figure?", rest: "No, it isn't." },
              { chunk: "Is that", img: "crop-isthat-2", full: "Is that a monster? Yes, it is.", short: "Is that a monster?", rest: "Yes, it is." },
              { chunk: "an", img: "crop-isthat-1", full: "Is that an alien? No, it isn't.", short: "Is that an alien?", rest: "No, it isn't." }
            ] },

          /* P1 · Reading — Yes or no? (class cards: a hand + a toy + a question): a "No" question names the confusable toy */
          { type: "choose", id: "g-p1", skill: "R", title: "Yes or no?",
            intro: "Look at the hand and the toy. Read the question. Yes or no?",
            items: [
              yn(1, "robot", 0, "robot"), yn(0, "alien", 0, "monster"), yn(1, "doll", 0, "doll"), yn(0, "dino", 0, "teddy"),
              yn(1, "figure", 0, "robot"), yn(0, "puppet", 1, "puppet"), yn(1, "teddy", 0, "dino"), yn(0, "monster", 0, "monster")
            ] },

          /* P2 · Writing — Write the question (class Ex7): the answer is given, build the question; traps: this / that and a / an */
          { type: "build", id: "g-p2", skill: "W", title: "Write the question",
            intro: "Look at the hand and the toy. Read the answer. Build the question!",
            items: [
              { img: TH(0, face("doll")), question: "Yes, it is.", tiles: ["Is that", "a", "doll?"], decoys: ["Is this", "an"],
                whyWrong: { "Is this": "Look! The doll is far away. That!", "an": "Doll — a doll!" } },
              { img: TH(1, face("alien", 1)), question: "Yes, it is.", tiles: ["Is this", "an", "alien?"], decoys: ["Is that", "a"],
                whyWrong: { "Is that": "Look! The alien is near. This!", "a": "Alien starts with an A — an alien!" } },
              { img: TH(1, face("robot")), question: "It's a robot.", tiles: ["What", "is", "this?"], decoys: ["that?", "Is"],
                whyWrong: { "that?": "Look! The robot is near. This!", "Is": "The answer is: It's a robot. So ask: What is this?" } },
              { img: TH(0, face("figure")), question: "Yes, it is.", tiles: ["Is that", "an", "action figure?"], decoys: ["Is this", "a"],
                whyWrong: { "Is this": "Look! The action figure is far away. That!", "a": "Action figure starts with an A — an action figure!" } },
              { img: TH(0, face("monster")), question: "It's a monster.", tiles: ["What", "is", "that?"], decoys: ["this?", "Is"],
                whyWrong: { "this?": "Look! The monster is far away. That!", "Is": "The answer is: It's a monster. So ask: What is that?" } },
              { img: TH(1, face("puppet")), question: "Yes, it is.", tiles: ["Is this", "a", "puppet?"], decoys: ["Is that", "an"],
                whyWrong: { "Is that": "Look! The puppet is near. This!", "an": "Puppet — a puppet!" } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Yes or no?"], ["g-p2", "🧱 Write the question"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (short R&W review, decision #35): What is it? — It's a / an … ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "hand-point-" + TH(1, "dino-1"), q: "What is it?", a: "It's a dinosaur.", chunk: "It's a dinosaur." },
              { img: "hand-point-" + TH(0, "alien-1"), q: "What is it?", a: "It's an alien.", chunk: "It's an alien." },
              { img: "hand-point-" + TH(1, "robot-1"), q: "Is this a robot?", a: "Yes, it is.", chunk: "Yes, it is." },
              { img: "hand-point-" + TH(0, "teddy-1"), q: "Is that a doll?", a: "No, it isn't.", chunk: "No, it isn't." }
            ] },

          /* P1 · Reading — Write answers (HW Ex3): What / Is questions → the answer; traps: the toy, a / an, yes-no vs It's */
          { type: "choose", id: "f-p1", skill: "R", title: "Read and answer", layout: "stack",
            intro: "Read the question. Tap the right answer!",
            items: [
              ask(TH(1, face("teddy")), "What is this?", "It's a teddy bear.", "It's a dinosaur.", "Yes, it is."),
              ask(TH(1, face("alien")), "Is this an alien?", "Yes, it is.", "No, it isn't.", "It's an alien."),
              ask(TH(0, face("doll", 1)), "What is that?", "It's a doll.", "It's a puppet.", "No, it isn't."),
              ask(TH(0, face("robot")), "Is that an action figure?", "No, it isn't.", "Yes, it is.", "It's an action figure."),
              ask(TH(1, face("figure")), "What is this?", "It's an action figure.", "It's a action figure.", "It's a robot."),
              ask(TH(0, face("monster")), "Is that a monster?", "Yes, it is.", "No, it isn't.", "It's a monster.")
            ] },

          /* P2 · Writing — What is it? (class Ex5 It's a / an …): build the answer; trap: a / an */
          { type: "build", id: "f-p2", skill: "W", title: "What is it?",
            intro: "Read the question. Build the answer!",
            items: [
              { img: TH(1, face("dino")), question: "What is it?", tiles: ["It's", "a", "dinosaur."], decoys: ["an"], whyWrong: { "an": "Dinosaur — a dinosaur!" } },
              { img: TH(0, face("alien", 1)), question: "What is it?", tiles: ["It's", "an", "alien."], decoys: ["a"], whyWrong: { "a": "Alien starts with an A — an alien!" } },
              { img: TH(1, face("puppet", 1)), question: "What is it?", tiles: ["It's", "a", "puppet."], decoys: ["an", "doll."], whyWrong: { "doll.": "Look again! A puppet." } },
              { img: TH(0, face("figure")), question: "What is it?", tiles: ["It's", "an", "action figure."], decoys: ["a", "robot."], whyWrong: { "a": "Action figure starts with an A — an action figure!", "robot.": "Look again! An action figure." } },
              { img: TH(1, face("monster")), question: "What is it?", tiles: ["It's", "a", "monster."], decoys: ["an", "alien."], whyWrong: { "an": "Monster — a monster!", "alien.": "Look again! Horns and fur… a monster!" } }
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Read and answer"], ["f-p2", "🧱 What is it?"]] }
        ]
      }
    ]
  };
})();
