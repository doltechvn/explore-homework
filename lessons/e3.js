/* EXPLORE Homework — Lesson pack
 * Unit E · Lesson 3 — Town helpers (Listening & Speaking) · map: ../explore-unit-e/MAP-UNIT-E.md (Thanh approved 2026-11-30), E3 plan approved 2026-12-03
 * Pictures (assets/e3/img, scratchpad build_e3.py, 0 generated):
 *   item-* = handout p.1 / flashcard cut-outs · sh-* = their silhouettes (What's that sound?) · scene-port (+ road / sky / water) = handout p.1
 *   g-* = class Ex5 (one vs more) · c-* = Ex7 colour pairs on paper, 1 or 2–3 copies; c-helicopters-green / c-boat-yellow / c-fire-truck-yellow /
 *   c-police-cars-green / c-ships-red = the vocabulary art recoloured by hue only (colours on no class page) · c-tractor-blue = the Ex7 red tractor recoloured
 *   c-boat-blue / c-boats-red = the handout p.4 boat icons on paper (the far / near boats seen close)
 *   fl-far / fl-near = slides 81 / 84 (= handout p.4) · fl-* others = the six Ex6 pictures (new questions here)
 * Sounds (assets/e3/audio/snd-*): the class drive's L4 vehicle sounds, trimmed to ~3.6 s. No boat sound (the drive's is rowing, the boat is a motor boat).
 * Language (sheet E3): The ambulance is white. / The fire trucks are red. (is / are + colour) · Is it red or blue? → It's blue. · Are they…? → They're…
 */
