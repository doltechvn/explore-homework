/* EXPLORE Homework — Lesson pack
 * Unit E · Lesson 4 — Big, small, fast, slow (Reading & Writing) · map: ../explore-unit-e/MAP-UNIT-E.md (Thanh approved 2026-11-30), E4 plan approved 2026-12-05
 * Skills R, W only (decision #34). The word / sentence is read aloud only AFTER the answer (decision #36).
 * Pictures → assets/e4/img/ (../explore-unit-e/scripts/build_e4.py, 0 generated):
 *   item-* = the handout Ex6 cut-outs (rowing boat, cruise ship) · t-road / t-sky / t-water = the empty Ex4 places
 *   g-planes / g-slowfast (+ crops g-tractor-slow / g-police-fast) = slides 32 / 35 · gw-* = the four handout p.5 frames
 *   lc-* = one-vehicle slide scenes 19 / 23 / 27 / 29 / 31 (NOT the Ex6 group pictures: their key is the class answer) · b-* = crops of the three
 *   Ex7 pictures, RECOLOURED (yellow fire truck, red planes, green helicopter, orange tractors, purple ship, green boats) so the answers are not the HW Ex3 / Ex4 ones · fl-* = the Ex1 slide scenes (4 / 6 / 8 / 10), cropped
 *   + E3's street (@e3/img/scene-*) and coloured cards (@e3/img/c-*).
 * Language (brief Lesson 24): It's / They're + big / small / fast / slow · It's red and big. Ex6 key (compare INSIDE the group):
 *   ambulance big + fast · fire truck big + fast · police car small + fast · tractor big + slow · helicopter small + slow · plane big + fast
 *   · boat small + slow · ship big + slow.
 * Let's Talk: no new language → E3 again by reading (Is it A or B? → It's B. Not yes / no), with the new adjectives too (Thanh 2026-12-05).
 */
