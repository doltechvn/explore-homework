/* EXPLORE Homework — Lesson pack
 * Unit J · Lesson 1 — What Can You Do? (Listening & Speaking) · map: explore-unit-j/MAP-UNIT-J.md (Huy approved 27/12/2026)
 * Pictures: assets/j1/img, cut from the class pictures of J1 / J2 (explore-unit-j/scripts/j1_images.py). No generated pictures.
 * Rules: can / can't + the plain verb (no "cannot", no -ing) · only J1 language · fly = the bird · a can't picture = trying and failing ·
 *   what each child can do is fixed (Tom ✓ jump, wave, dance ✗ fly, swim · Anna ✓ sing, swim ✗ fly, dance · Nick ✓ draw ✗ sing, dance · May ✓ paint ✗ draw).
 * Pictures of the class homework are used again with new sentences.
 * Speaking: answer items with `can` / a "can" short answer need the engine's can / can't check (branch engine-can).
 */
(function () {
  const PR = { he: "He", she: "She", it: "It", they: "They", i: "I" };
  const LOOK = { he: "Look at him!", she: "Look at her!", it: "Look at it!", they: "Look at them!" };
  const YES = (s) => `Yes, ${s === "i" ? "I" : s} can.`, NO = (s) => `No, ${s === "i" ? "I" : s} can't.`;
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  /* question + answer: do they match the picture? (fix = the right answer) */
  const match = (img, q, a, ok, fix) => ({ prompt: { img, say: [q, { text: a, who: "kim" }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix, tray: img });
  /* Judge's table: the full sentence with can / can't */
  const judge = (img, s, can, w) => ({ s, img, can, foods: [w], q: LOOK[s], model: `${PR[s]} ${can ? "can" : "can't"} ${w}.` });
  /* Road to the stage: the short answer */
  const road = (img, s, q, yes) => ({ s, img, q, short: yes ? YES(s) : NO(s) });
  const you = (img, q) => ({ s: "i", img, q, short: YES("i"), any: true, model: "Yes, I can. Or: No, I can't.",
    shortLine: "Say: Yes, I can! Or: No, I can't!", ynLine: "Yes or no? Can you do it?" });

  window.LESSON = {
    id: "J1",
    unit: "Unit J · Actions & hobbies",
    title: "The Talent Show",
    subtitle: "Lesson 1 · What can you do?",
    skills: ["L", "S"],
    img: "assets/j1/img/",
    aud: "assets/j1/audio/",
    finishLine: "Hooray! You finished the Talent Show!",
    wordCards: "below",   /* the acts are already on the stage → the word cards sit under the picture */

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "act-sing",   awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "g-tom-jump", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "f-tom-dance", awning: "#4aa3a2" }
    ],
    focus: {
      "scene-show": { x: 18, y: 34, w: 64, h: 50 },
      "show-1": { x: 20, y: 24, w: 56, h: 58 }, "show-2": { x: 20, y: 40, w: 60, h: 42 },
      "show-3": { x: 24, y: 32, w: 54, h: 50 }, "show-4": { x: 26, y: 32, w: 50, h: 50 },
      "g-tom-jump": { x: 34, y: 20, w: 32, h: 62 }, "g-tom-fly": { x: 28, y: 20, w: 44, h: 68 },
      "g-anna-sing": { x: 34, y: 28, w: 34, h: 54 }, "g-anna-dance": { x: 34, y: 28, w: 34, h: 54 },
      "f-tom-dance": { x: 34, y: 18, w: 32, h: 62 }, "f-fish": { x: 34, y: 34, w: 38, h: 50 }, "f-nick-sing": { x: 34, y: 28, w: 34, h: 52 }
    },
    mapDeco: [
      { img: "act-fly", x: 72, y: 6, r: 8 },
      { img: "act-jump", x: 6, y: 46, r: -8 },
      { img: "act-dance", x: 80, y: 80, r: 6 }
    ],

    words: {
      fly:   { label: "fly",   img: "act-fly",   say: [" fly", "flies"] },
      sing:  { label: "sing",  img: "act-sing",  say: [" sing"] },
      wave:  { label: "wave",  img: "act-wave",  say: [" wave"] },
      walk:  { label: "walk",  img: "act-walk",  say: [" walk"] },
      run:   { label: "run",   img: "act-run",   say: [" run", " ran "] },
      jump:  { label: "jump",  img: "act-jump",  say: [" jump"] },
      swim:  { label: "swim",  img: "act-swim",  say: [" swim"] },
      dance: { label: "dance", img: "act-dance", say: [" dance"] },
      draw:  { label: "draw",  img: "act-draw",  say: [" draw"] },
      paint: { label: "paint", img: "act-paint", say: [" paint"] }
    },
    /* STS Insights: walk–run, draw–paint, swim–fly, jump–run, sing–dance */
    confusable: { walk: "run", run: "walk", draw: "paint", paint: "draw", swim: "fly", fly: "swim", jump: "run", sing: "dance", dance: "sing", wave: "dance" },

    /* Mental model: four curtains on the stage; open one and its acts come out */
    street: {
      scene: "scene-show",
      name: "The Talent Show",
      carts: [
        { id: "c1", name: "Curtain 1", scene: "show-1", foods: ["fly", "sing", "wave"],  hot: { x: 22.5, y: 39, w: 13, h: 42 } },
        { id: "c2", name: "Curtain 2", scene: "show-2", foods: ["walk", "run", "jump"],  hot: { x: 36.5, y: 39, w: 13, h: 42 } },
        { id: "c3", name: "Curtain 3", scene: "show-3", foods: ["swim", "dance"],        hot: { x: 50.5, y: 39, w: 13, h: 42 } },
        { id: "c4", name: "Curtain 4", scene: "show-4", foods: ["draw", "paint"],        hot: { x: 64.5, y: 39, w: 13, h: 42 } }
      ]
    },

    blocks: [
      {
        id: "vocab",
        name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "The Talent Show", skipLabel: "Go to the curtains ▶",
            cues: [
              { scene: "scene-closed", line: { text: "Hello! Welcome to the Talent Show!", who: "kim" } },
              { scene: "scene-show", line: { text: "Look! Four curtains. Who is on the stage?" } },

              { scene: "show-1", clear: true, line: { text: "Curtain one!" } },
              { scene: "show-1", food: "fly" },
              { scene: "show-1", food: "sing" },
              { scene: "show-1", food: "wave", wordFirst: true, line: { text: "Hello, Tom!" } },

              { scene: "show-2", clear: true, line: { text: "Curtain two!" } },
              { scene: "show-2", food: "walk", wordFirst: true, line: { text: "Slowly… walk." } },
              { scene: "show-2", food: "run", wordFirst: true, line: { text: "Fast! Run!" } },
              { scene: "show-2", food: "jump" },

              { scene: "show-3", clear: true, line: { text: "Curtain three!" } },
              { scene: "show-3", food: "swim" },
              { scene: "show-3", food: "dance" },

              { scene: "show-4", clear: true, line: { text: "Curtain four!" } },
              { scene: "show-4", food: "draw", wordFirst: true, line: { text: "With a pencil… draw." } },
              { scene: "show-4", food: "paint", wordFirst: true, line: { text: "With a brush and colours… paint." } },

              { scene: "scene-show", clear: true, line: { text: "Now it's your turn. Tap a curtain!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Open the curtains", instruction: "Tap a curtain. Then tap the acts and listen.", readyWhen: "always" },

          /* P1 · Listening — the confusable action is always there */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Pop the spotlight", instruction: "Listen. Pop the right act!",
            intro: "Let's play! Listen to the word. Then pop the right act!",
            targets: ["walk", "run", "draw", "paint", "swim", "fly", "sing", "jump"], options: 3 },

          /* P2 · Speaking — the final sounds (jump, paint, wave, walk, dance, swim) */
          { type: "say", id: "v-p2", skill: "S", title: "Name the act", instruction: "Look at the act. Say the word!",
            intro: "Now it's your turn to talk! Look at the act and say the word. Say the end of the word, too!",
            ask: "What's the word?", doneLine: "Well done! You said all the words!",
            items: ["jump", "paint", "wave", "walk", "dance", "swim"] },

          { type: "recap", id: "v-recap", title: "Your action words", heading: "Talent Show words" }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar",
        name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Can or can't?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "g-tom-jump", line: { text: "This is Tom. Look! He is on the stage." } },
              { scene: "g-tom-jump", strip: "He <b>can</b> jump.", line: { text: "He can jump." } },
              { scene: "g-tom-fly", strip: "He <b class='m'>can't</b> fly.", line: { text: "Oh no! He can't fly." } },
              { scene: "g-anna-sing", strip: "She <b>can</b> sing.", line: { text: "This is Anna. She can sing." } },
              { scene: "g-anna-dance", strip: "She <b class='m'>can't</b> dance.", line: { text: "Oops! She can't dance." } },
              { scene: "f-fish", strip: "It <b>can</b> swim.", line: { text: "Look at the fish. It can swim." } },
              { scene: "f-fish", strip: "It <b class='m'>can't</b> walk.", line: { text: "It can't walk." } },
              { scene: "scene-show", strip: "I · you · he · she · it · we · they<br><b>can</b> / <b class='m'>can't</b> + jump",
                line: { text: "He can jump. They can jump. Can never changes! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "He can",    img: "g-tom-jump",   full: "He can jump.",    short: "He can jump.",    rest: "jump." },
              { chunk: "He can't",  img: "g-tom-fly",    full: "He can't fly.",   short: "He can't fly.",   rest: "fly." },
              { chunk: "She can",   img: "g-anna-sing",  full: "She can sing.",   short: "She can sing.",   rest: "sing." },
              { chunk: "She can't", img: "g-anna-dance", full: "She can't dance.", short: "She can't dance.", rest: "dance." }
            ] },

          /* P1 · Listening — each wrong picture changes one thing: can ↔ can't, the action, or the person */
          { type: "pick", id: "g-p1", skill: "L", title: "Which act?",
            intro: "Listen. Can or can't? Tap the right picture!",
            items: [
              { say: "He can't swim.",   opts: ["pic-1c", "pic-1a", "pic-5c"], answer: 0 },
              { say: "He can paint.",    opts: ["pic-6c", "pic-6b", "pic-2b"], answer: 0 },
              { say: "It can't swim.",   opts: ["pic-3b", "pic-3c", "pic-3a"], answer: 0 },
              { say: "She can't dance.", opts: ["pic-4c", "pic-4a", "pic-5b"], answer: 0 },
              { say: "He can sing.",     opts: ["pic-5a", "pic-5c", "pic-4b"], answer: 0 },
              { say: "She can draw.",    opts: ["pic-6a", "pic-6b", "pic-2b"], answer: 0 }
            ] },

          /* P2 · Speaking — the full sentence with can / can't */
          { type: "answer", id: "g-p2", skill: "S", title: "Judge's table",
            intro: "You are the judge! Look at the picture. Can or can't? Say the full sentence!",
            doneLine: "Well done! You are a great judge!",
            items: [
              judge("say-they-paint", "they", true, "paint"),
              judge("say-tom-swim", "he", false, "swim"),
              judge("say-frog-fly", "it", false, "fly"),
              judge("say-dog-dance", "it", true, "dance"),
              judge("say-anna-fly", "she", false, "fly"),
              judge("say-they-sing", "they", true, "sing")
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Which act?"], ["g-p2", "🗣️ Judge's table"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk) ======================= */
      {
        id: "fl",
        name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Can he dance?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "f-tom-dance", line: { text: "Look! Tom is on the stage again." } },
              { scene: "f-tom-dance", strip: "<span class='q'>Can he dance?</span>", line: { text: "Can he dance?" } },
              { scene: "f-tom-dance", strip: "<span class='q'>Can he dance?</span><br><b>Yes, he can.</b>", line: { text: "Yes, he can.", who: "kim" } },
              { scene: "f-nick-sing", strip: "<span class='q'>Can he sing?</span>", line: { text: "And this is Nick. Can he sing?" } },
              { scene: "f-nick-sing", strip: "<span class='q'>Can he sing?</span><br><b class='m'>No, he can't.</b>", line: { text: "No, he can't.", who: "kim" } },
              { scene: "f-fish", strip: "<span class='q'>Can it walk?</span><br><b class='m'>No, it can't.</b>", line: { text: "Can it walk? No, it can't." } },
              { scene: "scene-open", strip: "<span class='q'>Can <b>you</b> dance?</span><br><b>Yes, I can.</b>", line: { text: "Kim, can you dance?" } },
              { scene: "scene-open", strip: "<span class='q'>Can <b>you</b> dance?</span><br><b>Yes, I can.</b>", line: { text: "Yes, I can.", who: "kim" } },
              { scene: "scene-show", strip: "<span class='q'>Can he / she / it / you …?</span><br><b>Yes, … can.</b> · <b class='m'>No, … can't.</b>",
                line: { text: "Can you? Yes, I can! Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "f-tom-dance", q: "Can he dance?", a: "Yes, he can.", chunk: "Yes, he can." },
              { img: "g-anna-dance", q: "Can she dance?", a: "No, she can't.", chunk: "No, she can't." },
              { img: "f-fish", q: "Can it swim?", a: "Yes, it can.", chunk: "Yes, it can." },
              { img: "act-sing", q: "Can you sing?", a: "Yes, I can.", chunk: "Yes, I can." }
            ] },

          /* P1 · Listening — by ear, no text to read. The wrong answers are the STS errors: "Yes, he is." · yes ↔ no · he ↔ she */
          { type: "choose", id: "f-p1", skill: "L", title: "Does it match?", layout: "mark",
            intro: "Look at the picture. Listen to the question and the answer. Do they match? Tap tick or cross!",
            items: [
              match("say-boy-run", "Can he run?", "Yes, he can.", true),
              match("say-nick-dance", "Can he dance?", "Yes, he can.", false, "No, he can't."),
              match("say-girl-swim", "Can she swim?", "Yes, she is.", false, "Yes, she can."),
              match("say-may-draw", "Can she draw?", "No, she can't.", true),
              match("act-jump", "Can it jump?", "No, it can't.", false, "Yes, it can."),
              match("pic-3c", "Can it fly?", "No, it can't.", true)
            ] },

          /* P2 · Speaking — the short answer moves Kim to the stage; "Can you …?" is about the child: yes and no are both right */
          { type: "answer", id: "f-p2", skill: "S", title: "Road to the stage", board: true, home: "🎤",
            intro: "Kim asks a question. Answer: Yes, he can. or No, she can't. Go to the stage!",
            items: [
              road("say-boy-jump", "he", "Can he jump?", true),
              road("say-anna-swim", "she", "Can she swim?", true),
              road("say-girl-draw", "she", "Can she draw?", false),
              road("act-walk", "it", "Can it fly?", false),
              you("act-swim", "Can you swim?"),
              you("act-draw", "Can you draw?")
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Does it match?"], ["f-p2", "🎤 Road to the stage"]] }
        ]
      }
    ]
  };
})();
