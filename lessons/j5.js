/* EXPLORE Homework — Lesson pack
 * Unit J · Lesson 5 — Star Wall (revision: Listening, Speaking, Reading & Writing) · map: explore-unit-j/MAP-UNIT-J.md (Huy approved 27/12/2026)
 * Pictures: assets/j5/img, put together from the class pictures (explore-unit-j/scripts/j2_j5_images.py) + @j1, @j3, @j4. No generated pictures.
 * Idea: a badge = can · a photo = happening now (-ing). "Tom can jump, but now he's listening to music."
 * The "can …, but now …" sentences are new (not the class ones). Speaking mixes the can check and the -ing check (branch engine-can).
 */
(function () {
  const A = (k, say) => ({ label: k, img: "@j1/img/act-" + k, say: say || [" " + k], group: "solo" });
  const H = (label, k, say) => ({ label, img: "@j3/img/pa-" + k, say, group: "team" });
  const W = {
    walk: A("walk"), run: A("run", [" run", " ran "]), jump: A("jump"), swim: A("swim"), fly: A("fly", [" fly", "flies"]),
    sing: A("sing"), dance: A("dance"), wave: A("wave"), draw: A("draw"), paint: A("paint"),
    tv: H("watch TV", "tv", ["watch tv", "watching tv"]), music: H("listen to music", "music", ["listen to music", "listening to music"]),
    kite: H("fly a kite", "kite", ["fly a kite", "flying a kite"]), bike: H("ride a bike", "bike", ["ride a bike", "riding a bike"]),
    photo: H("take a photo", "photo", ["take a photo", "taking a photo"]), book: H("read a book", "book", ["read a book", "reading a book"]),
    guitar: H("play the guitar", "guitar", ["play the guitar", "playing the guitar"]), piano: H("play the piano", "piano", ["play the piano", "playing the piano"])
  };
  const ALL = Object.keys(W);
  /* "One word or a word team?": the card shows the action word only (swim · ride) */
  const CAP = ["swim", "run", "draw", "jump", "sing", "paint", "bike", "guitar", "book", "tv", "photo", "music"];
  CAP.forEach((k) => { W["c-" + k] = Object.assign({}, W[k], { img: "cap-" + k }); });
  const G = (label, img) => ({ label, img, phrase: true });
  const O = (label, say) => ({ label, say, phrase: true });
  Object.assign(W, { "t-solo": G("one word", "t-solo"), "t-team": G("word team", "t-team"),
    can: G("can"), is: G("is"), are: G("are"), paints: G("paints"), painting: G("painting"), playing: G("playing"), play: G("play"), plays: G("plays"), swimming: G("swimming"), swims: G("swims"),
    "o-guitar": O("the guitar", [" the guitar"]), "o-book": O("a book", [" a book"]), "o-bike": O("a bike", [" a bike"]), "o-music": O("to music", [" to music", " to the music"]) });
  const VERBS = ["playing", "watching", "listening", "reading", "taking", "flying", "riding"];
  const ING = { guitar: "playing", book: "reading", bike: "riding", music: "listening" };
  const PR = { he: "He", she: "She", it: "It", they: "They" }, LOOK = { he: "Look at him!", she: "Look at her!", it: "Look at it!", they: "Look at them!" };
  const NOW = { he: "What is he doing?", she: "What is she doing?", they: "What are they doing?" };
  const badge = (img, s, w) => ({ s, img, can: true, foods: [w], q: LOOK[s], model: `${PR[s]} can ${w}.` });
  const photo = (img, s, k) => ({ s, img, q: NOW[s], verb: ING[k], foods: ["o-" + k] });
  const SPEAK = { checkVerb: true, ing: true, verbSet: VERBS, verbLine: "Look again! What's the action?", foodLine: "Look at the picture again. Try again!" };
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const match = (q, a, ok, fix) => ({ prompt: { say: [q, { text: a, who: "kim" }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix });
  const ING_ = "<b class='m'>ing</b>";

  window.LESSON = {
    id: "J5",
    unit: "Unit J · Actions & hobbies",
    title: "Star Wall",
    subtitle: "Lesson 5 · Integrated revision",
    skills: ["L", "S", "R", "W"],
    img: "assets/j5/img/",
    aud: "assets/j5/audio/",
    finishLine: "Hooray! You are a star!",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: "t-solo",     awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "badge-run",  awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "@j3/img/s3b-nick-bike", awning: "#4aa3a2" }
    ],
    mapDeco: [{ img: "@j1/img/act-sing", x: 72, y: 6, r: 8 }, { img: "@j3/img/obj-guitar", x: 6, y: 46, r: -8 }, { img: "@j1/img/act-run", x: 80, y: 80, r: 6 }],
    words: W,
    confusable: { walk: "run", run: "walk", draw: "paint", paint: "draw", swim: "fly", fly: "swim", kite: "bike", jump: "run", sing: "dance", dance: "sing", wave: "dance",
      guitar: "piano", piano: "guitar", tv: "music", music: "tv", book: "photo", photo: "book", bike: "kite" },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "The Star Wall",
            cues: [
              { scene: "wall-all", line: { text: "Wow! This is our Star Wall!", who: "kim" } },
              { scene: "wall-badges", line: { text: "Look at the badges." } },
              { scene: "wall-badges", focus: { x: 6, y: 6, w: 88, h: 46 }, strip: "walk · run · jump · swim · fly", line: { text: "Walk, run, jump, swim, fly." } },
              { scene: "wall-badges", focus: { x: 6, y: 48, w: 88, h: 46 }, strip: "sing · dance · wave · draw · paint", line: { text: "Sing, dance, wave, draw, paint." } },
              { scene: "wall-photos", line: { text: "Now look at the photos." } },
              { scene: "wall-photos", focus: { x: 8, y: 6, w: 84, h: 46 }, strip: "watch TV · listen to music<br>fly a kite · ride a bike", line: { text: "Watch TV. Listen to music. Fly a kite. Ride a bike." } },
              { scene: "wall-photos", focus: { x: 8, y: 48, w: 84, h: 46 }, strip: "take a photo · read a book<br>play the guitar · play the piano", line: { text: "Take a photo. Read a book. Play the guitar. Play the piano." } },
              { scene: "wall-all", strip: "<b>swim</b> → one word ⭐<br><b>ride a bike</b> → a word team ⭐⭐⭐", line: { text: "Swim is one word. Ride a bike is a word team! Now you try." } }
            ] },

          /* P1 · Reading — which words need friends? */
          { type: "sort", id: "v-p1", skill: "R", title: "One word or a word team?", showWords: false,
            intro: "Read the word. Look at the picture. One word? Or does it need more words? Tap the right box!",
            trays: [{ id: "solo", label: "ONE WORD", start: "t-solo", say: "One word: swim, run, draw, jump, sing, paint." },
                    { id: "team", label: "WORD TEAM", start: "t-team", say: "A word team: ride a bike, play the guitar, read a book, watch TV, take a photo, listen to music." }],
            items: CAP.map((k) => "c-" + k), doneLine: "Well done!" },

          /* P2 · Listening — both sets mixed */
          { type: "bubbles", id: "v-p2", skill: "L", title: "Pop the star", instruction: "Listen. Pop the right star!",
            intro: "Listen to the word. Then pop the right star!", pool: ALL,
            targets: ["fly", "kite", "guitar", "piano", "wave", "music", "walk", "photo"], options: 3 },

          /* P3 · Writing — letters mixed up; from a word team only the last word */
          { type: "spell", id: "v-p3", skill: "W", title: "Star labels",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: [{ word: "dance", gaps: "all" }, { word: "paint", gaps: "all" }, { word: "walk", gaps: "all" }, { word: "draw", gaps: "all" },
                    { word: "guitar", text: "guitar", gaps: "all" }, { word: "photo", text: "photo", gaps: "all" }, { word: "music", text: "music", gaps: "all" }, { word: "piano", text: "piano", gaps: "all" }] },
          { type: "recap", id: "v-recap", title: "Your star words", heading: "All your star words", words: ALL, landCols: 9,
            scores: [["v-p1", "📖 One word or a word team?"], ["v-p2", "👂 Pop the star"], ["v-p3", "🔤 Star labels"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Badge or photo?",
            cues: [
              { scene: "star-tom", focus: { x: 8, y: 6, w: 42, h: 88 }, strip: "🏅 He <b>can</b> jump.", line: { text: "This is Tom's badge. He can jump." } },
              { scene: "star-tom", focus: { x: 48, y: 8, w: 46, h: 84 }, strip: "📷 He<b>'s</b> listen" + ING_ + " to music.", line: { text: "And this is his photo. What is he doing now? He's listening to music." } },
              { scene: "star-tom", strip: "Tom <b>can</b> jump, <b>but now</b> he<b>'s</b> listen" + ING_ + " to music.", line: { text: "Tom can jump, but now he's listening to music." } },
              { scene: "star-anna-walk", strip: "Anna <b>can</b> sing, <b>but now</b> she<b>'s</b> walk" + ING_ + ".", line: { text: "Anna can sing, but now she's walking." } },
              { scene: "wall-all", strip: "🏅 badge → <b>can</b> + jump<br>📷 photo → <b>is / are</b> + jump" + ING_, line: { text: "A badge… can. A photo… now, I-N-G!" } }
            ] },

          /* P1 · Speaking — three badges (can), three photos (-ing) */
          Object.assign({ type: "answer", id: "g-p1", skill: "S", title: "Badge or photo?",
            intro: "Look! A badge? Say what they can do. A photo? Say what they're doing now!", doneLine: "Well done! What a star!",
            items: [
              badge("badge-run", "he", "run"), badge("badge-sing", "she", "sing"), badge("badge-swim", "it", "swim"),
              photo("photo-book", "he", "book"), photo("photo-bike", "she", "bike"), photo("photo-guitar", "they", "guitar")
            ] }, SPEAK),

          /* P2 · Reading */
          { type: "gaptext", id: "g-p2", skill: "R", title: "Read the star wall", heading: "The Star Wall", wordsOnly: true, showPic: true,
            intro: "Look at the badge and the photo. Tap the word that fits the gap!",
            pages: [
              { img: "star-may", text: "May can {paint|paints,painting}, but now she {is|can,are} watching TV.", line: "May can paint, but now she is watching TV." },
              { img: "star-anna", text: "Anna {can|is,are} draw, but now she is {playing|play,plays} the piano.", line: "Anna can draw, but now she is playing the piano." },
              { img: "star-nick", text: "Nick {can|is,are} run, but now he is {swimming|swim,swims}.", line: "Nick can run, but now he is swimming." }
            ] },

          /* P3 · Writing */
          { type: "build", id: "g-p3", skill: "W", title: "Write about a star",
            intro: "Badge or photo? Look and build the sentence!",
            items: [
              { img: "badge-tom-dance", tiles: ["Tom", "can", "dance."], decoys: ["dances.", "is"], whyWrong: { "dances.": "After can, no S!", "is": "A badge… can!" } },
              { img: "badge-they-sing", tiles: ["They", "can", "sing."], decoys: ["singing.", "are"], whyWrong: { "singing.": "Can… sing. No I-N-G!", "are": "A badge… can!" } },
              { img: "photo-tom-photo", tiles: ["He's", "taking", "a photo."], decoys: ["He", "take"], whyWrong: { "He": "He's! Two parts!", "take": "Now… I-N-G!" } },
              { img: "photo-may-piano", tiles: ["She's", "playing", "the piano."], decoys: ["She", "play"], whyWrong: { "She": "She's! Two parts!", "play": "Now… I-N-G!" } },
              { img: "star-nick-bike", tiles: ["Nick can", "draw,", "but now", "he's riding", "a bike."], decoys: ["draws,", "he riding"], whyWrong: { "draws,": "After can, no S!", "he riding": "He's riding! Two parts!" } },
              { img: "star-anna-photo", tiles: ["Anna can", "paint,", "but now", "she's taking", "a photo."], decoys: ["painting,", "she take"], whyWrong: { "painting,": "Can… paint. No I-N-G!", "she take": "She's taking! Two parts!" } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "🗣️ Badge or photo?"], ["g-p2", "📖 Read the star wall"], ["g-p3", "✏️ Write about a star"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Can, Is, Are or What?",
            cues: [
              { scene: "star-nick-bike", focus: { x: 8, y: 6, w: 42, h: 88 }, strip: "<span class='q'><b>Can</b> he draw?</span><br>Yes, he <b>can</b>.", line: { text: "Can he draw? Yes, he can." } },
              { scene: "star-nick-bike", focus: { x: 48, y: 8, w: 46, h: 84 }, strip: "<span class='q'><b>Is</b> he riding a bike?</span><br>Yes, he <b>is</b>.", line: { text: "Is he riding a bike? Yes, he is." } },
              { scene: "star-nick-bike", focus: { x: 48, y: 8, w: 46, h: 84 }, strip: "<span class='q'><b>What</b> is he doing?</span><br>He's <b>riding a bike</b>.", line: { text: "What is he doing? He's riding a bike." } },
              { scene: "@j4/img/areyou-girl-boy-book", strip: "<span class='q'><b>Are you</b> reading a book?</span><br>Yes, <b>I am</b>.", line: { text: "Are you reading a book? Yes, I am." } },
              { scene: "wall-all", strip: "<b>Can</b> → can / can't · <b>Is</b> → is / isn't<br><b>Are you</b> → I am / I'm not · <b>What</b> → tell me!", line: { text: "Listen to the first word: can, is, are or what!" } }
            ] },

          /* P1 · Listening — the question word and the answer must go together */
          { type: "choose", id: "f-p1", skill: "L", title: "Does it match?", layout: "mark",
            intro: "Listen to the question and the answer. Do they match? Tap tick or cross!",
            items: [
              match("Can he swim?", "Yes, he can.", true),
              match("Is she reading a book?", "Yes, she can.", false, "Yes, she is."),
              match("What is he doing?", "He's flying a kite.", true),
              match("Can you dance?", "Yes, I am.", false, "Yes, I can."),
              match("Are you watching TV?", "No, I'm not.", true),
              match("What are they doing?", "Yes, they are.", false, "They're flying a kite."),
              match("Is he playing the piano?", "No, he isn't.", true),
              match("Can she draw?", "No, she isn't.", false, "No, she can't.")
            ] },

          /* P2 · Speaking — four kinds of question */
          Object.assign({ type: "answer", id: "f-p2", skill: "S", title: "Star path", board: true, sNot: true, home: "⭐",
            intro: "Listen to the first word: can, is, are or what! Look and answer. Go to the star!",
            items: [
              { s: "she", img: "hw1-sue-run", q: "Can she run?", short: "Yes, she can." },
              { s: "he", img: "@j2/img/hw3-1", q: "Can he swim?", short: "No, he can't." },
              { s: "she", img: "hw1-alice-kite", q: "Is she riding a bike?", short: "No, she isn't." },
              { s: "he", img: "@j3/img/hw1-pat-guitar", q: "What is he doing?", verb: "playing", foods: ["o-guitar"] },
              { s: "they", img: "@j3/img/kid-they-music", q: "What are they doing?", verb: "listening", foods: ["o-music"] },
              { s: "i", img: "@j3/img/obj-tv", q: "Are you watching TV?", short: "No, I'm not.", any: true, model: "Yes, I am. Or: No, I'm not.",
                shortLine: "Say: Yes, I am! Or: No, I'm not!", ynLine: "Yes or no? What are you doing now?" }
            ] }, SPEAK),
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Does it match?"], ["f-p2", "⭐ Star path"]] }
        ]
      }
    ]
  };
})();