(function () {
  const E3 = (n) => "@e3/img/" + n;
  /* a vehicle word: picture, the tricky letters (Watch / Explore) and its place (Road, sky or water?) */
  const W = (label, id, spell, group) => ({ label, img: "item-" + id, spell, group });
  /* Choose the spelling (P2): the picture → 3 spellings; a wrong one changes ONE thing (a real spelling mistake, not the handout Ex5 ones) */
  const sp = (w, right, x1, x2) => ({ prompt: { img: words[w].img }, opts: [{ text: right }, { text: x1 }, { text: x2 }], answer: 0, fix: right, after: { word: w } });
  /* Look and choose (Grammar P1): the Ex6 group picture + "Look at the … It's …" → 3 pairs; a wrong pair changes ONE word */
  const lc = (pic, who, pl, a, b) => {
    const opp = { big: "small", small: "big", fast: "slow", slow: "fast" }, pro = pl ? "They're" : "It's";
    const right = `${a} and ${b}.`, line = `Look at the ${who}. ${pro} ${a} and ${b}.`;
    return { prompt: { img: pic, text: `Look at the ${who}. ${pro} …`, say: { text: line } },
             opts: [{ text: right }, { text: `${opp[a]} and ${b}.` }, { text: `${a} and ${opp[b]}.` }], answer: 0, fix: `${pro} ${a} and ${b}.` };
  };
  /* Build the sentence (Grammar P2): It's / They're + colour + and + adjective; decoys = the other pronoun + the opposite adjective */
  const ONE = "Only one: It's!", MORE = "Two or more: They're!", SIZE = "Look again. Big or small?", SPEED = "Look again. Fast or slow?";
  const opp = { big: "small", small: "big", fast: "slow", slow: "fast" };
  const bs = (pic, who, pl, colour, adj) => {
    const pro = pl ? "They're" : "It's", other = pl ? "It's" : "They're", dec = opp[adj] + ".";
    return { img: pic, question: `Look at the ${who}.`, tiles: [pro, colour, "and", adj + "."], decoys: [other, dec],
             whyWrong: { [other]: pl ? MORE : ONE, [dec]: /big|small/.test(adj) ? SIZE : SPEED } };
  };
  /* Read and answer (Let's Talk P1): the picture + Kim's question → 3 answers, each wrong one changes ONE thing. Every item has the
     other word of the question (alt) as a wrong answer, so the picture must be read (QA E4 final #4):
     right · the other word · Yes / No (the E3 mistake), or with pron: right · the other word · It's ↔ They're */
  const ra = (pic, q, pl, ans, alt, pron) => {
    const pro = pl ? "They're" : "It's", other = pl ? "It's" : "They're", yes = pl ? "Yes, they are." : "Yes, it is.";
    return { prompt: { img: pic, text: q, say: [{ text: q }, { text: `${pro} ${ans}.`, who: "kim" }] },
             opts: [{ text: `${pro} ${ans}.` }, { text: `${pro} ${alt}.` }, { text: pron ? `${other} ${ans}.` : yes }], answer: 0, fix: `${pro} ${ans}.` };
  };

  const words = {
    ambulance:    W("an ambulance", "ambulance", "amb[u]l[a]nce", "road"),
    "fire-truck": W("a fire truck", "fire-truck", "f[i]re tr[u]ck", "road"),
    "police-car": W("a police car", "police-car", "p[o]l[i]c[e] car", "road"),
    tractor:      W("a tractor", "tractor", "tr[a]ct[o]r", "road"),
    helicopter:   W("a helicopter", "helicopter", "h[e]l[i]c[o]pt[e]r", "sky"),
    plane:        W("a plane", "plane", "pl[a]n[e]", "sky"),
    boat:         W("a boat", "boat", "b[oa]t", "water"),
    ship:         W("a ship", "ship", "sh[i]p", "water"),
    /* Road, sky or water? — the tray pictures */
    "t-road":  { label: "road",  img: "t-road",  phrase: true },
    "t-sky":   { label: "sky",   img: "t-sky",   phrase: true },
    "t-water": { label: "water", img: "t-water", phrase: true }
  };

  window.LESSON = {
    id: "E4",
    unit: "Unit E · At the town",
    title: "Big, Small, Fast, Slow",
    subtitle: "Lesson 4 · Big, small, fast, slow",
    skills: ["R", "W"],
    img: "assets/e4/img/",
        finishLine: "Hooray! You can read and write about big, small, fast and slow vehicles!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "item-helicopter", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "gw-plane",        awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "fl-helicopter",   awning: "#4aa3a2" }
    ],
    focus: {
      [E3("scene-port")]: { x: 8, y: 6, w: 88, h: 90 },
      [E3("scene-road")]: { x: 6, y: 8, w: 90, h: 88 }, [E3("scene-sky")]: { x: 10, y: 6, w: 86, h: 80 }, [E3("scene-water")]: { x: 6, y: 6, w: 90, h: 90 },
      "g-planes": { x: 20, y: 16, w: 66, h: 50 }, "g-slowfast": { x: 14, y: 30, w: 80, h: 56 },
      "gw-plane": { x: 22, y: 6, w: 70, h: 88 }, "gw-tractor": { x: 20, y: 6, w: 70, h: 90 }, "gw-boats": { x: 6, y: 8, w: 76, h: 90 }, "gw-police": { x: 9, y: 20, w: 63, h: 60 },
      "fl-sky": { x: 4, y: 4, w: 92, h: 90 }
    },
    mapDeco: [
      { img: "item-plane", x: 72, y: 6, r: 8 },
      { img: "item-tractor", x: 6, y: 46, r: -8 },
      { img: "item-boat", x: 80, y: 80, r: 4 }
    ],

    words,
    confusable: { "police-car": "ambulance", ambulance: "police-car", "fire-truck": "tractor", tractor: "fire-truck",
                  helicopter: "plane", plane: "helicopter", boat: "ship", ship: "boat" },

    /* Mental model: E3's port town again — the road, the sky, the water — now we READ the words */
    street: {
      scene: E3("scene-port"),
      name: "The port town",
      carts: [
        { id: "road", name: "Road", scene: E3("scene-road"), foods: ["ambulance", "fire-truck", "police-car", "tractor"], hot: { x: 12, y: 46, w: 42, h: 50 } },
        { id: "sky", name: "Sky", scene: E3("scene-sky"), foods: ["helicopter", "plane"], hot: { x: 54, y: 4, w: 40, h: 32 } },
        { id: "water", name: "Water", scene: E3("scene-water"), foods: ["boat", "ship"], hot: { x: 56, y: 42, w: 42, h: 54 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read and write the 8 town helpers ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the town helper words", skipLabel: "Go to the town ▶",
            cues: [
              { scene: E3("scene-port"), line: { text: "Hi again! Let's read the town helper words!", who: "kim" } },
              { scene: E3("scene-port"), point: "cart:road", line: { text: "First, the road." } },
              { scene: E3("scene-road"), clear: true, food: "ambulance", wordFirst: true, line: { text: "Ambulance. A long word! The letter U, then the letter A." } },
              { scene: E3("scene-road"), food: "fire-truck", wordFirst: true, line: { text: "Fire truck. Two words! Fire: the letter I, then E. Truck: the letter U." } },
              { scene: E3("scene-road"), food: "police-car", wordFirst: true, line: { text: "Police car. Two words! Police: the letters O, I and E." } },
              { scene: E3("scene-road"), food: "tractor", wordFirst: true, line: { text: "Tractor. The letter A, then O." } },
              { scene: E3("scene-sky"), clear: true, food: "helicopter", wordFirst: true, line: { text: "Helicopter. A very long word! The letters E, I, O, E." } },
              { scene: E3("scene-sky"), food: "plane", wordFirst: true, line: { text: "Plane. The letter A, then E at the end." } },
              { scene: E3("scene-water"), clear: true, food: "boat", wordFirst: true, line: { text: "Boat. The letters O and A. They go together!" } },
              { scene: E3("scene-water"), food: "ship", wordFirst: true, line: { text: "Ship. The letters S and H, then I." } },
              { scene: E3("scene-port"), clear: true, line: { text: "Now tap a place. Read the words and listen!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the town helper words", instruction: "Tap a place. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Road, sky or water? (class Ex4): read the card (no picture until it is sorted); the tray names come at the end */
          { type: "sort", id: "v-p1", skill: "R", title: "Road, sky or water?", textFirst: true, nameAfter: true,
            intro: "Read the word. Where does it go? Tap the right box!",
            trays: [{ id: "road", label: "ROAD", start: "t-road", say: "On the road: an ambulance, a fire truck, a police car and a tractor." },
                    { id: "sky", label: "SKY", start: "t-sky", say: "In the sky: a helicopter and a plane." },
                    { id: "water", label: "WATER", start: "t-water", say: "On the water: a boat and a ship." }],
            items: ["ambulance", "fire-truck", "police-car", "tractor", "helicopter", "plane", "boat", "ship"],
            doneLine: "Well done!" },

          /* P2 · Writing — Choose the spelling (class Ex5 → other real mistakes): one letter (or sound) changes */
          { type: "choose", id: "v-p2", skill: "W", title: "Choose the spelling", layout: "stack", doneLine: "Super spelling!",
            intro: "Look at the picture. Which word is right? Tap it!",
            items: [
              sp("ambulance", "ambulance", "ambulence", "amblance"),
              sp("fire-truck", "fire truck", "fire truk", "fire truc"),
              sp("police-car", "police car", "polic car", "police kar"),
              sp("tractor", "tractor", "tracktor", "trator"),
              sp("helicopter", "helicopter", "helikopter", "helicoptr"),
              sp("plane", "plane", "plan", "plene"),
              sp("boat", "boat", "bot", "boot"),
              sp("ship", "ship", "chip", "shep")
            ] },

          /* P3 · Writing — Missing letters: the gaps sit on the tricky letters (HW Ex1 mixes the letters → not here) */
          { type: "spell", id: "v-p3", skill: "W", title: "Missing letters",
            intro: "Some letters are missing. Tap the right letters!",
            items: [{ word: "ambulance", gaps: [3, 5], decoys: "e" }, { word: "fire-truck", gaps: [1, 7], decoys: "a" },
              { word: "police-car", gaps: [1, 3, 5], decoys: "a" }, { word: "tractor", gaps: [2, 5], decoys: "e" },
              { word: "helicopter", gaps: [1, 3, 5, 8], decoys: "a" }, { word: "boat", gaps: [1, 2], decoys: "e" }] },

          { type: "recap", id: "v-recap", title: "Your town helper words", heading: "Words to read",
            words: ["ambulance", "fire-truck", "police-car", "tractor", "helicopter", "plane", "boat", "ship"],
            scores: [["v-p1", "🧺 Road, sky or water?"], ["v-p2", "📖 Choose the spelling"], ["v-p3", "🔤 Missing letters"]] }
        ]
      },

      /* ============================ GRAMMAR: It's / They're + big · small · fast · slow · It's red and big. ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Big, small, fast, slow", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "g-planes", line: { text: "Look! Two planes.", who: "kim" } },
              { scene: "g-planes", strip: "<b>small</b> ✈ · ✈ <b>BIG</b>", line: { text: "One plane is small. One plane is big!" } },
              { scene: "g-slowfast", line: { text: "Look! A tractor and a police car.", who: "kim" } },
              { scene: "g-tractor-slow", strip: "<b>slow</b>", line: { text: "The tractor is slow. Very, very slow." } },
              { scene: "g-police-fast", strip: "<b>fast</b>", line: { text: "The police car is fast! Fast, fast, fast!" } },
              { scene: "gw-plane", strip: "Look! It's a plane. It's so <b>big</b> and <b>fast</b>!", line: { text: "Look! It's a plane. It's so big and fast!", who: "kim" } },
              { scene: "gw-tractor", strip: "Look! It's a tractor. It's so <b>slow</b>!", line: { text: "Look! It's a tractor. It's so slow!", who: "kim" } },
              { scene: "gw-boats", strip: "Look! They're boats. They're <b>small</b>.", line: { text: "Look! They're boats. They're small.", who: "kim" } },
              { scene: "gw-police", strip: "Look! They're police cars. They're so <b>fast</b>!", line: { text: "Look! They're police cars. They're so fast!", who: "kim" } },
              { scene: "gw-police", strip: "One: <b>It's</b> fast. · Two or more: <b>They're</b> fast.", line: { text: "One: It's fast. Two or more: They're fast." } },
              { scene: E3("c-ship-green"), strip: "It's <b>green</b> and <b>big</b>.", line: { text: "Look at the ship. It's green. It's big. It's green and big!" } },
              { scene: E3("c-boats-pink"), strip: "They're <b>pink</b> and <b>small</b>.", line: { text: "Look at the boats. They're pink and small!" } },
              { scene: E3("c-boats-pink"), strip: "colour <b>and</b> big · small · fast · slow",
                line: { text: "First the colour. Then the word and. Then big, small, fast or slow. Now tap and read!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "big and fast", img: "gw-plane", full: "It's big and fast.", short: "It's big and fast." },
              { chunk: "slow", img: "g-tractor-slow", full: "It's slow.", short: "It's slow." },
              { chunk: "small", img: "gw-boats", full: "They're small.", short: "They're small." },
              { chunk: "fast", img: "b-police-cars", full: "They're fast.", short: "They're fast." },
              { chunk: "green and big", img: E3("c-ship-green"), full: "It's green and big.", short: "It's green and big." },
              { chunk: "pink and small", img: E3("c-boats-pink"), full: "They're pink and small.", short: "They're pink and small." }
            ] },

          /* P1 · Reading — Look and choose (class Ex6 idea): the picture + the vehicle → 3 pairs, one word changes. NOT the Ex6 group pictures
             (same picture + same key = copying the class answer, decision #44): one-vehicle slide scenes — fast = dust trail / speed streaks,
             slow = fishing / docked / in the field — and the helicopters next to the jets (slide 4) */
          { type: "choose", id: "g-p1", skill: "R", title: "Look and choose", layout: "stack",
            intro: "Look at the picture. Read. Which words are right? Tap them!",
            items: [
              lc("lc-fire-truck", "fire truck", false, "big", "fast"),
              lc("lc-boat", "boat", false, "small", "slow"),
              lc("fl-sky", "helicopters", true, "small", "slow"),
              lc("lc-plane", "plane", false, "big", "fast"),
              lc("lc-tractor", "tractor", false, "big", "slow"),
              lc("lc-ship", "ship", false, "big", "slow")
            ] },

          /* P2 · Writing — Build the sentence (class Ex7 pictures, cropped and RECOLOURED — the HW Ex3 / Ex4 answers are the Ex7 colours):
             It's / They're + colour + and + adjective. "Look at the …" names the vehicle (the pictures show more than one).
             Not the Ex7 ambulances ("small" there, "big" in the Ex6 key) — the two keys would clash. */
          { type: "build", id: "g-p2", skill: "W", title: "Build the sentence", doneLine: "Great sentences!",
            intro: "Look at the picture. Build a sentence like this: It's green and big!",
            items: [
              bs("b-fire-truck", "fire truck", false, "yellow", "big"),
              bs("b-planes", "planes", true, "red", "fast"),
              bs("b-helicopter", "helicopter", false, "green", "slow"),
              bs("b-tractors", "tractors", true, "orange", "slow"),
              bs("b-ship", "ship", false, "purple", "big"),
              bs("b-boats", "boats", true, "green", "small")
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Look and choose"], ["g-p2", "✏️ Build the sentence"]] }
        ]
      },

      /* ============================ LET'S TALK (review E3, by reading): Is it A or B? → It's B. ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Is it red or blue?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: E3("c-boat-blue"), strip: "<span class='q'>Is it red or blue?</span>", line: { text: "Is it red or blue?" } },
              { scene: E3("c-boat-blue"), strip: "<span class='q'>Is it red or blue?</span><br><b>It's</b> blue.", line: { text: "It's blue.", who: "kim" } },
              { scene: E3("c-boats-red"), strip: "<span class='q'>Are they red or blue?</span>", line: { text: "Are they red or blue?" } },
              { scene: E3("c-boats-red"), strip: "<span class='q'>Are they red or blue?</span><br><b>They're</b> red.", line: { text: "They're red.", who: "kim" } },
              { scene: "g-tractor-slow", strip: "<span class='q'>Is it fast or slow?</span>", line: { text: "Is it fast or slow?" } },
              { scene: "g-tractor-slow", strip: "<span class='q'>Is it fast or slow?</span><br><b>It's</b> slow.", line: { text: "It's slow.", who: "kim" } },
              { scene: "g-tractor-slow", strip: "Yes? No? ✗ · Say the word! ✓", line: { text: "Don't say yes or no. Say the word! Now tap and read!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: E3("c-boat-blue"), q: "Is the boat red or blue?", a: "It's blue.", chunk: "It's" },
              { img: E3("c-boats-red"), q: "Are the boats red or blue?", a: "They're red.", chunk: "They're" },
              { img: "g-police-fast", q: "Is the police car fast or slow?", a: "It's fast.", chunk: "It's" },
              { img: "gw-boats", q: "Are the boats big or small?", a: "They're small.", chunk: "They're" }
            ] },

          /* P1 · Reading — Read and answer: the picture + the question → right · It's ↔ They're · Yes / No */
          { type: "choose", id: "f-p1", skill: "R", title: "Read and answer", layout: "stack",
            intro: "Look at the picture. Read the question. Tap the right answer!",
            items: [
              ra("fl-helicopter", "Is the helicopter orange or blue?", false, "orange", "blue"),
              ra("fl-sky", "Are the planes white or black?", true, "white", "black", true),
              ra("fl-police-cars", "Are the police cars blue or black?", true, "blue", "black"),
              ra("fl-fire-trucks", "Are the fire trucks red or green?", true, "red", "green", true),
              ra("fl-tractor", "Is the tractor fast or slow?", false, "slow", "fast"),
              ra("fl-ship", "Is the ship big or small?", false, "big", "small", true)
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Read and answer"]] }
        ]
      }
    ]
  };
})();
