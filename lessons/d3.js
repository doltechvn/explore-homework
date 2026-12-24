/* EXPLORE Homework — Lesson pack
 * Unit D · Lesson 3 — Vegetables (Listening & Speaking) · map: explore-unit-d/MAP-UNIT-D.md (approved 2026-12-03)
 * Story: Kim at the farm market, then the vegetable table in the farm kitchen (the L3 slides have no Mr. Green and no vegetable stall).
 * Pictures (Thanh 12-04 "Duyệt cả") → assets/d3/img/ (explore-unit-d/scripts/build_d3.py): scenes from the L3 slides · v-<veg> = the telephone-game card art
 *   (same as the flashcards) · pz-<veg> = the Ex2 pizza slice + the Ex2 topping sticker · one-/pl-<veg> = slides 29–39 · fc-/pf- = a vegetable + a 😊 / ☹ / ? face
 *   (made here) · b-<veg>-1/some/lots = 10 NEW baskets in the D1 basket style (Image Pipeline) for the speaking task only.
 * Language rules (map): potato → potatoes, tomato → tomatoes (E + S) · corn is taught as a word only (not counted, not liked / disliked) ·
 *   lemon / lime are never called fruit or vegetables · I like + plural / I don't like + plural.
 * Speaking checks: The telephone game as D1 Count and tell (there + is / are + a / an / some / lots of + the vegetable, -s not checked);
 *   Your turn: "I like …" / "I don't like …" by the face (engine s:"like" + step.polarity, D3 opt-in) · s:"likeany" = about the child: both right.
 */
