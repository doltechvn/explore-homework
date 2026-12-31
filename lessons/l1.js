/* EXPLORE Homework — Lesson pack
 * Unit L · Lesson 1 — Rooms in My Home (Listening & Speaking) · map: explore-unit-l/MAP-UNIT-L.md (Huy approved 30/12/2026)
 * Pictures: assets/l1/img, put together by code from the class rooms and people of L1 (explore-unit-l/scripts/l1_images.py). No generated pictures.
 * Rules: only people and the cat, always "in the" + room · only L1 language · "house" is a word, never in a sentence ·
 *   half a room name ("living") is not enough · each wrong picture changes one thing: the room or the person.
 * Speaking: the answer starts with He's / She's / It's / They're / I'm — a name ("Mum is in…") gets the hint "Start with: She's…!".
 */
(function () {
  /* answer-only words: in the + room. "in her / his / my bedroom" is right English too */
  const ROOM = { kitchen: ["kitchen", "kitchens"], bathroom: ["bathroom", "bath room"], bedroom: ["bedroom", "bed room"], living: ["living room", "livingroom"], dining: ["dining room", "diningroom", "dinning room"], garden: ["garden", "gardens"] };
  const NAME = { living: "living room", dining: "dining room" }, name = (r) => NAME[r] || r;
  const IN = {};
  Object.keys(ROOM).forEach((r) => { IN["in-" + r] = { label: "in the " + name(r), adj: true, phrase: true, say: ROOM[r].flatMap((w) => ["the", "her", "his", "my", "their"].map((d) => ` in ${d} ${w} `)) }; });
  const WHO = { mum: ["she", "Mum"], dad: ["he", "Dad"], eva: ["she", "Eva"], dan: ["he", "Dan"], cat: ["it", "the cat"], both: ["they", "Eva and Dan"], me: ["i", "you"] };
  const SHORT = { he: "He's", she: "She's", it: "It's", they: "They're", i: "I'm" };
  const line = (who, r) => `${SHORT[WHO[who][0]]} in the ${name(r)}.`;
  const where = (who) => (who === "both" || who === "me" ? "Where are " : "Where's ") + WHO[who][1] + "?";
  const say = (q) => (who, r) => ({ s: WHO[who][0], img: `${who}-${r}`, q: q(who), foods: ["in-" + r], model: line(who, r), beLine: `Start with: ${SHORT[WHO[who][0]]}…!` });
  const tell = say((who) => `Look at ${WHO[who][1]}!`), road = say(where);
  const pic = (text, ...opts) => ({ say: text, opts, answer: 0 });
  const word = (r, more) => Object.assign({ label: name(r), img: "obj-" + r, say: ROOM[r].map((w) => " " + w + " ") }, more);

  window.LESSON = {
    id: "L1",
    unit: "Unit L · My home",
    title: "Rooms in My Home",
    subtitle: "Lesson 1 · Where's Mum?",
    skills: ["L", "S"],
    img: "assets/l1/img/",
    aud: "assets/l1/audio/",
    finishLine: "Hooray! Welcome to the new house!",
    wordCards: "below",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "obj-house",    awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "both-kitchen", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "me-bedroom",   awning: "#4aa3a2" }
    ],
    focus: {
      "scene-house": { x: 0, y: 2, w: 100, h: 96 }, "scene-moving": { x: 16, y: 4, w: 82, h: 92 },
      "house-up": { x: 2, y: 10, w: 96, h: 86 }, "house-down": { x: 2, y: 4, w: 96, h: 84 }, "house-out": { x: 2, y: 4, w: 96, h: 90 }
    },
    mapDeco: [
      { img: "obj-garden", x: 72, y: 6, r: 6 },
      { img: "obj-kitchen", x: 6, y: 46, r: -6 },
      { img: "obj-living", x: 80, y: 80, r: 4 }
    ],

    words: Object.assign({
      kitchen: word("kitchen"), bathroom: word("bathroom"), bedroom: word("bedroom"), living: word("living"), dining: word("dining"), garden: word("garden"),
      house: { label: "house", img: "obj-house", say: [" house ", " houses "] }
    }, IN),
    /* map rule 11: bedroom–bathroom, living room–dining room */
    confusable: { bedroom: "bathroom", bathroom: "bedroom", living: "dining", dining: "living", kitchen: "dining", garden: "house", house: "garden" },

    /* Mental model: one new house, three places to look */
    street: {
      scene: "scene-house",
      name: "The house",
      carts: [
        { id: "up",   name: "Upstairs",   scene: "house-up",   foods: ["bedroom", "bathroom"],          hot: { x: 7.5, y: 25.5, w: 64, h: 27 } },
        { id: "down", name: "Downstairs", scene: "house-down", foods: ["kitchen", "dining", "living"], hot: { x: 7.5, y: 54, w: 64, h: 32 } },
        { id: "out",  name: "Outside",    scene: "house-out",  foods: ["garden", "house"],             hot: { x: 72.5, y: 34, w: 26, h: 60 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Our new house", skipLabel: "Go to the house ▶",
            cues: [
              { scene: "scene-moving", line: { text: "Hello! It's moving day. Look at all the boxes!", who: "kim" } },
              { scene: "scene-moving", food: "house", wordFirst: true, line: { text: "It's a big, new house." } },
              { scene: "new-kitchen", clear: true, food: "kitchen", wordFirst: true, line: { text: "One box for the kitchen!" } },
              { scene: "new-dining", clear: true, food: "dining", wordFirst: true, line: { text: "One box for the dining room!" } },
              { scene: "new-living", clear: true, food: "living", wordFirst: true, line: { text: "And one for the living room!" } },
              { scene: "new-bedroom", clear: true, food: "bedroom", wordFirst: true, line: { text: "Bed… room. Bedroom!" } },
              { scene: "new-bathroom", clear: true, food: "bathroom", wordFirst: true, line: { text: "Bath… room. Bathroom!" } },
              { scene: "new-garden", clear: true, food: "garden", wordFirst: true, line: { text: "A big tree and lots of flowers." } },
              { scene: "scene-house", clear: true, line: { text: "Now it's your turn. Tap a place in the house!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Look around the house", instruction: "Tap a place. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — the look-alike room is always there */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Lights on!", instruction: "Listen. Pop the right one!",
            intro: "Let's turn on the lights! Listen to the word. Then pop the right room!",
            targets: ["bedroom", "bathroom", "living", "dining", "kitchen", "garden", "house"], options: 3, pool: ["kitchen", "bathroom", "bedroom", "living", "dining", "garden", "house"] },

          /* P2 · Speaking — the whole word: "living" alone is not enough */
          { type: "say", id: "v-p2", skill: "S", title: "Name the room", instruction: "Look at the room. Say the word!",
            intro: "Now it's your turn to talk! Look at the room and say the word!",
            ask: "What's this room?", doneLine: "Well done! You said all the rooms!",
            items: ["kitchen", "bathroom", "living", "bedroom", "dining", "garden"] },

          { type: "recap", id: "v-recap", title: "Your home words", heading: "Home words", words: ["kitchen", "bathroom", "bedroom", "living", "dining", "garden", "house"] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "She's in the bathroom", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "mum-bathroom", line: { text: "Look at Mum!" } },
              { scene: "mum-bathroom", strip: "<b>She's in the</b> bathroom.", line: { text: "She's in the bathroom." } },
              { scene: "dad-garden", strip: "<b>He's in the</b> garden.", line: { text: "And Dad? He's in the garden." } },
              { scene: "cat-living", strip: "<b>It's in the</b> living room.", line: { text: "Look at the cat! It's in the living room." } },
              { scene: "both-kitchen", strip: "<b>They're in the</b> kitchen.", line: { text: "Eva and Dan! They're in the kitchen." } },
              { scene: "me-bedroom", strip: "<b>I'm in the</b> bedroom.", line: { text: "And you? I'm in the bedroom." } },
              { scene: "scene-house", strip: "<b>He's</b> / <b>She's</b> / <b>It's</b> / <b>They're</b> / <b>I'm</b><br><b>in the</b> …", line: { text: "In the kitchen, in the garden. Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "She's in the",   img: "mum-bathroom", full: "She's in the bathroom.",   short: "She's in the bathroom.",   rest: "" },
              { chunk: "He's in the",    img: "dad-garden",   full: "He's in the garden.",      short: "He's in the garden.",      rest: "" },
              { chunk: "It's in the",    img: "cat-living",   full: "It's in the living room.", short: "It's in the living room.", rest: "" },
              { chunk: "They're in the", img: "both-kitchen", full: "They're in the kitchen.",  short: "They're in the kitchen.",  rest: "" }
            ] },

          /* P1 · Listening — right / wrong room / wrong person */
          { type: "pick", id: "g-p1", skill: "L", title: "Room camera",
            intro: "Look at the rooms. Listen. Who is it? And where? Tap the right picture!",
            items: [
              pic("She's in the garden.",       "mum-garden", "mum-kitchen", "dad-garden"),
              pic("He's in the kitchen.",       "dad-kitchen", "dad-dining", "mum-kitchen"),
              pic("They're in the bedroom.",    "both-bedroom", "both-garden", "dan-bedroom"),
              pic("It's in the bathroom.",      "cat-bathroom", "cat-bedroom", "mum-bathroom"),
              pic("He's in the dining room.",   "dan-dining", "dan-bathroom", "eva-dining"),
              pic("They're in the living room.", "parents-living", "parents-dining", "mum-living")
            ] },

          /* P2 · Speaking — the full sentence: He's / She's / It's / They're + in the + room */
          { type: "answer", id: "g-p2", skill: "S", title: "Tell Kim",
            intro: "Where are they? Look and say the full sentence, like this: She's in the bathroom!",
            doneLine: "Well done! You found them all!",
            whoLine: "Who is it? He, she, it or they? Look again!", foodLine: "Which room is it? Look again!",
            items: [tell("dad", "dining"), tell("mum", "kitchen"), tell("both", "garden"), tell("cat", "bedroom"), tell("eva", "living"), tell("dan", "bathroom")] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Room camera"], ["g-p2", "🗣️ Tell Kim"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Where are you?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-house", line: { text: "Ring, ring! Hello! Where are you?", who: "kim" } },
              { scene: "me-bedroom", strip: "<span class='q'>Where are you?</span><br><b>I'm in the</b> bedroom.", line: { text: "I'm in the bedroom." } },
              { scene: "mum-bathroom", strip: "<span class='q'>Where's Mum?</span>", line: { text: "Where's Mum?" } },
              { scene: "mum-bathroom", strip: "<span class='q'>Where's Mum?</span><br><b>She's in the</b> bathroom.", line: { text: "She's in the bathroom.", who: "kim" } },
              { scene: "both-kitchen", strip: "<span class='q'>Where are Eva and Dan?</span>", line: { text: "Where are Eva and Dan?" } },
              { scene: "both-kitchen", strip: "<span class='q'>Where are Eva and Dan?</span><br><b>They're in the</b> kitchen.", line: { text: "They're in the kitchen.", who: "kim" } },
              { scene: "scene-house", strip: "<span class='q'><b>Where's</b> Mum? · <b>Where are</b> Eva and Dan?</span><br><b>She's</b> in the … · <b>They're</b> in the …", line: { text: "Where's Mum? Where are Eva and Dan? Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "mum-bathroom", q: "Where's Mum?", a: "She's in the bathroom.", chunk: "She's in the" },
              { img: "cat-living", q: "Where's the cat?", a: "It's in the living room.", chunk: "It's in the" },
              { img: "both-kitchen", q: "Where are Eva and Dan?", a: "They're in the kitchen.", chunk: "They're in the" },
              { img: "me-bedroom", q: "Where are you?", a: "I'm in the bedroom.", chunk: "I'm in the" }
            ] },

          /* P1 · Listening — a question and its answer on the phone */
          { type: "pick", id: "f-p1", skill: "L", title: "Phone home",
            intro: "Ring, ring! Listen to the question and the answer. Tap the right picture!",
            items: [
              pic("Where's Mum? She's in the dining room.",           "mum-dining", "mum-living", "eva-dining"),
              pic("Where are Eva and Dan? They're in the bedroom.",   "both-bedroom", "both-living", "eva-bedroom"),
              pic("Where's the cat? It's in the garden.",             "cat-garden", "cat-kitchen", "dog-garden"),
              pic("Where's Dad? He's in the living room.",            "dad-living", "dad-dining", "mum-living"),
              pic("Where are you? I'm in the garden.",                "me-garden", "me-kitchen", "me-bathroom"),
              pic("Where's Eva? She's in the bathroom.",              "eva-bathroom", "eva-bedroom", "mum-bathroom")
            ] },

          /* P2 · Speaking — answer Kim, go to the new house */
          { type: "answer", id: "f-p2", skill: "S", title: "Race to the new house", board: true, home: "🏠",
            intro: "Listen to my question. Look at the picture and answer. Let's go to the new house!",
            doneLine: "Well done! You can ask and answer!",
            whoLine: "Who is it? He, she, it or they? Look again!", foodLine: "Which room is it? Look again!",
            items: [road("dad", "bathroom"), road("both", "living"), road("cat", "kitchen"), road("me", "dining"), road("mum", "garden"), road("eva", "bedroom")] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📞 Phone home"], ["f-p2", "🏠 Race to the new house"]] }
        ]
      }
    ]
  };
})();
