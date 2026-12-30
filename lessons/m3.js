/* EXPLORE Homework — Lesson pack
 * Unit M · Lesson 3 — Sports in the Park (Listening & Speaking) · map: explore-unit-m/MAP-UNIT-M.md (Huy approved 30/12/2026)
 * Pictures: assets/m3/img, put together from the class pictures of M1, M3, M4 (explore-unit-m/scripts/m3_images.py). No generated pictures.
 * Rules: "play tennis", never "tennis" alone or "play the tennis" · tennis and table tennis are two sports · I play / I don't play · he / she plays ·
 *   doesn't is NOT asked here (M4) · Do you play …? is about the child: yes and no are both right · no sport at night.
 * Who plays what (map): Kim badminton, table tennis (not hockey, tennis, baseball) · Hugo football, basketball, hockey · Mum tennis · Dad football, baseball.
 */
(function () {
  const when = (t) => `in the ${t}`;
  /* Sports chart: "I don't play tennis." · "She plays tennis." */
  const NAME = { kim: ["i"], hugo: ["he", "hugo"], mum: ["she", "mum|mom"], dad: ["he", "dad"], kimShe: ["she", "kim"] };
  const chart = (who, sport, neg) => ({ s: NAME[who][0], name: NAME[who][1], neg: !!neg, img: `chart-${who}-${sport.replace(" ", "")}-${neg ? "no" : "yes"}`, q: who === "kim" ? "Look at the chart. Tell me about you!" : "Look at the chart. Tell me about this person!", ps: ["play", sport] });
  /* Race: a question about the child (yes / no both right) · "What does Dad do in the morning?" */
  const you = (sport) => ({ s: "i", short: "Yes, I do.", any: true, img: "play-" + sport.replace(" ", ""), q: `Do you play ${sport}?`, model: "Yes, I do. Or: No, I don't.", shortLine: "Say: Yes, I do! Or: No, I don't!", ynLine: "Yes or no? Do you play it?" });
  const does = (who, Name, sport, t) => ({ s: NAME[who][0], name: NAME[who][1], img: `${Name.toLowerCase()}-${sport}-${t}`, q: `What does ${Name} do ${when(t)}?`, ps: ["play", sport] });
  const show = (w, strip, text) => ({ scene: "park", dim: true, actors: [{ img: "play-" + w, x: 36, y: 14, w: 28 }], strip, line: { text } });
  const W = (sport) => ({ label: "play " + sport, img: "play-" + sport.replace(" ", "") });

  window.LESSON = {
    id: "M3",
    unit: "Unit M · My Day",
    title: "Sports in the Park",
    subtitle: "Lesson 3 · Do you play tennis?",
    skills: ["L", "S"],
    img: "assets/m3/img/",
    aud: "assets/m3/audio/",
    finishLine: "Hooray! What a great day in the park!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "play-football",         awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "mum-tennis-morning",    awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "hugo-basketball-evening", awning: "#4aa3a2" }
    ],
    focus: { park: { x: 0, y: 24, w: 100, h: 72 }, gate: { x: 4, y: 4, w: 92, h: 92 } },
    mapDeco: [
      { img: "cut-hugo-football", x: 74, y: 5, r: 4 },
      { img: "cut-mum-tennis", x: 6, y: 46, r: -4 },
      { img: "cut-kim-badminton", x: 80, y: 80, r: 4 }
    ],

    words: {
      football:     Object.assign(W("football"),     { say: ["play football", "play foot ball"] }),
      basketball:   Object.assign(W("basketball"),   { say: ["play basketball", "play basket ball"] }),
      baseball:     Object.assign(W("baseball"),     { say: ["play baseball", "play base ball"] }),
      tennis:       Object.assign(W("tennis"),       { say: ["play tennis"] }),
      tabletennis:  Object.assign(W("table tennis"), { say: ["play table tennis"] }),
      badminton:    Object.assign(W("badminton"),    { say: ["play badminton"] }),
      hockey:       Object.assign(W("hockey"),       { say: ["play hockey"] })
    },
    /* map rule 8 */
    confusable: { tennis: "tabletennis", tabletennis: "tennis", basketball: "baseball", baseball: "basketball", badminton: "tennis", football: "hockey", hockey: "football" },

    /* Mental model: the park with seven places to play */
    street: {
      scene: "park",
      name: "The park",
      carts: [
        { id: "football",    name: "Football",     scene: "zone-football",    foods: ["football"],    hot: { x: 0.5, y: 38, w: 16, h: 18 } },
        { id: "basketball",  name: "Basketball",   scene: "zone-basketball",  foods: ["basketball"],  hot: { x: 18, y: 41, w: 19, h: 19 } },
        { id: "baseball",    name: "Baseball",     scene: "zone-baseball",    foods: ["baseball"],    hot: { x: 39, y: 37, w: 18, h: 12 } },
        { id: "tennis",      name: "Tennis",       scene: "zone-tennis",      foods: ["tennis"],      hot: { x: 41, y: 50, w: 20, h: 17 } },
        { id: "tabletennis", name: "Table tennis", scene: "zone-tabletennis", foods: ["tabletennis"], hot: { x: 58, y: 62, w: 18, h: 16 } },
        { id: "badminton",   name: "Badminton",    scene: "zone-badminton",   foods: ["badminton"],   hot: { x: 72, y: 40, w: 17, h: 15 } },
        { id: "hockey",      name: "Hockey",       scene: "zone-hockey",      foods: ["hockey"],      hot: { x: 79, y: 57, w: 20, h: 29 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Let's go to the park", skipLabel: "Go to the park ▶",
            cues: [
              { scene: "gate", line: { text: "Hello! We're in the park: Hugo, my mum, Hugo's dad and me!", who: "kim" } },
              { scene: "park", line: { text: "Look! We can play a lot of sports here!", who: "kim" } },
              show("football", "<b>play</b> football", "Kick the ball! Play football!"),
              show("basketball", "<b>play</b> basketball", "Jump! Play basketball!"),
              show("baseball", "<b>play</b> baseball", "Hit the ball! Play baseball!"),
              show("tennis", "<b>play</b> tennis", "A big racket and a yellow ball. Play tennis!"),
              show("tabletennis", "<b>play</b> table tennis", "Look at the table! Play table tennis!"),
              show("badminton", "<b>play</b> badminton", "Up, up, up! Play badminton!"),
              show("hockey", "<b>play</b> hockey", "Look at the long stick. Play hockey!"),
              { scene: "park", line: { text: "Now it's your turn. Tap a place in the park!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Look around the park", instruction: "Tap a place. Then tap the card and listen.", readyWhen: "always" },

          /* P1 · Listening — the sport that sounds or looks nearly the same is always there */
          { type: "pick", id: "v-p1", skill: "L", title: "Ready, steady, play!",
            intro: "Ready, steady, play! Listen. Tap the right sport!",
            items: [
              { say: "Play tennis!", opts: ["play-tennis", "play-tabletennis", "play-badminton"], answer: 0 },
              { say: "Play table tennis!", opts: ["play-tabletennis", "play-tennis", "play-badminton"], answer: 0 },
              { say: "Play basketball!", opts: ["play-basketball", "play-baseball", "play-football"], answer: 0 },
              { say: "Play baseball!", opts: ["play-baseball", "play-basketball", "play-hockey"], answer: 0 },
              { say: "Play badminton!", opts: ["play-badminton", "play-tennis", "play-baseball"], answer: 0 },
              { say: "Play football!", opts: ["play-football", "play-basketball", "play-hockey"], answer: 0 },
              { say: "Play hockey!", opts: ["play-hockey", "play-football", "play-baseball"], answer: 0 }
            ] },

          /* P2 · Speaking — with "play" every time */
          { type: "say", id: "v-p2", skill: "S", title: "Name the sport", instruction: "Look at the picture. Say it with play!",
            intro: "Now it's your turn to talk! Look at the picture and say it with play, like this: play football!",
            ask: "What sport is it? Say it!", doneLine: "Well done! You know all the sports!",
            items: ["tennis", "tabletennis", "badminton", "basketball", "baseball", "hockey", "football"] },

          { type: "recap", id: "v-recap", title: "Your sports", heading: "Sports", words: ["football", "basketball", "baseball", "tennis", "tabletennis", "badminton", "hockey"] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Who plays?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "kim-badminton-afternoon", strip: "I <b>play</b> badminton.", line: { text: "I play badminton in the afternoon.", who: "kim" } },
              { scene: "mum-tennis-morning", strip: "She <b class='m'>plays</b> tennis.", line: { text: "This is my mum. She plays tennis in the morning.", who: "kim" } },
              { scene: "hugo-football-afternoon", strip: "He <b class='m'>plays</b> football.", line: { text: "This is Hugo. He plays football in the afternoon.", who: "kim" } },
              { scene: "kim-hockey-no-afternoon", strip: "I <b>don't play</b> hockey.", line: { text: "Hockey? No! I don't play hockey.", who: "kim" } },
              { scene: "park", strip: "I <b>play</b> … · I <b>don't play</b> …<br>He / She <b class='m'>plays</b> …", line: { text: "I play. I don't play. He plays. She plays. Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "I play",       img: "kim-tabletennis-afternoon", full: "I play table tennis.",   short: "I play table tennis.",   rest: "", who: "kim" },
              { chunk: "I don't play", img: "kim-hockey-no-afternoon",   full: "I don't play hockey.",   short: "I don't play hockey.",   rest: "", who: "kim" },
              { chunk: "He plays",     img: "hugo-basketball-evening",   full: "He plays basketball.",   short: "He plays basketball.",   rest: "" },
              { chunk: "She plays",    img: "mum-tennis-morning",        full: "She plays tennis.",      short: "She plays tennis.",      rest: "" }
            ] },

          /* P1 · Listening — right · another person / another sport / ✓ ↔ ✗. "I" = Kim on all three pictures */
          { type: "pick", id: "g-p1", skill: "L", title: "Park camera",
            intro: "Listen and tap the right picture! When you hear I, it's me, Kim!",
            items: [
              { say: "She plays tennis.", opts: ["chart-mum-tennis-yes", "chart-dad-tennis-yes", "chart-mum-badminton-yes"], answer: 0 },
              { say: "He plays football.", opts: ["chart-hugo-football-yes", "chart-kim-football-yes", "chart-hugo-basketball-yes"], answer: 0 },
              { say: "He plays baseball.", opts: ["chart-dad-baseball-yes", "chart-mum-baseball-yes", "chart-dad-basketball-yes"], answer: 0 },
              { say: "She plays table tennis.", opts: ["chart-kim-tabletennis-yes", "chart-hugo-tabletennis-yes", "chart-kim-tennis-yes"], answer: 0 },
              { say: "I don't play tennis.", opts: ["chart-kim-tennis-no", "chart-kim-tennis-yes", "chart-kim-tabletennis-no"], answer: 0 },
              { say: "I don't play baseball.", opts: ["chart-kim-baseball-no", "chart-kim-baseball-yes", "chart-kim-basketball-no"], answer: 0 }
            ] },

          /* P2 · Speaking — I play / I don't play / he, she plays */
          { type: "answer", id: "g-p2", skill: "S", title: "Sports chart",
            intro: "You are Kim! Look at the chart and say: I play badminton! I don't play hockey! For the others, say he or she!",
            doneLine: "Well done! You can read the sports chart!",
            whoLine: "Who is it? I, he or she?", polarLine: "Tick or cross? Look again!", foodLine: "What sport is it? Look again!",
            items: [chart("kim", "table tennis"), chart("kim", "tennis", true), chart("hugo", "basketball"), chart("mum", "tennis"), chart("kim", "badminton"), chart("kim", "baseball", true)] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Park camera"], ["g-p2", "🗣️ Sports chart"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Do you play tennis?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "kim-hugo-court", line: { text: "Hugo wants to play with Kim. Listen!" } },
              { scene: "kim-hugo-court", strip: "<span class='q'><b>Do you play</b> tennis?</span>", line: { text: "Kim, do you play tennis?" } },
              { scene: "kim-hugo-court", strip: "<span class='q'><b>Do you play</b> tennis?</span><br><b>No, I don't.</b> I don't play tennis.", line: { text: "No, I don't. I don't play tennis.", who: "kim" } },
              { scene: "kim-tabletennis-afternoon", strip: "<span class='q'><b>Do you play</b> table tennis?</span>", line: { text: "Do you play table tennis?" } },
              { scene: "kim-tabletennis-afternoon", strip: "<span class='q'><b>Do you play</b> table tennis?</span><br><b>Yes, I do.</b>", line: { text: "Yes, I do.", who: "kim" } },
              { scene: "mum-tennis-morning", strip: "<span class='q'>What <b>does</b> Mum do in the morning?</span><br>She <b class='m'>plays</b> tennis.", line: { text: "What does Mum do in the morning? She plays tennis." } },
              { scene: "park", strip: "<span class='q'>Do you play …?</span> Yes, I do. / No, I don't.<br><span class='q'>What does he / she do?</span> He / She plays …", line: { text: "Do you play? What does he do? Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "kim-tabletennis-afternoon", q: "Do you play table tennis?",          a: "Yes, I do.",          chunk: "Yes, I do." },
              { img: "kim-hockey-no-afternoon",   q: "Do you play hockey?",                a: "No, I don't.",        chunk: "No, I don't." },
              { img: "mum-tennis-morning",        q: "What does Mum do in the morning?",   a: "She plays tennis.",   chunk: "She plays" },
              { img: "zone-football",             q: "What does Dad do in the afternoon?", a: "He plays football.",  chunk: "He plays" }
            ] },

          /* P1 · Listening — new friends; the boy with the badminton racket is never called */
          { type: "names", id: "f-p1", skill: "L", title: "Find the players",
            intro: "Listen to the question and my answer. Who is it? Tap the right friend. The name goes there!",
            kids: [
              { id: "lily", img: "kid-tennis", foods: ["tennis"] }, { id: "ben", img: "kid-tabletennis", foods: ["tabletennis"] },
              { id: "anna", img: "kid-baseball", foods: ["baseball"] }, { id: "dan", img: "kid-basketball", foods: ["basketball"] },
              { id: "mark", img: "kid-football", foods: ["football"] }, { id: "x", img: "kid-badminton", foods: ["badminton"] }
            ],
            rounds: [
              { name: "Lily", kid: "lily", q: "What does Lily do in the afternoon?", a: "She plays tennis." },
              { name: "Ben", kid: "ben", q: "What does Ben do in the afternoon?", a: "He plays table tennis." },
              { name: "Anna", kid: "anna", q: "What does Anna do in the morning?", a: "She plays baseball." },
              { name: "Dan", kid: "dan", q: "What does Dan do in the afternoon?", a: "He plays basketball." },
              { name: "Mark", kid: "mark", q: "What does Mark do in the morning?", a: "He plays football." }
            ] },

          /* P2 · Speaking — each right answer moves Kim to the ice cream */
          { type: "answer", id: "f-p2", skill: "S", title: "Race to the ice cream", board: true, home: "🍦",
            intro: "Let's get an ice cream! Listen to my question and answer. Yes, I do! No, I don't! He plays! She plays!",
            doneLine: "Well done! Here's your ice cream!",
            whoLine: "Is it he or she? Look again!", foodLine: "What sport is it? Look again!",
            items: [you("football"), does("dad", "Dad", "baseball", "morning"), you("basketball"), does("kimShe", "Kim", "badminton", "afternoon"), you("table tennis"), does("hugo", "Hugo", "basketball", "evening")] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Find the players"], ["f-p2", "🍦 Race to the ice cream"]] }
        ]
      }
    ]
  };
})();
