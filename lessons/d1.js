/* EXPLORE Homework — Lesson pack
 * Unit D · Lesson 1 — Fruits (Listening & Speaking) · map: explore-unit-d/MAP-UNIT-D.md (approved 2026-12-03 "Duyệt, tải D1")
 * Story: a fruit market. Kim (the app's guide) wants fruit for a picnic; Mr. Green (the old shopkeeper of the slides) shows his fruit table.
 *   The two children of the slides are not named (the class Ex2 calls the girl "Kim" — the app's Kim looks different).
 * Pictures: slides D1 (Canva) + flashcards (whole fruits f-*, slices sl-*) + Ex5 basket stickers (b-<fruit>-1/some/lots) → assets/d1/img/ (built 2026-12-03,
 *   explore-unit-d/scripts/build_d1.py + build_d1_fix.py). b-banana-* / b-pear-* / b-mango-* = 9 NEW baskets (Image Pipeline, sticker style) for the speaking task only.
 * Language rules (sheet D1): a / an + one fruit → There is · some (≈3) / lots of = a lot of (≈10) → There are + plural. mangoes (not mangos).
 * Count and tell is graded by the quantity words below (phrase words, not on the table): "there" + a / some / lots of + the fruit; is / are by the item (sg / pl, engine Unit E).
 */
