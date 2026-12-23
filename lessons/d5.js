/* EXPLORE Homework — Lesson pack
 * Unit D · Lesson 5 — Integrated revision: Market day (L, S, R, W) · map: explore-unit-d/MAP-UNIT-D.md (approved 2026-12-03) · plan + pictures: Thanh 12-06 "Duyệt cả"
 * All 20 words (fruits D1–D2, vegetables D3–D4) · the mental model of the unit: FRUITS / VEGETABLES (slide 47, handout Ex5 racks).
 *   lemon / lime are never called fruit or vegetables (not sorted; in speaking they are accepted in both groups, silently) · corn: a word only (not counted).
 * Pictures (no generated ones): fruit / vegetable cards = D1 / D3 (@d1/img/f-*, @d3/img/v-*) · new → assets/d5/img/ (explore-unit-d/scripts/build_d5.py):
 *   scenes of the L5 slides (the Is there…? / Are there any…? slides are D2's pictures: @d2/img/fl-*) · the handout market (Ex2.1) + 6 of its friends (k-*, NEW names here) ·
 *   the Ex5 racks (rack-*) · single baskets of the Ex3 shelves (bk-*) ·
 *   q-* = the D2 empty basket + D1 / D3 card art (1 / some / lots: combinations D1 / D3 did not have) · the board-game field (board).
 * Reading / Writing steps say the answer only after it is given (decision #36).
 * Speaking checks: Look and speak as D1 Count and tell (there + is / are + a / some / lots of + the word, -s not checked) ·
 *   To the market! (engine D5 opt-in): "Yes, I do." / "No, I don't." (item.any: both right — the questions are about the child) ·
 *   "I like …" / "My favourite fruit is …" with ANY word of the right group (item.pool; a / an not checked: speech recognition).
 */
