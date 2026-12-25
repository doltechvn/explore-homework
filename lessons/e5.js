/* EXPLORE Homework — Lesson pack
 * Unit E · Lesson 5 — Vehicle show (Revision: Listening, Speaking, Reading & Writing) · map: ../explore-unit-e/MAP-UNIT-E.md, E5 content approved 2026-12-07
 * All 16 vehicles (Set 1 = common, Set 2 = special), It is a red bus / They are red buses, the unit's questions.
 * Pictures → assets/e5/img/ (../explore-unit-e/scripts/build_e5.py, 0 generated):
 *   v-* = the slide 2–3 cut-outs (one style, = the Ex1 / Ex3 stickers) · t-common / t-special = the empty Ex3 scenes (slide 23)
 *   w-common / w-special = the full Ex3 scenes (slide 24) · gw-plane / gw-planes = slides 48 / 49 · fw-* = slides 129–134 (the unit's questions)
 *   m-* = One or many?: 1–3 copies of one cut-out (not the class Ex6 counts 1 ambulance / 1 bus / 4 boats, except the ambulance:
 *         the only "an" word, a new picture)
 *   + E1–E4 coloured cards and scenes (@e1 / @e2 / @e3 / @e4).
 * Class answers NOT used (decision #44): Ex2 riddles (other clues) · Ex6 counts · Ex7 sentences (incl. "The ship is orange") · Ex8 questions ·
 *   Ex9 cards ("What is it?" on the slide cut-outs; "What is he doing?" bus / bike / motorbike / truck).
 * Class words: "Common vehicles / Special vehicles" (Ex3, slide 23) · lorry (truck is accepted when spoken) · British "colour" in text,
 *   "color" only inside the class questions (slides 129–130 "What color is the car?").
 */
