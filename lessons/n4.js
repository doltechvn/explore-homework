/* EXPLORE Homework — Lesson pack
 * Unit N · Lesson 4 — Jill's Beach Photos (Reading & Writing) · map: explore-unit-n/MAP-UNIT-N.md (Huy approved 31/12/2026)
 * Skills R, W only: a phrase / sentence is read aloud only after the answer.
 * Pictures: N3's beach and word pictures (@n3) + assets/n4/img, the class people of N4 on the class beach (explore-unit-n/scripts/n4_images.py). No generated pictures.
 * Rules: the whole phrase · He / She isn't, They aren't · Is he / she …? Are they …? Are you …? · after No, the true sentence: "No, she isn't. She's fishing." ·
 *   wrong answers are the class errors ("He isn't swim", "They isn't", "Yes, she does", "Yes, you are") or change one thing.
 * Not asked again from the paper homework: Is the girl swimming? Is the boy kicking a ball? Are the children flying a kite? Is the man taking photos? Are you fishing?
 */
(function () {
  const N3 = (n) => "@n3/img/" + n;
  /* spell = the tricky letters, as in class */
  const W = {
    swimming: { label: "swimming",        spell: "swi[mm]ing",         img: N3("w-swimming") },
    fishing:  { label: "fishing",         spell: "fi[sh]ing",          img: N3("w-fishing") },
    kite:     { label: "flying a kite",   spell: "fl[y]ing a kite",    img: N3("w-kite") },
    photos:   { label: "taking photos",   spell: "taking [ph]otos",    img: N3("w-photos") },
    kick:     { label: "kicking a ball",  spell: "ki[ck]ing a ball",   img: N3("w-kick") },
    throw:    { label: "throwing a ball", spell: "[th]rowing a ball",  img: N3("w-throw") },
    catch:    { label: "catching a ball", spell: "ca[tch]ing a ball",  img: N3("w-catch") }
  };
  const SEVEN = Object.keys(W);
  /* words for the gaps only (never a picture, never spoken alone) */
  Object.entries({ is: "is", are: "are", am: "am", isnt: "isn't", arent: "aren't", doesnt: "doesn't", dont: "don't", swim: "swim", swims: "swimming", fishes: "fishing", fly: "fly", flying: "flying", kicks: "kicking", kickw: "kick", throws: "throwing" })
    .forEach(([id, label]) => { W["g-" + id] = { label, phrase: true }; });

  const caption = (img, ...w) => ({ prompt: { img, say: W[w[0]].label }, opts: w.map((x) => ({ text: W[x].label })), answer: 0, tray: img });
  const ask = (img, q, a, b, c) => ({ prompt: { img, text: q, say: [q, a] }, opts: [{ text: a }, { text: b }, { text: c }], answer: 0 });
  const read = (w, strip, text) => ({ scene: "album", actors: [{ img: W[w].img, x: 36, y: 12, w: 28 }], strip, line: { text } });
  const ONE = "He or she? Is, or isn't!", MANY = "They? Are, or aren't!", ING = "Don't forget I N G!", LOOK = "Look at the picture again. Is it true?", BE = "Say is, isn't, are or aren't. Not do!";

  window.LESSON = {
    id: "N4",
    unit: "Unit N · At the beach",
    title: "Jill's Beach Photos",
    subtitle: "Lesson 4 · At the beach (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/n4/img/",
    aud: "assets/n4/audio/",
    finishLine: "Hooray! Jill's photo album is ready!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "item-bphotos", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "item-twofish", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "item-look",    awning: "#4aa3a2" }
    ],
    focus: { "@n3/img/scene-all": { x: 10, y: 10, w: 82, h: 82 }, "album": { x: 20, y: 4, w: 60, h: 90 }, "look-out": { x: 8, y: 5, w: 60, h: 92 } },
    mapDeco: [
      { img: "cut-twokite", x: 75, y: 4, r: 4 },
      { img: "cut-twoswim", x: 4, y: 47, r: -4 },
      { img: "cut-jill", x: 83, y: 78, r: 3 }
    ],

    words: W,
    confusable: { swimming: "fishing", fishing: "swimming", kick: "throw", throw: "catch", catch: "throw", kite: "photos", photos: "kite" },

    /* N3's beach, now with words to read */
    street: {
      scene: N3("scene-all"),
      name: "The beach",
      carts: [
        { id: "swim",   name: "Swimming", scene: "@n1/img/at-sea", foods: ["swimming"], hot: { x: 12, y: 32, w: 17, h: 28 } },
        { id: "fish",   name: "Fishing",  scene: "@n1/img/at-sea", foods: ["fishing"],  hot: { x: 35, y: 28, w: 15, h: 38 } },
        { id: "kite",   name: "Kite",     scene: N3("shore"),      foods: ["kite"],     hot: { x: 65, y: 12, w: 20, h: 52 } },
        { id: "photos", name: "Photos",   scene: N3("shore"),      foods: ["photos"],   hot: { x: 81, y: 42, w: 12, h: 54 } },
        { id: "kick",   name: "Kicking",  scene: N3("shore"),      foods: ["kick"],     hot: { x: 14, y: 57, w: 20, h: 43 } },
        { id: "throw",  name: "Throwing", scene: N3("shore"),      foods: ["throw"],    hot: { x: 49, y: 48, w: 15, h: 42 } },
        { id: "catch",  name: "Catching", scene: N3("shore"),      foods: ["catch"],    hot: { x: 66, y: 56, w: 13, h: 44 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Jill's photo album", skipLabel: "Go to the beach ▶",
            cues: [
              { scene: "jill", line: { text: "Jill is making a photo album. Let's read the words!", who: "kim" } },
              read("swimming", "swi<b>mm</b>ing", "Swimming. Two Ms!"),
              read("fishing", "fi<b>sh</b>ing", "Fishing. S and H."),
              read("kite", "fl<b>y</b>ing a kite", "Flying a kite. F, L, Y!"),
              read("photos", "taking <b>ph</b>otos", "Taking photos. P and H. Not F!"),
              read("kick", "ki<b>ck</b>ing a ball", "Kicking a ball. C and K."),
              read("throw", "<b>th</b>rowing a ball", "Throwing a ball. T and H."),
              read("catch", "ca<b>tch</b>ing a ball", "Catching a ball. T, C, H!"),
              { scene: N3("scene-all"), line: { text: "Now it's your turn. Tap the people and read!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the beach actions", instruction: "Tap the people. Read the words, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — new people, three phrases that are close */
          { type: "choose", id: "v-p1", skill: "R", title: "Photo captions", layout: "stack",
            intro: "Look at Jill's photo. Read the words. Tap the right words!",
            items: [caption("hswim", "swimming", "fishing", "photos"), caption("bfish", "fishing", "swimming", "kite"), caption("ykite", "kite", "photos", "kick"), caption("gphotos", "photos", "kite", "catch"),
              caption("rkick", "kick", "throw", "catch"), caption("gthrow", "throw", "catch", "kick"), caption("rcatch", "catch", "throw", "kick")] },

          /* P2 · Writing — the tricky letters */
          { type: "spell", id: "v-p2", skill: "W", title: "Missing letters",
            intro: "Jill is writing her words. Look at the picture. Tap the missing letters!",
            items: [
              { word: "swimming", gaps: [3, 4], decoys: "n" },    /* swi__ing */
              { word: "fishing", gaps: [2, 3], decoys: "c" },     /* fi__ing */
              { word: "kite", gaps: [2, 3], decoys: "e" },        /* fl__ng a kite */
              { word: "photos", gaps: [7, 8], decoys: "f" },      /* taking __otos */
              { word: "kick", gaps: [2, 3], decoys: "s" },        /* ki__ing a ball */
              { word: "throw", gaps: [0, 1], decoys: "s" },       /* __rowing a ball */
              { word: "catch", gaps: [2, 3, 4], decoys: "s" }     /* ca___ing a ball */
            ] },

          { type: "recap", id: "v-recap", title: "Your beach actions", heading: "Beach actions", words: SEVEN,
            scores: [["v-p1", "📖 Photo captions"], ["v-p2", "✏️ Missing letters"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Is it true?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "bfish", strip: "He <b>is</b> fish<b>ing</b>.", line: { text: "He is fishing." } },
              { scene: "bfish", strip: "He <b class='m'>isn't</b> swimm<b>ing</b>.", line: { text: "He isn't swimming." } },
              { scene: "twokite", strip: "They <b>are</b> fly<b>ing</b> a kite.", line: { text: "They are flying a kite." } },
              { scene: "twokite", strip: "They <b class='m'>aren't</b> kick<b>ing</b> a ball.", line: { text: "They aren't kicking a ball." } },
              { scene: "hswim", strip: "<s>He isn't fish.</s><br>He isn't fish<b>ing</b>.", line: { text: "Be careful! He isn't fishing. Don't forget I N G!" } },
              { scene: "twoswim", strip: "<s>They isn't fishing.</s><br>They <b class='m'>aren't</b> fishing.", line: { text: "Be careful! They aren't fishing." } },
              { scene: "beach", strip: "He / She → <b>is</b> · <b class='m'>isn't</b><br>They → <b>are</b> · <b class='m'>aren't</b>", line: { text: "He or she: is, isn't. They: are, aren't! Now tap and read!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [["He is", "item-bphotos", "He is taking photos."], ["She isn't", "item-gkick", "She isn't catching a ball."], ["They are", "item-twokite", "They are flying a kite."], ["They aren't", "item-twofish", "They aren't swimming."]].map(([chunk, img, full]) => ({ chunk, img, full, short: full, rest: "" })) },

          /* P1 · Reading — two photos, two sentences on each page: is / are, yes / not, -ing */
          { type: "gaptext", id: "g-p1", skill: "R", title: "Jill's album", heading: "Jill's album", wordsOnly: true, showPic: true,
            intro: "Look at the two photos. Read Jill's sentences. Tap the word that fits the gap!",
            pages: [
              { img: "album-1", text: "He {g-is|g-are,g-am} {g-swims|g-swim,g-fishes}. They {g-arent|g-are,g-isnt} swimming.", line: "He is swimming. They aren't swimming." },
              { img: "album-2", text: "She {g-isnt|g-is,g-arent} catching a ball. They are {g-flying|g-fly,g-kicks} a kite.", line: "She isn't catching a ball. They are flying a kite." },
              { img: "album-3", text: "He {g-isnt|g-is,g-dont} kicking a ball. She {g-is|g-are,g-isnt} {g-kicks|g-kickw,g-throws} a ball.", line: "He isn't kicking a ball. She is kicking a ball." }
            ] },

          /* P2 · Writing — decoys: is / isn't (look!), is / are, don't / doesn't, the verb without -ing */
          { type: "build", id: "g-p2", skill: "W", title: "Write the captions",
            intro: "Look at the photo. What's true? Build the sentence!",
            items: [
              { img: "rkick", tiles: ["He", "is", "kicking a ball."], decoys: ["isn't", "kick a ball."], whyWrong: { "isn't": LOOK, "kick a ball.": ING } },
              { img: "twoswim", tiles: ["They", "are", "swimming."], decoys: ["is", "swim."], whyWrong: { is: MANY, "swim.": ING } },
              { img: "hfish", tiles: ["He", "isn't", "swimming."], decoys: ["is", "don't"], whyWrong: { is: LOOK, "don't": BE } },
              { img: "twokite", tiles: ["They", "aren't", "fishing."], decoys: ["isn't", "fish."], whyWrong: { "isn't": MANY, "fish.": ING } },
              { img: "gcatch", tiles: ["She", "isn't", "throwing a ball."], decoys: ["is", "doesn't"], whyWrong: { is: LOOK, "doesn't": BE } },
              { img: "jill", tiles: ["She", "is", "taking photos."], decoys: ["are", "take photos."], whyWrong: { are: ONE, "take photos.": ING } }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Jill's album"], ["g-p2", "✏️ Write the captions"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Mark's game", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "look-out", line: { text: "Mark and Jill are playing a game. Mark asks. Jill answers!" } },
              { scene: N3("girl-fish"), strip: "<span class='q'><b>Is she</b> swimming?</span>", line: { text: "Is she swimming?" } },
              { scene: N3("girl-fish"), strip: "<span class='q'><b>Is she</b> swimming?</span><br><b>No, she isn't.</b> She's fishing.", line: { text: "No, she isn't. She's fishing.", who: "kim" } },
              { scene: "twokite", strip: "<span class='q'><b>Are they</b> flying a kite?</span>", line: { text: "Are they flying a kite?" } },
              { scene: "twokite", strip: "<span class='q'><b>Are they</b> flying a kite?</span><br><b>Yes, they are.</b>", line: { text: "Yes, they are.", who: "kim" } },
              { scene: "jill", strip: "<span class='q'>Jill, <b>are you</b> swimming?</span>", line: { text: "Jill, are you swimming?" } },
              { scene: "jill", strip: "<span class='q'>Jill, <b>are you</b> swimming?</span><br><b>No, I'm not.</b> I'm taking photos.", line: { text: "No, I'm not. I'm taking photos.", who: "kim" } },
              { scene: "look-out", strip: "<span class='q'><b>Is</b> he …? <b>Is</b> she …? <b>Are</b> they …?</span>", line: { text: "Is he? Is she? Are they? Now tap and read!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "item-ykite",   q: "Is she flying a kite?",     a: "Yes, she is.",                          chunk: "she is" },
              { img: "item-bphotos", q: "Is he swimming?",           a: "No, he isn't. He's taking photos.",     chunk: "he isn't" },
              { img: "item-twofish", q: "Are they kicking a ball?",  a: "No, they aren't. They're fishing.",     chunk: "they aren't" },
              { img: "item-gcatch",  q: "Is she catching a ball?",   a: "Yes, she is.",                          chunk: "she is" }
            ] },

          /* P1 · Reading — wrong: do / does, he ↔ she, is ↔ are, you ↔ I, yes ↔ no */
          { type: "choose", id: "f-p1", skill: "R", title: "Binoculars", layout: "stack",
            intro: "Look with Mark! Read the question. Tap the right answer!",
            items: [
              ask("bino-hfish", "Is he fishing?", "Yes, he is.", "Yes, he does.", "Yes, she is."),
              ask("bino-gthrow", "Is she catching a ball?", "No, she isn't. She's throwing a ball.", "No, she doesn't. She's throwing a ball.", "Yes, she is."),
              ask("bino-twoswim", "Are they swimming?", "Yes, they are.", "Yes, they is.", "Yes, they do."),
              ask("bino-gphotos", "Is she flying a kite?", "No, she isn't. She's taking photos.", "No, he isn't. He's taking photos.", "Yes, she is."),
              ask("bino-twokite", "Are they kicking a ball?", "No, they aren't. They're flying a kite.", "No, they isn't. They're flying a kite.", "Yes, they are."),
              ask("jill", "Jill, are you taking photos?", "Yes, I am.", "Yes, you are.", "Yes, I do.")
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Binoculars"]] }
        ]
      }
    ]
  };
})();
