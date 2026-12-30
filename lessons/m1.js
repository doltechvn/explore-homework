/* EXPLORE Homework — Lesson pack
 * Unit M · Lesson 1 — My Day (Listening & Speaking) · map: explore-unit-m/MAP-UNIT-M.md (Huy approved 30/12/2026)
 * Pictures: assets/m1/img, put together from the class pictures of M1 (explore-unit-m/scripts/m1_images.py). No generated pictures.
 * Rules: whole phrases only ("have breakfast", never "breakfast") · go TO school / go home / go to bed / have A bath · only I ·
 *   in the morning / afternoon / evening, AT night · lunch never with a time · each wrong picture changes one thing (the time or the action).
 * Dinner with a time always uses the cut-out on the evening sky: the full class picture has stars in the window.
 */
(function () {
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  /* question + Kim's answer: do they match the picture? (fix = the right answer) */
  const match = (img, q, a, ok, fix) => ({ prompt: { img, say: [q, { text: a, who: "kim" }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix, tray: img });
  const when = (t) => (t === "night" ? "at night" : `in the ${t}`);
  /* You are Kim!: "I have a bath in the evening." */
  const day = (img, v, thing, t) => ({ s: "i", img: `${img}-${t}`, q: "Tell me about your day!", ps: [v, thing], t });
  /* Open the window: "What do you do in the morning?" → "I get up." */
  const ask = (img, v, thing, t) => ({ s: "i", img: `${img}-${t}`, q: `What do you do ${when(t)}?`, ps: [v, thing] });

  window.LESSON = {
    id: "M1",
    unit: "Unit M · My Day",
    title: "My Day",
    subtitle: "Lesson 1 · What do you do?",
    skills: ["L", "S"],
    img: "assets/m1/img/",
    aud: "assets/m1/audio/",
    finishLine: "Hooray! What a great day!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "get-up",              awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "have-dinner-evening", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "go-to-bed-night",     awning: "#4aa3a2" }
    ],
    focus: {
      "scene-day": { x: 2, y: 12, w: 98, h: 82 },
      "room-kitchen": { x: 0, y: 0, w: 100, h: 98 }
    },
    mapDeco: [
      { img: "cut-go-to-school", x: 72, y: 6, r: 4 },
      { img: "cut-have-a-bath", x: 6, y: 46, r: -4 },
      { img: "cut-go-to-bed", x: 80, y: 80, r: 4 }
    ],

    words: {
      "get-up":         { label: "get up",         img: "get-up",         say: [" get up "] },
      "have-breakfast": { label: "have breakfast", img: "have-breakfast", say: [" have breakfast"] },
      "go-to-school":   { label: "go to school",   img: "go-to-school",   say: [" go to school"] },
      "have-lunch":     { label: "have lunch",     img: "have-lunch",     say: [" have lunch"] },
      "go-home":        { label: "go home",        img: "go-home",        say: [" go home"] },
      "have-dinner":    { label: "have dinner",    img: "have-dinner",    say: [" have dinner"] },
      "have-a-bath":    { label: "have a bath",    img: "have-a-bath",    say: [" have a bath", " have a barth"] },
      "go-to-bed":      { label: "go to bed",      img: "go-to-bed",      say: [" go to bed "] }
    },
    /* map rule 8 */
    confusable: { "get-up": "go-to-bed", "go-to-bed": "get-up", "go-to-school": "go-home", "go-home": "go-to-school", "have-lunch": "have-dinner", "have-dinner": "have-lunch", "have-breakfast": "have-dinner", "have-a-bath": "go-to-bed" },

    /* Mental model: Kim's house, the road, the school */
    street: {
      scene: "scene-day",
      name: "Kim's day",
      carts: [
        { id: "bedroom",  name: "Bedroom",  scene: "room-bedroom",  foods: ["get-up", "go-to-bed"],            hot: { x: 5.5, y: 38.5, w: 14.5, h: 21 } },
        { id: "bathroom", name: "Bathroom", scene: "room-bathroom", foods: ["have-a-bath"],                    hot: { x: 20.2, y: 38.5, w: 13.6, h: 21 } },
        { id: "kitchen",  name: "Kitchen",  scene: "room-kitchen",  foods: ["have-breakfast", "have-dinner"],  hot: { x: 5.5, y: 60, w: 28.3, h: 21.5 } },
        { id: "road",     name: "Road",     scene: "room-road",     foods: ["go-to-school", "go-home"],        hot: { x: 38.5, y: 60, w: 28, h: 29 } },
        { id: "school",   name: "School",   scene: "room-school",   foods: ["have-lunch"],                     hot: { x: 72, y: 36, w: 27, h: 45 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Kim's day", skipLabel: "Go to Kim's house ▶",
            cues: [
              { scene: "scene-day", line: { text: "Good morning! I'm Kim. This is my day!", who: "kim" } },
              { scene: "room-bedroom", food: "get-up", wordFirst: true, line: { text: "Good morning, Kim! Get up!" } },
              { scene: "room-kitchen", food: "have-breakfast", wordFirst: true, line: { text: "Yummy! Have breakfast!" } },
              { scene: "room-road", food: "go-to-school", wordFirst: true, line: { text: "Let's go! Go to school!" } },
              { scene: "room-school", food: "have-lunch", wordFirst: true, line: { text: "Rice and an apple. Have lunch!" } },
              { scene: "room-road", food: "go-home", wordFirst: true, line: { text: "Bye-bye, school! Go home!" } },
              { scene: "room-kitchen", food: "have-dinner", wordFirst: true, line: { text: "Mum, Dad and Kim. Have dinner!" } },
              { scene: "room-bathroom", food: "have-a-bath", wordFirst: true, line: { text: "Splash, splash! Have a bath!" } },
              { scene: "room-bedroom", food: "go-to-bed", wordFirst: true, line: { text: "Good night, Kim! Go to bed!" } },
              { scene: "scene-day", line: { text: "Now it's your turn. Tap a place in the picture!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Look around Kim's day", instruction: "Tap a place. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — the confusable phrase is always there */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Pop my day", instruction: "Listen. Pop the right one!",
            intro: "Let's play! Listen. Then pop the right picture!",
            targets: ["get-up", "go-to-school", "have-dinner", "go-home", "have-lunch", "go-to-bed", "have-breakfast", "have-a-bath"], options: 3,
            pool: ["get-up", "have-breakfast", "go-to-school", "have-lunch", "go-home", "have-dinner", "have-a-bath", "go-to-bed"] },

          /* P2 · Speaking — the whole phrase */
          { type: "say", id: "v-p2", skill: "S", title: "Kim's photos", instruction: "Look at the photo. Say it!",
            intro: "Now it's your turn to talk! Look at the photo and say it, like this: get up!",
            ask: "What's this? Say it!", doneLine: "Well done! You said Kim's day!",
            items: ["have-breakfast", "go-to-school", "go-home", "have-dinner", "have-a-bath", "go-to-bed"] },

          { type: "recap", id: "v-recap", title: "Your day words", heading: "Day words", words: ["get-up", "have-breakfast", "go-to-school", "have-lunch", "go-home", "have-dinner", "have-a-bath", "go-to-bed"] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Morning to night", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "sky-morning", line: { text: "Look at the sky! It's morning." } },
              { scene: "get-up-morning", strip: "I get up <b>in the morning</b>.", line: { text: "I get up in the morning.", who: "kim" } },
              { scene: "sky-afternoon", line: { text: "Now it's afternoon." } },
              { scene: "go-home-afternoon", strip: "I go home <b>in the afternoon</b>.", line: { text: "I go home in the afternoon.", who: "kim" } },
              { scene: "sky-evening", line: { text: "The sun goes down. It's evening." } },
              { scene: "have-dinner-evening", strip: "I have dinner <b>in the evening</b>.", line: { text: "I have dinner in the evening.", who: "kim" } },
              { scene: "sky-night", line: { text: "Look at the moon! It's night." } },
              { scene: "go-to-bed-night", strip: "I go to bed <b>at night</b>.", line: { text: "I go to bed at night.", who: "kim" } },
              { scene: "sky-night", strip: "<b>in the</b> morning / afternoon / evening<br><b>at</b> night", line: { text: "In the morning, in the afternoon, in the evening. But be careful: at night! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "in the morning",   img: "have-breakfast-morning", full: "I have breakfast in the morning.", short: "I have breakfast in the morning.", rest: "", who: "kim" },
              { chunk: "in the afternoon", img: "go-home-afternoon",      full: "I go home in the afternoon.",      short: "I go home in the afternoon.",      rest: "", who: "kim" },
              { chunk: "in the evening",   img: "have-a-bath-evening",    full: "I have a bath in the evening.",    short: "I have a bath in the evening.",    rest: "", who: "kim" },
              { chunk: "at night",         img: "go-to-bed-night",        full: "I go to bed at night.",            short: "I go to bed at night.",            rest: "", who: "kim" }
            ] },

          /* P1 · Listening — right · another time · another action */
          { type: "pick", id: "g-p1", skill: "L", title: "Sun or moon?",
            intro: "Listen. Look at the picture and look at the sky. Tap the right picture!",
            items: [
              { say: "I get up in the morning.", opts: ["get-up-morning", "get-up-night", "have-breakfast-morning"], answer: 0 },
              { say: "I go to school in the morning.", opts: ["go-to-school-morning", "go-to-school-evening", "go-home-morning"], answer: 0 },
              { say: "I go home in the afternoon.", opts: ["go-home-afternoon", "go-home-night", "go-to-school-afternoon"], answer: 0 },
              { say: "I have dinner in the evening.", opts: ["have-dinner-evening", "have-dinner-afternoon", "have-a-bath-evening"], answer: 0 },
              { say: "I have a bath in the evening.", opts: ["have-a-bath-evening", "have-a-bath-morning", "have-dinner-evening"], answer: 0 },
              { say: "I go to bed at night.", opts: ["go-to-bed-night", "go-to-bed-morning", "get-up-night"], answer: 0 }
            ] },

          /* P2 · Speaking — the full sentence: I + phrase + time */
          { type: "answer", id: "g-p2", skill: "S", title: "You are Kim!",
            intro: "Now you are Kim! Look at the picture and the sky. Say the full sentence, like this: I get up in the morning!",
            doneLine: "Well done! That's a great day!",
            whenLine: "Good! Morning, afternoon, evening or night? Say it too!", timeLine: "Look at the sky. When is it?", foodLine: "Look at the picture again. Try again!",
            items: [day("have-breakfast", "have", "breakfast", "morning"), day("go-to-school", "go", "school", "morning"), day("go-home", "go", "home", "afternoon"),
              day("have-dinner", "have", "dinner", "evening"), day("have-a-bath", "have", "bath", "evening"), day("go-to-bed", "go", "bed", "night")] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Sun or moon?"], ["g-p2", "🗣️ You are Kim!"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "What do you do?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-day", line: { text: "Hugo has some questions for Kim. Listen!" } },
              { scene: "sky-morning", strip: "<span class='q'>What do you do <b>in the morning</b>?</span>", line: { text: "What do you do in the morning?" } },
              { scene: "get-up-morning", strip: "<span class='q'>What do you do <b>in the morning</b>?</span><br>I get up.", line: { text: "I get up.", who: "kim" } },
              { scene: "sky-evening", strip: "<span class='q'>What do you do <b>in the evening</b>?</span>", line: { text: "What do you do in the evening?" } },
              { scene: "have-dinner-evening", strip: "<span class='q'>What do you do <b>in the evening</b>?</span><br>I have dinner.", line: { text: "I have dinner.", who: "kim" } },
              { scene: "sky-night", strip: "<span class='q'>What do you do <b>at night</b>?</span>", line: { text: "What do you do at night?" } },
              { scene: "go-to-bed-night", strip: "<span class='q'>What do you do <b>at night</b>?</span><br>I go to bed.", line: { text: "I go to bed.", who: "kim" } },
              { scene: "scene-day", strip: "<span class='q'><b>What do you do</b> …?</span><br><b>I</b> …", line: { text: "What do you do? I… Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "have-breakfast-morning", q: "What do you do in the morning?",   a: "I have breakfast.", chunk: "I have" },
              { img: "go-home-afternoon",      q: "What do you do in the afternoon?", a: "I go home.",        chunk: "I go" },
              { img: "have-a-bath-evening",    q: "What do you do in the evening?",   a: "I have a bath.",    chunk: "I have" },
              { img: "go-to-bed-night",        q: "What do you do at night?",         a: "I go to bed.",      chunk: "I go" }
            ] },

          /* P1 · Listening — by ear, no text to read. A wrong answer changes the action only */
          { type: "choose", id: "f-p1", skill: "L", title: "Sleepy Kim", layout: "mark",
            intro: "I'm very sleepy! Look at the picture. Listen to the question and my answer. Am I right? Tap tick. Am I silly? Tap cross!",
            items: [
              match("get-up-morning", "What do you do in the morning?", "I go to bed.", false, "I get up."),
              match("go-home-afternoon", "What do you do in the afternoon?", "I go home.", true),
              match("have-dinner-evening", "What do you do in the evening?", "I have dinner.", true),
              match("go-to-school-morning", "What do you do in the morning?", "I go home.", false, "I go to school."),
              match("have-a-bath-evening", "What do you do in the evening?", "I have a bath.", true),
              match("go-to-bed-night", "What do you do at night?", "I get up.", false, "I go to bed.")
            ] },

          /* P2 · Speaking — open the window, answer Kim's question */
          { type: "answer", id: "f-p2", skill: "S", title: "Open the window", style: "garage",
            intro: "Tap the window and look! Then listen to my question and answer: I…!",
            doneLine: "Well done! You can talk about your day!",
            foodLine: "Look at the picture again. Try again!", doorLine: "Tap the window!",
            items: [ask("get-up", "get", "up", "morning"), ask("go-to-school", "go", "school", "morning"), ask("go-home", "go", "home", "afternoon"),
              ask("have-dinner", "have", "dinner", "evening"), ask("have-a-bath", "have", "bath", "evening"), ask("go-to-bed", "go", "bed", "night")] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Sleepy Kim"], ["f-p2", "🪟 Open the window"]] }
        ]
      }
    ]
  };
})();
