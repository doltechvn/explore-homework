/* EXPLORE Homework — Lesson pack
 * Unit O · Lesson 1 — Big Animals at the Zoo (Listening & Speaking) · map: explore-unit-o/MAP-UNIT-O.md (Huy approved 31/12/2026)
 * Pictures: assets/o1/img, put together from the class pictures of O1 (explore-unit-o/scripts/o1_images.py). No generated pictures.
 *   <animal> = cut-out · <animal>-<n> = n animals in their place · card-<animal>-<n> = the same, drawn in the middle (cards) · room-<animal> = Explore · qa-<animal>-peek / -out = the class question scenes
 * Rules: one → It's a … · more → They're …s · "an" only with elephant · no colours, no big / small, no has got (O2, O3) ·
 *   each wrong picture changes one thing (how many, or the animal).
 * Speaking: s-<animal> / p-<animal> check a / an and the plural -s with sayRx, no engine change (as B3).
 */
(function () {
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const NAME = (a) => a.replace("-", " "), ART = (a) => (a === "elephant" ? "an" : "a");
  const one = (a) => `It's ${ART(a)} ${NAME(a)}.`, more = (a) => `They're ${NAME(a)}s.`;
  /* what speech recognition may write (no s) */
  const RX = { lion: "(?:lion|line)", tiger: "tiger", zebra: "zebra", giraffe: "(?:giraffe|giraff|draft)", elephant: "elephant", hippo: "hippo", crocodile: "crocodile", bear: "(?<!polar )(?:bear|bare)", "polar-bear": "(?:polar|poler) ?(?:bear|bare)" };
  const ANIMALS = Object.keys(RX);

  const words = {
    lion:         { label: "lion",       img: "lion",       say: [" lion"] },
    tiger:        { label: "tiger",      img: "tiger",      say: [" tiger"] },
    zebra:        { label: "zebra",      img: "zebra",      say: [" zebra"] },
    giraffe:      { label: "giraffe",    img: "giraffe",    say: [" giraffe", " giraff"] },
    elephant:     { label: "elephant",   img: "elephant",   say: [" elephant"] },
    hippo:        { label: "hippo",      img: "hippo",      say: [" hippo"] },
    crocodile:    { label: "crocodile",  img: "crocodile",  say: [" crocodile"] },
    bear:         { label: "bear",       img: "bear",       say: [" bear"], reject: [" polar"] },
    "polar-bear": { label: "polar bear", img: "polar-bear", say: [" polar bear", " poler bear", " polar bare"] }
  };
  ANIMALS.forEach((a) => {
    const near = [`\\b${RX[a]}s?\\b`];
    words["s-" + a] = { label: `${ART(a)} ${NAME(a)}`, img: a, be: true, phrase: true, say: [" " + NAME(a)], sayRx: [`\\b${ART(a)} ${RX[a]}\\b(?!'s)`], nearRx: near };
    words["p-" + a] = { label: `${NAME(a)}s`, img: a, be: true, phrase: true, say: [" " + NAME(a)], sayRx: [`(?<!\\ban? )\\b${RX[a]}s\\b`], nearRx: near };
  });

  /* spoken answer: the picture <animal>-<n>, the question, the full sentence */
  const say = (a, n, q) => ({ s: n > 1 ? "they" : "it", img: `${a}-${n}`, q, foods: [(n > 1 ? "p-" : "s-") + a], model: n > 1 ? more(a) : one(a),
    beLine: n > 1 ? "More than one! Say: they're… And don't forget the S!" : a === "elephant" ? "Almost! Say: it's an elephant!" : "Full sentence, please! It's a…" });
  const ask = (a, n) => say(a, n, n > 1 ? "What are they?" : "What is it?");
  /* Funny Nick: does his answer match the picture? (said = what he says; another animal → ✗) */
  const nick = (a, n, said) => { const S = n > 1 ? more : one, ok = !said;
    return { prompt: { img: `${a}-${n}`, say: [{ text: n > 1 ? "What are they?" : "What is it?", who: "kim" }, { text: S(said || a) }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : S(a), tray: `${a}-${n}` }; };
  const meet = (a, text) => ({ scene: a + "-1", strip: `<b>${NAME(a)}</b>`, line: { text } });

  /* the map: feet x, y and width of each animal on the class map (1180 × 1072); the picture has 150 px of sky on top (upright phones: the word bar sits there) */
  const SPOT = { lion: [300, 880, 200, 136], tiger: [750, 845, 205, 128], zebra: [146, 606, 148, 136], giraffe: [455, 600, 132, 158], elephant: [775, 445, 190, 165], hippo: [537, 343, 168, 115], crocodile: [812, 163, 215, 80], bear: [575, 160, 138, 96], "polar-bear": [185, 218, 148, 103] };
  const cart = (a) => { const [x, y, w, t] = SPOT[a], p = 10, L = Math.max(4, x - w / 2 - p), T = 150 + Math.max(4, y - t - p), H = 1222, r = (v, of) => +((v / of) * 100).toFixed(1);
    return { id: a, name: NAME(a), scene: "room-" + a, foods: [a], hot: { x: r(L, 1180), y: r(T, H), w: r(x + w / 2 + p - L, 1180), /* a little taller than the animal: the name sits at its feet, not on its body */ h: r((150 + y + p - T) * 1.42, H) } }; };

  window.LESSON = {
    id: "O1",
    unit: "Unit O · My Zoo",
    title: "Big Animals at the Zoo",
    subtitle: "Lesson 1 · What is it? What are they?",
    skills: ["L", "S"],
    img: "assets/o1/img/",
    aud: "assets/o1/audio/",
    finishLine: "Hooray! What a great day at the zoo!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "lion-1",     awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "tiger-2",    awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "elephant-1", awning: "#4aa3a2" }
    ],
    focus: { "zoo-map": { x: 1, y: 12.5, w: 98, h: 86 } },
    mapDeco: [
      { img: "giraffe", x: 74, y: 5, r: 3 },
      { img: "hippo", x: 5, y: 46, r: -3 },
      { img: "zebra", x: 80, y: 80, r: 3 }
    ],

    words,
    /* map rule 10 */
    confusable: { lion: "tiger", tiger: "lion", bear: "polar-bear", "polar-bear": "bear", hippo: "elephant", elephant: "hippo", zebra: "giraffe", giraffe: "zebra", crocodile: "hippo" },

    /* Mental model: the zoo map, big animals */
    street: { scene: "zoo-map", name: "The zoo", carts: ANIMALS.map(cart) },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Let's go to the zoo", skipLabel: "Go to the zoo ▶",
            cues: [
              { scene: "gate", line: { text: "Look! Grace and Nick are at the zoo. Let's go with them!", who: "kim" } },
              { scene: "lion-shadow", line: { text: "Ssh! What is it?" } },
              meet("lion", "Roar! A lion!"),
              meet("tiger", "Grrr! A tiger!"),
              meet("zebra", "Is it a horse? No! A zebra!"),
              meet("giraffe", "Look up! A giraffe!"),
              meet("elephant", "Look at the ears! An elephant!"),
              meet("hippo", "Look at the mouth! A hippo!"),
              meet("crocodile", "Snap, snap! A crocodile!"),
              meet("bear", "Hello, bear! A bear!"),
              { scene: "polar-bear-shadow", line: { text: "Is it a bear? Look at the snow!" } },
              meet("polar-bear", "A polar bear!"),
              { scene: "zoo-map", line: { text: "Now it's your turn. Tap an animal!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Look around the zoo", instruction: "Tap an animal. Then tap the card and listen.", readyWhen: "always" },

          /* P1 · Listening — the confusable animal is always there */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Pop the zoo", instruction: "Listen. Pop the right one!",
            intro: "Let's play! Listen. Then pop the right animal!",
            targets: ["lion", "elephant", "polar-bear", "zebra", "tiger", "hippo", "giraffe", "bear", "crocodile"], options: 3, pool: ANIMALS },

          /* P2 · Speaking */
          { type: "say", id: "v-p2", skill: "S", title: "Nick's photos", instruction: "Look at the photo. Say it!",
            intro: "Now it's your turn to talk! Look at Nick's photos and say the animal!",
            ask: "What's this? Say it!", doneLine: "Well done! You said the zoo animals!",
            items: ["tiger", "zebra", "giraffe", "elephant", "hippo", "crocodile", "polar-bear"] },

          { type: "recap", id: "v-recap", title: "Your zoo words", heading: "Big animals", words: ANIMALS }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "One or more?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "tiger-1", strip: "<b>It's a</b> tiger.", line: { text: "One tiger. It's a tiger." } },
              { scene: "tiger-2", strip: "<b>They're</b> tiger<b>s</b>.", line: { text: "Two tigers. They're tigers." } },
              { scene: "polar-bear-1", strip: "<b>It's a</b> polar bear.", line: { text: "One polar bear. It's a polar bear." } },
              { scene: "polar-bear-3", strip: "<b>They're</b> polar bear<b>s</b>.", line: { text: "Three polar bears. They're polar bears." } },
              { scene: "elephant-1", strip: "It's <b>an</b> elephant.", line: { text: "Be careful! It's an elephant. An elephant!" } },
              { scene: "elephant-2", strip: "1 → <b>It's a / an</b> …<br>2, 3, 4 → <b>They're</b> …<b>s</b>", line: { text: "One: it's. More: they're, and an S! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "It's a",   img: "card-crocodile-1", full: "It's a crocodile.",  short: "It's a crocodile.",  rest: "" },
              { chunk: "They're",  img: "card-crocodile-3", full: "They're crocodiles.", short: "They're crocodiles.", rest: "" },
              { chunk: "It's an",  img: "card-elephant-1",  full: "It's an elephant.",  short: "It's an elephant.",  rest: "" },
              { chunk: "They're",  img: "card-elephant-2",  full: "They're elephants.", short: "They're elephants.", rest: "" }
            ] },

          /* P1 · Listening — right · another number · another animal */
          { type: "pick", id: "g-p1", skill: "L", title: "One or more?",
            intro: "Listen. Which animal? One or more? Tap the right picture!",
            items: [
              { say: "It's a lion.", opts: ["lion-1", "lion-3", "tiger-1"], answer: 0 },
              { say: "They're zebras.", opts: ["zebra-3", "zebra-1", "giraffe-3"], answer: 0 },
              { say: "It's a giraffe.", opts: ["giraffe-1", "giraffe-3", "zebra-1"], answer: 0 },
              { say: "They're tigers.", opts: ["tiger-3", "tiger-1", "lion-3"], answer: 0 },
              { say: "It's a polar bear.", opts: ["polar-bear-1", "polar-bear-3", "bear-1"], answer: 0 },
              { say: "They're hippos.", opts: ["hippo-2", "hippo-1", "elephant-2"], answer: 0 }
            ] },

          /* P2 · Speaking — the full sentence */
          { type: "answer", id: "g-p2", skill: "S", title: "Zoo camera",
            intro: "Click! Look at the photo. One or more? Say the full sentence, like this: It's a lion! They're lions!",
            doneLine: "Well done! What great photos!", foodLine: "Look at the picture again. Try again!",
            items: [["giraffe", 1], ["tiger", 1], ["polar-bear", 1], ["hippo", 3], ["tiger", 2], ["giraffe", 3]].map(([a, n]) => say(a, n, "Look at the photo! Tell me!")) },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 One or more?"], ["g-p2", "📷 Zoo camera"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "What is it?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "gate", line: { text: "Nick has some questions for Grace. Listen!" } },
              { scene: "qa-elephant-peek", strip: "<span class='q'><b>What is it?</b></span>", line: { text: "What is it?" } },
              { scene: "qa-elephant-out", strip: "<span class='q'><b>What is it?</b></span><br><b>It's an</b> elephant.", line: { text: "It's an elephant.", who: "kim" } },
              { scene: "qa-giraffe-peek", strip: "<span class='q'><b>What are they?</b></span>", line: { text: "What are they?" } },
              { scene: "qa-giraffe-out", strip: "<span class='q'><b>What are they?</b></span><br><b>They're</b> giraffe<b>s</b>.", line: { text: "They're giraffes.", who: "kim" } },
              { scene: "qa-hippo-peek", strip: "<span class='q'><b>What is it?</b></span>", line: { text: "What is it?" } },
              { scene: "qa-hippo-out", strip: "<span class='q'><b>What is it?</b></span><br><b>It's a</b> hippo.", line: { text: "It's a hippo.", who: "kim" } },
              { scene: "gate", strip: "<span class='q'>What <b>is it</b>?</span> <b>It's</b> …<br><span class='q'>What <b>are they</b>?</span> <b>They're</b> …", line: { text: "What is it? It's… What are they? They're… Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "card-zebra-1",      q: "What is it?",    a: "It's a zebra.",        chunk: "It's a" },
              { img: "card-polar-bear-3", q: "What are they?", a: "They're polar bears.", chunk: "They're" },
              { img: "card-tiger-1",      q: "What is it?",    a: "It's a tiger.",        chunk: "It's a" },
              { img: "card-lion-3",       q: "What are they?", a: "They're lions.",       chunk: "They're" }
            ] },

          /* P1 · Listening — by ear, no text to read. A wrong answer changes the animal only */
          { type: "choose", id: "f-p1", skill: "L", title: "Funny Nick", layout: "mark",
            intro: "Nick is very funny today! Look at the picture. Listen to my question and Nick's answer. Is he right? Tap tick. Is he silly? Tap cross!",
            items: [nick("lion", 3, "tiger"), nick("tiger", 1), nick("bear", 1, "polar-bear"), nick("crocodile", 3), nick("elephant", 1, "hippo"), nick("giraffe", 3)] },

          /* P2 · Speaking — the gate opens, answer Kim's question */
          { type: "answer", id: "f-p2", skill: "S", title: "Open the gate", style: "garage",
            intro: "Tap the gate and look! Then listen to my question and answer: It's… or They're…!",
            doneLine: "Well done! You can talk about the zoo!", foodLine: "Look at the picture again. Try again!", doorLine: "Tap the gate!",
            items: [ask("bear", 1), ask("hippo", 1), ask("elephant", 1), ask("polar-bear", 2), ask("bear", 3), ask("lion", 4)] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Funny Nick"], ["f-p2", "🚪 Open the gate"]] }
        ]
      }
    ]
  };
})();
