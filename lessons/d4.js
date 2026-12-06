/* EXPLORE Homework — Lesson pack
 * Unit D · Lesson 4 — Read and write: vegetables (Reading & Writing) · map: explore-unit-d/MAP-UNIT-D.md (approved 2026-12-03)
 * Skills R, W only (decision #34). The word / sentence is read aloud only AFTER the answer (decision #36).
 * Pictures (Thanh 12-05 "Duyệt cả"): the vegetable words, the kitchen table, baskets and face cards are D3's (@d3/img/…);
 *   new → assets/d4/img/ (explore-unit-d/scripts/build_d4.py): scenes of the L4 slides (shop, garden, "Do you like carrots?", survey) ·
 *   ex-* = the Ex6 a / some / lots of pictures (Watch only) · bed-* = the empty garden bed of slide 41 + the D3 card art · ben-1…5 = the handout reading pictures.
 * Language: a / an + one · some / lots of + plural (-s, potatoes, tomatoes) · Do you like carrots? → Yes, I do. It's yummy! / No, I don't. It's yucky!
 *   corn: a word only (not counted, not liked) · lemon / lime are never called fruit or vegetables.
 * Ben and Mum (g-p2): a NEW text on the handout pictures (the class text gaps the vegetable words; here the gaps are a / an / some / lots of + the plural form).
 */
