/* EXPLORE Homework — Lesson pack
 * Unit O · Lesson 2 — Big or Small? (Reading & Writing) · map: explore-unit-o/MAP-UNIT-O.md (Huy approved 31/12/2026)
 * Two stages, as in class (no Let's Talk). Skills R, W only: the word / sentence is read aloud only after the answer.
 * Pictures: O1's (@o1) + assets/o2/img, put together from the class pictures (explore-unit-o/scripts/o2_images.py). No generated pictures.
 *   <animal>-<big><small><b|s> = that many big / small ones of the SAME animal side by side; the red arrow shows which one we talk about
 * Rules: big / small / a colour stand alone (no "a big", no "bigs") · one → It's / It isn't · more → They're / They aren't ·
 *   wrong answers change one thing · the questions of the class homework are not asked again.
 */
(function () {
  const O1 = (n) => "@o1/img/" + n;
  /* spell = the tricky letters, as in class */
  const SPELL = { lion: "lion", tiger: "tiger", zebra: "[z]ebra", giraffe: "gira[ffe]", elephant: "ele[ph]ant", hippo: "hi[pp]o", crocodile: "[c]ro[c]odil[e]", bear: "bear", "polar-bear": "polar bear" };
  const ANIMALS = Object.keys(SPELL), W = {};
  ANIMALS.forEach((a) => { W[a] = { label: a.replace("-", " "), spell: SPELL[a], img: O1(a) }; });
  /* words for the gaps only (never a picture, never spoken alone) */
  Object.entries({ big: "big", small: "small", green: "green", is: "is", are: "are", isnt: "isn't", arent: "aren't", theyre: "They're", they: "They", its: "It's" }).forEach(([k, label]) => { W[k] = { label, phrase: true }; });

  const NEAR = { lion: ["tiger", "bear"], tiger: ["lion", "zebra"], zebra: ["giraffe", "tiger"], giraffe: ["zebra", "elephant"], elephant: ["hippo", "giraffe"], hippo: ["elephant", "crocodile"], crocodile: ["hippo", "giraffe"], bear: ["polar-bear", "hippo"], "polar-bear": ["bear", "lion"] };
  const sign = (w) => ({ prompt: { img: O1(w + "-1"), say: { word: w } }, opts: [w, ...NEAR[w]].map((x) => ({ text: W[x].label })), answer: 0, tray: O1(w) });
  const find = (text, right, a, b) => ({ prompt: { text, say: text }, opts: [right, a, b].map((n) => ({ img: "v-" + n })), answer: 0, fix: text });
  const read = (a, strip, text) => ({ scene: O1(a + "-1"), strip, line: { text } });
  const ONE = "One animal: isn't!", MORE = "More than one: aren't!", NOA = "No A here. It isn't small!", NOS = "No S! Big, small: never an S!";

  /* O1's map: feet x, y and width of each animal on the class map (1180 × 1072), 150 px of sky on top */
  const SPOT = { lion: [300, 880, 200, 136], tiger: [750, 845, 205, 128], zebra: [146, 606, 148, 136], giraffe: [455, 600, 132, 158], elephant: [775, 445, 190, 165], hippo: [537, 343, 168, 115], crocodile: [812, 163, 215, 80], bear: [575, 160, 138, 96], "polar-bear": [185, 218, 148, 103] };
  const cart = (a) => { const [x, y, w, t] = SPOT[a], p = 10, L = Math.max(4, x - w / 2 - p), T = 150 + Math.max(4, y - t - p), H = 1222, r = (v, of) => +((v / of) * 100).toFixed(1);
    return { id: a, name: W[a].label, scene: O1("room-" + a), foods: [a], hot: { x: r(L, 1180), y: r(T, H), w: r(x + w / 2 + p - L, 1180), h: r((150 + y + p - T) * 1.42, H) } }; };

  window.LESSON = {
    id: "O2",
    unit: "Unit O · My Zoo",
    title: "Big or Small?",
    subtitle: "Lesson 2 · My zoo (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/o2/img/",
    aud: "assets/o2/audio/",
    finishLine: "Hooray! You can read and write about the zoo!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: O1("zebra-1"), awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "elephant-11s", awning: "#e8b33a" }
    ],
    focus: { "@o1/img/zoo-map": { x: 1, y: 12.5, w: 98, h: 86 } },
    mapDeco: [
      { img: O1("elephant"), x: 74, y: 5, r: 3 },
      { img: O1("tiger"), x: 5, y: 46, r: -3 },
      { img: O1("polar-bear"), x: 80, y: 80, r: 3 }
    ],

    words: W,
    confusable: { lion: "tiger", tiger: "lion", bear: "polar-bear", "polar-bear": "bear", hippo: "elephant", elephant: "hippo", zebra: "giraffe", giraffe: "zebra", crocodile: "hippo" },

    street: { scene: O1("zoo-map"), name: "The zoo", carts: ANIMALS.map(cart) },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the zoo signs", skipLabel: "Go to the zoo ▶",
            cues: [
              { scene: "jeep", line: { text: "Beep, beep! Grace and Nick are in the jeep. Let's read the zoo signs!", who: "kim" } },
              read("zebra", "<b>z</b>ebra", "Zebra. Z, not S!"),
              read("giraffe", "gira<b>ffe</b>", "Giraffe. Two Fs and an E!"),
              read("elephant", "ele<b>ph</b>ant", "Elephant. P and H!"),
              read("hippo", "hi<b>pp</b>o", "Hippo. Two Ps!"),
              read("crocodile", "<b>c</b>ro<b>c</b>odil<b>e</b>", "Crocodile. Two Cs, and an E at the end!"),
              read("polar-bear", "polar <b>bear</b>", "Polar bear. Two words!"),
              { scene: O1("zoo-map"), line: { text: "Now it's your turn. Tap an animal and read!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the zoo words", instruction: "Tap an animal. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — three real animal words, the confusable one is always there */
          { type: "choose", id: "v-p1", skill: "R", title: "Zoo signs",
            intro: "Look at the animal. Read the words. Tap the right sign!",
            items: ANIMALS.map(sign) },

          /* P2 · Writing — the tricky letters */
          { type: "spell", id: "v-p2", skill: "W", title: "Fix the signs",
            intro: "Oh no! The zoo signs are broken! Look at the animal. Tap the missing letters!",
            items: [
              { word: "tiger", gaps: [1, 3], decoys: "a" },       /* t_g_r */
              { word: "zebra", gaps: [0, 1], decoys: "s" },       /* __bra */
              { word: "giraffe", gaps: [4, 5], decoys: "v" },     /* gira__e */
              { word: "elephant", gaps: [3, 4], decoys: "f" },    /* ele__ant */
              { word: "hippo", gaps: [2, 3], decoys: "b" },       /* hi__o */
              { word: "crocodile", gaps: [0, 3], decoys: "k" },   /* _ro_odile */
              { word: "polar-bear", gaps: [7, 8], decoys: "i" },  /* polar b__r */
              { word: "lion", gaps: [1, 2], decoys: "a" }         /* l__n */
            ] },

          { type: "recap", id: "v-recap", title: "Your zoo words", heading: "Zoo words", words: ANIMALS,
            scores: [["v-p1", "📖 Zoo signs"], ["v-p2", "✏️ Fix the signs"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Big or small?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "class-1", line: { text: "Look! A mummy elephant and a baby elephant!", who: "kim" } },
              { scene: "elephant-11b", strip: "It's <b>big</b>.", line: { text: "Look at the mummy. It's big." } },
              { scene: "elephant-11b", strip: "It's big.<br>It <b class='m'>isn't</b> small.", line: { text: "It's big. It isn't small." } },
              { scene: "elephant-11s", strip: "It's <b>small</b>.<br>It <b class='m'>isn't</b> big.", line: { text: "Look at the baby. It's small. It isn't big." } },
              { scene: "hippo-21b", strip: "They're <b>big</b>.<br>They <b class='m'>aren't</b> small.", line: { text: "Two hippos! They're big. They aren't small." } },
              { scene: "tiger-12s", strip: "They're <b>small</b>.<br>They're <b>orange</b>.", line: { text: "Two baby tigers! They're small. They're orange." } },
              { scene: "elephant-11b", strip: "<s>It's a big.</s><br>It's <b>big</b>.", line: { text: "Be careful! It's big. No A!" } },
              { scene: "baby-house", strip: "1 → It's · It <b class='m'>isn't</b><br>2, 3, 4 → They're · They <b class='m'>aren't</b>", line: { text: "One: it isn't. More: they aren't! Now tap and read!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "It's",        img: "giraffe-11b", full: "It's big.",          short: "It's big.",          rest: "" },
              { chunk: "It isn't",    img: "giraffe-11b", full: "It isn't small.",    short: "It isn't small.",    rest: "" },
              { chunk: "It isn't",    img: "lion-11s",    full: "It isn't big.",      short: "It isn't big.",      rest: "" },
              { chunk: "They're",     img: "hippo-21b",   full: "They're grey.",      short: "They're grey.",      rest: "" },
              { chunk: "They aren't", img: "hippo-21b",   full: "They aren't small.", short: "They aren't small.", rest: "" },
              { chunk: "They aren't", img: "tiger-12s",   full: "They aren't big.",   short: "They aren't big.",   rest: "" }
            ] },

          /* P1 · Reading — two sentences; wrong pictures: the size, how many, or the colour */
          { type: "choose", id: "g-p1", skill: "R", title: "Find the animal",
            intro: "Read the sentences. Look at the red arrows. Tap the right picture!",
            items: [
              find("It's small. It's brown.", "bear-11s", "bear-11b", "bear-12s"),
              find("It's big. It's green.", "crocodile-11b", "crocodile-11s", "bear-11b"),
              find("They're small. They're green.", "crocodile-12s", "crocodile-21b", "tiger-12s"),
              find("It isn't big. It's orange.", "tiger-11s", "tiger-11b", "bear-11s"),
              find("They aren't small. They're grey.", "elephant-21b", "elephant-12s", "elephant-11b"),
              find("They're big. They aren't brown.", "tiger-21b", "bear-21b", "tiger-12s")
            ] },

          /* P2 · Reading — one page, one picture, two sentences */
          { type: "gaptext", id: "g-p2", skill: "R", title: "Zoo notes", heading: "Zoo notes", wordsOnly: true, showPic: true,
            intro: "Look at the red arrows. Read Nick's notes. Tap the word that fits the gap!",
            pages: [
              { img: "hippo-11b", text: "It's a {hippo|elephant,bear}. It {isnt|arent,is} small.", line: "It's a hippo. It isn't small." },
              { img: "lion-12s",  text: "They're {small|big,green}. They {arent|isnt,are} big.", line: "They're small. They aren't big." },
              { img: "bear-21b",  text: "{theyre|its,they} brown. They aren't {small|big}.", line: "They're brown. They aren't small." }
            ] },

          /* P3 · Writing — decoys: a, bigs, isn't / aren't */
          { type: "build", id: "g-p3", skill: "W", title: "Zoo builder",
            intro: "Look at the red arrows. One or more? Build the sentence!",
            items: [
              { img: "zebra-11b",     tiles: ["It", "isn't", "small."],     decoys: ["aren't", "a"],     whyWrong: { "aren't": ONE, a: NOA } },
              { img: "hippo-12s",     tiles: ["They", "aren't", "big."],    decoys: ["isn't", "bigs."],  whyWrong: { "isn't": MORE, "bigs.": NOS } },
              { img: "elephant-11s",  tiles: ["It", "isn't", "green."],     decoys: ["aren't", "They"],  whyWrong: { "aren't": ONE } },
              { img: "crocodile-21b", tiles: ["They", "aren't", "orange."], decoys: ["isn't", "It"],     whyWrong: { "isn't": MORE } },
              { img: O1("polar-bear-1"), tiles: ["It's", "a", "polar bear."], decoys: ["an", "They're"] },
              { img: "tiger-21b",     tiles: ["They", "are", "orange."],    decoys: ["is", "oranges."],  whyWrong: { "oranges.": NOS } }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Find the animal"], ["g-p2", "📖 Zoo notes"], ["g-p3", "✏️ Zoo builder"]] }
        ]
      }
    ]
  };
})();
