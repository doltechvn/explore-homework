/* EXPLORE Homework — Lesson pack
 * Unit C · Lesson 4 — Read and write: farm animals (Reading & Writing) · map: explore-unit-c/MAP-UNIT-C.md (proposal "Duyệt, làm C4" 2026-12-21)
 * Skills R, W only (decision #34). The word / sentence is read aloud only AFTER the answer (decision #36).
 * Pictures: word cards, the farm, kids holding a card = C3's (@c3/img/…); new → assets/c4/img/ (explore-unit-c/scripts/build_c4.py, 0 AI images):
 *   p-<a> = the real photos of the L4 vocab slides, cut to ONE animal (NEW faces) · st-pond / st-field / st-barn = story scenes with NEW counts
 *   (class story Ex7: 3 horses, 1 donkey, 4 sheep, 1 goat, 2 mice, 4 cows, 7 ducks, 5 pigs; C3: 2 cows, 3 mice, 6 sheep) · c-<a>-<n> = count pictures,
 *   counts not used in C3 · k-<kid>-<a> = NEW kids (G1 kids not used in C3) holding a card.
 * Class Ex5 blanked the vowels (G__T, SH__P, R__ST_R, M__S_, D_NK_Y, C_W, D_CK) → here: mixed-up letters + one letter children write instead
 *   (rooster, sheep, goat, mouse), or the CONSONANT part (hor[se], du[ck], do[nk]ey, co[w]) — QA 12-21.
 * Language: farm animals · There is a … / There are + number + …s · sheep → sheep, mouse → mice · How many …? · What's your favourite animal?
 *   Likely errors (sheet + handout): sheap, gote, mose, donky, duk · is ↔ are · "sheeps", "mouses" · "My favourite animal is horses."
 */
