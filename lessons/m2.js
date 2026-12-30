/* EXPLORE Homework — Lesson pack
 * Unit M · Lesson 2 — Kim and Hugo's Day (Reading & Writing) · map: explore-unit-m/MAP-UNIT-M.md (Huy approved 30/12/2026)
 * Skills R, W only: the phrase / sentence is read aloud only after the answer.
 * Pictures: M1's (@m1, Kim) + assets/m2/img (Hugo), put together from the class pictures (explore-unit-m/scripts/m2_images.py). No generated pictures.
 * Rules: whole phrases · he / she gets, has, goes · no negatives (M3) · in the morning / afternoon / evening, AT night ·
 *   wrong answers are the class errors ("He get up", "She have") or he / she · the questions of the class homework are not asked again.
 */
(function () {
  const M1 = (n) => "@m1/img/" + n;
  /* spell = the tricky letters, as in class */
  const W = {
    "get-up":         { label: "get up",         spell: "get up",           img: "hugo-get-up" },
    "have-breakfast": { label: "have breakfast", spell: "have br[ea]kfast", img: "hugo-have-breakfast" },
    "go-to-school":   { label: "go to school",   spell: "go to s[ch]ool",   img: "hugo-go-to-school" },
    "have-lunch":     { label: "have lunch",     spell: "have lun[ch]",     img: "hugo-have-lunch" },
    "go-home":        { label: "go home",        spell: "go home",          img: "hugo-go-home" },
    "have-dinner":    { label: "have dinner",    spell: "have di[nn]er",    img: "hugo-have-dinner" },
    "have-a-bath":    { label: "have a bath",    spell: "have a ba[th]",    img: "hugo-have-a-bath" },
    "go-to-bed":      { label: "go to bed",      spell: "go to bed",        img: "hugo-go-to-bed" },
    morning:          { label: "morning",        spell: "m[or]ning",        img: "time-morning" },
    afternoon:        { label: "afternoon",      spell: "aftern[oo]n",      img: "time-afternoon" },
    evening:          { label: "evening",        spell: "evening",        img: "time-evening" },
    night:            { label: "night",          spell: "ni[gh]t",          img: "time-night" }
  };
  const DAY = Object.keys(W).slice(0, 8), TIMES = Object.keys(W).slice(8);
  /* words for the gaps only (never a picture, never spoken alone) */
  ["gets", "get", "has", "have", "goes", "go", "bed", "school", "home"].forEach((x) => { W[x] = { label: x, phrase: true }; });
  const NEAR = { "get-up": ["go-to-bed", "go-home"], "have-breakfast": ["have-lunch", "have-a-bath"], "go-to-school": ["go-home", "go-to-bed"], "have-lunch": ["have-dinner", "have-breakfast"],
    "go-home": ["go-to-school", "go-to-bed"], "have-dinner": ["have-lunch", "have-breakfast"], "have-a-bath": ["have-breakfast", "go-to-bed"], "go-to-bed": ["get-up", "go-to-school"] };
  const photo = (w) => ({ prompt: { img: W[w].img, say: { word: w } }, opts: [w, ...NEAR[w]].map((x) => ({ text: W[x].label })), answer: 0, tray: W[w].img });
  const ask = (img, q, a, b, c) => ({ prompt: { img, text: q, say: [q, a] }, opts: [{ text: a }, { text: b }, { text: c }], answer: 0 });
  const YARD = "schoolyard";
  const read = (w, strip, text) => ({ scene: YARD, dim: true, actors: [{ img: W[w].img, x: 36, y: 12, w: 28 }], strip, line: { text } });
  const HE = "It's Hugo. He…", SHE = "It's Kim. She…";
  const S = { get: "He or she? Gets, with S!", have: "He or she? Has!", go: "He or she? Goes!" };

  window.LESSON = {
    id: "M2",
    unit: "Unit M · My Day",
    title: "Kim and Hugo's Day",
    subtitle: "Lesson 2 · My day (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/m2/img/",
    aud: "assets/m2/audio/",
    finishLine: "Hooray! You can read and write about our day!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "hugo-have-breakfast",     awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "hugo-get-up-morning",     awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "hugo-have-dinner-evening", awning: "#4aa3a2" }
    ],
    focus: {
      "@m1/img/scene-day": { x: 2, y: 12, w: 98, h: 82 },
      "@m1/img/room-kitchen": { x: 0, y: 0, w: 100, h: 98 }
    },
    mapDeco: [
      { img: "cut-hugo-go-to-school", x: 74, y: 5, r: 4 },
      { img: "cut-hugo-have-a-bath", x: 6, y: 46, r: -4 },
      { img: "cut-hugo-go-to-bed", x: 80, y: 80, r: 4 }
    ],

    words: W,
    confusable: { "get-up": "go-to-bed", "go-to-bed": "get-up", "go-to-school": "go-home", "go-home": "go-to-school", "have-lunch": "have-dinner", "have-dinner": "have-lunch", "have-breakfast": "have-dinner", "have-a-bath": "go-to-bed", evening: "night", night: "evening", morning: "evening", afternoon: "morning" },

    /* M1's picture, now with words to read, and the sky for the four times */
    street: {
      scene: M1("scene-day"),
      name: "The day",
      carts: [
        { id: "sky",      name: "Sky",      scene: "sky-four",          foods: TIMES,                             hot: { x: 39, y: 13, w: 29, h: 19 } },
        { id: "bedroom",  name: "Bedroom",  scene: M1("room-bedroom"),  foods: ["get-up", "go-to-bed"],           hot: { x: 5.5, y: 38.5, w: 14.5, h: 21 } },
        { id: "bathroom", name: "Bathroom", scene: M1("room-bathroom"), foods: ["have-a-bath"],                   hot: { x: 20.2, y: 38.5, w: 13.6, h: 21 } },
        { id: "kitchen",  name: "Kitchen",  scene: M1("room-kitchen"),  foods: ["have-breakfast", "have-dinner"], hot: { x: 5.5, y: 60, w: 28.3, h: 21.5 } },
        { id: "road",     name: "Road",     scene: M1("room-road"),     foods: ["go-to-school", "go-home"],       hot: { x: 38.5, y: 60, w: 28, h: 29 } },
        { id: "school",   name: "School",   scene: M1("room-school"),   foods: ["have-lunch"],                    hot: { x: 72, y: 36, w: 27, h: 45 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the day", skipLabel: "Go to the picture ▶",
            cues: [
              { scene: YARD, actors: [{ img: "hugo-present", x: 40, y: 14, w: 20 }], line: { text: "This is my friend, Hugo! Let's read about his day!", who: "kim" } },
              read("have-breakfast", "have br<b>ea</b>kfast", "Have breakfast. E and A."),
              read("go-to-school", "go to s<b>ch</b>ool", "Go to school. C and H."),
              read("have-lunch", "have lun<b>ch</b>", "Have lunch. C and H again!"),
              read("have-dinner", "have di<b>nn</b>er", "Have dinner. Two Ns!"),
              read("have-a-bath", "have a ba<b>th</b>", "Have a bath. T and H."),
              read("night", "ni<b>gh</b>t", "Night. G and H. Shh! Don't say them!"),
              { scene: M1("scene-day"), line: { text: "Now it's your turn. Tap a place and read!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the day words", instruction: "Tap a place. Read the words, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — two phrases that look or mean nearly the same */
          { type: "choose", id: "v-p1", skill: "R", title: "Photo notes",
            intro: "Look at Hugo's photo. Read the words. Tap the right words!",
            items: DAY.map(photo) },

          /* P2 · Writing — the tricky letters */
          { type: "spell", id: "v-p2", skill: "W", title: "Fridge notes",
            intro: "Look at the picture. Tap the missing letters!",
            items: [
              { word: "have-breakfast", gaps: [7, 8], decoys: "i" },  /* have br__kfast */
              { word: "go-to-school", gaps: [7, 8], decoys: "k" },    /* go to s__ool */
              { word: "have-lunch", gaps: [8, 9], decoys: "s" },      /* have lun__ */
              { word: "have-dinner", gaps: [7, 8], decoys: "m" },     /* have di__er */
              { word: "have-a-bath", gaps: [9, 10], decoys: "f" },    /* have a ba__ */
              { word: "night", gaps: [2, 3], decoys: "e" },           /* ni__t */
              { word: "morning", gaps: [1, 2], decoys: "a" },         /* m__ning */
              { word: "afternoon", gaps: [6, 7], decoys: "u" }        /* aftern__n */
            ] },

          { type: "recap", id: "v-recap", title: "Your day words", heading: "Day words", words: DAY.concat(TIMES),
            scores: [["v-p1", "📖 Photo notes"], ["v-p2", "✏️ Fridge notes"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "I get up, he gets up", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: M1("get-up-morning"), strip: "I <b>get</b> up.", line: { text: "I get up in the morning.", who: "kim" } },
              { scene: "hugo-get-up-morning", strip: "He <b class='m'>gets</b> up.", line: { text: "And Hugo? He gets up in the morning." } },
              { scene: M1("have-breakfast-morning"), strip: "I <b>have</b> breakfast.", line: { text: "I have breakfast in the morning.", who: "kim" } },
              { scene: M1("have-breakfast-morning"), strip: "She <b class='m'>has</b> breakfast.", line: { text: "And Kim? She has breakfast in the morning." } },
              { scene: M1("go-to-bed-night"), strip: "I <b>go</b> to bed.", line: { text: "I go to bed at night.", who: "kim" } },
              { scene: "hugo-go-to-bed-night", strip: "He <b class='m'>goes</b> to bed.", line: { text: "And Hugo? He goes to bed at night." } },
              { scene: "hugo-get-up-morning", strip: "<s>He get up.</s><br>He <b class='m'>gets</b> up.", line: { text: "Be careful! He gets up, with S!" } },
              { scene: YARD, dim: true, actors: [{ img: "hugo-present", x: 24, y: 10, w: 19 }, { img: "kim-present", x: 57, y: 10, w: 19 }], strip: "He / She → <b class='m'>gets</b> · <b class='m'>has</b> · <b class='m'>goes</b>", line: { text: "He or she: gets, has, goes! Now tap and read!" } }
            ] },

          /* the sentence with I first, then he / she */
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "gets", img: "hugo-get-up-morning",          full: "I get up.",         short: "He gets up.",         rest: "" },
              { chunk: "has",  img: M1("have-breakfast-morning"),   full: "I have breakfast.", short: "She has breakfast.",  rest: "" },
              { chunk: "goes", img: "hugo-go-to-school-morning",    full: "I go to school.",   short: "He goes to school.",  rest: "" }
            ] },

          /* P1 · Reading — two pictures, two sentences on each page: the verb form and the meaning */
          { type: "gaptext", id: "g-p1", skill: "R", title: "Hugo's diary", heading: "Hugo's day", wordsOnly: true, showPic: true,
            intro: "Look at the two pictures. Read about Hugo. Tap the word that fits the gap!",
            pages: [
              { img: "diary-1", text: "Hugo {gets|get,goes} up in the morning. He {has|have,goes} breakfast.", line: "Hugo gets up in the morning. He has breakfast." },
              { img: "diary-2", text: "He {goes|go,has} home in the afternoon. He has a bath in the {evening|morning,night}.", line: "He goes home in the afternoon. He has a bath in the evening." },
              { img: "diary-3", text: "He {has|have,goes} dinner in the evening. He goes to {bed|school,home} at night.", line: "He has dinner in the evening. He goes to bed at night." }
            ] },

          /* P2 · Writing — decoys: the verb without s, he / she */
          { type: "build", id: "g-p2", skill: "W", title: "Write about them",
            intro: "Look at the picture. Is it Kim or Hugo? Build the sentence!",
            items: [
              { img: "hugo-get-up-morning", tiles: ["He", "gets up", "in the morning."], decoys: ["get up", "She"], whyWrong: { She: HE, "get up": S.get } },
              { img: M1("have-breakfast-morning"), tiles: ["She", "has", "breakfast", "in the morning."], decoys: ["have", "He"], whyWrong: { He: SHE, have: S.have } },
              { img: M1("go-to-school-morning"), tiles: ["She", "goes", "to school", "in the morning."], decoys: ["go", "He"], whyWrong: { He: SHE, go: S.go } },
              { img: "hugo-go-home-afternoon", tiles: ["He", "goes", "home", "in the afternoon."], decoys: ["go", "She"], whyWrong: { She: HE, go: S.go } },
              { img: "hugo-have-dinner-evening", tiles: ["He", "has", "dinner", "in the evening."], decoys: ["have", "She"], whyWrong: { She: HE, have: S.have } },
              { img: M1("go-to-bed-night"), tiles: ["She", "goes", "to bed", "at night."], decoys: ["go", "He"], whyWrong: { He: SHE, go: S.go } }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Hugo's diary"], ["g-p2", "✏️ Write about them"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "hugo-get-up-morning",        q: "What does Hugo do in the morning?", a: "He gets up.",        chunk: "He gets" },
              { img: M1("have-breakfast-morning"), q: "What does Kim do in the morning?",  a: "She has breakfast.", chunk: "She has" },
              { img: "hugo-have-dinner-evening",   q: "What does Hugo do in the evening?", a: "He has dinner.",     chunk: "He has" },
              { img: M1("go-to-bed-night"),        q: "What does Kim do at night?",        a: "She goes to bed.",   chunk: "She goes" }
            ] },

          /* P1 · Reading — right · he / she · no s. The class homework asks other questions */
          { type: "choose", id: "f-p1", skill: "R", title: "Kim or Hugo?", layout: "stack",
            intro: "Look at the picture. Read the question. Tap the right answer!",
            items: [
              ask("hugo-have-breakfast-morning", "What does Hugo do in the morning?", "He has breakfast.", "She has breakfast.", "He have breakfast."),
              ask(M1("go-to-school-morning"), "What does Kim do in the morning?", "She goes to school.", "He goes to school.", "She go to school."),
              ask("hugo-go-home-afternoon", "What does Hugo do in the afternoon?", "He goes home.", "She goes home.", "He go home."),
              ask(M1("have-a-bath-evening"), "What does Kim do in the evening?", "She has a bath.", "He has a bath.", "She have a bath."),
              ask("hugo-go-to-school-morning", "What does Hugo do in the morning?", "He goes to school.", "She goes to school.", "He go to school."),
              ask(M1("have-dinner-evening"), "What does Kim do in the evening?", "She has dinner.", "He has dinner.", "She have dinner.")
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Kim or Hugo?"]] }
        ]
      }
    ]
  };
})();