(function () {
  const D1 = (n) => "@d1/img/" + n, D2 = (n) => "@d2/img/" + n, D3 = (n) => "@d3/img/" + n;
  /* a word: label · say = what counts when the child says it (leading space = the word starts there) · group: f = fruit, v = vegetable (none: lemon / lime) */
  const F = (label, say, reject) => ({ label, img: D1("f-" + label), say, reject, group: "f" });
  const V = (label, say, reject, group = "v") => ({ label, img: D3("v-" + label), say, reject, group });
  const words = {
    grapes:     F("grapes",     [" grape"], [" grapefruit", " grape fruit"]),
    orange:     F("orange",     [" orange"]),
    pear:       F("pear",       [" pear", " pair", " pare "]),
    apple:      F("apple",      [" apple"], [" pine apple"]),
    banana:     F("banana",     [" banana"]),
    mango:      F("mango",      [" mango", " man go"]),
    pineapple:  F("pineapple",  [" pineapple", " pine apple"]),
    coconut:    F("coconut",    [" coconut", " coco nut"]),
    watermelon: F("watermelon", [" watermelon", " water melon"]),
    kiwi:       F("kiwi",       [" kiwi"]),
    potato:     V("potato",     [" potato", " potatoe"]),
    tomato:     V("tomato",     [" tomato", " tomatoe"]),
    pea:        V("pea",        [" pea", " pee", " peace", " piece"], [" pear", " peach", " peanut", " pee ", " peel"]),
    bean:       V("bean",       [" bean", " been "]),
    carrot:     V("carrot",     [" carrot", " carot", " karat", " carat"]),
    mushroom:   V("mushroom",   [" mushroom", " mush room"]),
    onion:      V("onion",      [" onion"]),
    corn:       V("corn",       [" corn"], [" corner", " popcorn"]),
    lemon:      V("lemon",      [" lemon"], [" lemonade"], null),
    lime:       V("lime",       [" lime", " lyme"], null, null),
    /* the two racks (Sort them all): tray pictures only */
    "t-fruit": { label: "Fruits", img: "rack-fruit", phrase: true },
    "t-veg":   { label: "Vegetables", img: "rack-veg", phrase: true }
  };
  const FRUITS = ["grapes", "orange", "pear", "apple", "banana", "mango", "pineapple", "coconut", "watermelon", "kiwi"];
  const VEG = ["potato", "tomato", "pea", "bean", "carrot", "mushroom", "onion", "corn"];
  const CONF = { pea: "pear", pear: "pea", bean: "banana", banana: "bean", potato: "tomato", tomato: "potato", lemon: "lime", lime: "lemon",
    apple: "pear", orange: "mango", mango: "orange", kiwi: "coconut", coconut: "kiwi", carrot: "corn", corn: "carrot", mushroom: "onion", onion: "mushroom",
    grapes: "kiwi", pineapple: "banana", watermelon: "apple" };

  /* ---- Look and speak: D1's quantity phrases for the new baskets (q-<word>-<1|some|lots>) ---- */
  const ADJ_W = "(?:very|big|small|little|yellow|green|red|orange|purple|brown|white|round|long|nice|yummy|sweet)";
  const ADJ = "(?:" + ADJ_W + " ){0,2}";
  const NOUN = { watermelon: "(?:watermelon|water melon)s?", pineapple: "(?:pineapple|pine apple)s?", lime: "(?:lime|lyme)s?", lemon: "lemons?",
    mushroom: "(?:mushroom|mush room)s?", pea: "(?:peas?|pees?|peace|piece)", coconut: "(?:coconut|coco nut)s?", grapes: "grapes?" };
  const PLURAL = { watermelon: "watermelons", pineapple: "pineapples", lime: "limes", lemon: "lemons", mushroom: "mushrooms", pea: "peas", coconut: "coconuts", grapes: "grapes" };
  const Q_RX = { "1": "(?:a|one) " + ADJ, some: "some " + ADJ, lots: "(?:lots of|lot's of|lot of|lots|a lot of|a lot|alot of|alot) " + ADJ };
  /* is / are right after there (D1 QA3) */
  const THERE = { "1": "\\b(?:there|their)(?: is|'s)\\b.*", more: "\\b(?:there|their|they)(?: are| ?'re)\\b.*" };
  const labelOf = (w, q) => (q === "1" ? "a " + w : (q === "some" ? "some " : "lots of ") + PLURAL[w]);
  const qty = (w, q) => {
    const core = "\\b" + Q_RX[q] + NOUN[w] + "\\b";
    const near = q === "1" ? "\\b(?:(?:an?|and|one|the) )?" + ADJ + NOUN[w] + "\\b" : core;
    return { label: labelOf(w, q), img: `q-${w}-${q}`, be: true, phrase: true, sayRx: [THERE[q === "1" ? "1" : "more"] + core], nearRx: [near] };
  };
  const LOOK = [["watermelon", "1"], ["pineapple", "some"], ["lime", "lots"], ["lemon", "1"], ["mushroom", "some"], ["pea", "lots"], ["coconut", "some"], ["grapes", "lots"]];
  LOOK.forEach(([w, q]) => { words[`${w}-${q}`] = qty(w, q); });
  const tell = (w, q) => Object.assign({ s: q === "1" ? "sg" : "pl", img: `q-${w}-${q}`, foods: [`${w}-${q}`], q: "What's in the basket?",
    model: (q === "1" ? "There is " : "There are ") + labelOf(w, q) + "." }, q === "1" ? { beLine: `One ${w}: there is a ${w}! Try again!` } : {});

  /* ---- Tick or cross (read): a wrong sentence changes ONE thing (how many OR which word) ---- */
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const tc = (pic, sent, ok, fix) => ({ prompt: { img: pic, text: sent, say: sent }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix, after: ok ? null : fix });

  /* ---- Let's play cards (read): one basket of the market shelf + Is there…? / Are there any…? → the short answer.
   *      The wrong answers change ONE thing: yes ↔ no, OR is ↔ are ---- */
  const YA = "Yes, there are.", NA = "No, there aren't.", YI = "Yes, there is.", NI = "No, there isn't.";
  const card = (bk, q, right, a, b) => ({ prompt: { img: "bk-" + bk, text: q, say: [q, { text: right, who: "kim" }] }, opts: [{ text: right }, { text: a }, { text: b }], answer: 0 });

  /* ---- Match the questions (read): the question → its answer; the wrong answers are real mistakes ---- */
  const mq = (pic, q, right, a, b) => ({ prompt: { img: pic, text: q, say: [q, { text: right, who: "kim" }] }, opts: [{ text: right }, { text: a }, { text: b }], answer: 0 });

  /* ---- To the market! (speak, race board): every question is about the child ---- */
  const PL = { grapes: "grapes", onion: "onions", pineapple: "pineapples", pea: "peas" };
  const doYou = (w, pic) => ({ s: "i", short: "Yes, I do.", any: true, img: pic, q: `Do you like ${PL[w]}?`, model: "Yes, I do. Or: No, I don't.",
    shortLine: "Say: Yes, I do! Or: No, I don't!", ynLine: "Yes or no? Do you like them?" });
  /* lemon / lime: never classed — a child who likes lemons is right for both questions (QA 12-06: "Say a fruit!" would tell them a lemon is not one) */
  const FPOOL = FRUITS.concat(["lemon", "lime"]), VPOOL = VEG.concat(["lemon", "lime"]);
  const what = (grp, pic) => grp === "f"
    ? { s: "like", pool: FPOOL, img: pic, q: "What fruit do you like?", model: "I like mangoes and kiwis.", beLine: "Start with I like. I like bananas!", foodLine: "Say a fruit. I like bananas!" }
    : { s: "like", pool: VPOOL, img: pic, q: "What vegetables do you like?", model: "I like carrots and peas.", beLine: "Start with I like. I like carrots!", foodLine: "Say a vegetable. I like carrots!" };
  const fav = (grp, pic) => grp === "f"
    ? { s: "favf", pool: FPOOL, img: pic, q: "What's your favourite fruit?", model: "My favourite fruit is a mango.", beLine: "Say: My favourite fruit is a banana!", foodLine: "Say a fruit. My favourite fruit is a banana!" }
    : { s: "favv", pool: VPOOL, img: pic, q: "What's your favourite vegetable?", model: "My favourite vegetable is a carrot.", beLine: "Say: My favourite vegetable is a carrot!", foodLine: "Say a vegetable. My favourite vegetable is a carrot!" };

  window.LESSON = {
    id: "D5",
    unit: "Unit D · At the market",
    title: "Market day",
    subtitle: "Lesson 5 · Integrated revision",
    skills: ["L", "S", "R", "W"],
    img: "assets/d5/img/",
    aud: "assets/d5/audio/",
    finishLine: "Hooray! You finished Market day!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "scene-racks",      awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: D2("fl-kiwis"),       awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "scene-board",      awning: "#4aa3a2" }
    ],
    focus: {
      "scene-bus": { x: 0, y: 10, w: 70, h: 90 }, "scene-racks": { x: 2, y: 8, w: 96, h: 90 }, "scene-friends": { x: 0, y: 14, w: 100, h: 86 },
      "scene-crate": { x: 0, y: 10, w: 80, h: 90 },
      [D2("fl-apple")]: { x: 12, y: 20, w: 40, h: 78 }, [D2("fl-pear")]: { x: 28, y: 20, w: 72, h: 78 },   /* = D2's focus */
      [D2("fl-crate")]: { x: 14, y: 14, w: 86, h: 84 }, [D2("fl-kiwis")]: { x: 14, y: 14, w: 86, h: 84 },
      "fl-like": { x: 18, y: 28, w: 82, h: 70 }, "fl-dislike": { x: 18, y: 28, w: 82, h: 70 }, "scene-cards": { x: 10, y: 20, w: 80, h: 78 },
      "scene-board": { x: 8, y: 20, w: 90, h: 78 }, "board": { x: 0, y: 0, w: 100, h: 100 }
    },
    mapDeco: [
      { img: D1("f-pineapple"), x: 74, y: 4, r: 8 },
      { img: D3("v-carrot"), x: 6, y: 44, r: -8 },
      { img: D1("f-watermelon"), x: 82, y: 78, r: 8 }
    ],

    words,
    confusable: CONF,

    blocks: [
      /* ============================ VOCABULARY: all 20 words · fruits / vegetables ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          /* the farmer market (slide 1) → the two racks (slide 47): the mental model of the unit */
          { type: "watch", id: "v-watch", title: "Market day",
            cues: [
              { scene: "scene-bus", line: { text: "It's market day! Let's look at the fruit and vegetables!", who: "kim" } },
              { scene: "scene-racks", strip: "<b>Vegetables</b> · <b>Fruits</b>", line: { text: "Look! Vegetables here. Fruits there." } },
              { scene: "scene-racks", strip: "<b>Fruits</b>: grapes · an orange · a pear · an apple · a banana · a mango · a pineapple · a coconut · a watermelon · a kiwi",
                line: { text: "Fruits! Grapes, oranges, pears, apples, bananas, mangoes, pineapples, coconuts, watermelons and kiwis." } },
              { scene: "scene-racks", strip: "<b>Vegetables</b>: a potato · a tomato · a pea · a bean · a carrot · a mushroom · an onion · corn",
                line: { text: "Vegetables! Potatoes, tomatoes, peas, beans, carrots, mushrooms, onions and corn." } },
              { scene: "scene-racks", strip: "p<b>ea</b> ≠ p<b>ear</b> · <b>b</b>ean ≠ <b>b</b>anana",
                line: { text: "Pea and pear. Bean and banana. Read carefully!" } },
              { scene: "scene-friends", line: { text: "Now let's play at the market!", who: "kim" } }
            ] },

          /* P1 · Reading — Sort them all (Ex5 racks): read the word → Fruits or Vegetables. No lemon / lime; pea ↔ pear, bean ↔ banana are both in */
          { type: "sort", id: "v-p1", skill: "R", title: "Sort them all", wordOnly: true, showWords: false,
            intro: "Read the word. Fruits or vegetables? Tap the right rack!",
            trays: [{ id: "f", label: "Fruits", start: "t-fruit", say: "Fruits!" },
                    { id: "v", label: "Vegetables", start: "t-veg", say: "Vegetables!" }],
            items: ["pear", "pea", "banana", "bean", "coconut", "corn", "kiwi", "onion", "mango", "mushroom"],
            after: ["Pear is a fruit. Pea is a vegetable!"], doneLine: "Well done!" },

          /* P2 · Writing — Complete the names (Ex4 takes out every vowel; here only the 1–2 tricky ones, + one wrong letter) */
          { type: "spell", id: "v-p2", skill: "W", title: "Complete the names",
            intro: "Look at the picture. Tap the missing letters!",
            items: [
              { word: "pear", gaps: [1, 2], decoys: "i" },        /* p__r */
              { word: "pea", gaps: [1, 2], decoys: "o" },         /* p__ */
              { word: "bean", gaps: [1, 2], decoys: "o" },        /* b__n */
              { word: "banana", gaps: [1, 3], decoys: "e" },      /* b_n_na */
              { word: "kiwi", gaps: [1, 3], decoys: "e" },        /* k_w_ */
              { word: "coconut", gaps: [1, 3], decoys: "a" },     /* c_c_nut */
              { word: "watermelon", gaps: [3, 6], decoys: "a" },  /* wat_rm_lon */
              { word: "orange", gaps: [0, 2], decoys: "e" }       /* _r_nge */
            ] },

          /* P3 · Listening — Listen and draw lines (Ex2.1 picture, Starters style): NEW names and sentences; 6 friends, 5 names (one too many, as F1 Photo Hunt) */
          { type: "names", id: "v-p3", skill: "L", title: "Listen and draw lines",
            instruction: "Listen. Who is it? Tap the right friend!",
            intro: "Who's at the market? Listen. Tap the right friend. The name goes there!",
            kids: [
              { id: "melon", img: "k-melon" }, { id: "mango", img: "k-mango" }, { id: "grapes", img: "k-grapes" }, { id: "banana", img: "k-banana" },
              { id: "peas", img: "k-peas" }, { id: "point", img: "k-point" }
            ],
            rounds: [
              { name: "Anna", kid: "melon", q: "Where's Anna?", a: "Anna is next to lots of watermelons." },
              { name: "Sam", kid: "mango", q: "Where's Sam?", a: "Sam likes mangoes. He's eating a mango." },
              { name: "Mia", kid: "grapes", q: "Where's Mia?", a: "Mia has got a big basket of grapes." },
              { name: "Lily", kid: "banana", q: "Where's Lily?", a: "Lily has got two bananas." },
              { name: "Tom", kid: "peas", q: "Where's Tom?", a: "Tom has got some peas in his bag." }
            ] },

          { type: "recap", id: "v-recap", title: "Your market words", heading: "Fruits and vegetables", words: FRUITS.concat(VEG), landCols: 9,
            scores: [["v-p1", "🧺 Sort them all"], ["v-p2", "✏️ Complete the names"], ["v-p3", "👂 Listen and draw lines"]] }
        ]
      },

      /* ============================ GRAMMAR: There is / are + a / some / lots of · Is there…? / Are there any…? ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Is there…? Are there any…?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: D1("g-orange-1"), strip: "There <b>is</b> <b>an</b> orange.", line: { text: "There is an orange." } },
              { scene: D1("g-orange-some"), strip: "There <b>are</b> <b>some</b> orange<b>s</b>.", line: { text: "There are some oranges." } },
              { scene: D1("g-orange-lots"), strip: "There <b>are</b> <b>lots of</b> orange<b>s</b>. = <b>a lot of</b>", line: { text: "There are lots of oranges. Lots of and a lot of are the same!" } },
              /* = D2 Let's Talk Watch (the same slides): the questions by the narrator, the answers by Kim */
              { scene: D2("fl-apple"), strip: "<b>Is there</b> an apple in the bag?", line: { text: "Is there an apple in the bag?" } },
              { scene: D2("fl-apple"), strip: "<b>Yes, there is.</b> It's red!", line: { text: "Yes, there is. It's red!", who: "kim" } },
              { scene: D2("fl-pear"), strip: "<b>Is there</b> a pear in the bag?", line: { text: "Is there a pear in the bag?" } },
              { scene: D2("fl-pear"), strip: "<b>No, there isn't.</b> But there's an orange in here.", line: { text: "No, there isn't. But there's an orange in here.", who: "kim" } },
              { scene: D2("fl-crate"), strip: "<b>Are there any</b> kiwis?", line: { text: "Are there any kiwis?" } },
              { scene: D2("fl-crate"), strip: "<b>No, there aren't.</b> But there are lots of bananas!", line: { text: "No, there aren't. But there are lots of bananas!", who: "kim" } },
              { scene: D2("fl-kiwis"), strip: "<b>Are there any</b> kiwis?", line: { text: "Are there any kiwis?" } },
              { scene: D2("fl-kiwis"), strip: "<b>Yes, there are.</b> There are lots of kiwis!", line: { text: "Yes, there are. There are lots of kiwis!", who: "kim" } },
              { scene: "scene-crate", strip: "Is there <b>a</b> …? → there <b>is</b> / <b>isn't</b> · Are there <b>any</b> …s? → there <b>are</b> / <b>aren't</b>",
                line: { text: "Is there a pear? There is, or there isn't. Are there any kiwis? There are, or there aren't. Now tap and listen!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "There is an", img: D1("g-orange-1"), full: "There is an orange.", short: "There is an orange." },
              { chunk: "There are lots of", img: D1("g-orange-lots"), full: "There are lots of oranges.", short: "There are lots of oranges." },
              { chunk: "Is there", img: D2("fl-apple"), full: "Is there an apple in the bag? Yes, there is.", short: "Is there an apple? Yes, there is." },
              { chunk: "Are there any", img: D2("fl-kiwis"), full: "Are there any kiwis? Yes, there are.", short: "Are there any kiwis? Yes, there are." }
            ] },

          /* P1 · Reading — Tick or cross (HW Ex1 style, the D1 / D3 baskets with NEW sentences): a wrong sentence changes ONE thing */
          { type: "choose", id: "g-p1", skill: "R", title: "Tick or cross", layout: "mark",
            intro: "Look at the basket. Read. Is it right? Tap tick or cross!",
            items: [
              tc(D1("b-pear-lots"), "There are lots of pears.", true),
              tc(D1("b-coconut-some"), "There are some coconuts.", true),
              tc(D1("b-banana-1"), "There is a banana.", true),
              tc(D3("b-potato-some"), "There are some potatoes.", true),
              tc(D3("b-carrot-lots"), "There are some carrots.", false, "There are lots of carrots."),
              tc(D1("b-apple-some"), "There are some oranges.", false, "There are some apples."),
              tc(D3("b-tomato-1"), "There is a potato.", false, "There is a tomato."),
              tc(D3("b-mushroom-lots"), "There is a mushroom.", false, "There are lots of mushrooms.")
            ] },

          /* P2 · Speaking — Look and speak (Ex6, NEW baskets): the basket → "There is a watermelon." / "There are lots of limes." */
          { type: "answer", id: "g-p2", skill: "S", title: "Look and speak",
            intro: "Look at the basket. What's in it? Start with there is or there are!",
            beLine: "One: there is. More: there are! Try again!",
            foodLine: "Look at the basket again. One, some or lots? What can you see?",
            doneLine: "Well done! You can say what's in the basket!",
            items: LOOK.map(([w, q]) => tell(w, q)) },

          /* P3 · Reading — Let's play cards (Ex7 questions on the Ex3 shelf baskets): the question → the short answer.
           * Wrong answers: yes ↔ no OR is ↔ are (none of the class card questions with the class pictures) */
          { type: "choose", id: "g-p3", skill: "R", title: "Let's play cards", layout: "stack",
            intro: "Look at the basket. Read the question. Tap the right answer!",
            items: [
              card("mango", "Are there any mangoes?", YA, NA, YI),
              card("pear", "Are there any apples?", NA, YA, NI),   /* apple ↔ pear */
              card("pineapple", "Are there any pineapples?", YA, YI, NA),
              card("kiwi", "Are there any kiwis?", YA, NA, YI),
              card("tomato", "Are there any potatoes?", NA, YA, NI),
              card("pea", "Are there any pears?", NA, NI, YA),
              card("onion", "Is there a lemon?", NI, YI, NA),
              { prompt: { img: D1("b-mango-1"), text: "Is there a mango?", say: ["Is there a mango?", { text: YI, who: "kim" }] },
                opts: [{ text: YI }, { text: NI }, { text: YA }], answer: 0 }   /* one mango (D1 basket): the Yes for Is there…? */
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Tick or cross"], ["g-p2", "🗣️ Look and speak"], ["g-p3", "🃏 Let's play cards"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE: Do you like…? · What fruit do you like? · What's your favourite…? ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "What do you like?",
            cues: [
              { scene: "fl-like", actors: [{ img: D1("f-apple"), x: 44, y: 4, w: 13 }], strip: "I <b>like</b> apple<b>s</b>.", line: { text: "I like apples!", who: "kim" } },
              { scene: "fl-dislike", actors: [{ img: D1("f-apple"), x: 44, y: 4, w: 13 }], strip: "I <b>don't like</b> apple<b>s</b>.", line: { text: "I don't like apples!", who: "kim" } },
              { scene: "scene-cards", strip: "<b>Do you like</b> kiwis? → <b>Yes, I do.</b> / <b>No, I don't.</b>", line: { text: "Do you like kiwis? Yes, I do. Or: No, I don't." } },
              { scene: "scene-cards", strip: "<b>What fruit do you like?</b> → I like apple<b>s</b> and kiwi<b>s</b>.", line: { text: "What fruit do you like? I like apples and kiwis." } },
              { scene: "scene-cards", strip: "<b>What's your favourite fruit?</b> → My favourite fruit is <b>an</b> apple.", line: { text: "What's your favourite fruit? My favourite fruit is an apple." } },
              { scene: "scene-cards", strip: "<b>What vegetables do you like?</b> → I like mushroom<b>s</b>.", line: { text: "What vegetables do you like? I like mushrooms." } },
              { scene: "scene-cards", strip: "<b>What's your favourite vegetable?</b> → My favourite vegetable is <b>a</b> carrot.", line: { text: "What's your favourite vegetable? My favourite vegetable is a carrot." } },
              { scene: "board", line: { text: "Now let's play! Read, then talk!", who: "kim" } }
            ] },

          /* P1 · Reading — Match the questions: the question → its answer. Wrong answers: real mistakes (Yes, I do. for a What question ·
           * "is apples" · "an carrot" · "Yes, I am." · the plural -s missing · the other group) */
          { type: "choose", id: "f-p1", skill: "R", title: "Match the questions", layout: "stack",
            intro: "Read the question. Tap the right answer!",
            items: [
              mq(D1("f-banana"), "Do you like bananas?", "Yes, I do.", "Yes, I am.", "Yes, there are."),
              mq(D3("b-onion-some"), "Do you like onions?", "No, I don't.", "No, I'm not.", "No, there aren't."),
              mq(D1("scene-table"), "What fruit do you like?", "I like mangoes and pears.", "Yes, I do.", "I like mango and pear."),
              mq(D3("scene-table"), "What vegetables do you like?", "I like peas and beans.", "Yes, I do.", "I like pea and bean."),
              mq(D1("f-orange"), "What's your favourite fruit?", "My favourite fruit is an orange.", "My favourite fruit is oranges.", "Yes, I do."),
              mq(D3("v-onion"), "What's your favourite vegetable?", "My favourite vegetable is an onion.", "My favourite vegetable is a onion.", "My favourite fruit is an onion."),
              mq(D1("f-kiwi"), "What's your favourite fruit?", "My favourite fruit is a kiwi.", "My favourite fruit is a kiwis.", "My favourite vegetable is a kiwi."),
              mq(D1("f-watermelon"), "Do you like watermelons?", "Yes, I do.", "Yes, I like.", "Yes, I am.")
            ] },

          /* P2 · Speaking — To the market! (Ex8 board game, the field of the handout board): every question is about the child → any true answer in the right form */
          { type: "answer", id: "f-p2", skill: "S", title: "To the market!", board: true, home: "🧺",
            intro: "Let's go to the market! Answer the question. Say a full answer!",
            doneLine: "Well done! You are at the market!",
            items: [
              doYou("grapes", D1("f-grapes")), doYou("onion", D3("v-onion")), doYou("pineapple", D1("f-pineapple")), doYou("pea", D3("v-pea")),
              what("f", D1("scene-table")), what("v", D3("scene-table")),
              fav("f", D1("scene-market")), fav("v", D3("scene-farm"))
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Match the questions"], ["f-p2", "🗣️ To the market!"]] }
        ]
      }
    ]
  };
})();
