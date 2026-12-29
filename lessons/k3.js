/* EXPLORE Homework — Lesson pack
 * Unit K · Lesson 3 — In My Town (Listening & Speaking) · map: explore-unit-k/MAP-UNIT-K.md (Huy approved 29/12/2026)
 * Pictures: assets/k3/img, put together by code from the class cut-outs of K3 / K5 (explore-unit-k/scripts/k2_k5_images.py). No generated pictures.
 * Rules: next to / between / in front of / behind only · between: either order is right · a thing between two places is next to both →
 *   "next to" is never a wrong answer for a "between" picture (and the other way round) · each wrong picture changes one thing.
 */
(function () {
  const X = (label, say) => ({ label, say, adj: true, phrase: true });
  const PLACE = { shop: ["shop"], bookshop: ["bookshop", "book shop"], school: ["school"], park: ["park"], playground: ["playground", "play ground"], zoo: ["zoo", "zoos"], tree: ["tree", "three"] };
  const PREP = { next: ["next to", " next to the "], front: ["in front of", " in front of the "], behind: ["behind", " behind the "] };
  const at = (p, t) => X(`${PREP[p][0]} the ${t}`, PLACE[t].map((k) => PREP[p][1] + k + " "));
  /* between: both orders, every way the places may be heard */
  const btw = (a, b) => X(`between the ${a} and the ${b}`, PLACE[a].flatMap((x) => PLACE[b].flatMap((y) => [` between the ${x} and the ${y} `, ` between the ${y} and the ${x} `])));
  const WHERE = {};
  [["next", "zoo"], ["next", "bookshop"], ["next", "park"], ["behind", "school"], ["behind", "tree"], ["behind", "shop"], ["front", "park"], ["front", "bookshop"], ["front", "school"], ["front", "playground"]].forEach(([p, t]) => { WHERE[p + "-" + t] = at(p, t); });
  WHERE["btw-shop-zoo"] = btw("shop", "zoo"); WHERE["btw-shop-playground"] = btw("shop", "playground");
  const tell = (who, where, img) => ({ s: "sg", img: img || `${who}-${where}`, q: `Look at the ${who}!`, foods: ["w-" + who, where], model: `The ${who} is ${WHERE[where].label}.`, beLine: `Full sentence, please! The ${who} is…` });
  const road = (who, where, img) => ({ s: "it", sAlt: ["sg"], img: img || `${who}-${where}`, q: `Where's the ${who}?`, foods: [where], model: `It's ${WHERE[where].label}.`, beLine: "Full sentence, please! It's…" });
  const pin = (n, q, a) => ({ say: q + " " + a, opts: ["a", "b", "c"].map((x) => `pin-${n}${x}`), answer: 0 });
  const go = (...o) => ({ say: `Let's go to the ${o[0]}!`, opts: o.map((x) => "obj-" + x), answer: 0 });
  const place = (label, say, more) => Object.assign({ label, img: "obj-" + label, say }, more);

  window.LESSON = {
    id: "K3",
    unit: "Unit K · My street & my town",
    title: "In My Town",
    subtitle: "Lesson 3 · Where's the zoo?",
    skills: ["L", "S"],
    img: "assets/k3/img/",
    aud: "assets/k3/audio/",
    finishLine: "Hooray! You know the town!",
    wordCards: "below",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: "obj-school",       awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "box-behind",       awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "bus-front-zoo",    awning: "#4aa3a2" }
    ],
    focus: {
      "scene-town": { x: 0, y: 6, w: 100, h: 92 },
      "town-shops": { x: 2, y: 8, w: 96, h: 80 }, "town-school": { x: 4, y: 2, w: 92, h: 86 }, "town-grass": { x: 2, y: 4, w: 96, h: 84 }, "town-zoo": { x: 6, y: 6, w: 90, h: 82 }
    },
    mapDeco: [{ img: "obj-zoo", x: 72, y: 6, r: 6 }, { img: "obj-shop", x: 6, y: 46, r: -6 }, { img: "obj-park", x: 80, y: 80, r: 4 }],

    words: Object.assign({
      shop:       place("shop", [" shop", " shops"], { reject: ["book"] }),
      bookshop:   place("bookshop", [" bookshop", " book shop"]),
      school:     place("school", [" school"]),
      park:       place("park", [" park"]),
      playground: place("playground", [" playground", " play ground"]),
      zoo:        place("zoo", [" zoo"]),
      "w-ball": X("ball", [" ball ", " ball's "]), "w-car": X("car", [" car ", " car's "]), "w-flower": X("flower", [" flower ", " flower's ", " flour "]),
      "w-bus": X("bus", [" bus ", " bus's ", " buses "]), "w-cat": X("cat", [" cat ", " cat's "]), "w-bike": X("bike", [" bike ", " bike's "])
    }, WHERE),
    /* map rule 8: shop–bookshop, park–playground */
    confusable: { shop: "bookshop", bookshop: "shop", park: "playground", playground: "park", school: "zoo", zoo: "park" },

    street: {
      scene: "scene-town",
      name: "The town",
      carts: [
        { id: "shops",  name: "The shops",  scene: "town-shops",  foods: ["shop", "bookshop"],   hot: { x: 1, y: 36, w: 37, h: 50 } },
        { id: "big",    name: "The bell",   scene: "town-school", foods: ["school"],             hot: { x: 38.5, y: 14, w: 23, h: 72 } },
        { id: "grass",  name: "The grass",  scene: "town-grass",  foods: ["park", "playground"], hot: { x: 62, y: 42, w: 21.5, h: 44 } },
        { id: "gate",   name: "The gate",   scene: "town-zoo",    foods: ["zoo"],                hot: { x: 84, y: 38, w: 15.5, h: 48 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Welcome to my town", skipLabel: "Go to the town ▶",
            cues: [
              { scene: "scene-town", line: { text: "Hello! This is my town. Let's go!", who: "kim" } },
              { scene: "town-shops", clear: true, food: "shop", wordFirst: true, line: { text: "Look at the apples!" } },
              { scene: "town-shops", food: "bookshop", wordFirst: true, line: { text: "Lots of books! It's a bookshop." } },
              { scene: "town-school", clear: true, food: "school", wordFirst: true, line: { text: "Ding, dong! Can you see the bell?" } },
              { scene: "town-grass", clear: true, food: "park", wordFirst: true, line: { text: "Trees and a bench. It's a park." } },
              { scene: "town-grass", food: "playground", wordFirst: true, line: { text: "Let's play! It's a playground." } },
              { scene: "town-zoo", clear: true, food: "zoo", wordFirst: true, line: { text: "Hello, giraffe!" } },
              { scene: "scene-town", clear: true, line: { text: "Now it's your turn. Tap a place in the town!" } }
            ] },
          { type: "explore", id: "v-explore", title: "Look around the town", instruction: "Tap a place. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — the look-alike place is always there */
          { type: "pick", id: "v-p1", skill: "L", title: "Let's go!",
            intro: "I'm your driver! Listen. Where do we go? Tap the right place!",
            items: [go("zoo", "park", "school"), go("shop", "bookshop", "zoo"), go("bookshop", "shop", "playground"), go("park", "playground", "zoo"), go("playground", "park", "shop"), go("school", "bookshop", "park")] },

          /* P2 · Speaking — "shop" is not enough for the bookshop */
          { type: "say", id: "v-p2", skill: "S", title: "Name the place", instruction: "Look at the place. Say the word!",
            intro: "Now it's your turn to talk! Look at the place and say the word!",
            ask: "What's this place?", doneLine: "Well done! You said all the places!",
            items: ["school", "bookshop", "playground", "zoo", "shop", "park"] },
          { type: "recap", id: "v-recap", title: "Your town words", heading: "Town words", words: ["shop", "bookshop", "school", "park", "playground", "zoo"] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Where's the cat now?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "box-next", strip: "The cat is <b>next to</b> the box.", line: { text: "Look! The cat is next to the box." } },
              { scene: "box-front", strip: "The cat is <b>in front of</b> the box.", line: { text: "Now the cat is in front of the box." } },
              { scene: "box-behind", strip: "The cat is <b>behind</b> the box.", line: { text: "And now? The cat is behind the box!" } },
              { scene: "box-between", strip: "The cat is <b>between</b> the boxes.", line: { text: "Two boxes! The cat is between the boxes." } },
              { scene: "tree-front-school", strip: "The tree is <b>in front of</b> the school.", line: { text: "The tree is in front of the school." } },
              { scene: "bus-behind-school", strip: "The bus is <b>behind</b> the school.", line: { text: "The bus is behind the school." } },
              { scene: "row-school-shop", strip: "The shop is <b>next to</b> the school.", line: { text: "The shop is next to the school." } },
              { scene: "row-school-shop-bookshop", strip: "The shop is <b>between</b> the school <b>and</b> the bookshop.", line: { text: "The shop is between the school and the bookshop." } },
              { scene: "scene-town", strip: "<b>next to</b> · <b>in front of</b> · <b>behind</b><br><b>between</b> the … <b>and</b> the …", line: { text: "Next to, in front of, behind, between. Now tap and listen!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "next to the school", img: "item-row-school-shop", full: "The shop is next to the school.", short: "The shop is next to the school.", rest: "" },
              { chunk: "in front of the shop", img: "item-car-front-shop", full: "The car is in front of the shop.", short: "The car is in front of the shop.", rest: "" },
              { chunk: "behind the school", img: "item-bus-behind-school", full: "The bus is behind the school.", short: "The bus is behind the school.", rest: "" },
              { chunk: "between the school and the bookshop", img: "item-row-school-shop-bookshop", full: "The shop is between the school and the bookshop.", short: "The shop is between the school and the bookshop.", rest: "" }
            ] },

          /* P1 · Listening — right / wrong place word / wrong place */
          { type: "pick", id: "g-p1", skill: "L", title: "Town camera",
            intro: "Look at the cameras. Listen. Where is it? Tap the right picture!",
            items: [
              { say: "The bus is in front of the school.", opts: ["bus-front-school", "bus-behind-school", "bus-front-bookshop"], answer: 0 },
              { say: "The tree is behind the shop.", opts: ["tree-behind-shop", "tree-front-shop", "tree-behind-bookshop"], answer: 0 },
              { say: "The ball is next to the playground.", opts: ["ball-next-playground", "ball-front-playground", "ball-next-park"], answer: 0 },
              { say: "The school is between the bookshop and the park.", opts: ["row-bookshop-school-park", "row-school-bookshop-park", "row-bookshop-school-zoo"], answer: 0 },
              { say: "The cat is behind the zoo.", opts: ["cat-behind-zoo", "cat-front-zoo", "cat-behind-school"], answer: 0 },
              { say: "The bike is next to the bookshop.", opts: ["bike-next-bookshop", "bike-behind-bookshop", "bike-next-shop"], answer: 0 }
            ] },

          /* P2 · Speaking — the full sentence: who + is + where */
          { type: "answer", id: "g-p2", skill: "S", title: "Tell Kim",
            intro: "Where are they? Look and say the full sentence, like this: The bus is behind the school!",
            doneLine: "Well done! You found them all!",
            moreLine: "Look again! What is it? And where?", foodLine: "Look at the picture again. Try again!",
            items: [tell("ball", "next-zoo"), tell("car", "behind-school"), tell("flower", "front-park"), tell("bus", "btw-shop-zoo", "bus-between-shop-zoo"), tell("cat", "behind-tree"), tell("bike", "front-bookshop")] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Town camera"], ["g-p2", "🗣️ Tell Kim"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Where's the zoo?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-town", line: { text: "I want to see the giraffe! Where's the zoo?", who: "kim" } },
              { scene: "row-park-zoo", strip: "<span class='q'>Where's the zoo?</span>", line: { text: "Where's the zoo?" } },
              { scene: "row-park-zoo", strip: "<span class='q'>Where's the zoo?</span><br><b>It's next to</b> the park.", line: { text: "It's next to the park.", who: "kim" } },
              { scene: "bus-front-zoo", strip: "<span class='q'>Where's the bus?</span><br><b>It's in front of</b> the zoo.", line: { text: "Where's the bus? It's in front of the zoo." } },
              { scene: "row-school-shop-bookshop", strip: "<span class='q'>Where's the shop?</span><br><b>It's between</b> the school and the bookshop.", line: { text: "Where's the shop? It's between the school and the bookshop." } },
              { scene: "scene-town", strip: "<span class='q'><b>Where's</b> the …?</span><br><b>It's</b> next to / in front of / behind the …<br><b>It's between</b> the … and the …", line: { text: "Where's the zoo? It's… Now tap and listen!" } }
            ] },
          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "item-row-park-zoo", q: "Where's the zoo?", a: "It's next to the park.", chunk: "It's next to" },
              { img: "item-bus-front-zoo", q: "Where's the bus?", a: "It's in front of the zoo.", chunk: "It's in front of" },
              { img: "item-tree-behind-bookshop", q: "Where's the tree?", a: "It's behind the bookshop.", chunk: "It's behind" },
              { img: "item-row-school-shop-bookshop", q: "Where's the shop?", a: "It's between the school and the bookshop.", chunk: "It's between" }
            ] },

          /* P1 · Listening — three small maps, the pin shows the place: right / wrong place word / wrong neighbour */
          { type: "pick", id: "f-p1", skill: "L", title: "Pin the map",
            intro: "Listen to the question and the answer. Look at the red pin. Tap the right map!",
            items: [
              pin(1, "Where's the park?", "It's next to the school."),
              pin(2, "Where's the zoo?", "It's between the park and the shop."),
              pin(3, "Where's the bookshop?", "It's next to the playground."),
              pin(4, "Where's the playground?", "It's between the school and the zoo."),
              pin(5, "Where's the car?", "It's behind the shop."),
              pin(6, "Where's the flower?", "It's in front of the zoo.")
            ] },

          /* P2 · Speaking — each right answer moves Kim to the zoo */
          { type: "answer", id: "f-p2", skill: "S", title: "Race to the zoo", board: true, home: "🦒",
            intro: "Listen to my question. Look at the picture and answer: It's…! Go to the zoo!",
            doneLine: "Well done! You can ask and answer!", foodLine: "Where is it? Look again!",
            items: [road("school", "btw-shop-playground", "pin-school"), road("park", "next-bookshop", "pin-park"), road("ball", "front-school"), road("cat", "behind-shop"), road("bus", "next-park"), road("tree", "front-playground")] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Pin the map"], ["f-p2", "🦒 Race to the zoo"]] }
        ]
      }
    ]
  };
})();
