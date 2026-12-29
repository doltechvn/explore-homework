/* EXPLORE Homework — Lesson pack
 * Unit K · Lesson 1 — In My Street (Listening & Speaking) · map: explore-unit-k/MAP-UNIT-K.md (Huy approved 29/12/2026)
 * Pictures: assets/k1/img, cut from the class pictures of K1 / K2 / K5 (explore-unit-k/scripts/k1_images.py). No generated pictures.
 * Rules: in / on / under only · only K1 language · bus = on / under, never "in the bus" (not even as a wrong answer) · car, lorry = in / under ·
 *   bike, motorbike = on / under · tree, flower = under · "box" is only heard, never checked · each wrong picture changes one thing.
 * Speaking: "truck" counts for lorry inside a sentence (Unit E: truck = lorry), but "Name it!" asks for the word lorry.
 */
(function () {
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  /* question + answer: do they match the picture? (fix = the right answer) */
  const match = (img, q, a, ok, fix) => ({ prompt: { img, say: [q, { text: a, who: "kim" }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix, tray: img });
  /* answer-only words: who (the cat) + where (under the car) — both must be heard */
  const X = (label, say) => ({ label, say, adj: true, phrase: true });
  const PLACE = { car: ["car"], lorry: ["lorry", "lorries", "lori", "laurie", "truck"], bus: ["bus"], bike: ["bike"], motorbike: ["motorbike", "motor bike"], tree: ["tree", "three"], flower: ["flower", "flour"] };
  const at = (prep, thing) => X(`${prep} the ${thing}`, PLACE[thing].map((t) => ` ${prep} the ${t} `));
  const WHERE = {};
  [["in", "car"], ["in", "lorry"], ["on", "bike"], ["on", "motorbike"], ["under", "lorry"], ["under", "bike"], ["under", "bus"], ["under", "tree"], ["under", "flower"]].forEach(([p, t]) => { WHERE[p + "-" + t] = at(p, t); });
  /* Tell Kim: "The dog is under the flower." */
  const tell = (who, where) => ({ s: "sg", img: `${who}-${where}`, q: `Look at the ${who}!`, foods: ["w-" + who, where], model: `The ${who} is ${WHERE[where].label}.`, beLine: `Full sentence, please! The ${who} is…` });
  /* Garage doors: "It's under the lorry." ("The cat is under the lorry." is right too) */
  const door = (who, where) => ({ s: "it", sAlt: ["sg"], img: `${who}-${where}`, q: `Where's the ${who}?`, foods: [where], model: `It's ${WHERE[where].label}.`, beLine: "Full sentence, please! It's…" });

  window.LESSON = {
    id: "K1",
    unit: "Unit K · My street & my town",
    title: "In My Street",
    subtitle: "Lesson 1 · Where's the cat?",
    skills: ["L", "S"],
    img: "assets/k1/img/",
    aud: "assets/k1/audio/",
    finishLine: "Hooray! You found the cat!",
    wordCards: "below",   /* the things are already in the street → the word cards sit under the picture */

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "obj-bus",          awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "box-in",           awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "cat-on-motorbike", awning: "#4aa3a2" }
    ],
    focus: {
      "scene-street": { x: 0, y: 2, w: 100, h: 94 },
      "street-garden": { x: 4, y: 4, w: 78, h: 78 }, "street-road": { x: 2, y: 10, w: 96, h: 80 }, "street-path": { x: 6, y: 20, w: 90, h: 72 }
    },
    mapDeco: [
      { img: "obj-flower", x: 72, y: 6, r: 8 },
      { img: "obj-car", x: 6, y: 46, r: -6 },
      { img: "obj-bike", x: 80, y: 80, r: 6 }
    ],

    words: Object.assign({
      tree:      { label: "tree",      img: "obj-tree",      say: [" tree", " three "] },
      flower:    { label: "flower",    img: "obj-flower",    say: [" flower", " flour"] },
      street:    { label: "street",    img: "obj-street",    say: [" street"] },
      car:       { label: "car",       img: "obj-car",       say: [" car ", " cars "] },
      lorry:     { label: "lorry",     img: "obj-lorry",     say: [" lorry", " lorries", " lori ", " laurie "] },
      bus:       { label: "bus",       img: "obj-bus",       say: [" bus "] },
      bike:      { label: "bike",      img: "obj-bike",      say: [" bike"], reject: ["motor"] },
      motorbike: { label: "motorbike", img: "obj-motorbike", say: [" motorbike", " motor bike"] },
      "w-cat":  X("cat",  [" cat ", " cat's "]),  "w-dog":  X("dog",  [" dog ", " dog's "]),
      "w-bird": X("bird", [" bird ", " bird's "]), "w-ball": X("ball", [" ball ", " ball's "])
    }, WHERE),
    /* map rule 8: bike–motorbike, car–lorry, tree–street */
    confusable: { bike: "motorbike", motorbike: "bike", car: "lorry", lorry: "car", tree: "street", street: "tree", bus: "lorry", flower: "tree" },

    /* Mental model: one street, three places to look */
    street: {
      scene: "scene-street",
      name: "The street",
      carts: [
        { id: "garden", name: "The garden", scene: "street-garden", foods: ["tree", "flower"],                hot: { x: 9.5, y: 2, w: 17, h: 91 } },
        { id: "road",   name: "The road",   scene: "street-road",   foods: ["street", "car", "lorry", "bus"], hot: { x: 27.5, y: 41, w: 72, h: 32 } },
        { id: "path",   name: "The path",   scene: "street-path",   foods: ["bike", "motorbike"],             hot: { x: 54, y: 74, w: 44, h: 22 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "In my street", skipLabel: "Go to the street ▶",
            cues: [
              { scene: "scene-street", line: { text: "Hello! This is my street. Come with me!", who: "kim" } },
              { scene: "street-garden", clear: true, line: { text: "Look at the garden!" } },
              { scene: "street-garden", food: "tree", wordFirst: true, line: { text: "A big, green tree." } },
              { scene: "street-garden", food: "flower", wordFirst: true, line: { text: "A yellow flower." } },
              { scene: "street-road", clear: true, food: "street", wordFirst: true, line: { text: "Look left, look right! This is the street." } },
              { scene: "street-road", food: "car" },
              { scene: "street-road", food: "lorry", wordFirst: true, line: { text: "It's big. Look at all the boxes!" } },
              { scene: "street-road", food: "bus" },
              { scene: "street-path", clear: true, food: "bike" },
              { scene: "street-path", food: "motorbike", wordFirst: true, line: { text: "Vroom, vroom! A motorbike is fast." } },
              { scene: "scene-street", clear: true, line: { text: "Now it's your turn. Tap a place in the street!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Look around the street", instruction: "Tap a place. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — the confusable word is always there */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Pop the street", instruction: "Listen. Pop the right one!",
            intro: "Let's play! Listen to the word. Then pop the right one!",
            targets: ["bike", "motorbike", "car", "lorry", "tree", "street", "bus", "flower"], options: 3, pool: ["tree", "flower", "street", "car", "lorry", "bus", "bike", "motorbike"] },

          /* P2 · Speaking */
          { type: "say", id: "v-p2", skill: "S", title: "Name it!", instruction: "Look at the picture. Say the word!",
            intro: "Now it's your turn to talk! Look at the picture and say the word!",
            ask: "What's the word?", doneLine: "Well done! You said all the words!",
            items: ["lorry", "motorbike", "flower", "street", "tree", "bus"] },

          { type: "recap", id: "v-recap", title: "Your street words", heading: "Street words", words: ["tree", "flower", "street", "car", "lorry", "bus", "bike", "motorbike"] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "In, on, under", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "box-in", line: { text: "Look! A cat and a box." } },
              { scene: "box-in", strip: "The cat is <b>in</b> the box.", line: { text: "The cat is in the box." } },
              { scene: "box-on", strip: "The cat is <b>on</b> the box.", line: { text: "Now the cat is on the box." } },
              { scene: "box-under", strip: "The cat is <b>under</b> the box.", line: { text: "And now? The cat is under the box!" } },
              { scene: "cat-in-car", strip: "The cat is <b>in</b> the car.", line: { text: "The cat is in the car." } },
              { scene: "cat-on-bike", strip: "The cat is <b>on</b> the bike.", line: { text: "The cat is on the bike." } },
              { scene: "cat-under-tree", strip: "The cat is <b>under</b> the tree.", line: { text: "The cat is under the tree." } },
              { scene: "cat-on-bus", strip: "The cat is <b>on</b> the bus.", line: { text: "Be careful! We say: on the bus. The cat is on the bus." } },
              { scene: "scene-street", strip: "The cat is <b>in</b> / <b>on</b> / <b>under</b> the …", line: { text: "In, on, under. Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "in the car",     img: "cat-in-car",     full: "The cat is in the car.",     short: "The cat is in the car.",     rest: "" },
              { chunk: "on the bus",     img: "cat-on-bus",     full: "The cat is on the bus.",     short: "The cat is on the bus.",     rest: "" },
              { chunk: "under the tree", img: "card-cat-under-tree", full: "The cat is under the tree.", short: "The cat is under the tree.", rest: "" }
            ] },

          /* P1 · Listening — each wrong picture changes one thing: where, the thing, or the animal */
          { type: "pick", id: "g-p1", skill: "L", title: "Cat Cam",
            intro: "Look at the cameras. Listen. Where is it? Tap the right picture!",
            items: [
              { say: "The cat is under the car.",     opts: ["cat-under-car", "cat-in-car", "cat-under-lorry"], answer: 0 },
              { say: "The cat is in the lorry.",      opts: ["cat-in-lorry", "cat-under-lorry", "cat-in-car"], answer: 0 },
              { say: "The cat is on the motorbike.",  opts: ["cat-on-motorbike", "cat-under-motorbike", "cat-on-bike"], answer: 0 },
              { say: "The dog is under the bus.",     opts: ["dog-under-bus", "dog-on-bus", "dog-under-lorry"], answer: 0 },
              { say: "The dog is on the bike.",       opts: ["dog-on-bike", "dog-on-motorbike", "cat-on-bike"], answer: 0 },
              { say: "The ball is under the tree.",   opts: ["ball-under-tree", "ball-under-flower", "bird-under-tree"], answer: 0 }
            ] },

          /* P2 · Speaking — the full sentence: who + is + where */
          { type: "answer", id: "g-p2", skill: "S", title: "Tell Kim",
            intro: "Where are they? Look and say the full sentence, like this: The cat is in the car!",
            doneLine: "Well done! You found them all!",
            moreLine: "Look again! Who is it? And where?", foodLine: "Look at the picture again. Try again!",
            items: [tell("dog", "under-flower"), tell("bird", "on-bike"), tell("ball", "in-lorry"), tell("cat", "under-bike"), tell("dog", "in-car"), tell("bird", "under-flower")] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Cat Cam"], ["g-p2", "🗣️ Tell Kim"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Where's the cat?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-street", line: { text: "Oh no! Where's my cat?", who: "kim" } },
              { scene: "scene-street", strip: "<span class='q'>Where's the cat?</span>", line: { text: "Where's the cat?" } },
              { scene: "cat-under-flower", strip: "<span class='q'>Where's the cat?</span><br><b>It's under</b> the flower.", line: { text: "It's under the flower.", who: "kim" } },
              { scene: "dog-on-motorbike", strip: "<span class='q'>Where's the dog?</span>", line: { text: "And the dog? Where's the dog?" } },
              { scene: "dog-on-motorbike", strip: "<span class='q'>Where's the dog?</span><br><b>It's on</b> the motorbike.", line: { text: "It's on the motorbike.", who: "kim" } },
              { scene: "ball-in-car", strip: "<span class='q'>Where's the ball?</span><br><b>It's in</b> the car.", line: { text: "Where's the ball? It's in the car." } },
              { scene: "scene-street", strip: "<span class='q'><b>Where's</b> the …?</span><br><b>It's</b> in / on / under the …", line: { text: "Where's the cat? It's… Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "card-cat-under-flower", q: "Where's the cat?", a: "It's under the flower.", chunk: "It's under" },
              { img: "dog-on-motorbike", q: "Where's the dog?", a: "It's on the motorbike.", chunk: "It's on" },
              { img: "ball-in-car", q: "Where's the ball?", a: "It's in the car.", chunk: "It's in" },
              { img: "card-bird-under-tree", q: "Where's the bird?", a: "It's under the tree.", chunk: "It's under" }
            ] },

          /* P1 · Listening — by ear, no text to read. A wrong answer changes the place word or the thing, never both */
          { type: "choose", id: "f-p1", skill: "L", title: "Right or silly?", layout: "mark",
            intro: "Look at the picture. Listen to the question and the answer. Is it right? Tap tick. Is it silly? Tap cross!",
            items: [
              match("ball-under-car", "Where's the ball?", "It's in the car.", false, "It's under the car."),
              match("dog-on-bus", "Where's the dog?", "It's on the bus.", true),
              match("bird-in-lorry", "Where's the bird?", "It's in the lorry.", true),
              match("cat-under-motorbike", "Where's the cat?", "It's on the motorbike.", false, "It's under the motorbike."),
              match("ball-under-bike", "Where's the ball?", "It's under the bike.", true),
              match("cat-under-flower", "Where's the cat?", "It's under the tree.", false, "It's under the flower.")
            ] },

          /* P2 · Speaking — hide and seek: open the garage door, answer Kim */
          { type: "answer", id: "f-p2", skill: "S", title: "Garage doors", style: "garage",
            intro: "Hide and seek! Tap the door. Listen to my question and answer: It's…!",
            doneLine: "Well done! You can ask and answer!",
            foodLine: "Where is it? Look again!", doorLine: "Tap the door!",
            items: [door("cat", "under-lorry"), door("dog", "in-lorry"), door("ball", "under-bus"), door("bird", "on-motorbike"), door("dog", "under-tree"), door("cat", "in-car")] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Right or silly?"], ["f-p2", "🚪 Garage doors"]] }
        ]
      }
    ]
  };
})();
