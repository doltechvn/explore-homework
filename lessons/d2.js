/* EXPLORE Homework — Lesson pack
 * Unit D · Lesson 2 — Read and write: fruits (Reading & Writing) · map: explore-unit-d/MAP-UNIT-D.md (approved 2026-12-03)
 * Skills R, W only (decision #34). The word / sentence is read aloud only AFTER the answer (decision #36).
 * Pictures (Thanh 12-04 "Duyệt cả"): the fruit words, the fruit table and the baskets are D1's (@d1/img/…);
 *   new from the L2 slides → assets/d2/img/ (explore-unit-d/scripts/build_d2.py): scene-* / fl-* scenes, fridge-* + fz-* (Ex2 fridges, NEW sentences),
 *   ex-* (Ex6 pictures, NEW questions only); lb-* = 8 NEW lunch boxes in the Ex6 watercolour style + tray-basket (empty basket for the a / an trays) — Image Pipeline.
 * Language: There is + a / an + one fruit · There are + some / lots of + fruits (-s, mangoes) · Is there a / an …? → Yes, there is. / No, there isn't.
 *   · Are there any …s? → Yes, there are. / No, there aren't. Likely errors (sheet): is ↔ are, a ↔ an (an apple, an orange), no -s, "mangos".
 */
(function () {
  const D1 = (n) => "@d1/img/" + n;
  /* a fruit word: spell = the tricky part marked for the Watch / cards; group = a or an (the a / an trays) */
  const W = (label, spell, group) => ({ label, spell, img: D1("f-" + label), group });
  const words = {
    grapes:     W("grapes", "grap[es]"),
    orange:     W("orange", "oran[ge]", "an"),
    pear:       W("pear", "p[ea]r", "a"),
    apple:      W("apple", "a[pp]le", "an"),
    banana:     W("banana", "b[a]n[a]n[a]", "a"),
    mango:      W("mango", "mang[o]", "a"),
    pineapple:  W("pineapple", "[pine]apple", "a"),
    coconut:    W("coconut", "[coco]nut", "a"),
    watermelon: W("watermelon", "[water]melon", "a"),
    kiwi:       W("kiwi", "k[i]w[i]", "a"),
    /* the a / an trays: the same empty basket, the tray name says a or an */
    "tray-a":  { label: "a", img: "tray-basket", phrase: true },
    "tray-an": { label: "an", img: "tray-basket", phrase: true }
  };
  /* the pairs the sheet warns about (as D1): apple / pear, orange / mango, kiwi / coconut (brown outside) */
  const CONF = { apple: "pear", pear: "apple", orange: "mango", mango: "orange", kiwi: "coconut", coconut: "kiwi",
    banana: "pineapple", pineapple: "banana", watermelon: "apple", grapes: "kiwi" };
  const FRUITS = ["grapes", "orange", "pear", "apple", "banana", "mango", "pineapple", "coconut", "watermelon", "kiwi"];
  const others = (w) => FRUITS.filter((x) => x !== w && x !== CONF[w]).sort(() => Math.random() - 0.5)[0];
  /* Read & pick: the word → 1 of 3 pictures (the right one + its look-alike + one more) */
  const readPick = (w) => ({ prompt: { text: w, say: { word: w } }, opts: [w, CONF[w], others(w)].map((x) => ({ img: words[x].img })), answer: 0 });
  /* is or are? — the sentence with a gap, 2 answers; after the answer Kim reads the whole sentence */
  const isAre = (pic, before, after, be) => {
    const full = `${before} ${be} ${after}`;
    return { prompt: { img: pic, text: `${before} ___ ${after}`, say: full }, opts: [{ text: "is" }, { text: "are" }], answer: be === "is" ? 0 : 1, fixedOrder: true, fix: full };
  };
  /* Peek in the lunch box (Ex6 sticker answers): the question → 1 of the 4 short answers (always in the same order, like the stickers) */
  const ANS = ["Yes, there is.", "No, there isn't.", "Yes, there are.", "No, there aren't."];
  const peek = (pic, q, k) => ({ prompt: { img: pic, text: q, say: [q, { text: ANS[k], who: "kim" }] },
    opts: ANS.map((t) => ({ text: t })), answer: k, fixedOrder: true });
  const ONE = "One fruit: there is!", MORE = "More fruits: there are!";

  window.LESSON = {
    id: "D2",
    unit: "Unit D · At the market",
    title: "Read & Write: Fruits",
    subtitle: "Lesson 2 · Fruits (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/d2/img/",
    aud: "assets/d2/audio/",
    finishLine: "Hooray! You can read and write the fruit words!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "scene-read",      awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "fridge-1",        awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "lb-apple-banana", awning: "#4aa3a2" }
    ],
    focus: {
      "scene-read": { x: 30, y: 30, w: 50, h: 66 }, "scene-stall": { x: 30, y: 20, w: 70, h: 78 },
      [D1("scene-table")]: { x: 6, y: 34, w: 94, h: 60 },
      "fridge-1": { x: 16, y: 16, w: 62, h: 72 },
      "fl-apple": { x: 12, y: 20, w: 40, h: 78 }, "fl-pear": { x: 28, y: 20, w: 72, h: 78 },
      "fl-crate": { x: 14, y: 14, w: 86, h: 84 }, "fl-kiwis": { x: 14, y: 14, w: 86, h: 84 }
    },
    mapDeco: [
      { img: D1("f-grapes"), x: 74, y: 4, r: 8 },
      { img: D1("f-pear"), x: 6, y: 44, r: -8 },
      { img: D1("f-kiwi"), x: 82, y: 78, r: 8 }
    ],

    words,
    confusable: CONF,
    /* D1's fruit table (same three parts) */
    street: {
      scene: D1("scene-table"),
      name: "The fruit table",
      carts: [
        { id: "left",   name: "Left",   scene: D1("table-left"),   foods: ["grapes", "orange", "pear"],                   hot: { x: 10, y: 56, w: 30, h: 36 } },
        { id: "middle", name: "Middle", scene: D1("table-middle"), foods: ["apple", "banana", "mango"],                   hot: { x: 40, y: 60, w: 32, h: 32 } },
        { id: "right",  name: "Right",  scene: D1("table-right"),  foods: ["pineapple", "coconut", "watermelon", "kiwi"], hot: { x: 72, y: 42, w: 28, h: 48 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read and spell the 10 fruits ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the fruit words", skipLabel: "Go to the fruit ▶",
            cues: [
              { scene: "scene-read", line: { text: "Let's read the fruit words!", who: "kim" } },
              { scene: D1("table-left"), clear: true, food: "grapes", wordFirst: true, line: { text: "The word grapes ends with E and S." } },
              { scene: D1("table-left"), food: "orange", wordFirst: true, line: { text: "Orange ends with G and E." } },
              { scene: D1("table-left"), food: "pear", wordFirst: true, line: { text: "Pear. Look! The E and the A are together." } },
              { scene: D1("table-middle"), clear: true, food: "apple", wordFirst: true, line: { text: "Apple has two P's." } },
              { scene: D1("table-middle"), food: "banana", wordFirst: true, line: { text: "Banana. B, A, N, A, N, A!" } },
              { scene: D1("table-middle"), food: "mango", wordFirst: true, line: { text: "Mango ends with O." } },
              { scene: D1("table-right"), clear: true, food: "pineapple", wordFirst: true, line: { text: "Pineapple. Pine… and apple!" } },
              { scene: D1("table-right"), food: "coconut", wordFirst: true, line: { text: "Coconut. Coco… and nut!" } },
              { scene: D1("table-right"), food: "watermelon", wordFirst: true, line: { text: "Watermelon. Water… and melon!" } },
              { scene: D1("table-right"), food: "kiwi", wordFirst: true, line: { text: "Kiwi has two I's." } },
              { scene: D1("scene-table"), clear: true, line: { text: "Now tap the table. Read and listen!" } }
            ] },
          { type: "explore", id: "v-explore", title: "The fruit table", instruction: "Tap the table. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Read & pick (Ex4 Read & choose: 2 pictures in class, 3 here; the look-alike is always there) */
          { type: "choose", id: "v-p1", skill: "R", title: "Read & pick",
            intro: "Read the word. Tap the right fruit!",
            items: ["pear", "apple", "mango", "orange", "kiwi", "coconut", "pineapple", "banana"].map(readPick) },

          /* P2 · Writing — Mixed-up letters (the class crossword gives pictures → write the word) */
          { type: "spell", id: "v-p2", skill: "W", title: "Mixed-up letters",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: [{ word: "pear", gaps: "all" }, { word: "kiwi", gaps: "all" }, { word: "grapes", gaps: "all" },
              { word: "mango", gaps: "all" }, { word: "orange", gaps: "all" }, { word: "coconut", gaps: "all" }] },

          /* P3 · Reading — a or an? (two trays; the sheet's error "a apple / a orange") */
          { type: "sort", id: "v-p3", skill: "R", title: "a or an?", showWords: true,
            intro: "Read the word. A or an? Tap the right basket!",
            trays: [{ id: "a", label: "a ___", start: "tray-a", say: "A pear, a mango, a kiwi." },
                    { id: "an", label: "an ___", start: "tray-an", say: "An apple, an orange." }],
            items: ["apple", "pear", "orange", "mango", "kiwi"],
            after: ["Apple starts with A. Orange starts with O. So we say an!"], doneLine: "Well done!" },

          { type: "recap", id: "v-recap", title: "Your fruit words", heading: "Fruit words to read",
            words: FRUITS,
            scores: [["v-p1", "📖 Read & pick"], ["v-p2", "🔤 Mixed-up letters"], ["v-p3", "🧺 a or an?"]] }
        ]
      },

      /* ============================ GRAMMAR: There is a / an … · There are some / lots of …s ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "What's in the fridge?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-stall", line: { text: "Let's read about fruit!", who: "kim" } },
              { scene: "fridge-1", line: { text: "Look in the fridge!" } },
              { scene: "fz-1", strip: "There <b>is</b> <b>a</b> pear.", line: { text: "There is a pear. One pear: there is." } },
              { scene: "fz-1", strip: "There <b>is</b> <b>an</b> orange.", line: { text: "There is an orange. Orange: an!" } },
              { scene: "fz-1", strip: "There <b>are</b> <b>lots of</b> apple<b>s</b>.", line: { text: "There are lots of apples. Lots of apples: there are." } },
              { scene: D1("b-banana-some"), strip: "There <b>are</b> <b>some</b> banana<b>s</b>.", line: { text: "There are some bananas. Look at the S!" } },
              { scene: D1("b-mango-lots"), strip: "There <b>are</b> <b>lots of</b> mango<b>es</b>.", line: { text: "There are lots of mangoes. Mango, mangoes: E and S!" } },
              { scene: "fridge-1", strip: "one → There <b>is</b> a / an … &nbsp;·&nbsp; more → There <b>are</b> some / lots of …s",
                line: { text: "One fruit: there is. More fruits: there are! Now tap and listen!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "There is a", img: D1("b-pear-1"), full: "There is a pear.", short: "There is a pear." },
              { chunk: "There is an", img: D1("n-apple-1"), full: "There is an apple.", short: "There is an apple." },
              { chunk: "There are some", img: D1("b-banana-some"), full: "There are some bananas.", short: "There are some bananas." },
              { chunk: "There are lots of", img: D1("b-mango-lots"), full: "There are lots of mangoes.", short: "There are lots of mangoes." }
            ] },

          /* P1 · Reading — is or are? (Ex2 fridges, sentences new) */
          { type: "choose", id: "g-p1", skill: "R", title: "is or are?",
            intro: "Read the sentence. Is or are? Tap the right word!",
            items: [
              isAre("fz-1", "There", "a pear.", "is"),
              isAre("fz-1", "There", "lots of apples.", "are"),
              isAre("fz-1", "There", "an orange.", "is"),
              isAre("fz-2", "There", "lots of kiwis.", "are"),
              isAre("fz-2", "There", "a coconut.", "is"),
              isAre(D1("b-coconut-some"), "There", "some coconuts.", "are"),
              isAre(D1("b-mango-1"), "There", "a mango.", "is"),
              isAre(D1("b-orange-lots"), "There", "lots of oranges.", "are")
            ] },

          /* P2 · Writing — Build the sentence (trap cards: is / are, a / an, no -s, "mangos") */
          { type: "build", id: "g-p2", skill: "W", title: "Build the sentence",
            intro: "Look at the picture. Build the sentence!",
            items: [
              { img: D1("b-banana-some"), tiles: ["There", "are", "some", "bananas."], decoys: ["is", "banana."], whyWrong: { "is": MORE, "banana.": "Some bananas: look at the S!" } },
              { img: D1("b-pear-1"), tiles: ["There", "is", "a", "pear."], decoys: ["are", "an"], whyWrong: { "are": ONE, "an": "A pear!" } },
              { img: D1("n-apple-1"), tiles: ["There", "is", "an", "apple."], decoys: ["a", "are"], whyWrong: { "a": "An apple!", "are": ONE } },
              { img: D1("b-mango-lots"), tiles: ["There", "are", "lots of", "mangoes."], decoys: ["is", "mangos."], whyWrong: { "is": MORE, "mangos.": "Mangoes: E and S!" } },
              { img: D1("kiwi-some"), tiles: ["There", "are", "some", "kiwis."], decoys: ["a", "kiwi."], whyWrong: { "a": MORE, "kiwi.": "Some kiwis: look at the S!" } },
              { img: D1("n-orange-1"), tiles: ["There", "is", "an", "orange."], decoys: ["are", "oranges."], whyWrong: { "are": ONE, "oranges.": "One orange: no S!" } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 is or are?"], ["g-p2", "✏️ Build the sentence"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE: Is there a …? · Are there any …? (short R&W — decision #35) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Is there …?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "fl-apple", strip: "<b>Is there</b> an apple in the bag?", line: { text: "Is there an apple in the bag?" } },
              { scene: "fl-apple", strip: "<b>Yes, there is.</b> It's red!", line: { text: "Yes, there is. It's red!", who: "kim" } },
              { scene: "fl-pear", strip: "<b>Is there</b> a pear in the bag?", line: { text: "Is there a pear in the bag?" } },
              { scene: "fl-pear", strip: "<b>No, there isn't.</b> But there's an orange in here.", line: { text: "No, there isn't. But there's an orange in here.", who: "kim" } },
              { scene: "fl-crate", strip: "<b>Are there any</b> kiwis?", line: { text: "Are there any kiwis?" } },
              { scene: "fl-crate", strip: "<b>No, there aren't.</b> But there are lots of bananas!", line: { text: "No, there aren't. But there are lots of bananas!", who: "kim" } },
              { scene: "fl-kiwis", strip: "<b>Are there any</b> kiwis?", line: { text: "Are there any kiwis?" } },
              { scene: "fl-kiwis", strip: "<b>Yes, there are.</b> There are lots of kiwis!", line: { text: "Yes, there are. There are lots of kiwis!", who: "kim" } },
              { scene: "scene-kitchen", strip: "Is there …? → Yes, there <b>is</b>. / No, there <b>isn't</b>.<br>Are there any …? → Yes, there <b>are</b>. / No, there <b>aren't</b>.",
                line: { text: "Is there? Yes, there is. No, there isn't. Are there any? Yes, there are. No, there aren't. Now tap and read!" } }
            ] },
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "fl-apple", q: "Is there an apple in the bag?", a: "Yes, there is.", chunk: "Is there" },
              { img: "fl-pear", q: "Is there a pear in the bag?", a: "No, there isn't.", chunk: "Is there" },
              { img: "fl-kiwis", q: "Are there any kiwis?", a: "Yes, there are.", chunk: "Are there any" },
              { img: "fl-crate", q: "Are there any kiwis?", a: "No, there aren't.", chunk: "Are there any" }
            ] },

          /* P1 · Reading — Peek in the lunch box (Ex6 Choose the answer): NEW lunch boxes + 2 class pictures with NEW questions; the look-alike fruit is asked about */
          { type: "choose", id: "f-p1", skill: "R", title: "Peek in the lunch box", layout: "stack",
            intro: "Look at the picture. Read the question. Tap the right answer!",
            items: [
              peek("lb-apple-banana", "Is there a banana in the lunch box?", 0),
              peek("lb-pear", "Is there a pear in the lunch box?", 0),
              peek("lb-kiwis", "Is there a coconut in the lunch box?", 1),
              peek("lb-orange-bananas", "Is there a mango in the lunch box?", 1),
              peek("lb-grapes", "Are there any grapes in the lunch box?", 2),
              peek("lb-mangoes", "Are there any mangoes in the lunch box?", 2),
              peek("ex-pears-chair", "Are there any pears on the chair?", 2),
              peek("lb-watermelon-apple", "Is there a pear in the lunch box?", 1),
              peek("lb-sandwich", "Are there any bananas in the lunch box?", 3),
              peek("ex-grapes-table", "Are there any kiwis on the table?", 3)
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Peek in the lunch box"]] }
        ]
      }
    ]
  };
})();
