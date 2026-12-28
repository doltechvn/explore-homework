/* EXPLORE Homework — Lesson pack
 * Unit J · Lesson 4 — Kim's Album (Reading & Writing) · map: explore-unit-j/MAP-UNIT-J.md (Huy approved 27/12/2026)
 * Skills R, W only: the word / sentence is read aloud only after the answer.
 * Pictures: assets/j4/img + J3's (@j3), cut from the class pictures (explore-unit-j/scripts/j2_j5_images.py). No generated pictures.
 * Rules: the whole phrase with a / the / to · is / are + -ing always together (ride → riding: no e) · no can (only as a wrong answer) ·
 *   no "Are they …ing?". "Yes, he's." · "Yes, he can." · "Yes, you are." are the STS errors.
 */
(function () {
  const P3 = (n) => "@j3/img/" + n;
  const W = {
    guitar: { label: "play the guitar", spell: "play the g[ui]tar",  img: P3("pa-guitar"), group: "the" },
    piano:  { label: "play the piano",  spell: "play the p[ia]no",   img: P3("pa-piano"),  group: "the" },
    tv:     { label: "watch TV",        spell: "wa[tch] TV",         img: P3("pa-tv"),     group: "none" },
    music:  { label: "listen to music", spell: "lis[t]en to music",  img: P3("pa-music"),  group: "to" },
    book:   { label: "read a book",     spell: "r[ea]d a b[oo]k",    img: P3("pa-book"),   group: "a" },
    photo:  { label: "take a photo",    spell: "take a [ph]oto",     img: P3("pa-photo"),  group: "a" },
    kite:   { label: "fly a kite",      spell: "fl[y] a k[i]t[e]",   img: P3("pa-kite"),   group: "a" },
    bike:   { label: "ride a bike",     spell: "r[i]d[e] a b[i]k[e]", img: P3("pa-bike"),  group: "a" }
  };
  const HOBBIES = Object.keys(W);
  /* "A, the or to?": the card shows the phrase with a hole; the whole phrase comes after the right box */
  HOBBIES.forEach((k) => { W["x-" + k] = { label: W[k].label, img: "gap-" + k, group: W[k].group }; });
  const G = (label, img) => ({ label, img, phrase: true });
  Object.assign(W, { "t-a": G("a", "t-a"), "t-the": G("the", "t-the"), "t-to": G("to", "t-to"), "t-none": G("no word", "t-none"),
    is: G("is"), are: G("are"), am: G("am"), can: G("can"), read: G("read"), reading: G("reading"), ride: G("ride"), riding: G("riding"), play: G("play"), playing: G("playing"), watching: G("watching") });
  /* gaps = the letters `part` of the phrase, from its first place */
  const sp = (word, parts, decoys) => {
    const t = W[word].label, gaps = [];
    parts.forEach(([ctx, letters]) => { const at = t.indexOf(ctx); [...letters].forEach((c) => { let k = at; while (t[k] !== c || gaps.includes(k)) k++; gaps.push(k); }); });
    return { word, gaps: gaps.sort((a, b) => a - b), decoys };
  };
  const qa = (img, q, a, b, c) => ({ prompt: { img, text: q, say: [q, a] }, opts: [{ text: a }, { text: b }, { text: c }], answer: 0 });

  window.LESSON = {
    id: "J4",
    unit: "Unit J · Actions & hobbies",
    title: "Kim's Album",
    subtitle: "Lesson 4 · What are you doing? (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/j4/img/",
    aud: "assets/j4/audio/",
    finishLine: "Hooray! You finished Kim's album!",
    wordCards: "below",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: P3("pa-book"),        awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "ex10-tom-piano",     awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "areyou-boy-girl-bike", awning: "#4aa3a2" }
    ],
    focus: { "@j3/img/scene-town": { x: 0, y: 4, w: 100, h: 90 } },
    mapDeco: [{ img: P3("obj-photo"), x: 72, y: 6, r: 8 }, { img: P3("obj-book"), x: 6, y: 46, r: -8 }, { img: P3("obj-piano"), x: 80, y: 80, r: 6 }],
    words: W,
    confusable: { guitar: "piano", piano: "guitar", tv: "music", music: "tv", book: "photo", photo: "book", kite: "bike", bike: "kite" },
    /* J3's town, now with phrases to read */
    street: {
      scene: P3("scene-town"),
      name: "The town",
      carts: [
        { id: "up",    name: "Upstairs",   scene: P3("town-up"),    foods: ["guitar", "piano"], hot: { x: 4,  y: 9,  w: 40, h: 29 } },
        { id: "down",  name: "Downstairs", scene: P3("town-down"),  foods: ["tv", "music"],     hot: { x: 4,  y: 46, w: 41, h: 38 } },
        { id: "bench", name: "The bench",  scene: P3("town-bench"), foods: ["book", "photo"],   hot: { x: 51, y: 57, w: 29, h: 32 } },
        { id: "hill",  name: "The hill",   scene: P3("town-hill"),  foods: ["kite"],            hot: { x: 70, y: 11, w: 28, h: 43 } },
        { id: "path",  name: "The path",   scene: P3("town-path"),  foods: ["bike"],            hot: { x: 82, y: 57, w: 16, h: 34 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Kim's photos", skipLabel: "Go to the town ▶",
            cues: [
              { scene: P3("scene-town"), line: { text: "I've got lots of photos of our town. Let's read!", who: "kim" } },
              { scene: P3("kid-boy-photo"), strip: "take a <b>ph</b>oto", line: { text: "Take a photo. P and H… photo!" } },
              { scene: P3("kid-girl-tv"), strip: "wa<b>tch</b> TV", line: { text: "Watch TV. T, C, H." } },
              { scene: P3("kid-girl-music"), strip: "lis<b>t</b>en <b class='m'>to</b> music", line: { text: "Listen to music. We don't say the T in listen!" } },
              { scene: P3("kid-boy-guitar"), strip: "play <b class='m'>the</b> g<b>ui</b>tar", line: { text: "Play the guitar. U and I." } },
              { scene: P3("kid-girl-piano"), strip: "play <b class='m'>the</b> p<b>ia</b>no", line: { text: "Play the piano. I and A." } },
              { scene: P3("kid-boy-bike"), strip: "r<b>i</b>d<b>e</b> <b class='m'>a</b> b<b>i</b>k<b>e</b>", line: { text: "Ride a bike. I… and E at the end." } },
              { scene: P3("kid-girl-kite"), strip: "fl<b>y</b> <b class='m'>a</b> k<b>i</b>t<b>e</b>", line: { text: "Fly a kite. The same: I… and E." } },
              { scene: P3("kid-girl-book"), strip: "r<b>ea</b>d <b class='m'>a</b> b<b>oo</b>k", line: { text: "Read a book. E, A… and two Os." } },
              { scene: P3("scene-town"), strip: "<b class='m'>a</b> kite · <b class='m'>the</b> piano · <b class='m'>to</b> music", line: { text: "Don't forget the little words: a, the, to! Now tap a place and read." } }
            ] },
          { type: "explore", id: "v-explore", title: "Read around town", instruction: "Tap a place. Read the words, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — the STS errors "play guitar", "listen music" */
          { type: "sort", id: "v-p1", skill: "R", title: "A, the or to?", showWords: false,
            intro: "Read the words. Is a little word missing? Tap the right box!",
            trays: [{ id: "a", label: "A", start: "t-a", say: "A! Fly a kite, ride a bike, take a photo, read a book." },
                    { id: "the", label: "THE", start: "t-the", say: "The! Play the guitar, play the piano." },
                    { id: "to", label: "TO", start: "t-to", say: "To! Listen to music." },
                    { id: "none", label: "NO WORD", start: "t-none", say: "No word! Watch TV." }],
            items: HOBBIES.map((k) => "x-" + k), doneLine: "Well done!" },

          /* P2 · Writing — the tricky letters of each phrase */
          { type: "spell", id: "v-p2", skill: "W", title: "Photo labels",
            intro: "Look at the photo. Tap the missing letters!",
            items: [
              sp("photo", [["photo", "ph"]], "f"),
              sp("guitar", [["guitar", "ui"]], "e"),
              sp("piano", [["piano", "ia"]], "e"),
              sp("tv", [["watch", "tch"]], "s"),
              sp("music", [["listen", "st"]], "c"),
              sp("bike", [["ride", "ie"]], "a"),
              sp("kite", [["kite", "ie"]], "y"),
              sp("book", [["read", "ea"]], "y")
            ] },
          { type: "recap", id: "v-recap", title: "Your hobby words", heading: "Hobby words", words: HOBBIES,
            scores: [["v-p1", "📖 A, the or to?"], ["v-p2", "🏷️ Photo labels"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Two parts together", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: P3("s3b-nick-bike"), strip: "He <b>is</b> rid<b class='m'>ing</b> a bike.", line: { text: "Read with me. He is riding a bike." } },
              { scene: P3("s3b-nick-bike"), strip: "<b>is</b> + rid<b class='m'>ing</b>", line: { text: "Is… riding. Two parts! They always go together." } },
              { scene: P3("s3b-nick-bike"), strip: "ride → rid<s>e</s> → rid<b class='m'>ing</b>", line: { text: "Ride… riding. Goodbye, E!" } },
              { scene: P3("s3-anna-photo"), strip: "take → tak<b class='m'>ing</b><br>She <b>is</b> tak<b class='m'>ing</b> a photo.", line: { text: "Take… taking. She is taking a photo." } },
              { scene: P3("s3b-tom-may-piano"), strip: "They <b>are</b> play<b class='m'>ing</b> the piano.", line: { text: "They are playing the piano. They… are!" } },
              { scene: P3("scene-town"), strip: "He / She <b>is</b> + …<b class='m'>ing</b><br>They <b>are</b> + …<b class='m'>ing</b>", line: { text: "He is, she is, they are. Now tap and read!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "He is riding", img: P3("s3b-nick-bike"), full: "He is riding a bike.", short: "He's riding a bike.", rest: "a bike." },
              { chunk: "She is taking", img: P3("s3-anna-photo"), full: "She is taking a photo.", short: "She's taking a photo.", rest: "a photo." },
              { chunk: "They are playing", img: P3("s3b-tom-may-piano"), full: "They are playing the piano.", short: "They're playing the piano.", rest: "the piano." }
            ] },

          /* P1 · Reading — is / are / the -ing word */
          { type: "gaptext", id: "g-p1", skill: "R", title: "My album", heading: "Kim's album", wordsOnly: true, showPic: true,
            intro: "Read about my photos. Tap the word that fits the gap!",
            pages: [
              { img: "ex7-photo-1", text: "Look at the park! The girl {is|are,am} flying a kite. The two friends are {reading|read,riding} a book.",
                line: "Look at the park! The girl is flying a kite. The two friends are reading a book." },
              { img: "ex7-photo-2", text: "Look at the boy! He is {riding|ride,reading} a bike. The two friends {are|is,am} taking a photo.",
                line: "Look at the boy! He is riding a bike. The two friends are taking a photo." },
              { img: P3("kid-they-piano"), text: "They {are|is,am} at home. They are {playing|play,watching} the piano.",
                line: "They are at home. They are playing the piano." }
            ] },

          /* P2 · Writing — decoys: no is / are, no -ing, "rideing" */
          { type: "build", id: "g-p2", skill: "W", title: "Write the caption",
            intro: "Look at the photo. What is happening now? Build the sentence!",
            items: [
              { img: "ex10-tom-piano", tiles: ["He is", "playing", "the piano."], decoys: ["He", "play"], whyWrong: { "He": "He… is! Two parts!", "play": "Now… I-N-G!" } },
              { img: "ex10-brother-photo", tiles: ["He is", "taking", "a photo."], decoys: ["He", "takeing"], whyWrong: { "He": "He… is! Two parts!", "takeing": "Take… taking. Goodbye, E!" } },
              { img: "kid-boy2-kite", tiles: ["He is", "flying", "a kite."], decoys: ["He can", "flies"], whyWrong: { "He can": "What is he doing now?", "flies": "Now… I-N-G!" } },
              { img: P3("kid-they-bike"), tiles: ["They are", "riding", "a bike."], decoys: ["They is", "rideing"], whyWrong: { "They is": "They… are!", "rideing": "Ride… riding. Goodbye, E!" } },
              { img: P3("kid-girl2-music"), tiles: ["She is", "listening", "to music."], decoys: ["listen", "music."], whyWrong: { "listen": "Now… I-N-G!", "music.": "Listening… to music!" } },
              { img: P3("kid-girl-tv"), tiles: ["She is", "watching", "TV."], decoys: ["She", "watch"], whyWrong: { "She": "She… is! Two parts!", "watch": "Now… I-N-G!" } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 My album"], ["g-p2", "✏️ Write the caption"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: P3("s3-dad-tv"), q: "Is he watching TV?", a: "Yes, he is.", chunk: "Yes, he is." },
              { img: P3("s3-mum-book"), q: "Is she playing the piano?", a: "No, she isn't.", chunk: "No, she isn't." },
              { img: "areyou-girl-boy-book", q: "Are you reading a book?", a: "Yes, I am.", chunk: "Yes, I am." },
              { img: P3("areyou-girl-boy-piano"), q: "Are you watching TV?", a: "No, I'm not.", chunk: "No, I'm not." }
            ] },
          { type: "choose", id: "f-p1", skill: "R", title: "Text Kim back", layout: "stack",
            intro: "Read the message. Look at the picture. Tap the right answer!",
            items: [
              qa(P3("kid-boy-kite"), "Is he flying a kite?", "Yes, he is.", "Yes, he's.", "Yes, he can."),
              qa(P3("kid-girl-piano"), "Is she playing the guitar?", "No, she isn't.", "Yes, she is.", "No, she can't."),
              qa("areyou-boy-girl-bike", "Are you riding a bike?", "Yes, I am.", "Yes, you are.", "No, I'm not."),
              qa(P3("areyou-girl-boy-piano"), "Are you playing the guitar?", "No, I'm not.", "No, you aren't.", "Yes, I am."),
              qa(P3("kid-boy-tv"), "Is he watching TV?", "Yes, he is.", "Yes, he's.", "No, he isn't."),
              qa("areyou-girl-boy-photo", "Are you taking a photo?", "Yes, I am.", "Yes, you are.", "Yes, I can.")
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "💬 Text Kim back"]] }
        ]
      }
    ]
  };
})();
