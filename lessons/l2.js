/* EXPLORE Homework — Lesson pack
 * Unit L · Lesson 2 — Room Signs (Reading & Writing) · map: explore-unit-l/MAP-UNIT-L.md (Huy approved 30/12/2026)
 * Skills R, W only: the word / sentence is read aloud only after the answer.
 * Pictures: L1's (@l1), put together by code from the class pictures. No generated pictures.
 * Rules: only people and the cat, always "in the" + room · "house" only as a word · "Yes, she's." and "Yes, they is." are the class errors ·
 *   no question of the class homework.
 */
(function () {
  const L1 = (n) => "@l1/img/" + n;
  const R = (key, label, spell) => ({ label, spell, img: L1("obj-" + key) });
  const W = {
    kitchen: R("kitchen", "kitchen", "ki[tch]en"), bathroom: R("bathroom", "bathroom", "ba[th]room"), bedroom: R("bedroom", "bedroom", "bedr[oo]m"),
    living: R("living", "living room", "liv[ing] room"), dining: R("dining", "dining room", "d[i]n[i]ng room"), garden: R("garden", "garden", "g[ar]den"), house: R("house", "house", "h[ou]se")
  };
  const ALL = Object.keys(W);
  const NEAR = { kitchen: ["chicken", "garden"], bathroom: ["bedroom", "living room"], bedroom: ["bathroom", "dining room"], living: ["dining room", "bedroom"], dining: ["living room", "bathroom"], garden: ["kitchen", "house"], house: ["garden", "kitchen"] };
  const label = (w) => ({ prompt: { img: W[w].img, say: { word: w } }, opts: [W[w].label, ...NEAR[w]].map((text) => ({ text })), answer: 0, tray: W[w].img });
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  /* written sentence + picture (fix = the right sentence) */
  const tf = (img, text, fix) => ({ prompt: { img: L1(img), text, say: fix || text }, opts: [TICK, CROSS], answer: fix ? 1 : 0, fixedOrder: true, fix: fix || null, tray: L1(img) });
  const qa = (img, q, a, b, c) => ({ prompt: { img: L1(img), text: q, say: [q, a] }, opts: [{ text: a }, { text: b }, { text: c }], answer: 0 });
  const BG = L1("scene-house");
  const sign = (w, strip, text) => ({ scene: BG, dim: true, actors: [{ img: W[w].img, x: 38, y: 18, w: 26 }], strip, line: { text } });
  const two = (a, b, strip, text) => ({ scene: BG, dim: true, actors: [{ img: W[a].img, x: 20, y: 24, w: 26 }, { img: W[b].img, x: 54, y: 24, w: 26 }], strip, line: { text } });
  const WHO = "Look at the picture. Who is it?";
  const IS = "Don't forget is!", ARE = "Don't forget are!";

  window.LESSON = {
    id: "L2",
    unit: "Unit L · My home",
    title: "Room Signs",
    subtitle: "Lesson 2 · Rooms in my home (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/l1/img/",
    aud: "assets/l2/audio/",
    finishLine: "Hooray! Every room has a sign!",
    wordCards: "below",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: "obj-kitchen",   awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "dan-bathroom",  awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "both-garden",   awning: "#4aa3a2" }
    ],
    focus: {
      "@l1/img/scene-house": { x: 0, y: 2, w: 100, h: 96 },
      "@l1/img/house-up": { x: 2, y: 10, w: 96, h: 86 }, "@l1/img/house-down": { x: 2, y: 4, w: 96, h: 84 }, "@l1/img/house-out": { x: 2, y: 4, w: 96, h: 90 }
    },
    mapDeco: [{ img: "obj-bathroom", x: 72, y: 6, r: 6 }, { img: "obj-dining", x: 6, y: 46, r: -6 }, { img: "obj-bedroom", x: 80, y: 80, r: 4 }],
    words: W,
    confusable: { bedroom: "bathroom", bathroom: "bedroom", living: "dining", dining: "living", kitchen: "dining", garden: "house", house: "garden" },
    /* L1's house, now with words to read */
    street: {
      scene: BG,
      name: "The house",
      carts: [
        { id: "up",   name: "Upstairs",   scene: L1("house-up"),   foods: ["bedroom", "bathroom"],          hot: { x: 7.5, y: 25.5, w: 64, h: 27 } },
        { id: "down", name: "Downstairs", scene: L1("house-down"), foods: ["kitchen", "dining", "living"], hot: { x: 7.5, y: 54, w: 64, h: 32 } },
        { id: "out",  name: "Outside",    scene: L1("house-out"),  foods: ["garden", "house"],             hot: { x: 72.5, y: 34, w: 26, h: 60 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the rooms", skipLabel: "Go to the house ▶",
            cues: [
              { scene: BG, line: { text: "The new house needs signs. Let's read!", who: "kim" } },
              two("bedroom", "bathroom", "<b>bed</b> + room · <b>bath</b> + room", "Bed… room. Bath… room. One word!"),
              two("living", "dining", "<b>living</b> room · <b>dining</b> room", "Living… room. Dining… room. Two words!"),
              sign("kitchen", "ki<b>tch</b>en", "Kitchen. T, C and H."),
              sign("garden", "g<b>ar</b>den", "Garden. A and R."),
              sign("house", "h<b>ou</b>se", "House. O and U."),
              { scene: BG, line: { text: "Now it's your turn. Tap a place and read!" } }
            ] },
          { type: "explore", id: "v-explore", title: "Read the signs", instruction: "Tap a place. Read the words, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — the word that looks or means nearly the same is always there */
          { type: "choose", id: "v-p1", skill: "R", title: "Door signs",
            intro: "Look at the room. Read the signs. Tap the right sign!",
            items: ALL.map(label) },

          /* P2 · Writing — the tricky letters */
          { type: "spell", id: "v-p2", skill: "W", title: "Fix the signs",
            intro: "Look at the picture. Tap the missing letters!",
            items: [
              { word: "kitchen", gaps: [2, 3, 4], decoys: "k" },   /* ki___en */
              { word: "bathroom", gaps: [2, 3], decoys: "f" },     /* ba__room */
              { word: "bedroom", gaps: [4, 5], decoys: "u" },      /* bedr__m */
              { word: "living", gaps: [3, 4, 5], decoys: "a" },    /* liv___ room */
              { word: "dining", gaps: [1, 3], decoys: "e" },       /* d_n_ng room */
              { word: "garden", gaps: [1, 2], decoys: "o" },       /* g__den */
              { word: "house", gaps: [1, 2], decoys: "a" }         /* h__se */
            ] },
          { type: "recap", id: "v-recap", title: "Your home words", heading: "Home words", words: ALL,
            scores: [["v-p1", "📖 Door signs"], ["v-p2", "✏️ Fix the signs"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Not in the bathroom!", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: L1("mum-living"), strip: "She<b>'s</b> in the living room.", line: { text: "Read with me. She's in the living room." } },
              { scene: L1("mum-living"), strip: "She<b>'s</b> <b class='m'>not</b> in the kitchen.", line: { text: "She's not in the kitchen." } },
              { scene: L1("dan-dining"), strip: "He<b>'s</b> in the dining room.<br>He<b>'s</b> <b class='m'>not</b> in the garden.", line: { text: "He's in the dining room. He's not in the garden." } },
              { scene: L1("cat-kitchen"), strip: "It<b>'s</b> <b class='m'>not</b> in the bathroom.", line: { text: "Look at the cat! It's not in the bathroom." } },
              { scene: L1("both-garden"), strip: "They<b>'re</b> <b class='m'>not</b> in the bedroom.", line: { text: "They're in the garden. They're not in the bedroom." } },
              { scene: BG, strip: "He<b>'s</b> / She<b>'s</b> / It<b>'s</b> / They<b>'re</b><br>+ <b class='m'>not</b> + in the …", line: { text: "One little word: not! Now tap and read." } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "She's in the", img: L1("eva-living"), full: "She's in the living room.", short: "She's in the living room.", rest: "living room." },
              { chunk: "He's not in the", img: L1("dad-garden"), full: "He's not in the bathroom.", short: "He's not in the bathroom.", rest: "bathroom." },
              { chunk: "It's not in the", img: L1("cat-bedroom"), full: "It's not in the kitchen.", short: "It's not in the kitchen.", rest: "kitchen." },
              { chunk: "They're not in the", img: L1("both-garden"), full: "They're not in the living room.", short: "They're not in the living room.", rest: "living room." }
            ] },

          /* P1 · Reading — half of the sentences have "not" */
          { type: "choose", id: "g-p1", skill: "R", title: "Yes or no?", layout: "mark",
            intro: "Look at the picture. Read the sentence. Is it right? Tap tick. Is it wrong? Tap cross!",
            items: [
              tf("dad-kitchen", "He's in the kitchen."),
              tf("cat-bedroom", "It's in the bathroom.", "It's in the bedroom."),
              tf("mum-garden", "She's not in the kitchen."),
              tf("both-living", "They're not in the living room.", "They're in the living room."),
              tf("eva-dining", "She's in the living room.", "She's in the dining room."),
              tf("dan-bathroom", "He's not in the bathroom.", "He's in the bathroom."),
              tf("both-bedroom", "They're in the bedroom."),
              tf("cat-garden", "It's not in the dining room.")
            ] },

          /* P2 · Writing — decoys: another person, no 's / 're */
          { type: "build", id: "g-p2", skill: "W", title: "Moving notes",
            intro: "Look at the picture. Read the words. Build the sentence!",
            items: [
              { img: L1("both-kitchen"), tiles: ["They're", "in the", "kitchen."], decoys: ["They", "She's"], whyWrong: { They: ARE, "She's": WHO } },
              { img: L1("eva-living"), tiles: ["She's", "not", "in the", "bathroom."], decoys: ["She", "He's"], whyWrong: { She: IS, "He's": WHO } },
              { img: L1("cat-garden"), tiles: ["It's", "in the", "garden."], decoys: ["It", "They're"], whyWrong: { It: IS, "They're": WHO } },
              { img: L1("dad-dining"), tiles: ["He's", "in the", "dining room."], decoys: ["He", "She's"], whyWrong: { He: IS, "She's": WHO } },
              { img: L1("both-bedroom"), tiles: ["They're", "not", "in the", "living room."], decoys: ["They", "He's"], whyWrong: { They: ARE, "He's": WHO } },
              { img: L1("dan-bathroom"), tiles: ["He's", "not", "in the", "bedroom."], decoys: ["He", "She's"], whyWrong: { He: IS, "She's": WHO } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Yes or no?"], ["g-p2", "✏️ Moving notes"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: L1("dan-dining"), q: "Is Dan in the dining room?", a: "Yes, he is.", chunk: "Yes, he is." },
              { img: L1("mum-garden"), q: "Is Mum in the living room?", a: "No, she isn't.", chunk: "No, she isn't." },
              { img: L1("parents-living"), q: "Are Mum and Dad in the living room?", a: "Yes, they are.", chunk: "Yes, they are." },
              { img: L1("both-bedroom"), q: "Are Eva and Dan in the garden?", a: "No, they aren't.", chunk: "No, they aren't." }
            ] },
          { type: "choose", id: "f-p1", skill: "R", title: "Knock, knock!", layout: "stack",
            intro: "Knock, knock! Look at the picture. Read the question. Tap the right answer!",
            items: [
              qa("dad-garden", "Is Dad in the garden?", "Yes, he is.", "Yes, he's.", "No, he isn't."),
              qa("eva-dining", "Is Eva in the kitchen?", "No, she isn't.", "No, he isn't.", "Yes, she is."),
              qa("both-living", "Are Eva and Dan in the living room?", "Yes, they are.", "Yes, they is.", "No, they aren't."),
              qa("cat-bathroom", "Is the cat in the bathroom?", "Yes, it is.", "Yes, it's.", "Yes, they are."),
              qa("both-garden", "Are Eva and Dan in the bedroom?", "No, they aren't.", "No, they isn't.", "Yes, they are."),
              qa("mum-kitchen", "Is Mum in the dining room?", "No, she isn't.", "No, she is.", "No, it isn't.")
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "🚪 Knock, knock!"]] }
        ]
      }
    ]
  };
})();
