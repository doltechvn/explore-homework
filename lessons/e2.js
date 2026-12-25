/* EXPLORE Homework — Lesson pack
 * Unit E · Lesson 2 — A blue train! (Reading & Writing) · map: ../explore-unit-e/MAP-UNIT-E.md (Thanh approved 2026-11-30), E2 plan approved 2026-12-02
 * Skills R, W only (decision #34). The word / phrase is read aloud only AFTER the answer (decision #36).
 * Pictures → assets/e2/img/ (scratchpad build_e2.py, 0 generated):
 *   item-* = the slide / HW-sticker vehicles · g-* = the slide 5–22 coloured vehicles on paper (Grammar watch = the class Ex4 set)
 *   l-* = colours NOT in the class Ex4 (slides 26–39 art; l-car-orange / l-car-pink / l-bus-orange / l-motorbike-orange / l-train-green = hue-only recolours)
 *   + E1's coloured cards (@e1/img/c-*) · fl-* = slides 33–38 · who-rd-* / who-dr-* = handout p.3 (who- = figure on a white card, never cropped) · gap-* = the Ex6 "What is he / she doing?" cards (spoken in class, written here)
 * Language (sheet E2): colour BEFORE the vehicle ("a blue train", never "a train blue") · AN before orange · ride = sit ON (bike, motorbike), drive = sit IN
 *   (car, van, bus, truck); train / metro are in neither tray. truck = lorry: never distractors of each other.
 * Spelling: British "colour". The street (Explore) is E1's: @e1/img/scene-*.
 */
