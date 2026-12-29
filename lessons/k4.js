/* EXPLORE Homework — Lesson pack
 * Unit K · Lesson 4 — The Postman (Reading & Writing) · map: explore-unit-k/MAP-UNIT-K.md (Huy approved 29/12/2026)
 * Skills R, W only: the word / sentence is read aloud only after the answer.
 * Pictures: K3's (@k3) + assets/k4/img, put together by code from the class cut-outs (explore-unit-k/scripts/k2_k5_images.py). No generated pictures.
 * Rules: "in front of" = 3 words, "next to" = 2 words, between … and … · "between" pictures never have "next to" as a wrong answer ·
 *   no question of the class homework.
 */
(function () {
  const K3 = (n) => "@k3/img/" + n;
  const W = {
    shop:       { label: "shop",       spell: "[sh]op",       img: K3("obj-shop") },
    bookshop:   { label: "bookshop",   spell: "b[oo]kshop",   img: K3("obj-bookshop") },
    school:     { label: "school",     spell: "s[ch]ool",     img: K3("obj-school") },
    park:       { label: "park",       spell: "p[ar]k",       img: K3("obj-park") },
    playground: { label: "playground", spell: "playgr[ou]nd", img: K3("obj-playground") },
    zoo:        { label: "zoo",        spell: "z[oo]",        img: K3("obj-zoo") }
  };
  const PLACES = Object.keys(W);
  Object.assign(W, { behind: { label: "behind", spell: "b[e]h[i]nd", img: K3("box-behind") }, between: { label: "between", spell: "betw[ee]n", img: K3("box-between") } });
  /* words for the gaps only */
  const G = (label) => ({ label, phrase: true });
  Object.assign(W, { next: G("next"), front: G("front"), to: G("to"), of: G("of"), and: G("and") });
  const mail = (w, ...imgs) => ({ prompt: { text: W[w].label, say: { word: w } }, opts: imgs.map((x) => ({ img: K3(x) })), answer: 0 });
  const qa = (img, q, a, b, c) => ({ prompt: { img, text: q, say: [q, a] }, opts: [{ text: a }, { text: b }, { text: c }], answer: 0 });
  const BG = K3("bg-k3");
  const sign = (w, strip, text) => ({ scene: BG, dim: true, actors: [{ img: W[w].img, x: 38, y: 18, w: 26 }], strip, line: { text } });
  const LOOK = "Look at the picture. Where is it?";

  window.LESSON = {
    id: "K4",
    unit: "Unit K · My street & my town",
    title: "The Postman",
    subtitle: "Lesson 4 · My town (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/k4/img/",
    aud: "assets/k4/audio/",
    finishLine: "Hooray! All the letters are home!",
    wordCards: "below",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: K3("obj-bookshop"),   awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "tree-behind-playground", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "bus-front-bookshop", awning: "#4aa3a2" }
    ],
    focus: {
      "@k3/img/scene-town": { x: 0, y: 6, w: 100, h: 92 },
      "@k3/img/town-shops": { x: 2, y: 8, w: 96, h: 80 }, "@k3/img/town-school": { x: 4, y: 2, w: 92, h: 86 }, "@k3/img/town-grass": { x: 2, y: 4, w: 96, h: 84 }, "@k3/img/town-zoo": { x: 6, y: 6, w: 90, h: 82 }
    },
    mapDeco: [{ img: K3("obj-school"), x: 72, y: 6, r: 6 }, { img: K3("obj-playground"), x: 6, y: 46, r: -6 }, { img: K3("obj-bookshop"), x: 80, y: 80, r: 4 }],
    words: W,
    confusable: { shop: "bookshop", bookshop: "shop", park: "playground", playground: "park", school: "zoo", zoo: "park" },
    /* K3's town, now with words to read */
    street: {
      scene: K3("scene-town"),
      name: "The town",
      carts: [
        { id: "shops",  name: "The shops",  scene: K3("town-shops"),  foods: ["shop", "bookshop"],   hot: { x: 1, y: 36, w: 37, h: 50 } },
        { id: "big",    name: "The bell",   scene: K3("town-school"), foods: ["school"],             hot: { x: 38.5, y: 14, w: 23, h: 72 } },
        { id: "grass",  name: "The grass",  scene: K3("town-grass"),  foods: ["park", "playground"], hot: { x: 62, y: 42, w: 21.5, h: 44 } },
        { id: "gate",   name: "The gate",   scene: K3("town-zoo"),    foods: ["zoo"],                hot: { x: 84, y: 38, w: 15.5, h: 48 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the town", skipLabel: "Go to the town ▶",
            cues: [
              { scene: K3("scene-town"), line: { text: "Today I'm the postman! Help me read the signs.", who: "kim" } },
              sign("shop", "<b>sh</b>op", "Shop. S and H."),
              sign("bookshop", "<b>book</b> + <b>shop</b>", "Book… shop. Bookshop! Two Os in book."),
              sign("school", "s<b>ch</b><b>oo</b>l", "School. C and H, then two Os."),
              sign("zoo", "z<b>oo</b>", "Zoo. Two Os again!"),
              sign("park", "p<b>ar</b>k", "Park. A and R."),
              sign("playground", "pl<b>ay</b> + gr<b>ou</b>nd", "Play… ground. Playground! A, Y… and O, U."),
              { scene: K3("box-behind"), strip: "b<b>e</b>h<b>i</b>nd", line: { text: "Behind. E… and I." } },
              { scene: K3("box-between"), strip: "betw<b>ee</b>n", line: { text: "Between. Two Es!" } },
              { scene: K3("scene-town"), line: { text: "Now it's your turn. Tap a place and read!" } }
            ] },
          { type: "explore", id: "v-explore", title: "Read the town signs", instruction: "Tap a place. Read the words, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — read the envelope, find the place */
          { type: "choose", id: "v-p1", skill: "R", title: "Postman!",
            intro: "Read the word on the letter. Tap the right picture!",
            items: [
              mail("shop", "obj-shop", "obj-bookshop", "obj-zoo"), mail("bookshop", "obj-bookshop", "obj-shop", "obj-school"), mail("school", "obj-school", "obj-shop", "obj-zoo"),
              mail("park", "obj-park", "obj-playground", "obj-shop"), mail("playground", "obj-playground", "obj-park", "obj-school"), mail("zoo", "obj-zoo", "obj-school", "obj-park"),
              mail("behind", "item-box-behind", "item-box-front", "item-box-between"), mail("between", "item-box-between", "item-box-behind", "item-box-front")
            ] },

          /* P2 · Writing — the tricky letters */
          { type: "spell", id: "v-p2", skill: "W", title: "Missing letters",
            intro: "Look at the picture. Tap the missing letters!",
            items: [
              { word: "school", gaps: [1, 2], decoys: "k" },         /* s__ool */
              { word: "shop", gaps: [0, 1], decoys: "c" },           /* __op */
              { word: "bookshop", gaps: [1, 2], decoys: "u" },       /* b__kshop */
              { word: "park", gaps: [1, 2], decoys: "o" },           /* p__k */
              { word: "playground", gaps: [6, 7], decoys: "a" },     /* playgr__nd */
              { word: "zoo", gaps: [1, 2], decoys: "u" },            /* z__ */
              { word: "behind", gaps: [1, 3], decoys: "a" },         /* b_h_nd */
              { word: "between", gaps: [4, 5], decoys: "i" }         /* betw__n */
            ] },
          { type: "recap", id: "v-recap", title: "Your town words", heading: "Town words", words: PLACES,
            scores: [["v-p1", "✉️ Postman!"], ["v-p2", "✏️ Missing letters"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Count the words", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: K3("tree-front-school"), strip: "The tree is <b>in front of</b> the school.", line: { text: "Read with me. The tree is in front of the school." } },
              { scene: K3("tree-front-school"), strip: "<b>in</b> · <b>front</b> · <b>of</b>", line: { text: "In… front… of. Three words!" } },
              { scene: K3("bike-next-shop"), strip: "The bike is <b>next to</b> the shop.", line: { text: "The bike is next to the shop." } },
              { scene: K3("bike-next-shop"), strip: "<b>next</b> · <b>to</b>", line: { text: "Next… to. Two words!" } },
              { scene: K3("row-school-shop-bookshop"), strip: "The shop is <b>between</b> the school <b class='m'>and</b> the bookshop.", line: { text: "The shop is between the school and the bookshop." } },
              { scene: K3("row-school-shop-bookshop"), strip: "<b>between</b> … <b class='m'>and</b> …", line: { text: "Between… and! They always go together." } },
              { scene: K3("bus-behind-school"), strip: "The bus is <b>behind</b> the school.", line: { text: "Behind. Only one word! The bus is behind the school." } },
              { scene: K3("scene-town"), strip: "<b>in front of</b> · <b>next to</b> · <b>behind</b><br><b>between</b> … <b class='m'>and</b> …", line: { text: "Don't forget the little words! Now tap and read." } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "in front of", img: "item-lorry-front-shop", full: "The lorry is in front of the shop.", short: "The lorry is in front of the shop.", rest: "the shop." },
              { chunk: "next to", img: "item-motorbike-next-school", full: "The motorbike is next to the school.", short: "The motorbike is next to the school.", rest: "the school." },
              { chunk: "between", img: "item-row-zoo-park-school", full: "The park is between the zoo and the school.", short: "The park is between the zoo and the school.", rest: "the zoo and the school." },
              { chunk: "behind", img: "item-tree-behind-playground", full: "The tree is behind the playground.", short: "The tree is behind the playground.", rest: "the playground." }
            ] },

          /* P1 · Reading — a small map, two sentences */
          { type: "gaptext", id: "g-p1", skill: "R", title: "The town map", heading: "The town map", wordsOnly: true, showPic: true,
            intro: "Look at the map. Read about the town. Tap the word that fits the gap!",
            pages: [
              { img: "map-1", text: "The playground is {next|front,between} to the school. The bike is in {front|next,behind} of the school.", line: "The playground is next to the school. The bike is in front of the school." },
              { img: "map-2", text: "The shop is {between|behind,front} the park and the zoo. The cat is {behind|between,front} the zoo.", line: "The shop is between the park and the zoo. The cat is behind the zoo." },
              { img: "map-3", text: "The tree is {behind|between,next} the bookshop. The dog is next {to|of,and} the park.", line: "The tree is behind the bookshop. The dog is next to the park." }
            ] },

          /* P2 · Writing — decoys: "front of" without in, "next" without to, or for and */
          { type: "build", id: "g-p2", skill: "W", title: "Write the sign",
            intro: "Look at the picture. Where is it? Build the sentence!",
            items: [
              { img: "bus-front-zoo", tiles: ["The bus", "is", "in front of", "the zoo."], decoys: ["front of", "behind"], whyWrong: { "front of": "In… front… of. Three words!", behind: LOOK } },
              { img: "ball-next-shop", tiles: ["The ball", "is", "next to", "the shop."], decoys: ["next", "behind"], whyWrong: { next: "Next… to. Two words!", behind: LOOK } },
              { img: "row-school-zoo-park", tiles: ["The zoo is", "between", "the school", "and", "the park."], decoys: ["or", "behind"], whyWrong: { or: "Between… and!", behind: LOOK } },
              { img: "cat-behind-bookshop", tiles: ["The cat", "is", "behind", "the bookshop."], decoys: ["in front of", "it"], whyWrong: { "in front of": LOOK, it: "The cat… is!" } },
              { img: "car-next-playground", tiles: ["The car", "is", "next to", "the playground."], decoys: ["next", "in front of"], whyWrong: { next: "Next… to. Two words!", "in front of": LOOK } },
              { img: "row-zoo-shop-bookshop", tiles: ["The shop is", "between", "the zoo", "and", "the bookshop."], decoys: ["or", "in front of"], whyWrong: { or: "Between… and!", "in front of": LOOK } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 The town map"], ["g-p2", "✏️ Write the sign"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "item-row-park-shop", q: "Is the shop next to the park?", a: "Yes, it is.", chunk: "Yes, it is." },
              { img: "item-ball-front-zoo", q: "Is the ball behind the zoo?", a: "No, it isn't. It's in front of the zoo.", chunk: "No, it isn't." },
              { img: "item-lorry-behind-park", q: "Is the lorry behind the park?", a: "Yes, it is.", chunk: "Yes, it is." },
              { img: "item-motorbike-next-school", q: "Is the motorbike next to the zoo?", a: "No, it isn't. It's next to the school.", chunk: "No, it isn't." }
            ] },
          { type: "choose", id: "f-p1", skill: "R", title: "Ask the postman", layout: "stack",
            intro: "Look at the picture. Read the question. Tap the right answer!",
            items: [
              qa("row-school-zoo", "Is the zoo next to the school?", "Yes, it is.", "Yes, it's.", "No, it isn't."),
              qa("row-playground-school", "Is the school next to the zoo?", "No, it isn't. It's next to the playground.", "No, it isn't. It's next to the zoo.", "Yes, it is. It's next to the playground."),
              qa("tree-behind-shop", "Is the tree in front of the shop?", "No, it isn't. It's behind the shop.", "No, it isn't. It's in front of the shop.", "Yes, it is. It's behind the shop."),
              qa("row-shop-park-school", "Is the park between the shop and the school?", "Yes, it is.", "Yes, it's.", "No, it isn't."),
              qa("bus-front-bookshop", "Is the bus behind the bookshop?", "No, it isn't. It's in front of the bookshop.", "No, it is. It's in front of the bookshop.", "No, it isn't. It's behind the bookshop."),
              qa("car-behind-zoo", "Is the car behind the zoo?", "Yes, it is.", "Yes, he is.", "No, it isn't.")
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "✉️ Ask the postman"]] }
        ]
      }
    ]
  };
})();
