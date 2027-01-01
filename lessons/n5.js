/* EXPLORE Homework — Lesson pack
 * Unit N · Lesson 5 — Our Beach Day (revision: Listening, Speaking, Reading & Writing) · map: explore-unit-n/MAP-UNIT-N.md (Huy approved 31/12/2026)
 * Pictures: @n1–@n4 + assets/n5/img, the class story scenes of N5 and ♥ / ✗ badges drawn by code (explore-unit-n/scripts/n5_images.py). No generated pictures.
 * Rules: NOW = is / are …ing · ♥ = I like …ing, ✗ = I don't like …ing (only with I, no "Do you like …?") · the class errors "I'm like swimming", "I like swim" are the wrong answers ·
 *   after No, the true sentence · the last question is about the child: every true answer is right.
 * Not asked again from the paper homework: 13 shells · sand in the cup · She isn't flying a kite · They're kicking a ball · I'm swimming / fishing · I don't like swimming.
 */
(function () {
  const N1 = (n) => "@n1/img/" + n, N2 = (n) => "@n2/img/" + n, N3 = (n) => "@n3/img/" + n, N4 = (n) => "@n4/img/" + n;
  const TH = "\\b(?:there|their)(?: is|'s)\\b ", TA = "\\b(?:there|their|they)(?: are| ?'re)\\b ";
  /* say = the whole phrase, so "kicking" is never taken for "throwing" */
  const act = (label, spell, img, say) => ({ label, verb: label.split(" ")[0], spell, img: N3("w-" + img), say });
  const W = {
    sea:       { label: "sea",       spell: "s[ea]",        img: N1("sea") },
    sand:      { label: "sand",      spell: "s[a]nd",       img: N1("sand") },
    shell:     { label: "shell",     spell: "she[ll]",      img: N1("shell") },
    boat:      { label: "boat",      spell: "b[oa]t",       img: N1("boat") },
    fish:      { label: "fish",      spell: "fi[sh]",       img: N1("fish") },
    jellyfish: { label: "jellyfish", spell: "je[ll]yfish",  img: N1("jellyfish") },
    water:     { label: "water",     spell: "wat[er]",      img: N2("water") },
    swimming:  act("swimming", "swi[mm]ing", "swimming", [" swimming"]),
    fishing:   act("fishing", "fi[sh]ing", "fishing", [" fishing"]),
    kite:      act("flying a kite", "fl[y]ing a kite", "kite", ["flying a kite", "flying the kite", "flying kites"]),
    photos:    act("taking photos", "taking [ph]otos", "photos", ["taking photo", "taking a photo", "taking pictures"]),
    kick:      act("kicking a ball", "ki[ck]ing a ball", "kick", ["kicking a ball", "kicking the ball", "kicking a bowl"]),
    throw:     act("throwing a ball", "[th]rowing a ball", "throw", ["throwing a ball", "throwing the ball", "throwing a bowl"]),
    catch:     act("catching a ball", "ca[tch]ing a ball", "catch", ["catching a ball", "catching the ball", "catching a bowl"])
  };
  const ALL = Object.keys(W), ACTS = ALL.slice(7);
  const bucket = (group, ...ids) => ids.map((id) => { W["b-" + id] = Object.assign({}, W[id], { group, phrase: true }); return "b-" + id; });
  const BUCKETS = [...bucket("things", "sand", "shell", "boat", "fish", "jellyfish", "water"), ...bucket("acts", "swimming", "fishing", "kite", "photos", "kick", "catch")];
  W["t-things"] = { label: "things", img: "t-things", phrase: true }; W["t-acts"] = { label: "activities", img: "t-acts", phrase: true };
  /* only for the speaking check: there is / are + number + thing (the N1 way) · the words after "taking" */
  const there = (id, label, img, rx, near) => { W[id] = { label, img, be: true, phrase: true, sayRx: [rx], nearRx: [near], reject: [" fishes"] }; };
  there("k-fish", "eighteen fish", N1("fish-18"), TA + "eighteen fish(?!es)\\b", "\\beighteen\\b|\\bfish\\b");
  there("k-kites", "sixteen kites", N1("kite-16"), TA + "sixteen (?:kite|kid)s?\\b", "\\bsixteen\\b|\\bkites?\\b");
  there("k-water", "water", N2("glass"), TH + "water\\b", "\\bwater\\b");
  /* ♥ / ✗: like or don't like is checked inside the word, because this step mixes it with there is / she's (no polarity check for the whole step) */
  const heart = (id, w, rx, ok) => { W[id] = { label: W[w].label, img: W[w].img, be: true, phrase: true, sayRx: [`\\bi ${ok ? "" : "(?:don'?t|do not) "}(?:really )?like ${rx}`], nearRx: ["\\b" + rx] }; };
  heart("l-kite", "kite", "flying (?:a |the )?kites?\\b", true); heart("l-kick", "kick", "kicking (?:a |the )(?:ball|bowl)\\b", false);
  W.aphotos = { label: "photos", img: N3("w-photos"), phrase: true, say: [" photo", " a photo", " pictures"] };
  /* words for the gaps only */
  Object.entries({ is: "is", are: "are", am: "am", water: "water", waters: "waters", taking: "taking", take: "take", catching: "catching", isnt: "isn't", arent: "aren't", like: "like", amlike: "am like", likes: "likes", flying: "flying", fly: "fly", dontlike: "don't like", notlike: "not like" })
    .forEach(([id, label]) => { W["g-" + id] = { label, phrase: true }; });

  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const match = (q, a, ok, fix) => ({ prompt: { say: [q, { text: a, who: "kim" }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix });
  const IN = "What's in the picture?", HEART = "Look! A heart, or a cross? I like, or I don't like?";
  const ACTION = "What's the action? Don't forget I N G!";
  const ONE = "Just one, or can't count it? There is!", MORE = "More than one? There are!", ING = "Don't forget I N G!", LIKE = "Say: I like! Not: I am like!", CROSSED = "Look at the cross! I don't like!";

  window.LESSON = {
    id: "N5",
    unit: "Unit N · At the beach",
    title: "Our Beach Day",
    subtitle: "Lesson 5 · Integrated revision",
    skills: ["L", "S", "R", "W"],
    img: "assets/n5/img/",
    aud: "assets/n5/audio/",
    teens: true,
    finishLine: "Hooray! What a great beach day!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "item-shells",    awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "item-like-swim", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "item-talk",      awning: "#4aa3a2" }
    ],
    mapDeco: [
      { img: N1("cut-boat"), x: 75, y: 5, r: 4 },
      { img: N3("cut-swim"), x: 5, y: 46, r: -4 },
      { img: N1("cut-shell"), x: 82, y: 80, r: 4 }
    ],

    words: W,
    confusable: { sea: "sand", sand: "sea", shell: "fish", boat: "shell", fish: "jellyfish", jellyfish: "fish", water: "sea", swimming: "fishing", fishing: "swimming", kick: "throw", throw: "catch", catch: "throw", kite: "photos", photos: "kite" },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "A day at the beach",
            cues: [
              { scene: "day-boat", strip: "<b>sea</b> · <b>boat</b>", line: { text: "It's a beach day! Look at the sea! Look at the boat!" } },
              { scene: "day-shell", strip: "<b>sand</b> · <b>shells</b>", line: { text: "Look at the sand! Look at the shells!" } },
              { scene: "day-fish", strip: "<b>jellyfish</b> · <b>fish</b>", line: { text: "Wow! A jellyfish! And fish!" } },
              { scene: "day-water", strip: "There is <b>water</b> in the boat.", line: { text: "Oh no! There is water in the boat!" } },
              { scene: "day-swim", strip: "<b>swimming</b> · <b>fishing</b>", line: { text: "The boy is swimming. The man is fishing." } },
              { scene: "day-kick", strip: "<b>kicking</b> a ball", line: { text: "The boy is kicking a ball." } },
              { scene: "day-throw", strip: "<b>throwing</b> a ball · <b>catching</b> a ball", line: { text: "The girl is throwing a ball. The boy is catching a ball." } },
              { scene: "day-kite", strip: "<b>flying</b> a kite · <b>taking</b> photos", line: { text: "Mark is flying a kite. Jill is taking photos." } },
              { scene: "beach", strip: "<b>THINGS</b> · <b>ACTIVITIES</b>", line: { text: "Things and activities. Now you try!" } }
            ] },

          /* P1 · Reading — two buckets, as in class (Exercise 2) */
          { type: "sort", id: "v-p1", skill: "R", title: "Two buckets", showWords: true,
            intro: "Read the words. Is it a thing, or an activity? Tap the right bucket!",
            trays: [{ id: "things", label: "THINGS", start: "t-things", say: "Sand, shell, boat, fish, jellyfish, water. Things!" },
                    { id: "acts", label: "ACTIVITIES", start: "t-acts", say: "Swimming, fishing, flying a kite, taking photos, kicking a ball, catching a ball. Activities!" }],
            items: BUCKETS, doneLine: "Well done!" },

          /* P2 · Listening — both word sets mixed */
          { type: "bubbles", id: "v-p2", skill: "L", title: "Pop the beach", instruction: "Listen. Pop the right one!",
            intro: "Let's play! Listen. Then pop the right picture!", pool: ALL,
            targets: ["sea", "throw", "jellyfish", "fishing", "sand", "catch", "water", "swimming"], options: 3 },

          /* P3 · Writing — one word of each phrase, letters mixed up */
          { type: "spell", id: "v-p3", skill: "W", title: "Beach signs",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: [
              { word: "boat", gaps: [0, 1, 2, 3] },
              { word: "shell", gaps: [0, 1, 2, 3, 4] },
              { word: "water", gaps: [0, 1, 2, 3, 4] },
              { word: "jellyfish", gaps: [0, 1, 2, 3, 4] },
              { word: "kite", gaps: [0, 1, 2, 3, 4, 5] },       /* flying a kite */
              { word: "photos", gaps: [7, 8, 9, 10, 11, 12] },  /* taking photos */
              { word: "catch", gaps: [0, 1, 2, 3, 4] },         /* catching a ball */
              { word: "swimming", gaps: [0, 1, 2, 3, 4] }       /* swimm|ing */
            ] },

          { type: "recap", id: "v-recap", title: "Your beach words", heading: "All your words", words: ALL, landCols: 7,
            scores: [["v-p1", "📖 Two buckets"], ["v-p2", "👂 Pop the beach"], ["v-p3", "🔤 Beach signs"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Now and I like", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: N1("boat-11"), strip: "There <b>are</b> 11 boats.", line: { text: "There are eleven boats." } },
              { scene: N3("girl-kite"), strip: "<b>NOW</b> → She<b>'s</b> fly<b>ing</b> a kite.", line: { text: "Look, now! She's flying a kite." } },
              { scene: "like-swim", strip: "❤️ I <b>like</b> swimm<b>ing</b>.", line: { text: "I like swimming.", who: "kim" } },
              { scene: "no-fish", strip: "✗ I <b class='m'>don't like</b> fish<b>ing</b>.", line: { text: "I don't like fishing.", who: "kim" } },
              { scene: "like-swim", strip: "<s>I'm like swimming.</s><br>I <b>like</b> swimm<b>ing</b>.", line: { text: "Be careful! Say: I like swimming!" } },
              { scene: "like-photos", strip: "<s>I like take photos.</s><br>I like tak<b>ing</b> photos.", line: { text: "I like taking photos. Don't forget I N G!" } },
              { scene: "beach", strip: "<b>NOW</b> → is / are …ing<br>❤️ → I <b>like</b> …ing<br>✗ → I <b class='m'>don't like</b> …ing", line: { text: "Now: is or are! Heart: I like! Cross: I don't like! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [["There are", N1("item-fish-11"), "There are eleven fish."], ["She is", N3("item-girl-kick"), "She is kicking a ball."], ["I like", "item-like-swim", "I like swimming."], ["I don't like", "item-no-fish", "I don't like fishing."]]
              .map(([chunk, img, full]) => ({ chunk, img, full, short: full, rest: "" })) },

          /* P1 · Speaking — two there is / are, two now, two I like / I don't like */
          { type: "answer", id: "g-p1", skill: "S", title: "Tell Kim",
            intro: "Look and tell me! There is, there are, she's, they're, I like, or I don't like. Say the full sentence!",
            doneLine: "Well done! You told me about our beach day!",
            whoLine: "He, she or they? Look again!", foodLine: "Look at the picture again. Say all the words!",
            items: [
              { s: "pl", img: N1("fish-18"), q: IN, foods: ["k-fish"], model: "There are eighteen fish.", beLine: "More things: there are! How many?" },
              { s: "sg", img: N2("glass"), q: IN, foods: ["k-water"], model: "There is water.", beLine: "You can't count water. Say: there is water!" },
              { s: "she", img: N4("gphotos"), q: "What is she doing?", foods: ["photos"], model: "She's taking photos.", foodLine: ACTION },
              { s: "they", img: N4("twoswim"), q: "What are they doing?", foods: ["swimming"], model: "They're swimming.", foodLine: ACTION },
              { s: "like", img: "like-kite", q: HEART, foods: ["l-kite"], model: "I like flying a kite.", beLine: "Look at the heart! Say: I like!", foodLine: ACTION },
              { s: "likeany", img: "no-kick", q: HEART, foods: ["l-kick"], model: "I don't like kicking a ball.", beLine: "Look at the cross! Say: I don't like!", foodLine: ACTION }
            ] },

          /* P2 · Reading — two photos on each page */
          { type: "gaptext", id: "g-p2", skill: "R", title: "Beach news", heading: "Beach news", wordsOnly: true, showPic: true,
            intro: "Look at the two photos. Read the beach news. Tap the word that fits the gap!",
            pages: [
              { img: "news-1", text: "There {g-are|g-is,g-am} fourteen shells. There {g-is|g-are,g-am} {g-water|g-waters} in the boat.", line: "There are fourteen shells. There is water in the boat." },
              { img: "news-2", text: "She is {g-taking|g-take,g-catching} photos. They {g-arent|g-isnt,g-are} fishing.", line: "She is taking photos. They aren't fishing." },
              { img: "news-3", text: "I {g-like|g-amlike,g-likes} {g-flying|g-fly} a kite. I {g-dontlike|g-like,g-notlike} kicking a ball.", line: "I like flying a kite. I don't like kicking a ball." }
            ] },

          /* P3 · Writing */
          { type: "build", id: "g-p3", skill: "W", title: "Write about the beach",
            intro: "Look at the picture. Build the sentence about the beach!",
            items: [
              { img: N2("n-ball-20"), tiles: ["There are", "twenty", "balls."], decoys: ["There is", "ball."], whyWrong: { "There is": MORE, "ball.": "More than one? Look at the S!" } },
              { img: N2("sand-hat"), tiles: ["There is", "sand", "in the hat."], decoys: ["There are", "a"], whyWrong: { "There are": ONE, a: "You can't count sand. No A!" } },
              { img: N3("girl-throw"), tiles: ["She", "is", "throwing a ball."], decoys: ["are", "throw a ball."], whyWrong: { are: "He or she? Is!", "throw a ball.": ING } },
              { img: N4("twokite"), tiles: ["They", "aren't", "swimming."], decoys: ["isn't", "swim."], whyWrong: { "isn't": "They? Are, or aren't!", "swim.": ING } },
              { img: "like-photos", tiles: ["I", "like", "taking photos."], decoys: ["am like", "take photos."], whyWrong: { "am like": LIKE, "take photos.": ING } },
              { img: "no-catch", tiles: ["I", "don't like", "catching a ball."], decoys: ["like", "catch a ball."], whyWrong: { like: CROSSED, "catch a ball.": ING } }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "🗣️ Tell Kim"], ["g-p2", "📖 Beach news"], ["g-p3", "✏️ Write about the beach"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Five questions",
            cues: [
              { scene: "talk", line: { text: "Mark and Jill are at the beach. Listen to the questions!" } },
              { scene: N1("shell-12"), strip: "<span class='q'><b>How many</b> shells are there?</span><br>There are 12 shells.", line: { text: "How many shells are there? There are twelve shells." } },
              { scene: "day-boat", strip: "<span class='q'><b>Is there</b> a boat?</span><br>Yes, there is.", line: { text: "Is there a boat? Yes, there is." } },
              { scene: N4("bfish"), strip: "<span class='q'><b>What is</b> he doing?</span><br>He's fishing.", line: { text: "What is he doing? He's fishing." } },
              { scene: N4("twokite"), strip: "<span class='q'><b>Are they</b> swimming?</span><br>No, they <b>aren't</b>. They're flying a kite.", line: { text: "Are they swimming? No, they aren't. They're flying a kite." } },
              { scene: "like-swim", strip: "<span class='q'><b>What do you like</b> doing?</span><br>I like swimming.", line: { text: "What do you like doing? I like swimming." } },
              { scene: "end", strip: "<b>How many</b> …? <b>What</b> …?<br>→ There are … / He's … / I like …<br><b>Is</b> …? <b>Are</b> …? → <b>Yes</b> … / <b>No</b> …", line: { text: "Listen to the first word! Now you try!" } }
            ] },

          /* P1 · Listening — the question and the answer must go together; one thing is wrong */
          { type: "choose", id: "f-p1", skill: "L", title: "Does it match?", layout: "mark",
            intro: "Listen to the question and the answer. Do they match? Tap tick. No? Tap cross!",
            items: [
              match("How many fish are there?", "There are fifteen fish.", true),
              match("Is there a kite?", "Yes, it is.", false, "Yes, there is."),
              match("What is he doing?", "He's taking photos.", true),
              match("What are they doing?", "Yes, they are.", false, "They're swimming."),
              match("Is she fishing?", "No, she isn't. She's flying a kite.", true),
              match("Are they swimming?", "Yes, they do.", false, "Yes, they are."),
              match("What do you like doing?", "I like taking photos.", true),
              match("What do you like doing?", "I'm swimming.", false, "I like swimming.")
            ] },

          /* P2 · Speaking — all the questions; the last one is about the child */
          { type: "answer", id: "f-p2", skill: "S", title: "Way home", board: true, home: "🏠", keepOrder: true, sFull: true, sNot: true,
            verbSet: ["swimming", "fishing", "flying", "taking", "kicking", "throwing", "catching"],
            intro: "Let's walk home! Look at the picture. Listen to my question and answer!",
            doneLine: "Well done! You're home! What a great beach day!",
            whoLine: "He, she or they? Look again!", foodLine: "Look at the picture again. Say all the words!", thenLine: "Good! And what's the true sentence? Say it too!",
            items: [
              { s: "pl", img: N1("kite-16"), q: "How many kites are there?", foods: ["k-kites"], model: "There are sixteen kites.", beLine: "More things: there are! How many?" },
              { s: "there", img: N1("hat-1"), q: "Is there a hat?", short: "Yes, there is." },
              { s: "he", img: N4("rkick"), q: "What is he doing?", foods: ["kick"], model: "He's kicking a ball.", foodLine: ACTION },
              { s: "there", img: N1("jellyfish-13"), q: "Are there boats?", short: "No, there aren't." },
              { s: "they", img: N4("twokite"), q: "Are they flying a kite?", short: "Yes, they are." },
              { s: "she", img: N4("gphotos"), q: "Is she catching a ball?", short: "No, she isn't. She's taking photos.", then: ["taking", ["aphotos"]] },
              { s: "likeany", img: N3("scene-all"), q: "What do you like doing?", pool: ACTS, model: "I like swimming.", beLine: "Start with: I like!", foodLine: "Say: I like! Then a beach activity with I N G!" }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Does it match?"], ["f-p2", "🏠 Way home"]] }
        ]
      }
    ]
  };
})();