(function () {
  const E1 = (n) => "@e1/img/" + n;
  /* a vehicle word: picture + the tricky letters (class Ex5 / HW Ex1 Missing letters = the vowels) */
  const W = (label, spell, extra) => Object.assign({ label, img: "item-" + label, spell }, extra || {});
  /* Read & match (P1): the word → 1 of 3 pictures; the wrong pictures are its confusable twins */
  const match = (w, a, b) => ({ prompt: { text: words[w].label, say: { word: w } }, opts: [w, a, b].map((x) => ({ img: words[x].img })), answer: 0, fix: words[w].label });   /* fix: truck + lorry share a picture */
  /* Label the vehicles (Grammar P1): the picture → 3 labels; a wrong label changes ONE thing (word order, a ↔ an, the colour or the vehicle) */
  const lab = (pic, right, w1, w2) => ({ prompt: { img: pic, say: right }, opts: [{ text: right }, { text: w1 }, { text: w2 }], answer: 0, fix: right });
  /* Build the label (Grammar P2): a / an + colour + vehicle; the decoys are the other article and one more word */
  const AN = "Orange starts with O. Use an!", A = "Red, blue, green, grey: use a!";
  const bl = (pic, tiles, decoy) => ({ img: pic, tiles, decoys: [tiles[0] === "an" ? "a" : "an", decoy], whyWrong: tiles[0] === "an" ? { a: AN } : { an: A } });
  /* Ride or drive? (FL P1): a picture card with its label */
  const S = (label, img, group) => ({ label, img, group });

  const words = {
    car:       W("car",       "c[a]r"),
    bus:       W("bus",       "b[u]s"),
    bike:      W("bike",      "b[i]k[e]"),
    motorbike: W("motorbike", "m[o]t[o]rb[i]k[e]"),
    van:       W("van",       "v[a]n"),
    truck:     W("truck",     "tr[u]ck"),
    lorry:     W("lorry",     "l[o]rr[y]", { img: "item-truck" }),
    train:     W("train",     "tr[ai]n"),
    metro:     W("metro",     "m[e]tr[o]"),
    /* Ride or drive? — the tray pictures + the cards (colour + vehicle, read again from the Grammar) */
    "t-ride":  { label: "ride",  img: "who-rd-bike", phrase: true },
    "t-drive": { label: "drive", img: "who-dr-car", phrase: true },
    /* the cards are NOT the class Ex4 answers: new colours (l-* + E1 cards) */
    "s-bike1": S("a purple bike",       E1("c-bike-purple"),  "ride"),
    "s-bike2": S("a red bike",          "l-bike-red",         "ride"),
    "s-moto1": S("an orange motorbike", "l-motorbike-orange", "ride"),
    "s-moto2": S("a blue motorbike",    "l-motorbike-blue",   "ride"),
    "s-car":   S("an orange car",       "l-car-orange",       "drive"),
    "s-van":   S("a green van",         E1("c-van-green"),    "drive"),
    "s-bus":   S("a red bus",           "l-bus-red",          "drive"),
    "s-truck": S("a grey truck",        E1("c-truck-grey"),   "drive"),
    /* Describe the picture — the gap words */
    riding: { label: "riding", phrase: true }, driving: { label: "driving", phrase: true }   /* phrase: never spoken alone (the gap page reads the whole line) */
  };

  window.LESSON = {
    id: "E2",
    unit: "Unit E · At the town",
    title: "Read & Write: Vehicles",
    subtitle: "Lesson 2 · A blue train!",
    skills: ["R", "W"],
    img: "assets/e2/img/",
    aud: "assets/e2/audio/",
    finishLine: "Hooray! You can read and write about vehicles!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "item-train",     awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "g-train-orange", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "fl-girl-bike",   awning: "#4aa3a2" }
    ],
    focus: {
      [E1("scene-main")]: { x: 10, y: 10, w: 86, h: 86 },
      [E1("scene-lane")]: { x: 10, y: 20, w: 62, h: 76 }, [E1("scene-road")]: { x: 6, y: 4, w: 90, h: 92 }, [E1("scene-rail")]: { x: 6, y: 6, w: 92, h: 86 },
      "scene-town": { x: 10, y: 20, w: 80, h: 78 }, "scene-room": { x: 20, y: 6, w: 76, h: 90 },
      "fl-kids": { x: 26, y: 10, w: 70, h: 88 }, "fl-girl-bike": { x: 20, y: 4, w: 46, h: 94 }, "fl-man-car": { x: 18, y: 8, w: 66, h: 90 }, "fl-street": { x: 2, y: 20, w: 96, h: 78 }
    },
    mapDeco: [
      { img: "item-motorbike", x: 72, y: 6, r: 10 },
      { img: "item-bus", x: 6, y: 46, r: -8 },
      { img: "item-metro", x: 80, y: 80, r: 6 }
    ],

    words,
    confusable: { bike: "motorbike", motorbike: "bike", car: "van", van: "car", truck: "van", lorry: "van", bus: "truck", train: "metro", metro: "train" },

    /* Mental model: E1's street again — the bike lane, the road, the tracks — now we READ the words */
    street: {
      scene: E1("scene-main"),
      name: "The street",
      carts: [
        { id: "lane", name: "Bike lane", scene: E1("scene-lane"), foods: ["bike", "motorbike"], hot: { x: 15, y: 62, w: 23, h: 34 } },
        { id: "road", name: "Road", scene: E1("scene-road"), foods: ["car", "van", "bus", "truck", "lorry"], hot: { x: 38, y: 42, w: 50, h: 50 } },
        { id: "rail", name: "Tracks", scene: E1("scene-rail"), foods: ["train", "metro"], hot: { x: 55, y: 6, w: 40, h: 34 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read and write the 8 vehicles (+ lorry) ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the vehicle words", skipLabel: "Go to the street ▶",
            cues: [
              { scene: "scene-town", line: { text: "Hi again! Let's go to town!", who: "kim" } },
              { scene: E1("scene-main"), point: "cart:lane", line: { text: "Let's read the vehicle words!" } },
              { scene: E1("scene-lane"), clear: true, food: "bike", wordFirst: true, line: { text: "Bike. Look: I, then E." } },
              { scene: E1("scene-lane"), food: "motorbike", wordFirst: true, line: { text: "Motorbike. A long word! O, O, I, E." } },
              { scene: E1("scene-road"), clear: true, food: "car", wordFirst: true, line: { text: "Car. The letter A is in the middle." } },
              { scene: E1("scene-road"), food: "van", wordFirst: true, line: { text: "Van. The letter A again!" } },
              { scene: E1("scene-road"), food: "bus", wordFirst: true, line: { text: "Bus. U in the middle." } },
              { scene: E1("scene-road"), food: "truck", wordFirst: true, line: { text: "Truck. U, like bus!" } },
              { scene: E1("scene-road"), food: "lorry", wordFirst: true, line: { text: "Lorry. O, then R, R, then Y." } },
              { scene: E1("scene-road"), line: { text: "Truck or lorry: two words, one vehicle!" } },
              { scene: E1("scene-rail"), clear: true, food: "train", wordFirst: true, line: { text: "Train. The letters A and I go together!" } },
              { scene: E1("scene-rail"), food: "metro", wordFirst: true, line: { text: "Metro. E, then O at the end." } },
              { scene: E1("scene-main"), clear: true, line: { text: "Now tap a place. Read the words and listen!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the vehicle words", instruction: "Tap a place. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Read & match: the word → 1 of 3 pictures (truck and lorry are never each other's distractor) */
          { type: "choose", id: "v-p1", skill: "R", title: "Read & match",
            intro: "Read the word. Which vehicle is it? Tap the right picture!",
            items: [match("van", "car", "truck"), match("truck", "van", "bus"), match("lorry", "van", "car"), match("bus", "truck", "car"),
              match("bike", "motorbike", "car"), match("motorbike", "bike", "van"), match("train", "metro", "bus"), match("metro", "train", "truck")] },

          /* P2 · Writing — Mixed-up letters (class Ex5 + HW Ex1 fill the vowels → the web mixes all the letters) */
          { type: "spell", id: "v-p2", skill: "W", title: "Mixed-up letters",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: [{ word: "van", gaps: "all" }, { word: "bike", gaps: "all" }, { word: "train", gaps: "all" },
              { word: "metro", gaps: "all" }, { word: "truck", gaps: "all" }, { word: "motorbike", gaps: "all" }] },

          { type: "recap", id: "v-recap", title: "Your vehicle words", heading: "Words to read",
            words: ["car", "van", "bus", "truck", "lorry", "bike", "motorbike", "train", "metro"],
            scores: [["v-p1", "📖 Read & match"], ["v-p2", "🔤 Mixed-up letters"]] }
        ]
      },

      /* ============================ GRAMMAR: a / an + colour + vehicle ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "A blue train!", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-room", line: { text: "Look at all the vehicles! Let's say the colour, too.", who: "kim" } },
              { scene: E1("g-train-blue"), strip: "blue · train", line: { text: "Look! It's blue. It's a train." } },
              { scene: E1("g-train-blue"), strip: "a <b>blue</b> train", line: { text: "A blue train!" } },
              { scene: E1("g-train-blue"), strip: "<s>a train blue</s> ✗", line: { text: "A train blue? No!" } },
              { scene: "g-car-red", strip: "red · car", line: { text: "Look! It's red. It's a car." } },
              { scene: "g-car-red", strip: "a <b>red</b> car", line: { text: "The colour comes first. A red car!" } },
              { scene: "g-car-red", strip: "<s>a car red</s> ✗", line: { text: "A car red? No, no, no!" } },
              { scene: "g-van-white", strip: "a <b>white</b> van", line: { text: "A white van." } },
              { scene: "g-bike-yellow", strip: "a <b>yellow</b> bike", line: { text: "A yellow bike." } },
              { scene: "g-bus-green", strip: "a <b>green</b> bus", line: { text: "A green bus." } },
              { scene: "g-train-orange", strip: "<b>an</b> orange train", line: { text: "Orange starts with O. So we say an. An orange train!" } },
              { scene: "g-motorbike-red", strip: "a <b>red</b> motorbike", line: { text: "A red motorbike." } },
              { scene: "g-truck-brown", strip: "a <b>brown</b> truck", line: { text: "A brown truck." } },
              { scene: "g-metro-grey", strip: "a <b>grey</b> metro", line: { text: "A grey metro." } },
              { scene: "g-bike-purple", strip: "a <b>purple</b> bike", line: { text: "A purple bike." } },
              { scene: "g-train-orange", strip: "<b>a</b> + colour + vehicle · <b>an</b> orange …",
                line: { text: "The colour, then the vehicle. Orange gets an! Now tap and read!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "red", img: "g-car-red", full: "A red car.", short: "A red car." },
              { chunk: "white", img: "g-van-white", full: "A white van.", short: "A white van." },
              { chunk: "An orange", img: "g-train-orange", full: "An orange train.", short: "An orange train." },
              { chunk: "green", img: "g-bus-green", full: "A green bus.", short: "A green bus." },
              { chunk: "grey", img: "g-metro-grey", full: "A grey metro.", short: "A grey metro." },
              { chunk: "purple", img: "g-bike-purple", full: "A purple bike.", short: "A purple bike." }
            ] },

          /* P1 · Reading — Label the vehicles (class Ex4 → new colours): the picture → 3 labels, each wrong one changes ONE thing */
          { type: "choose", id: "g-p1", skill: "R", title: "Label the vehicles", layout: "stack",
            intro: "Look at the vehicle. Read the labels. Tap the right one!",
            items: [
              lab("l-motorbike-blue", "a blue motorbike", "a motorbike blue", "a red motorbike"),
              lab("l-bus-red", "a red bus", "a bus red", "a blue bus"),
              lab("l-car-orange", "an orange car", "a orange car", "an orange bus"),
              lab(E1("c-van-green"), "a green van", "a van green", "a green car"),
              lab(E1("c-metro-white"), "a white metro", "a metro white", "a white train"),
              lab(E1("c-bus-yellow"), "a yellow bus", "a bus yellow", "a red bus"),
              lab("l-motorbike-orange", "an orange motorbike", "a orange motorbike", "an orange bike"),
              lab("l-car-pink", "a pink car", "a car pink", "a red car")
            ] },

          /* P2 · Writing — Build the label: a / an + colour + vehicle (decoys: the other article + one more word) */
          { type: "build", id: "g-p2", skill: "W", title: "Build the label", glue: " ", doneLine: "Well done!",
            intro: "Look at the picture. Build the label: a or an, then the colour, then the vehicle!",
            items: [
              bl("l-bike-red", ["a", "red", "bike"], "blue"),
              bl("l-van-blue", ["a", "blue", "van"], "green"),
              bl("l-bus-orange", ["an", "orange", "bus"], "red"),
              bl("l-truck-blue", ["a", "blue", "truck"], "bus"),
              bl("l-train-green", ["a", "green", "train"], "metro"),
              bl(E1("c-truck-grey"), ["a", "grey", "truck"], "black")
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Label the vehicles"], ["g-p2", "✏️ Build the label"]] }
        ]
      },

      /* ============================ LET'S TALK: What is he / she doing? → riding / driving ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "What is she doing?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "fl-kids", line: { text: "Look! My friends are on the street.", who: "kim" } },
              { scene: "fl-girl-bike", strip: "<span class='q'>What is she doing?</span>", line: { text: "What is she doing?" } },
              { scene: "fl-girl-bike", strip: "<span class='q'>What is she doing?</span><br>She's <b>riding</b> a bike.", line: { text: "She's riding a bike.", who: "kim" } },
              { scene: "fl-man-car", strip: "<span class='q'>What is he doing?</span>", line: { text: "What is he doing?" } },
              { scene: "fl-man-car", strip: "<span class='q'>What is he doing?</span><br>He's <b>driving</b> a car.", line: { text: "He's driving a car.", who: "kim" } },
              { scene: "fl-kids", strip: "<b>ride</b>: you sit <b>on</b> it", line: { text: "A bike, a motorbike: you sit on it. Ride!" } },
              { scene: "fl-street", strip: "<b>drive</b>: you sit <b>in</b> it", line: { text: "A car, a van, a bus, a truck: you sit in it. Drive!" } },
              { scene: "fl-street", strip: "<b>riding</b> a bike · a motorbike<br><b>driving</b> a car · a van · a bus · a truck",
                line: { text: "Riding a bike. Driving a car. Now tap and read!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "who-rd-bike", q: "What is she doing?", a: "She's riding a bike.", chunk: "riding" },
              { img: "who-rd-motorbike", q: "What is he doing?", a: "He's riding a motorbike.", chunk: "riding" },
              { img: "who-dr-car", q: "What is he doing?", a: "He's driving a car.", chunk: "driving" },
              { img: "who-dr-van", q: "What is he doing?", a: "He's driving a van.", chunk: "driving" },
              { img: "who-dr-bus", q: "What is he doing?", a: "He's driving a bus.", chunk: "driving" },
              { img: "who-dr-truck", q: "What is he doing?", a: "He's driving a truck.", chunk: "driving" }
            ] },

          /* P1 · Reading — Ride or drive? 2 trays, 8 cards (no train / metro) */
          { type: "sort", id: "f-p1", skill: "R", title: "Ride or drive?", textFirst: true,   /* read the card: its picture comes after the right tray */
            intro: "Read the card. Ride or drive? Tap the right box!",
            trays: [{ id: "ride", label: "RIDE", start: "t-ride", say: "A bike, a motorbike: you sit on it. Ride!" },
                    { id: "drive", label: "DRIVE", start: "t-drive", say: "A car, a van, a bus, a truck: you sit in it. Drive!" }],
            items: ["s-bike1", "s-bike2", "s-moto1", "s-moto2", "s-car", "s-van", "s-bus", "s-truck"],
            doneLine: "Well done!" },

          /* P2 · Writing — Describe the picture (handout Ex7 frame "He is ___ a ___."): one person a page, new names */
          { type: "gaptext", id: "f-p2", skill: "W", title: "Describe the picture", heading: "Describe the picture", wordsOnly: true, showPic: true, doneLine: "Well done!",
            intro: "Look at the picture. Read and tap the words that fit the gaps!",
            pages: [
              { img: "gap-motorbike", text: "This is Tom. He is {riding|driving} a {motorbike|bike,car}.", line: "This is Tom. He is riding a motorbike." },
              { img: "gap-bike", text: "This is Lily. She is {riding|driving} a {bike|motorbike,bus}.", line: "This is Lily. She is riding a bike." },
              { img: "gap-van", text: "This is Mr Lee. He is {driving|riding} a {van|car,bike}.", line: "This is Mr Lee. He is driving a van." },
              { img: "gap-bus", text: "This is Mr Hill. He is {driving|riding} a {bus|truck,van}.", line: "This is Mr Hill. He is driving a bus." },
              { img: "gap-truck", text: "This is Uncle Joe. He is {driving|riding} a {truck|bus,car}.", line: "This is Uncle Joe. He is driving a truck." },
              { img: "gap-car", text: "This is Mr Park. He is {driving|riding} a {car|van,motorbike}.", line: "This is Mr Park. He is driving a car." }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "🧺 Ride or drive?"], ["f-p2", "✏️ Describe the picture"]] }
        ]
      }
    ]
  };
})();