(function () {
  /* a vegetable: label = the word · say = what counts when the child says it (leading space = the word starts there) */
  const V = (label, say, reject) => ({ label, img: "v-" + label, say, reject });
  /* the pizza (Pizza time!): the same word, another picture */
  const PZ = (w) => Object.assign({}, WORDS[w], { img: "pz-" + w, phrase: true });
  const WORDS = {
    potato:   V("potato",   [" potato", " potatoe"]),
    tomato:   V("tomato",   [" tomato", " tomatoe"]),
    pea:      V("pea",      [" pea", " pee", " peace", " piece"], [" pear", " peach", " peanut", " pee ", " peel"]),   /* "peace" / "piece" = how speech recognition often writes "peas" (QA 12-04) */
    bean:     V("bean",     [" bean", " been "]),
    carrot:   V("carrot",   [" carrot", " carot", " karat", " carat"]),
    mushroom: V("mushroom", [" mushroom", " mush room"]),
    onion:    V("onion",    [" onion"]),
    corn:     V("corn",     [" corn"], [" corner", " popcorn"]),
    lemon:    V("lemon",    [" lemon"], [" lemonade"]),
    lime:     V("lime",     [" lime", " lyme"])
  };

  /* ---- The telephone game: D1's quantity phrases, for vegetables ---- */
  const ADJ_W = "(?:very|big|small|little|red|green|brown|yellow|orange|white|round|long|nice|yummy)";
  const C_ADJ = "(?:very|big|small|little|red|green|brown|yellow|white|round|long|nice|yummy) ";
  const ADJ = "(?:" + ADJ_W + " ){0,2}";
  const A_ADJ = "(?:(?:a|one) " + C_ADJ + "(?:" + ADJ_W + " ){0,2}|(?:an|and|one) orange (?:" + ADJ_W + " ){0,2})";   /* a / an follows the first describing word */
  const VEG_RX = { tomato: "tomato(?:e?s)?", potato: "potato(?:e?s)?", carrot: "(?:carrots?|carots?|karats?|carats?)", onion: "onions?", mushroom: "(?:mushrooms?|mush rooms?)" };
  const ONE_RX = { tomato: "(?:(?:a|one) |" + A_ADJ + ")", potato: "(?:(?:a|one) |" + A_ADJ + ")", carrot: "(?:(?:a|one) |" + A_ADJ + ")",
    mushroom: "(?:(?:a|one) |" + A_ADJ + ")", onion: "(?:(?:an|and|one) |" + A_ADJ + ")" };   /* "and onion" = how speech recognition often writes "an onion" */
  const NEAR_ONE = "(?:(?:an?|and|one|the) )?" + ADJ;
  const Q_RX = { some: "some " + ADJ, lots: "(?:lots of|lot's of|lot of|lots|a lot of|a lot|alot of|alot) " + ADJ };
  const LABEL = { tomato: ["a tomato", "some tomatoes", "lots of tomatoes"], potato: ["a potato", "some potatoes", "lots of potatoes"],
    carrot: ["a carrot", "some carrots", "lots of carrots"], onion: ["an onion", "some onions", "lots of onions"], mushroom: ["a mushroom", "some mushrooms", "lots of mushrooms"] };
  const QS = ["1", "some", "lots"];
  /* is / are right after there (D1 QA3) */
  const THERE = { "1": "\\b(?:there|their)(?: is|'s)\\b.*", more: "\\b(?:there|their|they)(?: are| ?'re)\\b.*" };
  const qty = (f, q) => {
    const core = "\\b" + (q === "1" ? ONE_RX[f] : Q_RX[q]) + VEG_RX[f] + "\\b";
    const near = q === "1" ? "\\b" + NEAR_ONE + VEG_RX[f] + "\\b" : core;
    return { label: LABEL[f][QS.indexOf(q)], img: "b-" + f + "-" + q, be: true, phrase: true, sayRx: [THERE[q === "1" ? "1" : "more"] + core], nearRx: [near] };
  };
  const ASK = "What's in the basket?";
  const tell = (f, q) => Object.assign({ s: q === "1" ? "sg" : "pl", img: "b-" + f + "-" + q, foods: [f + "-" + q], q: ASK,
    model: (q === "1" ? "There is " : "There are ") + LABEL[f][QS.indexOf(q)] + "." },
    q === "1" ? { beLine: `One ${f}: there is ${LABEL[f][0]}! Try again!` } : {});

  /* ---- Right or silly? (listen ✓ / ✗): a wrong sentence changes ONE thing (how many OR which vegetable) ---- */
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const rs = (pic, sent, ok, fix) => ({ prompt: { img: pic, say: sent }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix, after: ok ? null : fix });

  /* ---- Happy or yucky? (listen → 1 of 3 cards): the wrong cards change ONE thing (the face OR the vegetable) ---- */
  const hy = (say, k, like, other) => {
    const f = like ? "like" : "dislike", g = like ? "dislike" : "like";
    return { say, opts: [`fc-${k}-${f}`, `fc-${k}-${g}`, `fc-${other}-${f}`], answer: 0 };
  };
  /* ---- Your turn (speak): the face says like or don't like · "ask" = about the child ---- */
  const PL = { carrot: "carrots", onion: "onions", tomato: "tomatoes", mushroom: "mushrooms", potato: "potatoes", bean: "beans", pea: "peas", lemon: "lemons", lime: "limes" };
  const FACE_Q = "Look at the face. Like or don't like?";
  const turn = (k, like) => ({ s: "like", neg: !like, img: `pf-${k}-${like ? "like" : "dislike"}`, foods: [k], q: FACE_Q,
    model: `I ${like ? "like" : "don't like"} ${PL[k]}.` });
  const you = (k) => ({ s: "likeany", img: `pf-${k}-ask`, foods: [k], q: `What about you? Say I like ${PL[k]}, or I don't like ${PL[k]}!`, model: `I like ${PL[k]}, or I don't like ${PL[k]}.` });

  window.LESSON = {
    id: "D3",
    unit: "Unit D · At the market",
    title: "Vegetables",
    subtitle: "Lesson 3 · Vegetables",
    skills: ["L", "S"],
    img: "assets/d3/img/",
    aud: "assets/d3/audio/",
    finishLine: "Hooray! You know all the new words!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "scene-table", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "scene-phone", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "fl-peas",     awning: "#4aa3a2" }
    ],
    focus: {
      "scene-farm": { x: 2, y: 6, w: 96, h: 90 }, "scene-table": { x: 8, y: 44, w: 66, h: 54 },
      "scene-phone": { x: 14, y: 10, w: 70, h: 86 },
      "fl-peas": { x: 30, y: 6, w: 58, h: 90 }, "fl-onions": { x: 14, y: 6, w: 62, h: 90 }
    },
    mapDeco: [
      { img: "v-carrot", x: 74, y: 4, r: 8 },
      { img: "v-tomato", x: 6, y: 44, r: -8 },
      { img: "v-corn", x: 82, y: 78, r: 8 }
    ],

    words: Object.assign({}, WORDS, {
      "pz-tomato": PZ("tomato"), "pz-mushroom": PZ("mushroom"), "pz-onion": PZ("onion"), "pz-pea": PZ("pea"), "pz-corn": PZ("corn"), "pz-bean": PZ("bean"),
      "tomato-1": qty("tomato", "1"), "tomato-some": qty("tomato", "some"), "tomato-lots": qty("tomato", "lots"),
      "potato-some": qty("potato", "some"), "potato-lots": qty("potato", "lots"),
      "carrot-1": qty("carrot", "1"), "carrot-lots": qty("carrot", "lots"),
      "onion-1": qty("onion", "1"), "onion-some": qty("onion", "some"), "mushroom-lots": qty("mushroom", "lots")
    }),
    /* the pairs the sheet compares (pea / bean · lemon / lime · potato / tomato) + carrot / corn, mushroom / onion */
    confusable: { pea: "bean", bean: "pea", lemon: "lime", lime: "lemon", potato: "tomato", tomato: "potato", carrot: "corn", corn: "carrot", mushroom: "onion", onion: "mushroom" },

    /* Mental model: the vegetable table in the farm kitchen, three parts (left · middle · right) — close-ups table-* of the same slide */
    street: {
      scene: "scene-table",
      name: "The kitchen table",
      carts: [
        { id: "left",   name: "Left",   scene: "table-left",   foods: ["potato", "tomato", "pea"],           hot: { x: 11, y: 68, w: 26, h: 24 } },
        { id: "middle", name: "Middle", scene: "table-middle", foods: ["bean", "carrot", "mushroom"],        hot: { x: 37, y: 67, w: 24, h: 18 } },
        { id: "right",  name: "Right",  scene: "table-right",  foods: ["onion", "corn", "lemon", "lime"],    hot: { x: 45, y: 56, w: 25, h: 11 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: 10 vegetables + 3 look-alike pairs ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "At the farm", skipLabel: "Go to the table ▶",
            cues: [
              { scene: "scene-farm", line: { text: "Look! A farm market!" } },
              { scene: "scene-farm", line: { text: "Let's go shopping!", who: "kim" } },
              { scene: "scene-table", line: { text: "Look at all this food! What can you see?" } },

              { scene: "table-left", clear: true, food: "potato", wordFirst: true, line: { text: "It's big and brown." } },
              { scene: "table-left", food: "tomato", wordFirst: true, line: { text: "It's red and round." } },
              { scene: "table-left", food: "pea", wordFirst: true, line: { text: "It's small, round and green." } },

              { scene: "table-middle", clear: true, food: "bean", wordFirst: true, line: { text: "Beans can be green or brown!" } },
              { scene: "table-middle", food: "carrot", wordFirst: true, line: { text: "It's long and orange." } },
              { scene: "table-middle", food: "mushroom", wordFirst: true, line: { text: "It's white and brown." } },

              { scene: "table-right", clear: true, food: "onion", wordFirst: true, line: { text: "It's round and brown." } },
              { scene: "table-right", food: "corn", wordFirst: true, line: { text: "It's long and yellow." } },
              { scene: "table-right", food: "lemon", wordFirst: true, line: { text: "It's yellow." } },
              { scene: "table-right", food: "lime", wordFirst: true, line: { text: "It's green." } },

              { scene: "scene-table", dim: true, clear: true, actors: [{ img: "v-pea", x: 10, y: 18, w: 34 }, { img: "v-bean", x: 56, y: 18, w: 34 }],
                strip: "<b>pea</b> &nbsp;·&nbsp; <b>bean</b>", line: { text: "Pea or bean? A pea is small, round and green." } },
              { scene: "scene-table", dim: true, actors: [{ img: "v-lemon", x: 10, y: 18, w: 34 }, { img: "v-lime", x: 56, y: 18, w: 34 }],
                strip: "<b>lemon</b> &nbsp;·&nbsp; <b>lime</b>", line: { text: "Lemon or lime? A lemon is yellow. A lime is green." } },
              { scene: "scene-table", dim: true, actors: [{ img: "v-potato", x: 10, y: 18, w: 34 }, { img: "v-tomato", x: 56, y: 18, w: 34 }],
                strip: "<b>potato</b> &nbsp;·&nbsp; <b>tomato</b>", line: { text: "Potato or tomato? A potato is brown. A tomato is red." } },

              { scene: "scene-table", clear: true, line: { text: "Now it's your turn. Tap the table!" } }
            ] },
          { type: "explore", id: "v-explore", title: "The kitchen table", instruction: "Tap the table. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — Pop the bubble (the look-alike pair is always there) */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Pop the bubble", instruction: "Listen. Pop the right bubble!",
            intro: "Let's play! Listen to the word. Then pop the right bubble!",
            targets: ["pea", "bean", "lemon", "lime", "potato", "tomato", "carrot", "mushroom", "onion", "corn"], options: 3,
            pool: ["potato", "tomato", "pea", "bean", "carrot", "mushroom", "onion", "corn", "lemon", "lime"] },   /* QA 12-04: not the pizzas / baskets */

          /* P2 · Speaking — Pizza time! (Ex2 pizzas): what's on the pizza? */
          { type: "say", id: "v-p2", skill: "S", title: "Pizza time!", instruction: "What's on the pizza? Say it!",
            intro: "Let's make pizzas! Look at the pizza. What's on it? Say the word. I'm listening!",
            ask: "What's on the pizza? Say it!", doneLine: "Well done! The pizzas are ready!",
            items: ["pz-tomato", "pz-mushroom", "pz-onion", "pz-pea", "pz-corn", "pz-bean"] },

          { type: "recap", id: "v-recap", title: "Your new words", heading: "Our new words",
            words: ["potato", "tomato", "pea", "bean", "carrot", "mushroom", "onion", "corn", "lemon", "lime"] }
        ]
      },

      /* ============================ GRAMMAR: a potato → some potatoes · There is a / an … · There are some / lots of … ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "One or more?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-phone", line: { text: "Let's count!" } },
              { scene: "one-potato", strip: "There <b>is</b> <b>a</b> potato.", line: { text: "One potato. There is a potato." } },
              { scene: "pl-potato", strip: "There <b>are</b> <b>some</b> potato<b>es</b>.", line: { text: "There are some potatoes. Potatoes: E and S!" } },
              { scene: "one-tomato", strip: "a tomato → tomato<b>es</b>", line: { text: "A tomato. Tomatoes: E and S, too!" } },
              { scene: "one-onion", strip: "There <b>is</b> <b>an</b> onion.", line: { text: "There is an onion. Say an onion!" } },
              { scene: "pl-mushroom", strip: "There <b>are</b> <b>some</b> mushroom<b>s</b>.", line: { text: "There are some mushrooms." } },
              { scene: "pl-pea", strip: "There <b>are</b> <b>lots of</b> pea<b>s</b>.", line: { text: "Wow! So many! There are lots of peas." } },
              { scene: "scene-phone", strip: "one → There <b>is</b> a / an … &nbsp;·&nbsp; more → There <b>are</b> some / lots of …s",
                line: { text: "One: there is. More: there are! Now tap and listen!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "There is a", img: "one-potato", full: "There is a potato.", short: "There is a potato." },
              { chunk: "There is an", img: "one-onion", full: "There is an onion.", short: "There is an onion." },
              { chunk: "There are some", img: "pl-mushroom", full: "There are some mushrooms.", short: "There are some mushrooms." },
              { chunk: "There are lots of", img: "pl-pea", full: "There are lots of peas.", short: "There are lots of peas." }
            ] },

          /* P1 · Listening — Right or silly? (✓ / ✗): a silly sentence changes ONE thing (how many OR which vegetable) */
          { type: "choose", id: "g-p1", skill: "L", title: "Right or silly?", layout: "mark",
            intro: "Listen and look. Is it right or silly? Tap tick or cross!",
            items: [
              rs("one-carrot", "There is a carrot.", true),
              rs("pl-pea", "There are lots of peas.", true),
              rs("pl-onion", "There are some onions.", true),
              rs("one-tomato", "There is a tomato.", true),
              rs("pl-mushroom", "There are some potatoes.", false, "There are some mushrooms."),
              rs("one-lemon", "There is a lime.", false, "There is a lemon."),
              rs("pl-potato", "There are lots of potatoes.", false, "There are some potatoes."),
              rs("one-potato", "There are some potatoes.", false, "There is a potato.")
            ] },

          /* P2 · Speaking — The telephone game (Ex4 cards → NEW baskets): the basket → "There are lots of tomatoes." */
          { type: "answer", id: "g-p2", skill: "S", title: "The telephone game",
            intro: "Look at the basket. What's in it? Start with there is or there are!",
            beLine: "One: there is. More: there are! Try again!",
            foodLine: "Look at the basket again. One, some or lots? Which vegetable?",
            doneLine: "Well done! You can count the vegetables!",
            items: [
              tell("tomato", "1"), tell("potato", "some"), tell("carrot", "lots"),
              tell("onion", "1"), tell("tomato", "lots"), tell("mushroom", "lots"),
              tell("carrot", "1"), tell("onion", "some"), tell("potato", "lots"), tell("tomato", "some")
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Right or silly?"], ["g-p2", "🗣️ The telephone game"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE: I like peas. · I don't like onions. ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "I like peas!", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "fl-peas", line: { text: "Look! Peas for dinner!" } },
              { scene: "fl-peas", bubble: { text: "I like peas!", x: 30, y: 4 }, strip: "😊 I <b>like</b> pea<b>s</b>.", line: { text: "I like peas! Yummy!", who: "kim" } },
              { scene: "fl-onions", line: { text: "Now look. Onions!" } },
              { scene: "fl-onions", bubble: { text: "I don't like onions.", x: 14, y: 4 }, strip: "☹ I <b>don't like</b> onion<b>s</b>.", line: { text: "I don't like onions.", who: "kim" } },
              { scene: "fl-onions", strip: "😊 I <b>like</b> …s. &nbsp;·&nbsp; ☹ I <b>don't like</b> …s.",
                line: { text: "I like peas. I don't like onions. Don't forget the S! Now tap and listen!" } }
            ] },
          { type: "chunks", id: "f-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "I like", img: "fw-pea-like", full: "I like peas.", short: "I like peas." },
              { chunk: "I don't like", img: "fw-onion-dislike", full: "I don't like onions.", short: "I don't like onions." },
              { chunk: "I like", img: "fw-carrot-like", full: "I like carrots.", short: "I like carrots." },
              { chunk: "I don't like", img: "fw-tomato-dislike", full: "I don't like tomatoes.", short: "I don't like tomatoes." }
            ] },

          /* P1 · Listening — Happy or yucky? (Ex6 faces): the wrong cards change ONE thing (the face OR the vegetable) */
          { type: "pick", id: "f-p1", skill: "L", title: "Happy or yucky?", instruction: "Listen. Which card is it? Tap the right one!",
            intro: "Listen. Happy face or sad face? Which one? Tap the right card!",
            items: [
              hy("I don't like tomatoes.", "tomato", false, "potato"),
              hy("I like potatoes.", "potato", true, "tomato"),
              hy("I like peas.", "pea", true, "bean"),
              hy("I don't like beans.", "bean", false, "pea"),
              hy("I like lemons.", "lemon", true, "lime"),
              hy("I don't like limes.", "lime", false, "lemon"),
              hy("I don't like mushrooms.", "mushroom", false, "onion"),
              hy("I like carrots.", "carrot", true, "onion")
            ] },

          /* P2 · Speaking — Your turn (Ex6): the face → "I like carrots." / "I don't like onions." + 2 questions about the child (both answers right) */
          { type: "answer", id: "f-p2", skill: "S", title: "Your turn!", polarity: true,
            intro: "Look at the face. Happy? Say I like. Sad? Say I don't like!",
            posLine: "Look! A happy face. Start with I like! Try again!", negLine: "Look! A sad face. Start with I don't like! Try again!",
            beLine: "Start with I like or I don't like!",
            doneLine: "Well done! You can say what you like!",
            items: [turn("carrot", true), turn("onion", false), turn("tomato", true), turn("mushroom", false), turn("potato", true), turn("bean", false),
              you("pea"), you("lemon")] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Happy or yucky?"], ["f-p2", "🗣️ Your turn!"]] }
        ]
      }
    ]
  };
})();