(function () {
  const C3 = (n) => "@c3/img/" + n;
  const ANIMALS = ["rooster", "hen", "duck", "cow", "sheep", "pig", "goat", "horse", "donkey", "mouse"];
  /* a farm word: spell = the tricky letters marked on the cards (Watch / Explore / Recap) */
  const W = (label, spell) => ({ label, spell, img: C3("w-" + label) });
  /* gap words of the story (answer-only: no recording; the page is read aloud as one line) */
  const G = (label) => ({ label, phrase: true });
  const words = {
    rooster: W("rooster", "r[oo]st[er]"), hen: W("hen", "hen"), duck: W("duck", "du[ck]"), cow: W("cow", "c[ow]"),
    sheep: W("sheep", "sh[ee]p"), pig: W("pig", "pig"), goat: W("goat", "g[oa]t"), horse: W("horse", "h[or]se"),
    donkey: W("donkey", "donk[ey]"), mouse: W("mouse", "m[ou]se"),
    is: G("is"), are: G("are"), three: G("three"), four: G("four"), five: G("five"), seven: G("seven"), eight: G("eight"), nine: G("nine"),
    ducks: G("ducks"), sheeps: G("sheeps"), horses: G("horses"), mice: G("mice"), mouses: G("mouses")
  };

  /* Read and find: read the word → tap the animal in 3 real photos (NEW faces); the wrong ones are the animals children mix up */
  const barn = (w, a, b) => ({ prompt: { text: w, say: { word: w } }, opts: [w, a, b].map((x) => ({ img: "p-" + x })), answer: 0 });
  /* Missing letters: the gap = a consonant part (class Ex5 blanked the vowels); decoys = what children write instead */
  const gap = (w, part, decoys) => { const i = w.indexOf(part); return { word: w, gaps: [...part].map((c, k) => i + k), decoys }; };
  /* Farm questions: a picture + a question → 3 answers; the wrong ones change ONE thing */
  const ask = (pic, q, right, a, b) => ({ prompt: { img: pic, text: q, say: [q, { text: right, who: "kim" }] },
    opts: [{ text: right }, { text: a }, { text: b }], answer: 0 });
  const FAV = "What's your favourite animal?";
  const ONE = "One animal: there is!", MORE = "More animals: there are!";

  window.LESSON = {
    id: "C4",
    unit: "Unit C · At the farm",
    title: "Read & Write: Farm animals",
    subtitle: "Lesson 4 · Farm animals (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/c4/img/",
    aud: "assets/c4/audio/",
    finishLine: "Hooray! You can read and write the farm words!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: C3("farm"),        awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "st-field",        awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "k-kai-duck",       awning: "#4aa3a2" }
    ],
    focus: {
      [C3("farm")]: { x: 0, y: 25, w: 100, h: 75 }
    },
    mapDeco: [
      { img: C3("w-goat"), x: 76, y: 4, r: 8 },
      { img: C3("w-duck"), x: 6, y: 44, r: -8 },
      { img: C3("w-horse"), x: 82, y: 78, r: 8 }
    ],

    words,
    confusable: { rooster: "hen", hen: "rooster", duck: "hen", sheep: "goat", goat: "sheep", horse: "donkey", donkey: "horse", cow: "pig", pig: "cow", mouse: "duck" },
    /* the C3 farm: pens · path · field */
    street: {
      scene: C3("farm"),
      name: "The farm",
      carts: [
        { id: "pens",  name: "The pens",  scene: C3("farm-pens"),  foods: ["pig", "goat", "sheep", "duck"],   hot: { x: 0, y: 32, w: 44, h: 54 } },
        { id: "path",  name: "The path",  scene: C3("farm-path"),  foods: ["horse", "donkey"],                hot: { x: 46, y: 36, w: 28, h: 38 } },
        { id: "field", name: "The field", scene: C3("farm-field"), foods: ["cow", "rooster", "hen", "mouse"], hot: { x: 58, y: 44, w: 42, h: 56 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read and spell the 10 farm animals ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the farm words", skipLabel: "Go to the farm ▶",
            cues: [
              { scene: C3("farm"), line: { text: "Welcome back to the farm! Let's read the animal words!", who: "kim" } },
              { scene: C3("farm-pens"), clear: true, food: "pig", wordFirst: true, line: { text: "Pig has three letters." } },
              { scene: C3("farm-pens"), food: "goat", wordFirst: true, line: { text: "Goat. Look at the letters O and A. They are together." } },
              { scene: C3("farm-pens"), food: "sheep", wordFirst: true, line: { text: "Sheep has two E's." } },
              { scene: C3("farm-pens"), food: "duck", wordFirst: true, line: { text: "Duck ends with C and K." } },
              { scene: C3("farm-path"), clear: true, food: "horse", wordFirst: true, line: { text: "Horse. Look at the letters O and R. It ends with E." } },
              { scene: C3("farm-path"), food: "donkey", wordFirst: true, line: { text: "Donkey ends with E and Y." } },
              { scene: C3("farm-field"), clear: true, food: "cow", wordFirst: true, line: { text: "Cow ends with O and W." } },
              { scene: C3("farm-field"), food: "rooster", wordFirst: true, line: { text: "Rooster has two O's. It ends with E and R." } },
              { scene: C3("farm-field"), food: "hen", wordFirst: true, line: { text: "Hen has three letters." } },
              { scene: C3("farm-field"), food: "mouse", wordFirst: true, line: { text: "Mouse. Look at the letters O and U. It ends with E." } },
              { scene: C3("farm"), clear: true, line: { text: "Now tap the farm. Read and listen!" } }
            ] },
          { type: "explore", id: "v-explore", title: "The farm", instruction: "Tap a part of the farm. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Read and find (class Ex4 matching: word → picture): real photos = NEW faces */
          { type: "choose", id: "v-p1", skill: "R", title: "Read and find",
            intro: "Read the word. Find the real animal. Tap it!",
            items: [
              barn("horse", "donkey", "cow"),
              barn("donkey", "horse", "goat"),
              barn("sheep", "goat", "pig"),
              barn("goat", "sheep", "donkey"),
              barn("rooster", "hen", "duck"),
              barn("hen", "rooster", "duck"),
              barn("duck", "hen", "mouse"),
              barn("cow", "horse", "pig"),
              barn("mouse", "duck", "pig")
            ] },

          /* P2 · Writing — Missing letters: NOT the class Ex5 vowel blanks. Mixed-up words + one letter children write instead (sheap, gote,
           * mowse, ruster); consonant parts with their usual errors (horce, duk, dongkey, cou) */
          { type: "spell", id: "v-p2", skill: "W", title: "Missing letters",
            intro: "Some letters are missing. Tap the right letters! One letter is extra.",
            items: [{ word: "sheep", gaps: "all", decoys: "a" }, { word: "goat", gaps: "all", decoys: "e" },
              { word: "mouse", gaps: "all", decoys: "w" }, { word: "rooster", gaps: "all", decoys: "u" },
              gap("horse", "se", "c"), gap("duck", "ck", "k"), gap("donkey", "nk", "g"), gap("cow", "w", "u")] },

          { type: "recap", id: "v-recap", title: "Your farm words", heading: "Farm words to read",
            words: ANIMALS,
            scores: [["v-p1", "📖 Read and find"], ["v-p2", "🔤 Missing letters"]] }
        ]
      },

      /* ============================ GRAMMAR: There is a … · There are + number + …s (sheep, mice) ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "One animal, more animals", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: C3("farm"), line: { text: "Let's read about the farm animals!", who: "kim" } },
              { scene: C3("c-goat-1"), strip: "There <b>is</b> <b>a</b> goat.", line: { text: "There is a goat. One goat: there is." } },
              { scene: C3("c-horse-4"), strip: "There <b>are</b> four horse<b>s</b>.", line: { text: "There are four horses. Look at the S!" } },
              { scene: C3("c-sheep-2"), strip: "a sheep → two <b>sheep</b>", line: { text: "A sheep. Two sheep. Not sheeps!" } },
              { scene: C3("c-mouse-2"), strip: "a mouse → two <b>mice</b>", line: { text: "A mouse. Two mice. Not mouses!" } },
              { scene: C3("c-horse-4"), strip: "one → There <b>is</b> a … &nbsp;·&nbsp; more → There <b>are</b> two, three …",
                line: { text: "One animal: there is. More animals: there are! Now tap and read!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "There is a", img: C3("c-goat-1"), full: "There is a goat.", short: "There is a goat." },
              { chunk: "There are four", img: C3("c-horse-4"), full: "There are four horses.", short: "There are four horses." },
              { chunk: "two sheep", img: C3("c-sheep-2"), full: "There are two sheep.", short: "There are two sheep." },
              { chunk: "two mice", img: C3("c-mouse-2"), full: "There are two mice.", short: "There are two mice." }
            ] },

          /* P1 · Reading — A day at the farm (class Ex7 idea, a NEW story + NEW counts; ≤3 sentences a page, decision #55) */
          { type: "gaptext", id: "g-p1", skill: "R", title: "A day at the farm", heading: "A day at the farm", wordsOnly: true,
            intro: "Look at the picture. Read the story. Tap the word that fits the gap!",
            pages: [
              { img: "st-pond", text: "Look at the pond! There are {four|three,five} {ducks|duck}. There {is|are} one hen, too.",
                line: "Look at the pond! There are four ducks. There is one hen, too." },
              { img: "st-field", text: "Now look at the goats. There {are|is} three goats. There are {eight|seven,nine} {sheep|sheeps}, too!",
                line: "Now look at the goats. There are three goats. There are eight sheep, too!" },
              { img: "st-barn", text: "Here is the barn. There are two brown {horses|horse}. There are five {mice|mouses,mouse}. They are very small!",
                line: "Here is the barn. There are two brown horses. There are five mice. They are very small!" }
            ] },

          /* P2 · Writing — How many animals? (class Ex8 write sentences): picture + question → build the answer; trap cards is / are, sheeps, mouses */
          { type: "build", id: "g-p2", skill: "W", title: "How many animals?",
            intro: "Look at the picture. Read the question. Build the answer!",
            items: [
              { img: "c-mouse-4", question: "How many mice are there?", tiles: ["There", "are", "four", "mice."], decoys: ["is", "mouses."],
                whyWrong: { "is": MORE, "mouses.": "One mouse, two mice. Not mouses!" } },
              { img: "c-sheep-7", question: "How many sheep are there?", tiles: ["There", "are", "seven", "sheep."], decoys: ["is", "sheeps."],
                whyWrong: { "is": MORE, "sheeps.": "One sheep, two sheep. Not sheeps!" } },
              { img: "c-cow-1", question: "How many cows are there?", tiles: ["There", "is", "one", "cow."], decoys: ["are", "cows."],
                whyWrong: { "are": ONE, "cows.": "One cow: no S!" } },
              { img: "c-pig-3", question: "How many pigs are there?", tiles: ["There", "are", "three", "pigs."], decoys: ["is", "pig."],
                whyWrong: { "is": MORE, "pig.": "Three pigs: look at the S!" } },
              { img: "c-horse-6", question: "How many horses are there?", tiles: ["There", "are", "six", "horses."], decoys: ["is", "seven"],
                whyWrong: { "is": MORE, "seven": "Count again!" } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 A day at the farm"], ["g-p2", "✏️ How many animals?"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE: How many …? · What's your favourite animal? (short R — handout L4 HOMEWORK p.13) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Farm questions", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: C3("c-cow-2"), strip: "<b>How many</b> cows <b>are there</b>?", line: { text: "How many cows are there?" } },
              { scene: C3("c-cow-2"), strip: "There are two cows.", line: { text: "There are two cows.", who: "kim" } },
              { scene: C3("c-mouse-1"), strip: "<b>How many</b> mice <b>are there</b>?", line: { text: "How many mice are there?" } },
              { scene: C3("c-mouse-1"), strip: "There is one mouse.", line: { text: "There is one mouse.", who: "kim" } },
              { scene: C3("k-yuna-goat"), strip: "<b>What's your favourite animal?</b>", line: { text: FAV } },
              { scene: C3("k-yuna-goat"), strip: "My favourite animal is <b>a</b> goat. · I like goat<b>s</b>.", line: { text: "My favourite animal is a goat. I like goats.", who: "kim" } },
              { scene: C3("farm"), strip: "How many …? · What's your favourite animal?", line: { text: "Now tap and read!" } }
            ] },
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: C3("c-cow-2"), q: "How many cows are there?", a: "There are two cows.", chunk: "How many" },
              { img: C3("c-mouse-1"), q: "How many mice are there?", a: "There is one mouse.", chunk: "How many" },
              { img: C3("k-yuna-goat"), q: FAV, a: "My favourite animal is a goat.", chunk: "favourite" }
            ] },

          /* P1 · Reading — Farm questions: picture + question → 1 of 3 answers (other animals and counts than the cards) */
          { type: "choose", id: "f-p1", skill: "R", title: "Farm questions", layout: "stack",
            intro: "Look at the picture. Read the question. Tap the right answer!",
            items: [
              ask("c-goat-5", "How many goats are there?", "There are five goats.", "There is five goats.", "There are four goats."),
              ask("c-duck-1", "How many ducks are there?", "There is one duck.", "There are one duck.", "There is one hen."),
              ask("c-hen-3", "How many hens are there?", "There are three hens.", "There are three hen.", "There is three hens."),
              ask("k-jin-pig", FAV, "My favourite animal is a pig.", "My favourite animal is pigs.", "My favourite animal is a cow."),
              ask("k-mei-cow", FAV, "I like cows.", "I like cow.", "I like pigs."),
              ask("k-kai-duck", FAV, "My favourite animal is a duck.", "My favourite animal is ducks.", "My favourite animal is a hen.")
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Farm questions"]] }
        ]
      }
    ]
  };
})();
