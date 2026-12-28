/* EXPLORE Homework — Lesson pack
 * Unit J · Lesson 2 — Backstage (Reading & Writing) · map: explore-unit-j/MAP-UNIT-J.md (Huy approved 27/12/2026)
 * Skills R, W only: the word / sentence is read aloud only after the answer.
 * Pictures: assets/j2/img, cut from the class pictures of J2 (explore-unit-j/scripts/j2_j5_images.py) + J1's acts (@j1). No generated pictures.
 * Rules: can / can't + the plain verb (no "cannot"); the apostrophe of can't is red in the strips; what each child can do is fixed (J1).
 * Let's Talk: no new language → J1's questions, now to read. "Yes, you can." and "Yes, he is." are the STS errors.
 */
(function () {
  /* spell = the tricky letters */
  const W = {
    walk:  { label: "walk",  spell: "w[al]k",  img: "@j1/img/act-walk" },
    run:   { label: "run",   spell: "r[u]n",   img: "@j1/img/act-run" },
    jump:  { label: "jump",  spell: "ju[mp]",  img: "@j1/img/act-jump" },
    swim:  { label: "swim",  spell: "[sw]im",  img: "@j1/img/act-swim" },
    fly:   { label: "fly",   spell: "fl[y]",   img: "@j1/img/act-fly" },
    sing:  { label: "sing",  spell: "si[ng]",  img: "@j1/img/act-sing" },
    dance: { label: "dance", spell: "dan[ce]", img: "@j1/img/act-dance" },
    wave:  { label: "wave",  spell: "w[a]v[e]", img: "@j1/img/act-wave" },
    draw:  { label: "draw",  spell: "dr[aw]",  img: "@j1/img/act-draw" },
    paint: { label: "paint", spell: "p[ai]nt", img: "@j1/img/act-paint" }
  };
  const ACTS = Object.keys(W);
  /* words for the gaps only (never a picture, never spoken alone) */
  const G = (label) => ({ label, phrase: true });
  Object.assign(W, { can: G("can"), cant: G("can't"), is: G("is"), sings: G("sings"), singing: G("singing"), walks: G("walks"), walking: G("walking") });
  /* look-alike words: the same first letters or the same letter pair */
  const NEAR = { swim: ["sing", "run"], sing: ["swim", "fly"], walk: ["wave", "draw"], wave: ["walk", "run"], draw: ["dance", "walk"], dance: ["draw", "paint"], paint: ["jump", "draw"], fly: ["wave", "jump"] };

  const label = (w) => ({ prompt: { img: W[w].img, say: { word: w } }, opts: [w, ...NEAR[w]].map((x) => ({ text: W[x].label })), answer: 0, tray: W[w].img });
  const qa = (img, q, a, b, c) => ({ prompt: { img, text: q, say: [q, a] }, opts: [{ text: a }, { text: b }, { text: c }], answer: 0 });
  const ROOM = "scene-room", one = (w) => [{ img: W[w].img, x: 38, y: 18, w: 26 }];
  const sign = (w, strip, text) => ({ scene: ROOM, dim: true, actors: one(w), strip, line: { text } });
  const J1 = (n) => "@j1/img/" + n;
  const CANT = "can<b class='m'>'</b>t";

  window.LESSON = {
    id: "J2",
    unit: "Unit J · Actions & hobbies",
    title: "Backstage",
    subtitle: "Lesson 2 · What can you do? (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/j2/img/",
    aud: "assets/j2/audio/",
    finishLine: "Hooray! You finished all the signs!",
    wordCards: "below",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: "@j1/img/act-draw", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "s3c-6-paint",      awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "@j1/img/say-boy-run", awning: "#4aa3a2" }
    ],
    focus: {
      "@j1/img/scene-show": { x: 18, y: 34, w: 64, h: 50 },
      "@j1/img/show-1": { x: 20, y: 24, w: 56, h: 58 }, "@j1/img/show-2": { x: 20, y: 40, w: 60, h: 42 },
      "@j1/img/show-3": { x: 24, y: 32, w: 54, h: 50 }, "@j1/img/show-4": { x: 26, y: 32, w: 50, h: 50 },
      "s3d-4-tom-swim": { x: 26, y: 18, w: 48, h: 74 }, "s3-fish-out-walk": { x: 28, y: 30, w: 48, h: 58 },
      "@j1/img/f-tom-dance": { x: 34, y: 18, w: 32, h: 62 }, "@j1/img/f-fish": { x: 34, y: 34, w: 38, h: 50 }
    },
    mapDeco: [{ img: "@j1/img/act-swim", x: 72, y: 6, r: 8 }, { img: "@j1/img/act-paint", x: 6, y: 46, r: -8 }, { img: "@j1/img/act-wave", x: 80, y: 80, r: 6 }],
    words: W,
    confusable: { walk: "wave", wave: "walk", draw: "dance", dance: "draw", swim: "sing", sing: "swim", paint: "draw", fly: "wave", run: "jump", jump: "run" },
    /* the four curtains of J1, now with words to read */
    street: {
      scene: J1("scene-show"),
      name: "The Talent Show",
      carts: [
        { id: "c1", name: "Curtain 1", scene: J1("show-1"), foods: ["fly", "sing", "wave"], hot: { x: 22.5, y: 39, w: 13, h: 42 } },
        { id: "c2", name: "Curtain 2", scene: J1("show-2"), foods: ["walk", "run", "jump"], hot: { x: 36.5, y: 39, w: 13, h: 42 } },
        { id: "c3", name: "Curtain 3", scene: J1("show-3"), foods: ["swim", "dance"],       hot: { x: 50.5, y: 39, w: 13, h: 42 } },
        { id: "c4", name: "Curtain 4", scene: J1("show-4"), foods: ["draw", "paint"],       hot: { x: 64.5, y: 39, w: 13, h: 42 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "The backstage signs", skipLabel: "Go to the curtains ▶",
            cues: [
              { scene: ROOM, line: { text: "Welcome backstage! Every act needs a sign. Let's read!" } },
              sign("walk", "w<b>al</b>k", "Walk. A and L. We don't say the L!"),
              sign("draw", "dr<b>aw</b>", "Draw. A and W at the end."),
              sign("paint", "p<b>ai</b>nt", "Paint. A and I."),
              sign("wave", "w<b>a</b>v<b>e</b>", "Wave. A… and E at the end."),
              sign("dance", "dan<b>ce</b>", "Dance. C and E at the end."),
              sign("swim", "<b>sw</b>im", "Swim. S and W."),
              sign("sing", "si<b>ng</b>", "Sing. N and G at the end."),
              sign("fly", "fl<b>y</b>", "Fly. Y at the end."),
              { scene: ROOM, dim: true, actors: [{ img: W.run.img, x: 20, y: 24, w: 26 }, { img: W.jump.img, x: 54, y: 24, w: 26 }], strip: "r<b>u</b>n · j<b>u</b>mp", line: { text: "Run, jump. U in the middle!" } },
              { scene: J1("scene-show"), line: { text: "Now it's your turn. Tap a curtain and read!" } }
            ] },
          { type: "explore", id: "v-explore", title: "Read the signs", instruction: "Tap a curtain. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — the wrong words look like the right one (swim / sing, walk / wave, draw / dance) */
          { type: "choose", id: "v-p1", skill: "R", title: "Label the poster",
            intro: "Look at the act. Read the words. Tap the right word!",
            items: ["swim", "sing", "walk", "wave", "draw", "dance", "paint", "fly"].map(label) },

          /* P2 · Writing — the tricky letters */
          { type: "spell", id: "v-p2", skill: "W", title: "Backstage signs",
            intro: "Look at the act. Tap the missing letters!",
            items: [
              { word: "walk", gaps: [1, 2], decoys: "o" },    /* w__k */
              { word: "draw", gaps: [2, 3], decoys: "o" },    /* dr__ */
              { word: "paint", gaps: [1, 2], decoys: "e" },   /* p__nt */
              { word: "wave", gaps: [1, 3], decoys: "i" },    /* w_v_ */
              { word: "dance", gaps: [3, 4], decoys: "s" },   /* dan__ */
              { word: "swim", gaps: [0, 1], decoys: "v" },    /* __im */
              { word: "sing", gaps: [2, 3], decoys: "m" },    /* si__ */
              { word: "fly", gaps: [2], decoys: "i" }         /* fl_ */
            ] },
          { type: "recap", id: "v-recap", title: "Your action words", heading: "Talent Show words", words: ACTS,
            scores: [["v-p1", "📖 Label the poster"], ["v-p2", "✏️ Backstage signs"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Read: can or can't", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: J1("f-tom-dance"), strip: "He <b>can</b> dance.", line: { text: "Read with me. He can dance." } },
              { scene: "s3d-4-tom-swim", strip: "He " + CANT + " swim.", line: { text: "He can't swim." } },
              { scene: "s3d-4-tom-swim", strip: "can → " + CANT, line: { text: "Can. Can't. Don't forget the little mark!" } },
              { scene: J1("f-fish"), strip: "It <b>can</b> swim.", line: { text: "It can swim." } },
              { scene: "s3-fish-out-walk", strip: "It " + CANT + " walk.", line: { text: "It can't walk." } },
              { scene: J1("f-tom-dance"), strip: "<s>He can dances.</s> → He can <b>dance</b>.", line: { text: "After can, no S! He can dance." } },
              { scene: J1("scene-show"), strip: "He / She / It / They + <b>can</b> / " + CANT + " + dance", line: { text: "Can or can't, then the action. Now tap and read!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "He can", img: "s3c-6-paint", full: "He can paint.", short: "He can paint.", rest: "paint." },
              { chunk: "She can't", img: "ex9-q3", full: "She can't swim.", short: "She can't swim.", rest: "swim." },
              { chunk: "They can", img: "s3c-4-dance", full: "They can dance.", short: "They can dance.", rest: "dance." }
            ] },

          /* P1 · Reading — two pictures, two short sentences on each note */
          { type: "gaptext", id: "g-p1", skill: "R", title: "Judge's notes", heading: "Judge's notes", wordsOnly: true, showPic: true,
            intro: "Look at the two pictures. Read the judge's notes. Tap the word that fits the gap!",
            pages: [
              { img: "note-tom", text: "This is Tom. He {can|cant,is} dance. He {cant|can,is} swim.", line: "This is Tom. He can dance. He can't swim." },
              { img: "note-girl", text: "Look at this girl. She can {sing|sings,singing}. She {cant|can,is} swim.", line: "Look at this girl. She can sing. She can't swim." },
              { img: "note-fish", text: "Look at the fish. It {can|cant,is} swim. It can't {walk|walks,walking}.", line: "Look at the fish. It can swim. It can't walk." }
            ] },

          /* P2 · Writing — decoys: -s, -ing, is / are, the other of can / can't */
          { type: "build", id: "g-p2", skill: "W", title: "Write the note",
            intro: "Look at the picture. Can or can't? Build the sentence!",
            items: [
              { img: "hw1-vd", tiles: ["She", "can", "paint."], decoys: ["paints.", "is"], whyWrong: { "paints.": "After can, no S!", "is": "Say what she can do!" } },
              { img: J1("say-girl-draw"), tiles: ["She", "can't", "draw."], decoys: ["can", "drawing."], whyWrong: { "can": "Look at her face. Can or can't?", "drawing.": "Can't… draw. No I-N-G!" } },
              { img: "s3c-4-dance", tiles: ["They", "can", "dance."], decoys: ["dancing.", "are"], whyWrong: { "dancing.": "Can… dance. No I-N-G!", "are": "Say what they can do!" } },
              { img: "s3c-5-swim", tiles: ["They", "can't", "swim."], decoys: ["can", "swims."], whyWrong: { "can": "Look at their faces. Can or can't?", "swims.": "After can't, no S!" } },
              { img: "hw1-2", tiles: ["It", "can", "draw."], decoys: ["draws.", "is"], whyWrong: { "draws.": "After can, no S!", "is": "Say what it can do!" } },
              { img: "hw1-3", tiles: ["They", "can't", "sing."], decoys: ["can", "singing."], whyWrong: { "can": "Oh no, my ears! Can or can't?", "singing.": "Can't… sing. No I-N-G!" } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Judge's notes"], ["g-p2", "✏️ Write the note"]] }
        ]
      },

      /* ============================ LET'S TALK (J1's questions, now to read) ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: J1("say-boy-run"), q: "Can he run?", a: "Yes, he can.", chunk: "Yes, he can." },
              { img: J1("g-anna-dance"), q: "Can she dance?", a: "No, she can't.", chunk: "No, she can't." },
              { img: "s3-fish-out-walk", q: "Can it walk?", a: "No, it can't.", chunk: "No, it can't." },
              { img: J1("act-paint"), q: "Can you paint?", a: "Yes, I can.", chunk: "Yes, I can." }
            ] },
          { type: "choose", id: "f-p1", skill: "R", title: "Answer the judge", layout: "stack",
            intro: "Look at the picture. Read the judge's question. Tap the right answer!",
            items: [
              qa("ex9-q3", "Can she swim?", "No, she can't.", "Yes, she can.", "No, she isn't."),
              qa("s3c-6-paint", "Can he paint?", "Yes, he can.", "Yes, he is.", "No, he can't."),
              qa("hw3-1", "Can he swim?", "No, he can't.", "No, he isn't.", "Yes, he can."),
              qa(J1("say-dog-dance"), "Can it dance?", "Yes, it can.", "Yes, it is.", "No, it can't."),
              qa(J1("act-jump"), "Can you jump?", "Yes, I can.", "Yes, you can.", "Yes, I am."),
              qa(J1("f-nick-sing"), "Can you sing?", "No, I can't.", "No, you can't.", "No, I'm not.")
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Answer the judge"]] }
        ]
      }
    ]
  };
})();