(function () {
  const E1 = (n) => "@e1/img/" + n, E2 = (n) => "@e2/img/" + n, E3 = (n) => "@e3/img/" + n, E4 = (n) => "@e4/img/" + n;
  /* a vehicle: the slide cut-out, what counts when it is spoken (a leading space = whole word), common / special (Sort them all!).
     be: "It is a metro." has no -ing verb (the board mixes these with "He's driving a van.") */
  const V = (id, label, say, group, extra) => Object.assign({ label, img: "v-" + id, say, group, be: true }, extra || {});
  const C = (label, extra) => Object.assign({ label, img: E1("col-" + label), adj: true, say: [" " + label] }, extra || {});
  const A = (label) => ({ label, adj: true, phrase: true, say: [" " + label] });

  /* What's my ride? (Ex2 idea, NEW clues): the riddle (sound only) → 1 of 3 vehicles; each wrong one fits some clues, not all */
  const ride = (text, right, a, b) => ({ prompt: { say: { text, who: "kim" } }, opts: [right, a, b].map((k) => ({ img: "v-" + k })), answer: 0, after: { word: right } });
  /* One or many? (Ex5 idea): the picture → 3 labels; a wrong one is the other number or a real spelling / a ↔ an mistake */
  const many = (pic, right, x1, x2, line) => ({ prompt: { img: pic, say: { text: line } }, opts: [{ text: right }, { text: x1 }, { text: x2 }], answer: 0, fix: right });
  /* Flip it! (Ex7 idea, new sentences): The bus is red. → It is a red bus. Decoys: the other a / an + the other number */
  const AN = (c) => `${c[0].toUpperCase() + c.slice(1)} starts with ${c[0].toUpperCase()}. Use an!`, AA = (c) => `${c[0].toUpperCase() + c.slice(1)} starts with ${c[0].toUpperCase()}. Use “a”!`;
  const flip1 = (pic, noun, colour, nouns) => {
    const art = /^[aeiou]/.test(colour) ? "an" : "a", other = art === "an" ? "a" : "an";
    return { img: pic, question: `The ${noun} is ${colour}.`, tiles: ["It", "is", art, colour, noun + "."], decoys: [other, nouns + "."],
             whyWrong: { [other]: art === "an" ? AN(colour) : AA(colour), [nouns + "."]: `Only one: ${noun}!` } };
  };
  const flip2 = (pic, noun, colour, nouns) => ({ img: pic, question: `The ${nouns} are ${colour}.`, tiles: ["They", "are", colour, nouns + "."], decoys: ["It", "a", noun + "."],
    whyWrong: { It: "Two or more: They!", a: "Two or more: don't use “a”!", [noun + "."]: `Two or more: ${nouns}!` } });
  /* Match the questions (Ex8 idea, new questions): the picture + the question → 3 answers; a wrong one changes ONE thing */
  const mq = (pic, q, right, x1, x2) => ({ prompt: { img: pic, text: q, say: [{ text: q }, { text: right, who: "kim" }] },
    opts: [{ text: right }, { text: x1 }, { text: x2 }], answer: 0, fix: right });

  const words = {
    car:          V("car", "a car", [" car", " cars"], "common", { reject: ["police car"] }),
    bus:          V("bus", "a bus", [" bus", " buses", " busses"], "common"),
    van:          V("van", "a van", [" van", " vans"], "common"),
    lorry:        V("lorry", "a lorry", [" lorry", " lorries", " truck", " trucks"], "common", { reject: ["fire truck"] }),
    bike:         V("bike", "a bike", [" bike", " bikes", " bicycle"], "common", { reject: ["motorbike", "motor bike", "motorcycle"] }),
    motorbike:    V("motorbike", "a motorbike", ["motorbike", "motor bike", "motorcycle", "motorbikes"], "common"),
    train:        V("train", "a train", [" train", " trains"], "common"),
    metro:        V("metro", "a metro", [" metro", " metros"], "common"),
    ambulance:    V("ambulance", "an ambulance", [" ambulance"], "special"),
    "fire-truck": V("fire-truck", "a fire truck", ["fire truck", "fire engine", "firetruck", "fire trucks", "fire engines"], "special"),
    "police-car": V("police-car", "a police car", ["police car", "police cars"], "special"),
    tractor:      V("tractor", "a tractor", [" tractor"], "special"),
    helicopter:   V("helicopter", "a helicopter", ["helicopter", "helicopters"], "special"),
    plane:        V("plane", "a plane", [" plane", " planes", "aeroplane", "airplane"], "special"),
    boat:         V("boat", "a boat", [" boat"], "special", { reject: ["boating"] }),
    ship:         V("ship", "a ship", [" ship"], "special"),
    /* Sort them all! — the tray pictures */
    "t-common":  { label: "common",  img: "t-common",  phrase: true },
    "t-special": { label: "special", img: "t-special", phrase: true },
    /* colours + big / small / fast / slow (Grammar / Let's Talk answers only) */
    red: C("red"), blue: C("blue"), yellow: C("yellow"), green: C("green"), grey: C("grey", { say: [" grey", " gray"] }),
    white: C("white"), purple: C("purple"), pink: C("pink"), orange: C("orange"), black: C("black"), brown: C("brown"),
    big: A("big"), small: A("small"), fast: A("fast"), slow: A("slow"),
    /* G-P2 colour pictures with a second right answer: the slow tractor (E4) · the "blue" ambulance is half white */
    "slow-tractor":    { label: "a slow tractor", phrase: true, be: true, say: ["slow tractor"] },
    "white-ambulance": { label: "a white ambulance", phrase: true, be: true, say: ["white ambulance"] }
  };

  window.LESSON = {
    id: "E5",
    unit: "Unit E · At the town",
    title: "Vehicle Show",
    subtitle: "Lesson 5 · Revision (Listening, Speaking, Reading & Writing)",
    skills: ["L", "S", "R", "W"],
    img: "assets/e5/img/",
    aud: "assets/e5/audio/",
    finishLine: "Hooray! You know all the vehicles in town!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "v-bus",     awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "gw-planes", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "fw-cars",   awning: "#4aa3a2" }
    ],
    focus: {
      /* the vehicle show: no carts → one word card at a time, under the middle of the scene (the card row spans the focus width) */
      "w-common": { x: 25, y: 6, w: 50, h: 90 }, "w-special": { x: 25, y: 6, w: 50, h: 90 }, [E3("scene-port")]: { x: 30, y: 6, w: 50, h: 90 },   /* the sky + water helpers: E3's port town */
      "gw-plane": { x: 12, y: 4, w: 86, h: 92 }, "gw-planes": { x: 12, y: 4, w: 86, h: 92 },
      "fw-car": { x: 18, y: 18, w: 82, h: 80 }, "fw-cars": { x: 18, y: 18, w: 82, h: 80 },
      "fw-boat": { x: 4, y: 20, w: 92, h: 76 }, "fw-boats": { x: 4, y: 20, w: 92, h: 76 },
      "fw-ride": { x: 26, y: 20, w: 48, h: 80 }, "fw-drive": { x: 24, y: 16, w: 56, h: 78 },
      [E1("g-trains-blue")]: { x: 6, y: 20, w: 90, h: 70 }, [E1("g-lorries-green")]: { x: 20, y: 30, w: 66, h: 60 }
    },
    mapDeco: [
      { img: "v-helicopter", x: 72, y: 6, r: 8 },
      { img: "v-tractor", x: 6, y: 46, r: -8 },
      { img: "v-ship", x: 80, y: 80, r: 4 }
    ],

    words,
    confusable: { car: "police-car", "police-car": "car", lorry: "fire-truck", "fire-truck": "lorry", bike: "motorbike", motorbike: "bike",
                  train: "metro", metro: "train", boat: "ship", ship: "boat", plane: "helicopter", helicopter: "plane", bus: "van", van: "bus",
                  ambulance: "police-car", tractor: "lorry" },

    blocks: [
      /* ============================ VOCABULARY: the 16 vehicles ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "The vehicle show", skipLabel: "Go to the riddles ▶",
            cues: [
              { scene: "w-common", focus: { x: 0, y: 0, w: 100, h: 100 }, line: { text: "Welcome to the vehicle show!", who: "kim" } },
              { scene: "w-common", focus: { x: 0, y: 0, w: 100, h: 100 }, strip: "<b>Common</b> vehicles", line: { text: "Common vehicles. We see them every day." } },
              { scene: "w-common", clear: true, food: "car" }, { scene: "w-common", clear: true, food: "bus" },
              { scene: "w-common", clear: true, food: "van" }, { scene: "w-common", clear: true, food: "lorry" },
              { scene: "w-common", clear: true, food: "bike" }, { scene: "w-common", clear: true, food: "motorbike" },
              { scene: "w-common", clear: true, food: "train" }, { scene: "w-common", clear: true, food: "metro" },
              { scene: "w-special", clear: true, focus: { x: 0, y: 0, w: 100, h: 100 }, strip: "<b>Special</b> vehicles", line: { text: "Special vehicles. They have special jobs." } },
              { scene: "w-special", clear: true, food: "ambulance" }, { scene: "w-special", clear: true, food: "fire-truck" },
              { scene: "w-special", clear: true, food: "police-car" }, { scene: "w-special", clear: true, food: "tractor" },
              { scene: E3("scene-port"), clear: true, food: "helicopter" }, { scene: E3("scene-port"), clear: true, food: "plane" },
              { scene: E3("scene-port"), clear: true, food: "boat" }, { scene: E3("scene-port"), clear: true, food: "ship" },
              { scene: E3("scene-port"), clear: true, focus: { x: 0, y: 0, w: 100, h: 100 }, line: { text: "Sixteen vehicles! Now listen to my riddles!", who: "kim" } }
            ] },

          /* P1 · Listening — What's my ride? (Ex2 idea): the riddle, no words on screen → 1 of 3 vehicles. New clues: not the class 15 situations */
          { type: "choose", id: "v-p1", skill: "L", title: "What's my ride?",
            instruction: "Listen to the riddle. What is it?",
            intro: "Listen to the riddle. What's my ride? Tap the picture!",
            items: [
              ride("It is big and long. It has many windows. It goes on the road. Many people get on it.", "bus", "train", "van"),
              ride("It is white. It is very fast. Nee-naw, nee-naw! A doctor is in it.", "ambulance", "police-car", "fire-truck"),
              ride("It has two wheels. It goes vroom, vroom! I sit behind Mum.", "motorbike", "bike", "car"),
              ride("It flies. It can stop in the sky. Chop, chop, chop!", "helicopter", "plane", "ship"),
              ride("It is on the water. It is very, very big. Toot, toot!", "ship", "boat", "plane"),
              ride("It works on a farm. It is big and slow. It has two very big wheels.", "tractor", "lorry", "car")
            ] },

          /* P2 · Reading — Sort them all! (Ex3): read the card (its picture comes after the right tray) → common or special. 12 of the 16 */
          { type: "sort", id: "v-p2", skill: "R", title: "Sort them all!", textFirst: true,
            intro: "Read the word. Is it a common vehicle or a special vehicle? Tap the right box!",
            trays: [{ id: "common", label: "COMMON", start: "t-common", say: "Common vehicles: we see them every day. A car, a bus and a bike!" },
                    { id: "special", label: "SPECIAL", start: "t-special", say: "Special vehicles: they have special jobs. An ambulance and a fire truck!" }],
            items: ["car", "police-car", "lorry", "fire-truck", "bus", "ambulance", "bike", "tractor", "metro", "helicopter", "van", "ship"],
            doneLine: "Well done!" },

          /* P3 · Writing — Write it: all the letters mixed up (as E2) */
          { type: "spell", id: "v-p3", skill: "W", title: "Write it",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: [{ word: "bike", gaps: "all" }, { word: "lorry", gaps: "all" }, { word: "metro", gaps: "all" }, { word: "train", gaps: "all" },
              { word: "ship", gaps: "all" }, { word: "plane", gaps: "all" }, { word: "boat", gaps: "all" }, { word: "tractor", gaps: "all" }] },

          { type: "recap", id: "v-recap", title: "Your vehicle words", heading: "All the vehicles",
            words: ["car", "bus", "van", "lorry", "bike", "motorbike", "train", "metro", "ambulance", "fire-truck", "police-car", "tractor", "helicopter", "plane", "boat", "ship"],
            scores: [["v-p1", "👂 What's my ride?"], ["v-p2", "🧺 Sort them all!"], ["v-p3", "✏️ Write it"]] }
        ]
      },

      /* ============================ GRAMMAR: one or many · It is a fast plane / They are fast planes ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          /* not the One or many? pictures (m-*): those are the answers next */
          { type: "watch", id: "g-watch", title: "One or many?", skipLabel: "Go to One or many? ▶",
            cues: [
              { scene: E1("g-train-blue"), strip: "a train", line: { text: "One train." } },
              { scene: E1("g-trains-blue"), strip: "train<b>s</b>", line: { text: "Two trains." } },
              { scene: E1("c-bus-red"), strip: "a bus", line: { text: "One bus." } },
              /* the yellow buses: Flip it! already writes "The buses are yellow." (not the red buses: a board answer) */
              { scene: E1("c-buses-yellow"), strip: "bus<b>es</b>", line: { text: "Two buses!" } },
              { scene: E1("g-lorry-green"), strip: "a lorry", line: { text: "One lorry." } },
              { scene: E1("g-lorries-green"), strip: "lorr<b>ies</b>", line: { text: "Two lorries!" } },
              { scene: "gw-plane", strip: "<b>It is</b> a fast plane.", line: { text: "Look! One plane. It is a fast plane.", who: "kim" } },
              { scene: "gw-planes", strip: "<b>They are</b> fast plane<b>s</b>.", line: { text: "Look! Three planes. They are fast planes.", who: "kim" } },
              { scene: E1("c-bus-red"), strip: "The bus is red. → <b>It is a red bus.</b>", line: { text: "The bus is red. Flip it! It is a red bus." } },
              { scene: E1("c-vans-blue"), strip: "The vans are blue. → <b>They are blue vans.</b>", line: { text: "The vans are blue. Flip it! They are blue vans." } },
              { scene: E1("c-vans-blue"), strip: "One: <b>It is a</b> red bus. · Two or more: <b>They are</b> blue van<b>s</b>.",
                line: { text: "One: It is a red bus. Two or more: They are blue vans. Let's play!" } }
            ] },

          /* P1 · Writing — One or many? (Ex5 idea, not the class Ex6 counts): the picture → the right word */
          { type: "choose", id: "g-p1", skill: "W", title: "One or many?", layout: "stack", doneLine: "Super writing!",
            intro: "Look at the picture. One or many? Tap the right word!",
            items: [
              many("m-bus-3", "buses", "buss", "bus", "Three buses."),
              many("m-lorry-2", "lorries", "lorrys", "lorry", "Two lorries."),
              many("m-ambulance-1", "an ambulance", "a ambulance", "ambulances", "an ambulance"),
              many("m-boat-2", "boats", "a boats", "boat", "Two boats."),
              many("m-helicopter-2", "helicopters", "a helicopters", "helicopter", "Two helicopters."),
              many("m-metro-1", "a metro", "metros", "a metros", "a metro"),
              many("m-fire-truck-3", "fire trucks", "a fire trucks", "fire truck", "Three fire trucks."),
              many("m-tractor-1", "a tractor", "tractors", "a tractors", "a tractor")
            ] },

          /* P2 · Speaking — Look and describe: It's a yellow bus. / They're green vans. (colour BEFORE the vehicle) */
          { type: "answer", id: "g-p2", skill: "S", title: "Look and describe",
            intro: "Look at the picture. Say the colour and the vehicle. Like this: It's a red car!",
            beLine: "One? Say It's. Two or more? Say They're.",
            moreLine: "Good! Say the colour and the vehicle!",
            foodLine: "Look at the picture again. Try again!",
            items: [
              { s: "it",   img: E1("c-bus-yellow"),        foods: ["yellow", "bus"],        q: "Look! What is it?",        model: "It's a yellow bus." },
              { s: "they", img: E1("c-vans-green"),        foods: ["green", "van"],         q: "Look! What are they?",     model: "They're green vans." },
              { s: "it",   img: E3("c-ambulance-blue"),    foods: ["blue", "ambulance"], alsoOk: ["white-ambulance"], q: "Look! What is it?", model: "It's a blue ambulance." },
              { s: "they", img: E3("c-helicopters-red"),   foods: ["red", "helicopter"],    q: "Look! What are they?",     model: "They're red helicopters." },
              { s: "it",   img: E4("g-tractor-slow"),      foods: ["red", "tractor"], alsoOk: ["slow-tractor"], q: "Look! What is it?", model: "It's a red tractor." },
              { s: "they", img: E3("c-boats-pink"),        foods: ["pink", "boat"],         q: "Look! What are they?",     model: "They're pink boats." }
            ] },

          /* P3 · Writing — Flip it! (Ex7 idea, new sentences — not the class truck / ambulances / helicopter / ship…) */
          { type: "build", id: "g-p3", skill: "W", title: "Flip it!", doneLine: "Great sentences!",
            intro: "Read the sentence. Flip it! The bus is red. It is a red bus!",
            items: [
              flip1(E3("fl-plane-orange"), "plane", "orange", "planes"),
              flip1(E3("c-ship-black"), "ship", "black", "ships"),
              flip1(E1("c-bike-red"), "bike", "red", "bikes"),
              flip2(E1("c-buses-yellow"), "bus", "yellow", "buses"),
              flip2(E3("c-boats-red"), "boat", "red", "boats"),
              flip2(E3("c-tractors-purple"), "tractor", "purple", "tractors")
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "✏️ One or many?"], ["g-p2", "🗣️ Look and describe"], ["g-p3", "🔄 Flip it!"]] }
        ]
      },

      /* ============================ LET'S TALK: the unit's questions ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Ask and answer", skipLabel: "Go to Match the questions ▶",
            cues: [
              { scene: "fw-car", strip: "<span class='q'>What color is the car?</span>", line: { text: "What color is the car?" } },
              { scene: "fw-car", strip: "<span class='q'>What color is the car?</span><br><b>It's</b> green.", line: { text: "It's green.", who: "kim" } },
              { scene: "fw-cars", strip: "<span class='q'>What color are the cars?</span>", line: { text: "What color are the cars?" } },
              { scene: "fw-cars", strip: "<span class='q'>What color are the cars?</span><br><b>They're</b> green.", line: { text: "They're green.", who: "kim" } },
              { scene: "fw-boat", strip: "<span class='q'>Is the boat red or blue?</span>", line: { text: "Is the boat red or blue?" } },
              { scene: "fw-boat", strip: "<span class='q'>Is the boat red or blue?</span><br><b>It's</b> blue.", line: { text: "It's blue.", who: "kim" } },
              { scene: "fw-boats", strip: "<span class='q'>Are the boats red or blue?</span>", line: { text: "Are the boats red or blue?" } },
              { scene: "fw-boats", strip: "<span class='q'>Are the boats red or blue?</span><br><b>They're</b> red.", line: { text: "They're red.", who: "kim" } },
              { scene: "fw-ride", strip: "<span class='q'>What is she doing?</span>", line: { text: "What is she doing?" } },
              { scene: "fw-ride", strip: "<span class='q'>What is she doing?</span><br>She's <b>riding</b> a bike.", line: { text: "She's riding a bike.", who: "kim" } },
              { scene: "fw-drive", strip: "<span class='q'>What is he doing?</span>", line: { text: "What is he doing?" } },
              { scene: "fw-drive", strip: "<span class='q'>What is he doing?</span><br>He's <b>driving</b> a car.", line: { text: "He's driving a car.", who: "kim" } },
              { scene: "fw-drive", strip: "One: <b>It's</b> · Two or more: <b>They're</b> · Red or blue? Say the colour!",
                line: { text: "One: It's. Two or more: They're. Is it red or blue? Don't say yes or no. Say the colour! Let's play!" } }
            ] },

          /* P1 · Reading — Match the questions (Ex8 idea, new questions): the picture + the question → 3 answers */
          { type: "choose", id: "f-p1", skill: "R", title: "Match the questions", layout: "stack",
            intro: "Look at the picture. Read the question. Tap the right answer!",
            items: [
              mq(E1("c-van-green"), "What color is the van?", "It's green.", "They're green.", "It's slow."),
              mq(E3("c-boats-brown"), "What color are the boats?", "They're brown.", "It's brown.", "They're small."),
              mq(E4("lc-plane"), "Is the plane big or small?", "It's big.", "They're big.", "It's small."),
              /* not g-tractor-slow: that picture is in Look and describe (G-P2) */
              mq(E4("lc-tractor"), "Is the tractor fast or slow?", "It's slow.", "They're slow.", "It's fast."),
              mq(E3("c-ambulances-white"), "What are they?", "They're ambulances.", "It's an ambulance.", "They're white."),
              mq(E1("c-bike-purple"), "Is the bike purple or pink?", "It's purple.", "Yes, it is.", "They're purple.")
            ] },

          /* P2 · Speaking — Board game (Ex9 idea, NOT the Ex9 cards): every question of the unit, mixed. Scene pictures only:
             a cut-out (item- / who-) collapses in the answer stage (8 px, audit 2026-12-07). Driving: the van (not the man in the car:
             = class slide 134 / the Watch fw-drive). No "What are they?" on the lorries: "What color is the lorry?" would give it away */
          { type: "answer", id: "f-p2", skill: "S", title: "Board game", board: true, home: "🏁", checkVerb: true,
            verbSet: ["riding", "driving"], verbLine: "Riding or driving? Look again!",
            intro: "Listen to my question. Answer with a full sentence. Get to the flag!",
            beLine: "One? Say It's. Two or more? Say They're.",
            moreLine: "Good! Now say the full sentence!",
            foodLine: "Look at the picture again. Try again!",
            ynLine: "Don't say yes or no. Say the word!",
            items: [
              { s: "it",   img: E1("c-metro-white"),        foods: ["metro"],      q: "What is it?",                       model: "It's a metro." },
              { s: "they", img: E1("c-buses-red"),          foods: ["bus"],        q: "What are they?",                    model: "They're buses." },
              { s: "it",   img: E1("c-truck-grey"),         foods: ["grey"],       q: "What color is the lorry?",          model: "It's grey." },
              { s: "they", img: E3("c-ships-green"),        foods: ["green"],      q: "What color are the ships?",         model: "They're green." },
              { s: "it",   img: E3("c-helicopter-grey"),    foods: ["grey"],  not: ["red"],  q: "Is the helicopter red or grey?",   model: "It's grey." },
              { s: "it",   img: E4("g-police-fast"),        foods: ["fast"],  not: ["slow"], q: "Is the police car fast or slow?",  model: "It's fast." },
              { s: "they", img: E3("c-police-cars-green"),  foods: ["police-car"], q: "What are they?",                    model: "They're police cars." },
              { s: "he",   img: E2("gap-van"),              foods: ["van"], verb: "driving", q: "What is he doing?",          model: "He's driving a van." },
              { s: "it",   img: E3("c-fire-truck-yellow"),  foods: ["fire-truck"], q: "What is it?",                       model: "It's a fire truck." }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Match the questions"], ["f-p2", "🎲 Board game"]] }
        ]
      }
    ]
  };
})();