(function () {
  /* a fruit: label = the word Kim says; say = what counts when the child speaks (leading space = the word starts there) */
  const W = (label, say, reject) => ({ label, img: "f-" + label, say, reject });
  /* Which slice? — Kim says the fruit; 3 slices, the first is right; the others look a bit alike (colour, seeds or shape) */
  const slice = (say, a, b, c) => ({ say, opts: ["sl-" + a, "sl-" + b, "sl-" + c], answer: 0 });
  /* Which basket? — the wrong baskets change ONE thing: how many (a / some / lots) OR which fruit */
  const bask = (say, a, b, c) => ({ say, opts: ["b-" + a, "b-" + b, "b-" + c], answer: 0 });
  /* a quantity phrase for the speaking check: the answer must have there / their / they (speech recognition) before it.
   * One fruit: a / one (+ an for apple / orange: "a apple" gets the item's own hint). Plural -s is not checked (Thanh 12-03: speech recognition drops it; D2 writing checks it). */
  /* up to two describing words may come before the fruit ("There is a big banana", "some big yellow bananas"): the Watch has just taught big / small / yellow…
   * a / an follows the first describing word: "a big apple", "an orange mango" (QA3: "an orange mango" is fine English) */
  const ADJ_W = "(?:very|big|small|little|yellow|green|red|orange|round|long|nice|yummy|sweet)";
  const ADJ = "(?:" + ADJ_W + " ){0,2}";
  const C_ADJ = "(?:very|big|small|little|yellow|green|red|round|long|nice|yummy|sweet) ";   /* starts with a consonant sound */
  const A_ADJ = "(?:(?:a|one) " + C_ADJ + "(?:" + ADJ_W + " ){0,2}|(?:an|and|one) orange (?:" + ADJ_W + " ){0,2})";   /* article + 1–3 describing words ("a very big"), a / an matching the first */
  /* orange-1: "orange" must be the fruit, not the colour of the next fruit ("an orange mango" is not an orange) */
  const NOT_FRUIT_NEXT = "(?! (?:bananas?|pears?|pairs?|mango|man go|apples?|kiwis?|grapes?|coconuts?|watermelons?|water melons?|pineapples?|lemons?|melons?))";
  const FRUIT_RX = { banana: "bananas?", pear: "(pear|pair)s?", mango: "(mango|man go)(e?s)?" };
  /* -s is not checked here either ("There is a bananas" passes, QA4) */
  const ONE_FRUIT = { banana: "bananas?", pear: "(pear|pair)s?", mango: "(mango|man go)(e?s)?", apple: "apples?", orange: "oranges?" + NOT_FRUIT_NEXT };
  const ONE_RX = { banana: "(?:(?:a|one) |" + A_ADJ + ")", pear: "(?:(?:a|one) |" + A_ADJ + ")", mango: "(?:(?:a|one) |" + A_ADJ + ")",
    apple: "(?:(?:an|and|one) |" + A_ADJ + ")", orange: "(?:(?:an|and|one) |" + A_ADJ + ")" };   /* "and apple" = how speech recognition often writes "an apple" */
  /* near = right fruit + any / no article (+ is / are): "a apple", "an banana", "There is banana", "the banana" → the item's own a / an hint */
  const NEAR_ONE = "(?:(?:an?|and|one|the) )?" + ADJ;
  const Q_RX = { some: "some " + ADJ, lots: "(?:lots of|lot's of|lot of|lots|a lot|alot of|alot) " + ADJ };
  const LABEL = { banana: ["a banana", "some bananas", "lots of bananas"], pear: ["a pear", "some pears", "lots of pears"], mango: ["a mango", "some mangoes", "lots of mangoes"],
    apple: ["an apple"], orange: ["an orange"] };
  const QS = ["1", "some", "lots"];
  /* b-<fruit>-<q> = the 9 new baskets; n-apple-1 / n-orange-1 = 2 more new baskets for "an" (the class baskets b-apple-* / b-orange-* are in Which basket?) */
  const picOf = (f, q) => (LABEL[f].length === 1 ? "n-" : "b-") + f + "-" + q;
  /* is / are must come right after there (QA3: "There is some pears. They are green." had passed on the second "are") */
  const THERE = { "1": "\\b(?:there|their)(?: is|'s)\\b.*", more: "\\b(?:there|their|they)(?: are| ?'re)\\b.*" };
  const qty = (f, q) => {
    const core = "\\b" + (q === "1" ? ONE_RX[f] + ONE_FRUIT[f] : Q_RX[q] + FRUIT_RX[f]) + "\\b";
    const near = q === "1" ? "\\b" + NEAR_ONE + ONE_FRUIT[f] + "\\b" : core;
    return { label: LABEL[f][QS.indexOf(q)], img: picOf(f, q), be: true, phrase: true, sayRx: [THERE[q === "1" ? "1" : "more"] + core], nearRx: [near] };
  };
  const ASK = "What's in the basket?";
  const tell = (f, q) => Object.assign({ s: q === "1" ? "sg" : "pl", img: picOf(f, q), foods: [f + "-" + q], q: ASK,
    model: (q === "1" ? "There is " : "There are ") + LABEL[f][QS.indexOf(q)] + "." },
    q === "1" ? { beLine: `One ${f}: there is ${LABEL[f][0]}! Try again!` } : {});   /* one fruit: its own is + a / an hint */

  window.LESSON = {
    id: "D1",
    unit: "Unit D · At the market",
    title: "Mr. Green's Fruit",
    subtitle: "Lesson 1 · Fruits",
    skills: ["L", "S"],
    img: "assets/d1/img/",
    aud: "assets/d1/audio/",
    finishLine: "Hooray! You know the fruit words!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "scene-table", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "scene-kiwis", awning: "#e8b33a" }
    ],
    focus: {
      "scene-market": { x: 20, y: 8, w: 56, h: 90 }, "scene-mrgreen": { x: 24, y: 2, w: 32, h: 96 }, "scene-table": { x: 6, y: 34, w: 94, h: 60 },
      "scene-kiwis": { x: 30, y: 36, w: 62, h: 62 }, "g-orange-1": { x: 16, y: 18, w: 54, h: 80 }, "g-orange-some": { x: 16, y: 18, w: 54, h: 80 },
      "g-orange-lots": { x: 16, y: 18, w: 54, h: 80 }
    },
    mapDeco: [
      { img: "f-watermelon", x: 74, y: 4, r: 8 },
      { img: "f-pineapple", x: 6, y: 44, r: -8 },
      { img: "f-banana", x: 82, y: 78, r: 8 }
    ],

    /* ---------- Vocabulary: 10 fruits (Set 1) + the quantity phrases the speaking check uses (phrase: not on the table, no recording of their own) ---------- */
    words: {
      grapes:     W("grapes",     [" grape"], [" grapefruit", " grape fruit"]),
      orange:     W("orange",     [" orange"]),
      pear:       W("pear",       [" pear", " pair", " pare "]),
      apple:      W("apple",      [" apple"], [" pine apple"]),
      banana:     W("banana",     [" banana"]),
      mango:      W("mango",      [" mango", " man go"]),
      pineapple:  W("pineapple",  [" pineapple", " pine apple"]),
      coconut:    W("coconut",    [" coconut", " coco nut"]),
      watermelon: W("watermelon", [" watermelon", " water melon"]),
      kiwi:       W("kiwi",       [" kiwi"]),
      "banana-1": qty("banana", "1"), "banana-some": qty("banana", "some"), "banana-lots": qty("banana", "lots"),
      "pear-1":   qty("pear", "1"),   "pear-some":   qty("pear", "some"),   "pear-lots":   qty("pear", "lots"),
      "mango-1":  qty("mango", "1"),  "mango-some":  qty("mango", "some"),  "mango-lots":  qty("mango", "lots"),
      "apple-1":  qty("apple", "1"),  "orange-1":    qty("orange", "1")
    },
    /* the pairs the sheet warns about: apple / pear, orange / mango, kiwi / coconut (brown outside) */
    confusable: { apple: "pear", pear: "apple", orange: "mango", mango: "orange", kiwi: "coconut", coconut: "kiwi",
      banana: "pineapple", pineapple: "banana", watermelon: "apple", grapes: "kiwi" },

    /* Mental model: Mr. Green's fruit table, three parts (left · middle · right); each part has its own close-up picture table-* (crops of the same slide) */
    street: {
      scene: "scene-table",
      name: "The fruit table",
      carts: [
        { id: "left",   name: "Left",   scene: "table-left",   foods: ["grapes", "orange", "pear"],                   hot: { x: 10, y: 56, w: 30, h: 36 } },
        { id: "middle", name: "Middle", scene: "table-middle", foods: ["apple", "banana", "mango"],                   hot: { x: 40, y: 60, w: 32, h: 32 } },
        { id: "right",  name: "Right",  scene: "table-right",  foods: ["pineapple", "coconut", "watermelon", "kiwi"], hot: { x: 72, y: 42, w: 28, h: 48 } }
      ]
    },

    blocks: [
      {
        id: "vocab",
        name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "At the market", skipLabel: "Go to the fruit ▶",
            cues: [
              { scene: "scene-market", line: { text: "Look! A fruit market!" } },
              { scene: "scene-market", line: { text: "Yum! I want fruit for my picnic!", who: "kim" } },
              { scene: "scene-mrgreen", bubble: { text: "Hello! I'm Mr. Green!", x: 24, y: 2 }, line: { text: "Hello! I'm Mr. Green. Look at my fruit!", who: "mrgreen" } },
              { scene: "scene-table", line: { text: "So many fruits! What are they? Let's find out!" } },

              { scene: "table-left", clear: true, food: "grapes", wordFirst: true, line: { text: "They are small and purple." } },
              { scene: "table-left", food: "orange", wordFirst: true, line: { text: "It's round and orange." } },
              { scene: "table-left", food: "pear", wordFirst: true, line: { text: "It's green and yellow." } },

              { scene: "table-middle", clear: true, food: "apple", wordFirst: true, line: { text: "It's red." } },
              { scene: "table-middle", food: "banana", wordFirst: true, line: { text: "It's long and yellow." } },
              { scene: "table-middle", food: "mango", wordFirst: true, line: { text: "It's yellow and red." } },

              { scene: "table-right", clear: true, food: "pineapple", wordFirst: true, line: { text: "It's big and yellow." } },
              { scene: "table-right", food: "coconut", wordFirst: true, line: { text: "It's big and round." } },
              { scene: "table-right", food: "watermelon", wordFirst: true, line: { text: "It's very big!" } },
              { scene: "table-right", food: "kiwi", wordFirst: true, line: { text: "It's small and brown. It's green inside!" } },

              { scene: "scene-table", clear: true, line: { text: "Now it's your turn. Tap the fruit!" } }
            ] },

          { type: "explore", id: "v-explore", title: "The fruit table", instruction: "Tap the table. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — Which slice? (Ex1 whole fruits ↔ slices): "A kiwi." → 1 of 3 SLICES (the table shows whole fruits: a new face of each fruit).
           * Grapes are left out: the grape slice looks like a plum. */
          { type: "pick", id: "v-p1", skill: "L", title: "Which slice?", instruction: "Listen. Which slice is it? Tap the right one!",
            intro: "Mr. Green cuts the fruit. Listen. Which slice is it? Tap the right one!",
            items: [
              slice("An apple.", "apple", "pear", "coconut"),
              slice("An orange.", "orange", "mango", "pineapple"),
              slice("A mango.", "mango", "orange", "pineapple"),
              slice("A kiwi.", "kiwi", "coconut", "watermelon"),
              slice("A coconut.", "coconut", "kiwi", "apple"),
              slice("A watermelon.", "watermelon", "apple", "kiwi"),
              slice("A pineapple.", "pineapple", "banana", "mango"),
              slice("A banana.", "banana", "pineapple", "pear"),
              slice("A pear.", "pear", "apple", "banana")
            ] },

          /* P2 · Speaking — Picnic basket (Ex3 Let's go shopping): one fruit → the word */
          { type: "say", id: "v-p2", skill: "S", title: "Picnic basket", instruction: "What fruit is it? Say it!",
            intro: "Let's pack fruit for a picnic! Look at the fruit. What is it? Say the word. I'm listening!",
            ask: "What fruit is it? Say it!", doneLine: "Well done! Our picnic is ready!",
            items: ["watermelon", "pear", "coconut", "grapes", "mango", "pineapple"] },

          { type: "recap", id: "v-recap", title: "Your fruit words", heading: "Fruit words",
            words: ["grapes", "orange", "pear", "apple", "banana", "mango", "pineapple", "coconut", "watermelon", "kiwi"] }
        ]
      },

      /* ============================ GRAMMAR: There is a / an … · There are some / lots of …s ============================ */
      {
        id: "grammar",
        name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "How many?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-kiwis", line: { text: "Look! Kiwis! How many kiwis are there?" } },
              { scene: "kiwi-1", strip: "There <b>is</b> <b>a</b> kiwi.", line: { text: "One kiwi. There is a kiwi." } },
              { scene: "kiwi-some", strip: "There <b>are</b> <b>some</b> kiwi<b>s</b>.", line: { text: "One, two, three. There are some kiwis." } },
              { scene: "kiwi-lots", strip: "There <b>are</b> <b>lots of</b> kiwi<b>s</b>.", line: { text: "Wow! So many! There are lots of kiwis." } },
              { scene: "kiwi-lots", strip: "<b>lots of</b> = <b>a lot of</b>", line: { text: "Lots of kiwis, a lot of kiwis. They are the same!" } },

              { scene: "g-orange-1", strip: "There <b>is</b> <b>an</b> orange.", line: { text: "There is an orange." } },
              { scene: "g-orange-some", strip: "There <b>are</b> <b>some</b> orange<b>s</b>.", line: { text: "There are some oranges." } },
              { scene: "g-orange-lots", strip: "There <b>are</b> <b>lots of</b> orange<b>s</b>.", line: { text: "There are lots of oranges." } },

              { scene: "scene-kiwis", strip: "one → There <b>is</b> a / an … &nbsp;·&nbsp; more → There <b>are</b> some / lots of …s",
                line: { text: "One fruit: there is. More fruits: there are! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "There is a", img: "kiwi-1", full: "There is a kiwi.", short: "There is a kiwi." },
              { chunk: "There are some", img: "kiwi-some", full: "There are some kiwis.", short: "There are some kiwis." },
              { chunk: "There are lots of", img: "kiwi-lots", full: "There are lots of kiwis.", short: "There are lots of kiwis." },
              { chunk: "There is an", img: "g-orange-1", full: "There is an orange.", short: "There is an orange." },
              { chunk: "There are some", img: "g-orange-some", full: "There are some oranges.", short: "There are some oranges." },
              { chunk: "There are lots of", img: "g-orange-lots", full: "There are lots of oranges.", short: "There are lots of oranges." }
            ] },

          /* P1 · Listening — Which basket? (Ex5 basket stickers): "There are some apples." → 1 of 3 baskets.
           * Each wrong basket changes ONE thing: how many (a / some / lots) OR which fruit. No grapes: the class grape baskets look like plums / are drawn
           * differently (QA 12-03); the mixed brown + green coconut-lots is only ever the answer. */
          { type: "pick", id: "g-p1", skill: "L", title: "Which basket?", instruction: "Listen. Which basket is it? Tap the right one!",
            intro: "Mr. Green has lots of baskets! Listen. Which basket is it? Tap the right one!",
            items: [
              bask("There is an apple.", "apple-1", "apple-some", "orange-1"),
              bask("There are some apples.", "apple-some", "apple-lots", "orange-some"),
              bask("There are lots of apples.", "apple-lots", "apple-some", "orange-lots"),
              bask("There is an orange.", "orange-1", "orange-some", "apple-1"),
              bask("There are some oranges.", "orange-some", "orange-1", "apple-some"),
              bask("There are lots of oranges.", "orange-lots", "orange-some", "apple-lots"),
              bask("There is a coconut.", "coconut-1", "coconut-some", "apple-1"),
              bask("There are lots of coconuts.", "coconut-lots", "coconut-some", "orange-lots")
            ] },

          /* P2 · Speaking — Count and tell (Ex6 How many…? with NEW baskets): the basket → "There are lots of mangoes."
           * Checked: there + is (one) / are (more) + a / some / lots of (a lot of) + the fruit. Plural -s is not checked (speech recognition drops it). */
          { type: "answer", id: "g-p2", skill: "S", title: "Count and tell",
            intro: "Look at the basket. What's in it? Start with there is or there are!",
            beLine: "One fruit: there is. More fruits: there are! Try again!",
            foodLine: "Look at the basket again. One, some or lots? Which fruit?",
            doneLine: "Well done! You can count the fruit!",
            items: [
              tell("banana", "1"), tell("pear", "some"), tell("mango", "lots"),
              tell("pear", "1"), tell("mango", "some"), tell("banana", "lots"),
              tell("mango", "1"), tell("banana", "some"), tell("pear", "lots"),
              tell("apple", "1"), tell("orange", "1")
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Which basket?"], ["g-p2", "🗣️ Count and tell"]] }
        ]
      }
    ]
  };
})();
