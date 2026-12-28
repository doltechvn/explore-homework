/* EXPLORE Homework — Lesson pack
 * Unit J · Lesson 3 — Around town (Listening & Speaking) · map: explore-unit-j/MAP-UNIT-J.md (Huy approved 27/12/2026)
 * Pictures: assets/j3/img, cut from the class pictures of J3–J5 (explore-unit-j/scripts/j2_j5_images.py). No generated pictures.
 * Rules: eight hobbies, always the whole phrase with a / the / to · I am, you are, he is, she is, they are + -ing (no we, no it) · no can ·
 *   no "Are they …ing?" (not taught in class). Name-matching uses side faces, never Anna, May, Nick, Tom.
 * Speaking: step.ing needs the engine's -ing check (branch engine-can): "He's play the guitar" → "Almost! Say: playing!".
 */
(function () {
  const W = {
    guitar: { label: "play the guitar",  img: "pa-guitar", say: ["play the guitar", "playing the guitar"] },
    piano:  { label: "play the piano",   img: "pa-piano",  say: ["play the piano", "playing the piano"] },
    tv:     { label: "watch TV",         img: "pa-tv",     say: ["watch tv", "watch t v", "watching tv", "watching t v"] },
    music:  { label: "listen to music",  img: "pa-music",  say: ["listen to music", "listening to music", "listen to the music"] },
    book:   { label: "read a book",      img: "pa-book",   say: ["read a book", "reading a book", "red a book"] },
    photo:  { label: "take a photo",     img: "pa-photo",  say: ["take a photo", "taking a photo"] },
    kite:   { label: "fly a kite",       img: "pa-kite",   say: ["fly a kite", "flying a kite"] },
    bike:   { label: "ride a bike",      img: "pa-bike",   say: ["ride a bike", "riding a bike"] }
  };
  const HOBBIES = Object.keys(W);
  /* "Say it all!": the picture is only the thing, the child says the whole phrase */
  HOBBIES.forEach((k) => { W["s-" + k] = Object.assign({}, W[k], { img: "obj-" + k }); });
  /* what comes after the -ing word in an answer (a / the / to must be heard too) */
  const O = (label, say) => ({ label, say, phrase: true });
  Object.assign(W, {
    "o-guitar": O("the guitar", [" the guitar"]), "o-piano": O("the piano", [" the piano"]), "o-tv": O("TV", [" tv", " t v"]), "o-music": O("to music", [" to music", " to the music"]),
    "o-book": O("a book", [" a book"]), "o-photo": O("a photo", [" a photo"]), "o-kite": O("a kite", [" a kite"]), "o-bike": O("a bike", [" a bike"])
  });
  const ING = { guitar: "playing", piano: "playing", tv: "watching", music: "listening", book: "reading", photo: "taking", kite: "flying", bike: "riding" };
  const VERBS = [...new Set(Object.values(ING))];
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const fit = (img, say, ok, fix) => ({ prompt: { img, say }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix, tray: img });
  const LOOK = { he: "What is he doing?", she: "What is she doing?", they: "What are they doing?" };
  const doing = (img, s, k) => ({ s, img, q: LOOK[s], verb: ING[k], foods: ["o-" + k] });
  const SPEAK = { checkVerb: true, ing: true, verbSet: VERBS, verbLine: "Look again! What's the action?", foodLine: "Look at the picture again. Try again!" };

  window.LESSON = {
    id: "J3",
    unit: "Unit J · Actions & hobbies",
    title: "Around Town",
    subtitle: "Lesson 3 · What are you doing?",
    skills: ["L", "S"],
    img: "assets/j3/img/",
    aud: "assets/j3/audio/",
    finishLine: "Hooray! You met everyone in town!",
    wordCards: "below",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: "pa-guitar",      awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "s3-tom-kite",    awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "s3b-anna-bike",  awning: "#4aa3a2" }
    ],
    focus: { "scene-town": { x: 0, y: 4, w: 100, h: 90 } },
    mapDeco: [{ img: "obj-kite", x: 72, y: 6, r: 8 }, { img: "obj-guitar", x: 6, y: 46, r: -8 }, { img: "obj-bike", x: 80, y: 80, r: 6 }],
    words: W,
    confusable: { guitar: "piano", piano: "guitar", tv: "music", music: "tv", book: "photo", photo: "book", kite: "bike", bike: "kite" },
    /* the town: two rooms upstairs, downstairs, the bench, the hill, the path */
    street: {
      scene: "scene-town",
      name: "The town",
      carts: [
        { id: "up",    name: "Upstairs",   scene: "town-up",    foods: ["guitar", "piano"], hot: { x: 4,  y: 9,  w: 40, h: 29 } },
        { id: "down",  name: "Downstairs", scene: "town-down",  foods: ["tv", "music"],     hot: { x: 4,  y: 46, w: 41, h: 38 } },
        { id: "bench", name: "The bench",  scene: "town-bench", foods: ["book", "photo"],   hot: { x: 51, y: 57, w: 29, h: 32 } },
        { id: "hill",  name: "The hill",   scene: "town-hill",  foods: ["kite"],            hot: { x: 70, y: 11, w: 28, h: 43 } },
        { id: "path",  name: "The path",   scene: "town-path",  foods: ["bike"],            hot: { x: 82, y: 57, w: 16, h: 34 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Around town", skipLabel: "Go to the town ▶",
            cues: [
              { scene: "scene-town", line: { text: "The show is over. Let's walk around town!", who: "kim" } },
              { scene: "town-up", clear: true, line: { text: "Look up! Two windows." } },
              { scene: "town-up", food: "guitar" },
              { scene: "town-up", food: "piano" },
              { scene: "town-down", clear: true, line: { text: "Now look down here." } },
              { scene: "town-down", food: "tv" },
              { scene: "town-down", food: "music", wordFirst: true, line: { text: "Listen… to… music." } },
              { scene: "town-bench", clear: true, line: { text: "Two friends by the water." } },
              { scene: "town-bench", food: "book" },
              { scene: "town-bench", food: "photo" },
              { scene: "town-hill", clear: true, food: "kite", wordFirst: true, line: { text: "Up, up in the sky!" } },
              { scene: "town-path", clear: true, food: "bike" },
              { scene: "scene-town", clear: true, line: { text: "Now it's your turn. Tap a place!" } }
            ] },
          { type: "explore", id: "v-explore", title: "Around town", instruction: "Tap a place. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — the look-alike is always there (guitar / piano, TV / music) */
          { type: "pick", id: "v-p1", skill: "L", title: "Find the hobby",
            intro: "Look at the pictures. Listen. Tap the right one!",
            items: [
              { say: "play the guitar", opts: ["kid-girl-guitar", "kid-girl-piano", "kid-girl-tv"], answer: 0 },
              { say: "play the piano",  opts: ["kid-boy-piano", "kid-boy-guitar", "kid-boy-book"], answer: 0 },
              { say: "watch TV",        opts: ["kid-boy-tv", "kid-boy-guitar", "kid-boy-book"], answer: 0 },
              { say: "listen to music", opts: ["kid-girl-music", "kid-girl-tv", "kid-girl-book"], answer: 0 },
              { say: "read a book",     opts: ["kid-girl-book", "kid-girl-music", "kid-girl-photo"], answer: 0 },
              { say: "ride a bike",     opts: ["kid-boy-bike", "kid-boy-kite", "kid-boy-photo"], answer: 0 },
              { say: "fly a kite",      opts: ["kid-girl-kite", "kid-girl-bike", "kid-girl-photo"], answer: 0 },
              { say: "take a photo",    opts: ["kid-boy-photo", "kid-boy-tv", "kid-boy-kite"], answer: 0 }
            ] },

          /* P2 · Speaking — "guitar" alone is not enough */
          { type: "say", id: "v-p2", skill: "S", title: "Say it all!", instruction: "Look at the thing. Say all the words!",
            intro: "Look at the thing. Say all the words, like this: read a book!",
            ask: "Say all the words!", doneLine: "Well done! You said all the words!",
            items: ["s-guitar", "s-music", "s-kite", "s-bike", "s-photo", "s-tv"] },
          { type: "recap", id: "v-recap", title: "Your hobby words", heading: "Hobby words", words: HOBBIES }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "What is happening now?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "s3-anna-photo", line: { text: "Look! Anna is in the park." } },
              { scene: "s3-anna-photo", strip: "She<b>'s</b> tak<b class='m'>ing</b> a photo.", line: { text: "She's taking a photo." } },
              { scene: "s3-nick-piano", strip: "He<b>'s</b> play<b class='m'>ing</b> the piano.", line: { text: "And Nick? He's playing the piano." } },
              { scene: "hw-they-kite", strip: "They<b>'re</b> fly<b class='m'>ing</b> a kite.", line: { text: "They're flying a kite." } },
              { scene: "kid-girl-book", strip: "I<b>'m</b> read<b class='m'>ing</b> a book.", line: { text: "I'm reading a book.", who: "kim" } },
              { scene: "areyou-girl-boy-piano", strip: "You<b>'re</b> play<b class='m'>ing</b> the piano.", line: { text: "You're playing the piano!" } },
              { scene: "scene-town", strip: "I<b>'m</b> · You<b>'re</b> · He<b>'s</b> · She<b>'s</b> · They<b>'re</b><br>+ play<b class='m'>ing</b>", line: { text: "Now… playing, reading, flying. Listen for the I-N-G! Tap and listen!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "I'm reading", img: "kid-girl-book", full: "I am reading a book.", short: "I'm reading a book.", rest: "a book.", who: "kim" },
              { chunk: "You're playing", img: "areyou-girl-boy-piano", full: "You are playing the piano.", short: "You're playing the piano.", rest: "the piano." },
              { chunk: "He's riding", img: "s3b-nick-bike", full: "He is riding a bike.", short: "He's riding a bike.", rest: "a bike." },
              { chunk: "She's taking", img: "s3-anna-photo", full: "She is taking a photo.", short: "She's taking a photo.", rest: "a photo." },
              { chunk: "They're flying", img: "hw-they-kite", full: "They are flying a kite.", short: "They're flying a kite.", rest: "a kite." }
            ] },

          /* P1 · Listening — a wrong sentence has the wrong person or the wrong hobby, never both */
          { type: "choose", id: "g-p1", skill: "L", title: "Right or silly?", layout: "mark",
            intro: "Look and listen. Is it right? Tap tick. Is it silly? Tap cross!",
            items: [
              fit("kid-boy-bike", "He's riding a bike.", true),
              fit("kid-girl-guitar", "She's playing the piano.", false, "She's playing the guitar."),
              fit("kid-they-music", "They're listening to music.", true),
              fit("kid-boy-tv", "He's reading a book.", false, "He's watching TV."),
              fit("kid-girl-photo", "He's taking a photo.", false, "She's taking a photo."),
              fit("kid-they-kite", "They're flying a kite.", true),
              fit("kid-girl-book", "She's reading a book.", true),
              fit("kid-boy-guitar", "They're playing the guitar.", false, "He's playing the guitar.")
            ] },

          /* P2 · Speaking — the full sentence */
          Object.assign({ type: "answer", id: "g-p2", skill: "S", title: "Photo album",
            intro: "Open the photo album. What are they doing? Say the full sentence!", doneLine: "Well done! What a nice album!",
            items: [
              doing("s3b-nick-photo", "he", "photo"), doing("s3-tom-kite", "he", "kite"),
              doing("s3b-anna-piano", "she", "piano"), doing("s3-may-music", "she", "music"),
              doing("s3b-tom-may-bike", "they", "bike"), doing("kid-they-tv", "they", "tv")
            ] }, SPEAK),
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Right or silly?"], ["g-p2", "🗣️ Photo album"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "What are you doing?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "s3b-anna-bike", line: { text: "Ring, ring! Let's call Anna." } },
              { scene: "s3b-anna-bike", strip: "<span class='q'>What are you doing?</span>", line: { text: "Hi, Anna! What are you doing?" } },
              { scene: "s3b-anna-bike", strip: "<span class='q'>What are you doing?</span><br><b>I'm riding</b> a bike.", line: { text: "I'm riding a bike.", who: "kim" } },
              { scene: "s3-mum-book", strip: "<span class='q'>What is she doing?</span><br><b>She's reading</b> a book.", line: { text: "What is she doing? She's reading a book." } },
              { scene: "s3b-nick-bike", strip: "<span class='q'>What is he doing?</span><br><b>He's riding</b> a bike.", line: { text: "What is he doing? He's riding a bike." } },
              { scene: "s3b-tom-may-piano", strip: "<span class='q'>What are they doing?</span><br><b>They're playing</b> the piano.", line: { text: "What are they doing? They're playing the piano." } },
              { scene: "scene-town", strip: "<span class='q'>What <b>are you</b> doing?</span> → <b>I'm</b> …<br><span class='q'>What <b>is he</b> doing?</span> → <b>He's</b> …", line: { text: "What are you doing? I'm. What is he doing? He's. Now tap and listen!" } }
            ] },
          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "s3b-anna-bike", q: "What are you doing?", a: "I'm riding a bike.", chunk: "I'm riding" },
              { img: "s3-dad-tv", q: "What is he doing?", a: "He's watching TV.", chunk: "He's watching" },
              { img: "s3-mum-book", q: "What is she doing?", a: "She's reading a book.", chunk: "She's reading" },
              { img: "s3b-tom-may-piano", q: "What are they doing?", a: "They're playing the piano.", chunk: "They're playing" }
            ] },

          /* P1 · Listening — new friends, one hobby each; Sam (the piano) is never called */
          { type: "names", id: "f-p1", skill: "L", title: "Find the friends",
            intro: "Listen to the phone call. Who is it? Tap the right friend. The name goes there!",
            kids: [
              { id: "pat", img: "hw1-pat-guitar", foods: ["guitar"] }, { id: "mark", img: "hw1-mark-photo", foods: ["photo"] },
              { id: "hugo", img: "ex5-3-hugo-kite", foods: ["kite"] }, { id: "jill", img: "kid-girl2-music", foods: ["music"] },
              { id: "alice", img: "hw1-alice-bike", foods: ["bike"] }, { id: "sam", img: "ex5-vd-sam-piano", foods: ["piano"] }
            ],
            rounds: [
              { name: "Pat", kid: "pat", q: "What are you doing, Pat?", a: "I'm playing the guitar." },
              { name: "Mark", kid: "mark", q: "What are you doing, Mark?", a: "I'm taking a photo." },
              { name: "Hugo", kid: "hugo", q: "What are you doing, Hugo?", a: "I'm flying a kite." },
              { name: "Jill", kid: "jill", q: "What are you doing, Jill?", a: "I'm listening to music." },
              { name: "Alice", kid: "alice", q: "What are you doing, Alice?", a: "I'm riding a bike." }
            ] },

          /* P2 · Speaking — open the door, then answer */
          Object.assign({ type: "answer", id: "f-p2", skill: "S", title: "Behind the door", style: "garage",
            intro: "Tap the door. Who is behind it? Listen to my question and answer!", doorLine: "Tap the door!",
            items: [
              doing("s3-dad-tv", "he", "tv"), doing("now-tom-music", "he", "music"),
              doing("kid-girl-bike", "she", "bike"), doing("s3-sister-guitar", "she", "guitar"),
              doing("kid-they-photo", "they", "photo"), doing("kid-they-piano", "they", "piano")
            ] }, SPEAK),
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📞 Find the friends"], ["f-p2", "🚪 Behind the door"]] }
        ]
      }
    ]
  };
})();