(function () {
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const E1 = (n) => "@e1/img/" + n;
  /* Listen and choose: the sentence, the right card, then the two wrong ones (one changes the colour, one changes one ↔ more) */
  const pick = (say, a, b, c) => ({ say, opts: [a, b, c], answer: 0 });
  /* Does it match? Kim asks, the answer comes: a wrong answer changes ONE thing — the colour, or It's ↔ They're */
  const tf = (pic, say, ok, fix) => ({ prompt: { img: pic, say }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix, after: ok ? null : fix });
  const C = (label, extra) => Object.assign({ label, img: E1("col-" + label), adj: true, say: [" " + label] }, extra || {});
  const V = (label, id, say, extra) => Object.assign({ label, img: "item-" + id, say, sound: "@e3/audio/snd-" + id, shadow: "sh-" + id }, extra || {});

  window.LESSON = {
    id: "E3",
    unit: "Unit E · At the town",
    title: "Town Helpers",
    subtitle: "Lesson 3 · Is it red or blue?",
    skills: ["L", "S"],
    img: "assets/e3/img/",
    aud: "assets/e3/audio/",
    finishLine: "Hooray! You finished Town Helpers!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "item-fire-truck",   awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "g-fire-trucks-red", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "fl-near",           awning: "#4aa3a2" }
    ],
    focus: {
      "scene-port": { x: 8, y: 6, w: 88, h: 90 },
      "scene-road": { x: 6, y: 8, w: 90, h: 88 }, "scene-sky": { x: 10, y: 6, w: 86, h: 80 }, "scene-water": { x: 6, y: 6, w: 90, h: 90 },
      "fl-far": { x: 6, y: 20, w: 88, h: 76 }, "fl-near": { x: 8, y: 10, w: 84, h: 86 },
      "g-plane-green": { x: 8, y: 14, w: 84, h: 72 }, "g-tractors-yellow": { x: 8, y: 16, w: 86, h: 72 }
    },
    mapDeco: [
      { img: "item-helicopter", x: 72, y: 6, r: 8 },
      { img: "item-ambulance", x: 6, y: 46, r: -8 },
      { img: "item-ship", x: 80, y: 80, r: 4 }
    ],

    /* ---------- Vocabulary: 8 special vehicles (Set 2). A leading space in a keyword = whole word only ---------- */
    words: {
      ambulance:    V("an ambulance", "ambulance", [" ambulance"]),
      "fire-truck": V("a fire truck", "fire-truck", ["fire truck", "fire engine", "firetruck", "fire trucks", "fire engines"]),
      "police-car": V("a police car", "police-car", ["police car", "police cars"]),   /* "police" alone is not the word (QA E3) */
      tractor:      V("a tractor", "tractor", [" tractor"]),
      helicopter:   V("a helicopter", "helicopter", ["helicopter", "helicopters"]),
      plane:        V("a plane", "plane", [" plane", " planes", "aeroplane", "airplane"]),
      boat:         { label: "a boat", img: "item-boat", say: [" boat"], reject: ["boating"] },
      ship:         V("a ship", "ship", [" ship"]),
      /* Set 1 words: the Pop the bubble twins (police car ↔ car, fire truck ↔ truck) — no sound, never on the street */
      car:   { label: "a car", img: E1("item-car"), say: [" car", " cars"], reject: ["police car"] },
      truck: { label: "a truck", img: E1("item-truck"), say: [" truck", " trucks", " lorry", " lorries"], reject: ["fire truck"] },
      /* colours (Grammar / Let's Talk answers only) */
      red: C("red"), blue: C("blue"), yellow: C("yellow"), green: C("green"), grey: C("grey", { say: [" grey", " gray"] }),
      white: C("white"), purple: C("purple"), pink: C("pink"), orange: C("orange"), black: C("black"), brown: C("brown")
    },
    /* the twins (map: Set 1 against Set 2) + the sky / water pairs */
    confusable: { "police-car": "car", "fire-truck": "truck", car: "police-car", truck: "fire-truck", helicopter: "plane", plane: "helicopter",
                  boat: "ship", ship: "boat", ambulance: "police-car", tractor: "truck" },

    /* Mental model: one port town, three places — the road, the sky, the water (handout p.1) */
    street: {
      scene: "scene-port",
      name: "The port town",
      carts: [
        { id: "road", name: "Road", scene: "scene-road", foods: ["ambulance", "fire-truck", "police-car", "tractor"], hot: { x: 12, y: 46, w: 42, h: 50 } },
        { id: "sky", name: "Sky", scene: "scene-sky", foods: ["helicopter", "plane"], hot: { x: 54, y: 4, w: 40, h: 32 } },
        { id: "water", name: "Water", scene: "scene-water", foods: ["boat", "ship"], hot: { x: 56, y: 42, w: 42, h: 54 } }
      ]
    },

    blocks: [
      {
        id: "vocab",
        name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Town helpers", skipLabel: "Go to the town ▶",
            cues: [
              { scene: "scene-port", line: { text: "Welcome to the port town! These vehicles have special jobs." } },
              { scene: "scene-port", point: "cart:road", line: { text: "Here's the road." }, after: 200 },
              { scene: "scene-port", point: "cart:sky", line: { text: "Here's the sky." }, after: 200 },
              { scene: "scene-port", point: "cart:water", line: { text: "And here's the water!" } },

              { scene: "scene-road", clear: true, line: { text: "On the road. Listen!" } },
              { scene: "scene-road", food: "ambulance", sound: "ambulance" },
              { scene: "scene-road", line: { text: "An ambulance helps sick people." } },
              { scene: "scene-road", food: "fire-truck", sound: "fire-truck" },
              { scene: "scene-road", line: { text: "A fire truck helps with fires." } },
              { scene: "scene-road", food: "police-car", sound: "police-car" },
              { scene: "scene-road", line: { text: "A police car helps people, too." } },
              { scene: "scene-road", food: "tractor", sound: "tractor" },
              { scene: "scene-road", line: { text: "A tractor works on a farm." } },

              { scene: "scene-sky", clear: true, line: { text: "Now look up. The sky!" } },
              { scene: "scene-sky", food: "helicopter", sound: "helicopter" },
              { scene: "scene-sky", food: "plane", sound: "plane" },
              { scene: "scene-sky", line: { text: "A helicopter can stop in the sky. A plane goes far, far away." } },

              { scene: "scene-water", clear: true, line: { text: "Now the water!" } },
              { scene: "scene-water", food: "boat" },
              { scene: "scene-water", food: "ship", sound: "ship" },
              { scene: "scene-water", line: { text: "A boat is small. A ship is very big." } },

              { scene: "scene-port", clear: true, line: { text: "Now it's your turn. Tap a place!" } }
            ] },

          { type: "explore", id: "v-explore", title: "In the port town", instruction: "Tap a place. Then tap a vehicle and listen.", readyWhen: "always", sounds: true },

          /* P1 · Listening — Pop the bubble: the Set 1 twin is always a bubble (police car ↔ car, fire truck ↔ truck, plane ↔ helicopter, boat ↔ ship) */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Pop the bubble", instruction: "Listen. Pop the right bubble!",
            intro: "Let's play! Listen to the word. Then pop the right bubble!",
            targets: ["ambulance", "fire-truck", "police-car", "tractor", "helicopter", "plane", "boat", "ship"], options: 3,
            pool: ["ambulance", "fire-truck", "police-car", "tractor", "helicopter", "plane", "boat", "ship", "car", "truck"] },

          /* P2 · Speaking — What's that sound? A real sound + the silhouette → say the vehicle; 💡 shows the picture (no boat: no boat sound) */
          { type: "say", id: "v-p2", skill: "S", title: "What's that sound?", sounds: true,
            instruction: "Listen to the sound. What is it? Say it!",
            intro: "Listen to the sound and look at the shadow. What is it? Say it! Tap the light bulb for help.",
            ask: "What is it?", doneLine: "Well done! You know the town helpers!",
            items: ["ambulance", "fire-truck", "police-car", "tractor", "helicopter", "plane", "ship"] },

          { type: "recap", id: "v-recap", title: "Your town helpers", heading: "Town helpers",
            words: ["ambulance", "fire-truck", "police-car", "tractor", "helicopter", "plane", "boat", "ship"] }
        ]
      },

      /* ============================ GRAMMAR: The ambulance is white. · The fire trucks are red. ============================ */
      {
        id: "grammar",
        name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "One or more?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "g-ambulance-white", line: { text: "Look! One ambulance." } },
              { scene: "g-ambulance-white", strip: "The ambulance <b>is</b> white.", line: { text: "The ambulance is white." } },
              { scene: "g-fire-trucks-red", line: { text: "Now two fire trucks!" } },
              { scene: "g-fire-trucks-red", strip: "The fire truck<b>s are</b> red.", line: { text: "The fire trucks are red." } },
              { scene: "g-plane-green", strip: "The plane <b>is</b> green.", line: { text: "One plane. The plane is green." } },
              { scene: "g-helicopters-grey", strip: "The helicopter<b>s are</b> grey.", line: { text: "Two helicopters. The helicopters are grey." } },
              { scene: "g-helicopters-grey", strip: "One: <b>is</b> · Two or more: <b>are</b>",
                line: { text: "One: is. Two or more: are. Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "is", img: "g-ambulance-white", full: "The ambulance is white.", short: "The ambulance is white.", rest: "white." },
              { chunk: "are", img: "g-fire-trucks-red", full: "The fire trucks are red.", short: "The fire trucks are red.", rest: "red." },
              { chunk: "is", img: "g-plane-green", full: "The plane is green.", short: "The plane is green.", rest: "green." },
              { chunk: "are", img: "g-helicopters-grey", full: "The helicopters are grey.", short: "The helicopters are grey.", rest: "grey." }
            ] },

          /* P1 · Listening — Listen and choose: 3 cards, the wrong ones change ONE thing (colour, or one ↔ more) */
          { type: "pick", id: "g-p1", skill: "L", title: "Listen and choose", instruction: "Listen. Tap the right card!",
            intro: "Listen to the sentence. One or more? What colour? Tap the right card!",
            items: [
              pick("The tractors are purple.", "c-tractors-purple", "c-tractors-red", "c-tractor-purple"),
              pick("The helicopter is red.", "c-helicopter-red", "c-helicopter-grey", "c-helicopters-red"),
              pick("The ambulances are blue.", "c-ambulances-blue", "c-ambulances-white", "c-ambulance-blue"),
              pick("The ship is green.", "c-ship-green", "c-ship-black", "c-ships-green"),
              pick("The boats are pink.", "c-boats-pink", "c-boats-brown", "c-boat-pink"),
              pick("The tractor is red.", "c-tractor-red", "c-tractor-purple", "c-tractors-red")
            ] },

          /* P2 · Speaking — Describe the vehicles (class Ex5 with new colours): The + vehicle + is / are + colour */
          { type: "answer", id: "g-p2", skill: "S", title: "Describe the vehicles",
            intro: "Look at the picture. Tell me the vehicle and its colour!",
            beLine: "One: is. Two or more: are. Try again!",
            moreLine: "Look again. Which vehicle? What colour?",
            foodLine: "Look at the picture again. Try again!",
            items: [
              { s: "pl", img: "c-helicopters-green", foods: ["helicopter", "green"], q: "Look at the helicopters!", model: "The helicopters are green." },
              { s: "sg", img: "c-boat-yellow", foods: ["boat", "yellow"], q: "Look at the boat!", model: "The boat is yellow." },
              { s: "sg", img: "c-fire-truck-yellow", foods: ["fire-truck", "yellow"], q: "Look at the fire truck!", model: "The fire truck is yellow." },
              { s: "pl", img: "c-police-cars-green", foods: ["police-car", "green"], q: "Look at the police cars!", model: "The police cars are green." },
              { s: "pl", img: "c-ships-red", foods: ["ship", "red"], q: "Look at the ships!", model: "The ships are red." },
              { s: "sg", img: "c-tractor-blue", foods: ["tractor", "blue"], q: "Look at the tractor!", model: "The tractor is blue." }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Listen and choose"], ["g-p2", "🗣️ Describe the vehicles"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE: Is it red or blue? → It's blue. · Are they…? → They're… ======================= */
      {
        id: "fl",
        name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Is it red or blue?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "fl-far", line: { text: "Look, Mum! A boat! It's far away.", who: "kim" } },
              { scene: "fl-far", strip: "<span class='q'>Is that boat red or blue?</span>", line: { text: "Is that boat red or blue, Mum?", who: "kim" } },
              { scene: "c-boat-blue", strip: "<span class='q'>Is that boat red or blue?</span><br><b>It's</b> blue.", line: { text: "It's blue." } },   /* the far boat is a night silhouette: the answer shows it close */
              { scene: "fl-near", strip: "<span class='q'>Are those boats red or blue?</span>", line: { text: "Look! Two boats! Are those boats red or blue?", who: "kim" } },
              { scene: "c-boats-red", strip: "<span class='q'>Are those boats red or blue?</span><br><b>They're</b> red.", line: { text: "They're red." } },   /* fl-near crops to one boat on phones: the answer shows the two boats close */
              { scene: "c-boats-red", strip: "Yes? No! Say <b>the colour</b>.", line: { text: "Don't say yes or no. Say the colour!" } },
              { scene: "c-boats-red", strip: "<b>Is</b> it…? → <b>It's</b> blue. · <b>Are</b> they…? → <b>They're</b> red.",   /* no class m: that makes the It is ➜ It's chip (QA E3) */
                line: { text: "Is it red or blue? It's blue. Are they red or blue? They're red. Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "c-boat-blue", q: "Is that boat red or blue?", a: "It's blue.", chunk: "It's" },
              { img: "c-boats-red", q: "Are those boats red or blue?", a: "They're red.", chunk: "They're" },
              /* not the Does it match? pictures next (QA E3: no answering from memory) — the class Ex5 cards */
              { img: "g-plane-green", q: "Is the plane green or blue?", a: "It's green.", chunk: "It's" },
              { img: "g-tractors-yellow", q: "Are the tractors yellow or red?", a: "They're yellow.", chunk: "They're" }
            ] },

          /* P1 · Listening — Does it match? (Ex6 pictures, new questions): ✓ or ✗ */
          { type: "choose", id: "f-p1", skill: "L", title: "Does it match?", layout: "mark",
            intro: "Listen to the question and the answer. Look at the picture. Does it match? Tap tick or cross!",
            items: [
              tf("fl-boat-red", "Is the boat red or blue? It's red.", true),
              tf("fl-plane-orange", "Is the plane orange or yellow? It's yellow.", false, "It's orange."),
              tf("fl-ambulances-yellow", "Are the ambulances yellow or white? It's yellow.", false, "They're yellow."),
              tf("fl-tractors-brown", "Are the tractors brown or red? They're brown.", true),
              tf("fl-helicopters-purple", "Are the helicopters purple or pink? They're pink.", false, "They're purple."),
              tf("fl-police-car-black", "Is the police car black or white? It's black.", true)
            ] },

          /* P2 · Speaking — Race home: Is it A or B? → It's… / They're… ("Yes" / "No" gets its own hint; not = the other colour: saying both is no answer) */
          { type: "answer", id: "f-p2", skill: "S", title: "Race home", board: true,
            intro: "Listen to my question. Answer with It's or They're, and the colour. Race home!",
            beLine: "One? Say It's. Two or more? Say They're.",
            foodLine: "Look at the colour. Try again!",
            ynLine: "Don't say yes or no. Say the colour!",
            items: [
              { s: "it",   img: "c-tractor-purple",    foods: ["purple"], not: ["red"],    q: "Is the tractor red or purple?",       model: "It's purple." },
              { s: "they", img: "c-helicopters-red",   foods: ["red"],    not: ["grey"],   q: "Are the helicopters red or grey?",    model: "They're red." },
              { s: "it",   img: "c-ambulance-blue",    foods: ["blue"],   not: ["red"],    q: "Is the ambulance blue or red?",   /* not "white or blue": this ambulance is half cream-white (QA E3) */     model: "It's blue." },
              { s: "they", img: "c-ships-green",       foods: ["green"],  not: ["black"],  q: "Are the ships green or black?",       model: "They're green." },
              { s: "it",   img: "c-boat-pink",         foods: ["pink"],   not: ["purple"], q: "Is the boat pink or purple?",         model: "It's pink." },
              { s: "they", img: "c-police-cars-green", foods: ["green"],  not: ["blue"],   q: "Are the police cars blue or green?",  model: "They're green." }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Does it match?"], ["f-p2", "💬 Race home"]] }
        ]
      }
    ]
  };
})();