(function () {
  const D3 = (n) => "@d3/img/" + n;
  /* a vegetable word: spell = the tricky part marked for the Watch */
  const W = (label, spell) => ({ label, spell, img: D3("v-" + label) });
  /* answer-only words (the gaps of Ben and Mum): never spoken on their own */
  const G = (label) => ({ label, phrase: true });
  const VEG = ["potato", "tomato", "pea", "bean", "carrot", "mushroom", "onion", "corn", "lemon", "lime"];
  const words = {
    potato:   W("potato", "[p]o[t]ato"),
    tomato:   W("tomato", "[t]o[m]ato"),
    pea:      W("pea", "p[ea]"),
    bean:     W("bean", "[b]ea[n]"),
    carrot:   W("carrot", "ca[rr]ot"),
    mushroom: W("mushroom", "mu[sh]room"),
    onion:    W("onion", "o[n]io[n]"),
    corn:     W("corn", "c[or]n"),
    lemon:    W("lemon", "le[m]o[n]"),
    lime:     W("lime", "li[m]e"),
    "q-a": G("a"), "q-an": G("an"), "q-some": G("some"), "q-lots": G("lots of"),
    carrots: G("carrots"), onions: G("onions"), peas: G("peas"), tomatoes: G("tomatoes"), potatoes: G("potatoes"), potatos: G("potatos"), limes: G("limes")
  };
  const CONF = { pea: "bean", bean: "pea", lemon: "lime", lime: "lemon", potato: "tomato", tomato: "potato", carrot: "corn", corn: "carrot", mushroom: "onion", onion: "mushroom" };

  /* Label the garden (Ex4 "Place the correct plants", turned round): the bed → 1 of 3 signs.
     Wrong signs: the look-alike vegetable OR a word one letter away (real errors: potatoe, carot, pear) */
  const bed = (veg, a, b) => ({ prompt: { img: "bed-" + veg, say: { word: veg } }, opts: [veg, a, b].map((t) => ({ text: t })), answer: 0 });

  /* Class survey (Ex7): the face card + "Do you like …?" → Yes, I do. / No, I don't. / a trap that changes ONE thing (the verb) */
  const PL = { carrot: "carrots", onion: "onions", tomato: "tomatoes", mushroom: "mushrooms", potato: "potatoes", bean: "beans", pea: "peas", lemon: "lemons", lime: "limes" };
  const survey = (veg, like, trap) => {
    const q = `Do you like ${PL[veg]}?`, yes = "Yes, I do.", no = "No, I don't.";
    const right = like ? yes : no;
    return { prompt: { img: D3(`fc-${veg}-${like ? "like" : "dislike"}`), text: q, say: [q, { text: right, who: "kim" }] },
      opts: [{ text: right }, { text: like ? no : yes }, { text: trap }], answer: 0 };
  };
  const ONE = "One: a or an!", MORE = "More: some or lots of!";

  window.LESSON = {
    id: "D4",
    unit: "Unit D · At the market",
    title: "Read & Write: Vegetables",
    subtitle: "Lesson 4 · Vegetables (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/d4/img/",
    aud: "assets/d4/audio/",
    finishLine: "Hooray! You can read and write the new words!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "scene-garden", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "ben-3",        awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "fl-yes",       awning: "#4aa3a2" }
    ],
    focus: {
      "scene-shop": { x: 20, y: 14, w: 64, h: 84 }, "scene-garden": { x: 4, y: 20, w: 92, h: 78 },
      [D3("scene-table")]: { x: 8, y: 44, w: 66, h: 54 },
      "fl-no": { x: 14, y: 8, w: 76, h: 90 }, "fl-yes": { x: 14, y: 8, w: 76, h: 90 }, "scene-survey": { x: 4, y: 6, w: 86, h: 92 },
      "ben-1": { x: 0, y: 4, w: 82, h: 96 }, "ben-2": { x: 22, y: 4, w: 78, h: 96 }, "ben-3": { x: 10, y: 6, w: 80, h: 94 }
    },
    mapDeco: [
      { img: D3("v-mushroom"), x: 74, y: 4, r: 8 },
      { img: D3("v-onion"), x: 6, y: 44, r: -8 },
      { img: D3("v-pea"), x: 82, y: 78, r: 8 }
    ],

    words,
    confusable: CONF,
    /* D3's kitchen table (same three parts) */
    street: {
      scene: D3("scene-table"),
      name: "The kitchen table",
      carts: [
        { id: "left",   name: "Left",   scene: D3("table-left"),   foods: ["potato", "tomato", "pea"],        hot: { x: 11, y: 68, w: 26, h: 24 } },
        { id: "middle", name: "Middle", scene: D3("table-middle"), foods: ["bean", "carrot", "mushroom"],     hot: { x: 37, y: 67, w: 24, h: 18 } },
        { id: "right",  name: "Right",  scene: D3("table-right"),  foods: ["onion", "corn", "lemon", "lime"], hot: { x: 45, y: 56, w: 25, h: 11 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read and spell the 10 words ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the words", skipLabel: "Go to the table ▶",
            cues: [
              { scene: "scene-shop", line: { text: "Let's read the words!", who: "kim" } },
              { scene: D3("table-left"), clear: true, food: "potato", wordFirst: true, line: { text: "Potato starts with P. Look at the T!" } },
              { scene: D3("table-left"), food: "tomato", wordFirst: true, line: { text: "Tomato starts with T. Look at the M!" } },
              { scene: D3("table-left"), food: "pea", wordFirst: true, line: { text: "Pea. Look! The E and the A are together." } },
              { scene: D3("table-middle"), clear: true, food: "bean", wordFirst: true, line: { text: "Bean starts with B and ends with N." } },
              { scene: D3("table-middle"), food: "carrot", wordFirst: true, line: { text: "Carrot has two R's." } },
              { scene: D3("table-middle"), food: "mushroom", wordFirst: true, line: { text: "Mushroom: mush and room! Look at the S and the H." } },
              { scene: D3("table-right"), clear: true, food: "onion", wordFirst: true, line: { text: "Onion has two N's." } },
              { scene: D3("table-right"), food: "corn", wordFirst: true, line: { text: "Corn has an O and an R." } },
              { scene: D3("table-right"), food: "lemon", wordFirst: true, line: { text: "Lemon. Look at the M and the N." } },
              { scene: D3("table-right"), food: "lime", wordFirst: true, line: { text: "Lime has an M, too." } },
              { scene: D3("scene-table"), clear: true, line: { text: "Now tap the table. Read and listen!" } }
            ] },
          { type: "explore", id: "v-explore", title: "The kitchen table", instruction: "Tap the table. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Label the garden (Ex4 Place the correct plants): the bed → the right sign */
          { type: "choose", id: "v-p1", skill: "R", title: "Label the garden",
            intro: "Look at the garden. What's growing? Read the signs. Tap the right one!",
            items: [
              bed("potato", "tomato", "potatoe"),
              bed("tomato", "potato", "tomatoe"),
              bed("pea", "bean", "pear"),
              bed("bean", "pea", "bear"),
              bed("carrot", "corn", "carot"),
              bed("mushroom", "onion", "mushrom"),
              bed("onion", "mushroom", "onoin"),
              bed("corn", "carrot", "coin")
            ] },

          /* P2 · Writing — Missing letters (class Ex5 takes out the vowels; here the consonants) */
          { type: "spell", id: "v-p2", skill: "W", title: "Missing letters",
            intro: "Some letters are missing. Tap the right letters!",
            items: [
              { word: "carrot", gaps: [2, 3], decoys: "t" },
              { word: "mushroom", gaps: [2, 3], decoys: "c" },
              { word: "potato", gaps: [0, 2], decoys: "m" },
              { word: "tomato", gaps: [0, 2], decoys: "p" },
              { word: "onion", gaps: [1, 4], decoys: "m" },
              { word: "bean", gaps: [0, 3], decoys: "p" },
              { word: "lemon", gaps: [2, 4], decoys: "l" },
              { word: "lime", gaps: [2], decoys: "n" }
            ] },

          { type: "recap", id: "v-recap", title: "Your new words", heading: "Words to read",
            words: VEG,
            scores: [["v-p1", "📖 Label the garden"], ["v-p2", "🔤 Missing letters"]] }
        ]
      },

      /* ============================ GRAMMAR: a / an · some / lots of + …s ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "a, some, lots of", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-shop", line: { text: "Let's write a, some and lots of!", who: "kim" } },
              { scene: "ex-onion", strip: "<b>an</b> onion", line: { text: "One onion: an onion. Onion starts with O!" } },
              { scene: "ex-carrots", strip: "<b>some</b> carrot<b>s</b>", line: { text: "Some carrots. Look at the S!" } },
              { scene: "ex-potatoes", strip: "<b>some</b> potato<b>es</b>", line: { text: "Some potatoes. Potatoes: E and S!" } },
              { scene: "ex-tomatoes", strip: "<b>some</b> tomato<b>es</b>", line: { text: "Some tomatoes. E and S, too!" } },
              { scene: "ex-peas", strip: "<b>lots of</b> pea<b>s</b>", line: { text: "Lots of peas! So many!" } },
              { scene: "ex-mushrooms", strip: "<b>lots of</b> mushroom<b>s</b>", line: { text: "Lots of mushrooms!" } },
              { scene: "ex-lemons", strip: "<b>lots of</b> lemon<b>s</b>", line: { text: "Lots of lemons!" } },
              { scene: "scene-shop", strip: "one → <b>a</b> / <b>an</b> … &nbsp;·&nbsp; more → <b>some</b> / <b>lots of</b> …s",
                line: { text: "One: a or an. More: some or lots of, and an S! Now tap and read!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "a", img: D3("one-tomato"), full: "a tomato", short: "a tomato" },
              { chunk: "an", img: D3("one-onion"), full: "an onion", short: "an onion" },
              { chunk: "some", img: D3("pl-potato"), full: "some potatoes", short: "some potatoes" },
              { chunk: "lots of", img: D3("pl-pea"), full: "lots of peas", short: "lots of peas" }
            ] },

          /* P1 · Writing — Write the label (D3 baskets): trap cards a / an, some ↔ lots of, no -s, "potatos" */
          { type: "build", id: "g-p1", skill: "W", title: "Write the label",
            intro: "Look at the basket. Write the label!",
            items: [
              { img: D3("b-potato-some"), tiles: ["some", "potatoes"], decoys: ["a", "potatos"], whyWrong: { "a": MORE, "potatos": "Potatoes: E and S!" } },
              { img: D3("b-onion-1"), tiles: ["an", "onion"], decoys: ["a", "onions"], whyWrong: { "a": "Onion starts with O: an onion!", "onions": "One onion: no S!" } },
              { img: D3("b-carrot-lots"), tiles: ["lots of", "carrots"], decoys: ["some", "carrot"], whyWrong: { "some": "Look! So many! Lots of!", "carrot": "Lots of carrots: look at the S!" } },
              { img: D3("b-tomato-some"), tiles: ["some", "tomatoes"], decoys: ["an", "tomatos"], whyWrong: { "an": MORE, "tomatos": "Tomatoes: E and S!" } },
              { img: D3("b-tomato-1"), tiles: ["a", "tomato"], decoys: ["an", "tomatoes"], whyWrong: { "an": "A tomato!", "tomatoes": "One tomato: no E, no S!" } },
              { img: D3("b-mushroom-lots"), tiles: ["lots of", "mushrooms"], decoys: ["a", "mushroom"], whyWrong: { "a": MORE, "mushroom": "Lots of mushrooms: look at the S!" } }
            ] },

          /* P2 · Reading — Ben and Mum (handout pictures, NEW text; showPic: the quantities are read off the picture): the gaps are a / an / some / lots of + the plural */
          { type: "gaptext", id: "g-p2", skill: "R", title: "Ben and Mum", heading: "Ben and Mum", showPic: true,
            intro: "Look at the picture. Read and tap the right word!",
            pages: [
              { img: "ben-1", text: "Ben and Mum are in the kitchen. Ben has got {q-a|q-an,q-some} carrot. There is {q-an|q-a,q-some} onion next to the {carrots|carrot}.",
                line: "Ben and Mum are in the kitchen. Ben has got a carrot. There is an onion next to the carrots." },
              { img: "ben-2", text: "Now Ben and Mum are at the market. Ben can see {q-some|q-a,q-an} {peas|pea} on the table.",
                line: "Now Ben and Mum are at the market. Ben can see some peas on the table." },
              { img: "ben-3", text: "Ben has got {q-a|q-an,q-some} {tomato|tomatoes}. There are {q-lots|q-some,q-a} beans in the box.",
                line: "Ben has got a tomato. There are lots of beans in the box." },
              { img: "ben-4", text: "They are at home. There are {q-lots|q-a,q-an} {potatoes|potatos,potato} in the bag. Ben is happy!",
                line: "They are at home. There are lots of potatoes in the bag. Ben is happy!" },
              { img: "ben-5", text: "Ben has got {q-a|q-an,q-some} lemon. Yucky! There are {q-some|q-a,q-an} {limes|lime} in the bowl.",
                line: "Ben has got a lemon. Yucky! There are some limes in the bowl." }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "✏️ Write the label"], ["g-p2", "📖 Ben and Mum"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE: Do you like carrots? → Yes, I do. / No, I don't. (short R&W — decision #35) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Do you like carrots?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "fl-no", line: { text: "Look! Carrots for dinner!" } },
              { scene: "fl-no", bubble: { text: "Do you like carrots?", x: 10, y: 4 }, strip: "<b>Do you like</b> carrots?", line: { text: "Do you like carrots?" } },
              { scene: "fl-no", bubble: { text: "No, I don't. It's yucky!", x: 52, y: 4 }, strip: "☹ <b>No, I don't.</b> It's yucky!", line: { text: "No, I don't. It's yucky!", who: "kim" } },
              { scene: "fl-yes", bubble: { text: "Do you like carrots?", x: 52, y: 4 }, strip: "<b>Do you like</b> carrots?", line: { text: "Do you like carrots?", who: "kim" } },
              { scene: "fl-yes", bubble: { text: "Yes, I do. It's yummy!", x: 10, y: 4 }, strip: "😊 <b>Yes, I do.</b> It's yummy!", line: { text: "Yes, I do. It's yummy!" } },
              { scene: "scene-survey", strip: "Do you like …s? → 😊 Yes, I <b>do</b>. / ☹ No, I <b>don't</b>.",
                line: { text: "Do you like carrots? Yes, I do. No, I don't. Now tap and read!" } }
            ] },
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "fl-yes", q: "Do you like carrots?", a: "Yes, I do. It's yummy!", chunk: "Yes, I do." },
              { img: "fl-no", q: "Do you like carrots?", a: "No, I don't. It's yucky!", chunk: "No, I don't." },
              { img: D3("fc-lime-like"), q: "Do you like limes?", a: "Yes, I do.", chunk: "Yes, I do." },
              { img: D3("fc-lime-dislike"), q: "Do you like limes?", a: "No, I don't.", chunk: "No, I don't." }
            ] },

          /* P1 · Reading — Class survey (Ex7): the face card + the question → the answer (trap: the wrong verb — am / there are) */
          { type: "choose", id: "f-p1", skill: "R", title: "Class survey", layout: "stack",
            intro: "Look at the face. Read the question. Tap the right answer!",
            items: [
              survey("carrot", true, "Yes, I am."),
              survey("onion", false, "No, I'm not."),
              survey("pea", true, "Yes, there are."),
              survey("mushroom", false, "No, there aren't."),
              survey("tomato", true, "Yes, I am."),
              survey("bean", false, "No, I'm not."),
              survey("lemon", true, "Yes, there are."),
              survey("potato", false, "No, there aren't.")
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Class survey"]] }
        ]
      }
    ]
  };
})();
