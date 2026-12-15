/* EXPLORE Homework — Lesson pack
 * Unit E · Lesson 1 — Vehicles in town (Listening & Speaking) · map: ../explore-unit-e/MAP-UNIT-E.md (Thanh approved 2026-11-30)
 * Pictures: E1 handout (vehicles, street, is/are), Ex5 cards (coloured vehicles), slides (colour splashes, Let's Talk), Ex7 (tell the difference)
 *   → assets/e1/img/ (scratchpad build_e1.py). Plurals = copies of one cut-out; c-van-green / c-bike-purple = the class art recoloured by hue only.
 * Spelling: "colour" (British, as H5). truck = lorry: both count when speaking, never distractors of each other.
 * Colour words are adj (no -ing: "It's blue.") with a paint-splash card (col-*, slides) and a narrator voice: the Grammar "Colours" grid (g-colours)
 *   lets a new learner hear all 11 (white/orange/purple/brown/grey are new after Unit H's six).
 */
(function () {
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  /* listen ✓/✗: a wrong sentence changes ONE thing — the colour, or one ↔ more (is ↔ are) */
  const tf = (pic, say, ok, fix) => ({ prompt: { img: pic, say }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix, after: ok ? null : fix });
  /* Find me…: the word, its confusable twin, one more */
  const find = (w, a, b) => ({ say: VEH[w], opts: ["item-n-" + w, "item-n-" + a, "item-n-" + b], answer: 0 });   /* new faces (other colour / other art), not the taught item-* cut-outs */
  const VEH = { car: "a car", bus: "a bus", bike: "a bike", motorbike: "a motorbike", van: "a van", truck: "a truck", train: "a train", metro: "a metro" };
  const C = (label, extra) => Object.assign({ label, img: "col-" + label, adj: true, say: [" " + label] }, extra || {});

  window.LESSON = {
    id: "E1",
    unit: "Unit E · At the town",
    title: "Vehicles in Town",
    subtitle: "Lesson 1 · What colour is it?",
    skills: ["L", "S"],
    img: "assets/e1/img/",
    aud: "assets/e1/audio/",
    finishLine: "Hooray! You finished Vehicles in Town!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "item-bus",      awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "g-trains-blue", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "fl-train",      awning: "#4aa3a2" }
    ],
    focus: {
      "scene-main": { x: 10, y: 10, w: 86, h: 86 },
      "scene-lane": { x: 10, y: 20, w: 62, h: 76 }, "scene-road": { x: 6, y: 4, w: 90, h: 92 }, "scene-rail": { x: 6, y: 6, w: 92, h: 86 },
      "fl-train": { x: 4, y: 6, w: 66, h: 90 }, "fl-bike": { x: 0, y: 30, w: 46, h: 68 }, "fl-trucks": { x: 14, y: 6, w: 84, h: 90 }, "fl-cars": { x: 4, y: 8, w: 92, h: 88 },
      "g-train-blue": { x: 14, y: 14, w: 76, h: 76 }, "g-trains-blue": { x: 8, y: 14, w: 86, h: 76 }, "g-lorry-green": { x: 30, y: 24, w: 56, h: 66 }, "g-lorries-green": { x: 6, y: 24, w: 82, h: 66 }
    },
    mapDeco: [
      { img: "item-bike", x: 72, y: 6, r: 10 },
      { img: "item-van", x: 6, y: 46, r: -8 },
      { img: "item-metro", x: 80, y: 80, r: 6 }
    ],

    /* ---------- Vocabulary: 8 daily vehicles. A leading space in a keyword = whole word only ---------- */
    words: {
      car:       { label: "a car",       img: "item-car",       say: [" car", " cars"] },
      bus:       { label: "a bus",       img: "item-bus",       say: [" bus", " buses", " busses"] },
      bike:      { label: "a bike",      img: "item-bike",      say: [" bike", " bikes", " bicycle"], reject: ["motorbike", "motor bike", "motorcycle"] },
      motorbike: { label: "a motorbike", img: "item-motorbike", say: ["motorbike", "motor bike", "motorcycle", "motorbikes"] },
      van:       { label: "a van",       img: "item-van",       say: [" van", " vans"] },
      truck:     { label: "a truck",     img: "item-truck",     say: [" truck", " trucks", " lorry", " lorries"] },
      train:     { label: "a train",     img: "item-train",     say: [" train", " trains"] },
      metro:     { label: "a metro",     img: "item-metro",     say: [" metro", " metros"] },
      /* colours (Grammar / Let's Talk answers only) */
      red: C("red"), blue: C("blue"), yellow: C("yellow"), green: C("green"), grey: C("grey", { say: [" grey", " gray"] }),
      white: C("white"), purple: C("purple"), pink: C("pink"), orange: C("orange"), black: C("black"), brown: C("brown")
    },
    /* the pairs the slides compare (p.5, 9, 13): 2 wheels · 4 wheels · tracks */
    confusable: { bike: "motorbike", motorbike: "bike", car: "van", van: "car", truck: "van", bus: "truck", train: "metro", metro: "train" },

    /* Mental model: one street, three places — the bike lane, the road, the tracks (handout p.1) */
    street: {
      scene: "scene-main",
      name: "The street",
      carts: [
        { id: "lane", name: "Bike lane", scene: "scene-lane", foods: ["bike", "motorbike"], hot: { x: 15, y: 62, w: 23, h: 34 } },
        { id: "road", name: "Road", scene: "scene-road", foods: ["car", "van", "bus", "truck"], hot: { x: 38, y: 42, w: 50, h: 50 } },
        { id: "rail", name: "Tracks", scene: "scene-rail", foods: ["train", "metro"], hot: { x: 55, y: 6, w: 40, h: 34 } }
      ]
    },

    blocks: [
      {
        id: "vocab",
        name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "At the town", skipLabel: "Go to the street ▶",
            cues: [
              { scene: "scene-window", line: { text: "Look! We're on a train. Let's go to town!" } },
              { scene: "scene-main", line: { text: "Wow! A busy street! What can you see?" } },
              { scene: "scene-main", point: "cart:lane", line: { text: "Here's the bike lane." }, after: 200 },
              { scene: "scene-main", point: "cart:road", line: { text: "Here's the road." }, after: 200 },
              { scene: "scene-main", point: "cart:rail", line: { text: "And here are the tracks!" } },

              { scene: "scene-lane", clear: true, line: { text: "Two wheels!" } },
              { scene: "scene-lane", food: "bike" },
              { scene: "scene-lane", food: "motorbike" },
              { scene: "scene-lane", line: { text: "A bike is slow. A motorbike is fast. Vroom, vroom!" } },

              { scene: "scene-road", clear: true, line: { text: "Now the road!" } },
              { scene: "scene-road", food: "car" },
              { scene: "scene-road", food: "van" },
              { scene: "scene-road", food: "bus" },
              { scene: "scene-road", food: "truck" },
              { scene: "scene-road", line: { text: "A truck is very big. It carries big things. We can say lorry, too!" } },

              { scene: "scene-rail", clear: true, line: { text: "Now the tracks!" } },
              { scene: "scene-rail", food: "train" },
              { scene: "scene-rail", food: "metro" },
              { scene: "scene-rail", line: { text: "A train goes far away. A metro goes in the city." } },

              { scene: "scene-main", clear: true, line: { text: "Now it's your turn. Tap a place!" } }
            ] },

          { type: "explore", id: "v-explore", title: "On the street", instruction: "Tap a place. Then tap a vehicle and listen.", readyWhen: "always" },

          /* P1 · Listening — Find me… (class Ex1: touch the right card): the confusable twin is always there */
          { type: "pick", id: "v-p1", skill: "L", title: "Find me…", instruction: "Listen. Tap the right picture!",
            intro: "Let's play Find me! Listen to the word. Then tap the right picture!",
            items: [find("car", "van", "bus"), find("van", "car", "truck"), find("truck", "van", "bus"), find("bus", "truck", "car"),
                    find("bike", "motorbike", "car"), find("motorbike", "bike", "van"), find("train", "metro", "bus"), find("metro", "train", "truck")] },

          /* P2 · Speaking — Let's race! (class Ex3): a vehicle at the start line → say its name */
          { type: "say", id: "v-p2", skill: "S", title: "Let's race!", instruction: "What's this? Say it!",
            intro: "Let's race! Look and say its name. I'm listening!",
            ask: "What's this?", doneLine: "Well done! You said all the words!",
            items: ["motorbike", "van", "truck", "metro", "bike", "train"] },

          { type: "recap", id: "v-recap", title: "Your vehicle words", heading: "Vehicles", words: ["car", "van", "bus", "truck", "bike", "motorbike", "train", "metro"] }
        ]
      },

      /* ============================ GRAMMAR: colours · The train is / The trains are ============================ */
      {
        id: "grammar",
        name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Colours", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-room", line: { text: "Let's play with colours!" } },
              { scene: "paint-red", line: { text: "Red." } },
              { scene: "paint-yellow", line: { text: "Yellow." } },
              { scene: "paint-blue", line: { text: "Blue." } },
              { scene: "mix-orange", line: { text: "Red and yellow make orange!" } },
              { scene: "mix-purple", line: { text: "Blue and red make purple!" } },
              { scene: "mix-green", line: { text: "Yellow and blue make green!" } },
              { scene: "mix-brown", line: { text: "Red, yellow and blue make brown!" } },
              { scene: "paint-white", line: { text: "White." } },
              { scene: "paint-black", line: { text: "Black." } },
              { scene: "mix-pink", line: { text: "Red and white make pink!" } },
              { scene: "mix-grey", line: { text: "Black and white make grey!" } },

              { scene: "g-train-blue", line: { text: "Look! One train." } },
              { scene: "g-train-blue", strip: "The train <b>is</b> blue.", line: { text: "The train is blue." } },
              { scene: "g-trains-blue", line: { text: "Now two trains!" } },
              { scene: "g-trains-blue", strip: "The train<b>s are</b> blue.", line: { text: "The trains are blue." } },
              { scene: "g-lorry-green", strip: "The lorry <b>is</b> green.", line: { text: "One lorry. The lorry is green." } },
              { scene: "g-lorries-green", strip: "The lorr<b>ies are</b> green.", line: { text: "Two lorries. The lorries are green." } },
              { scene: "g-trains-blue", strip: "One: <b>is</b> · Two or more: <b>are</b>",
                line: { text: "One: is. Two or more: are. Now tap and listen!" } }
            ] },

          /* all 11 colours, tap = hear (new learners: rolling intake) · mid-part recap: no PLAY AGAIN, Kim says the instruction */
          { type: "recap", id: "g-colours", title: "Tap the colours", heading: "Colours", instruction: "Tap a colour and listen!",
            words: ["red", "yellow", "blue", "orange", "purple", "green", "brown", "white", "black", "pink", "grey"] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "is", img: "g-train-blue", full: "The train is blue.", short: "The train is blue.", rest: "blue." },
              { chunk: "are", img: "g-trains-blue", full: "The trains are blue.", short: "The trains are blue.", rest: "blue." },
              { chunk: "is", img: "g-lorry-green", full: "The lorry is green.", short: "The lorry is green.", rest: "green." },
              { chunk: "are", img: "g-lorries-green", full: "The lorries are green.", short: "The lorries are green.", rest: "green." }
            ] },

          /* P1 · Listening — Listen and check (class Ex4 listen & colour → web: a new set of coloured vehicles) */
          { type: "choose", id: "g-p1", skill: "L", title: "Right or silly?", layout: "mark",
            intro: "Listen and look. Is it right, or silly? Tap tick or cross!",
            items: [
              tf("c-bike-red", "The bike is red.", true),
              tf("c-buses-yellow", "The bus is yellow.", false, "The buses are yellow."),
              tf("c-truck-grey", "The truck is grey.", true),
              tf("c-vans-green", "The vans are blue.", false, "The vans are green."),
              tf("c-metro-white", "The metro is white.", true),
              tf("c-vans-blue", "The van is blue.", false, "The vans are blue."),
              tf("c-bus-red", "The bus is pink.", false, "The bus is red."),
              tf("c-trains-blue", "The trains are blue.", true)
            ] },

          /* P2 · Speaking — Tell the difference (Ex7 = the DLP homework: "In picture 2, the cars are red.") */
          { type: "answer", id: "g-p2", skill: "S", title: "Tell the difference",
            intro: "Look at picture one and picture two. Something is different in picture two! Tell me about it.",
            beLine: "One: is. Two or more: are. Try again!",
            moreLine: "Look at picture two again. Which vehicle? What colour?",   /* fires for a missing vehicle AND a wrong colour (one food matched) → neutral */
            foodLine: "Look at picture two again. Try again!",   /* nothing matched: vehicle AND colour wrong, or off-topic */
            items: [
              { s: "pl", img: "diff-1", foods: ["car", "red"], q: "Look at the cars in picture two!", model: "The cars are red." },
              { s: "pl", img: "diff-2", foods: ["bus", "yellow"], q: "Look at the buses in picture two!", model: "The buses are yellow." },
              { s: "pl", img: "diff-2", foods: ["van", "red"], q: "Look at the vans in picture two!", model: "The vans are red." },
              { s: "sg", img: "diff-2", foods: ["motorbike", "pink"], q: "Look at the motorbike in picture two!", model: "The motorbike is pink." },
              { s: "pl", img: "diff-3", foods: ["bike", "purple"], q: "Look at the bikes in picture two!", model: "The bikes are purple." },
              { s: "sg", img: "diff-3", foods: ["train", "blue"], q: "Look at the train in picture two!", model: "The train is blue." }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Right or silly?"], ["g-p2", "🗣️ Tell the difference"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE: What colour is it / are they? ======================= */
      {
        id: "fl",
        name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "What colour is it?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "fl-train", strip: "<span class='q'>What colour is the train?</span>", line: { text: "What colour is the train?" } },
              { scene: "fl-train", strip: "<span class='q'>What colour is the train?</span><br><b>It's</b> blue.", line: { text: "It's blue.", who: "kim" } },
              { scene: "fl-bike", strip: "<span class='q'>What colour is the bike?</span>", line: { text: "What colour is the bike?" } },
              { scene: "fl-bike", strip: "<span class='q'>What colour is the bike?</span><br><b>It's</b> orange.", line: { text: "It's orange.", who: "kim" } },
              { scene: "fl-trucks", strip: "<span class='q'>What colour are the trucks?</span>", line: { text: "What colour are the trucks?" } },
              { scene: "fl-trucks", strip: "<span class='q'>What colour are the trucks?</span><br><b>They're</b> black.", line: { text: "They're black.", who: "kim" } },
              { scene: "fl-cars", strip: "<span class='q'>What colour are the cars?</span>", line: { text: "What colour are the cars?" } },
              { scene: "fl-cars", strip: "<span class='q'>What colour are the cars?</span><br><b>They're</b> green.", line: { text: "They're green.", who: "kim" } },
              { scene: "fl-cars", strip: "<b>It is</b> → <b class='m'>It's</b> · <b>They are</b> → <b class='m'>They're</b>",
                line: { text: "It is. It's! They are. They're! Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "fl-train", q: "What colour is the train?", a: "It's blue.", chunk: "It's" },
              { img: "fl-bike", q: "What colour is the bike?", a: "It's orange.", chunk: "It's" },
              { img: "fl-trucks", q: "What colour are the trucks?", a: "They're black.", chunk: "They're" },
              { img: "fl-cars", q: "What colour are the cars?", a: "They're green.", chunk: "They're" }
            ] },

          /* P1 · Listening — Car park: hear the question + answer → tap the right vehicle(s). One card too many.
           * Each round is decided by the vehicle, one ↔ more, AND the colour (green van vs blue vans, red bus vs red buses) */
          { type: "names", id: "f-p1", skill: "L", title: "Car park", hideName: true,
            intro: "Welcome to the car park! Listen to the question and the answer. Tap the right picture!",
            kids: [
              { id: "k1", img: "c-van-green" }, { id: "k2", img: "c-vans-blue" }, { id: "k3", img: "c-bus-red" },
              { id: "k4", img: "c-buses-red" }, { id: "k5", img: "c-bike-purple" }, { id: "k6", img: "c-bus-yellow" }
            ],
            rounds: [
              { name: "green", kid: "k1", q: "What colour is the van?", a: "It's green." },
              { name: "blue", kid: "k2", q: "What colour are the vans?", a: "They're blue." },
              { name: "red", kid: "k3", q: "What colour is the bus?", a: "It's red." },
              { name: "red", kid: "k4", q: "What colour are the buses?", a: "They're red." },
              { name: "purple", kid: "k5", q: "What colour is the bike?", a: "It's purple." }
            ] },

          /* P2 · Speaking — Garage doors: tap a closed garage door → it rolls up → Kim asks → It's + colour (one) / They're + colour (two or more).
           * 8 cards (gd-*, recoloured handout art, explore-unit-e/scripts/build_e1_garage.py); each attempt takes 3 + 3 of them. No vehicle + colour
           * here is on any other E1 picture with a colour (Watch, Right or silly, Tell the difference diff-1…3, Car park, Ask and answer) —
           * QA 12-15: the pink cars were in diff-1 picture 1 → grey cars. */
          { type: "answer", id: "f-p2", skill: "S", title: "Garage doors", style: "garage", pick: 6,
            intro: "Tap the garage door. Listen to my question. Answer with It's or They're!",
            doorLine: "Tap the door!",
            beLine: "One? Say It's. Two or more? Say They're.",
            foodLine: "Look at the colour. Try again!",
            items: [
              { s: "it",   img: "gd-car-orange",       foods: ["orange"], q: "What colour is the car?",         model: "It's orange." },
              { s: "it",   img: "gd-train-red",        foods: ["red"],    q: "What colour is the train?",       model: "It's red." },
              { s: "it",   img: "gd-bike-yellow",      foods: ["yellow"], q: "What colour is the bike?",        model: "It's yellow." },
              { s: "it",   img: "gd-motorbike-purple", foods: ["purple"], q: "What colour is the motorbike?",   model: "It's purple." },
              { s: "they", img: "gd-cars-grey",        foods: ["grey"],   q: "What colour are the cars?",       model: "They're grey." },
              { s: "they", img: "gd-motorbikes-black", foods: ["black"],  q: "What colour are the motorbikes?", model: "They're black." },
              { s: "they", img: "gd-buses-green",      foods: ["green"],  q: "What colour are the buses?",      model: "They're green." },
              { s: "they", img: "gd-vans-brown",       foods: ["brown"],  q: "What colour are the vans?",       model: "They're brown." }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Car park"], ["f-p2", "🚪 Garage doors"]] }
        ]
      }
    ]
  };
})();
