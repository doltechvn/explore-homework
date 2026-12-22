/* EXPLORE Homework — Lesson pack
 * Unit C · Lesson 5 — From farm to home (unit review: L S R W) · map: explore-unit-c/MAP-UNIT-C.md (proposal "Duyệt, làm C5" 2026-12-21)
 * Pictures: word cards = C1's pets (@c1/img/w-…) + C3's farm animals (@c3/img/w-…); count pictures of C1–C3 for the plurals;
 *   new → assets/c5/img/ (explore-unit-c/scripts/build_c5.py, 0 AI images):
 *   title = slide 1 (the living room, the farm in the window) · home / farm2 = the class Ex5 HOME + FARM, empty · guide = the handout farmer
 *   · d<n> = NEW picture pairs (1 above 2, ONE count changes; the class A4 Picture 1 / 2 are not used) · c-<a>-<n> = NEW counts (not C1–C4, not the handout)
 *   · k-<kid>-<a> = the C3 / C4 kids holding a NEW card.
 * Not repeated from class: Ex1 listen and tick, Ex4 vowel blanks (H_N, G__T…), Ex6 MCQs, homework tick / cross + underline the mistakes, Picture 1 / 2.
 * Language: 10 pets + 10 farm animals · plurals (dogs, puppies, fish, sheep, mice) · There is / There are · How many …? · What's your favourite animal?
 *   Likely errors (sheet + handout): pets ↔ farm (the mouse: the handout puts it on the FARM — not sorted here) · horse ↔ donkey, kitten ↔ cat, hamster ↔ mouse
 *   · puppys, donkies, mouses, sheeps, fishes · is ↔ are · "My favourite animal is rabbits."
 */
(function () {
  const C1 = (n) => "@c1/img/" + n, C3 = (n) => "@c3/img/" + n;
  const PETS = ["dog", "puppy", "cat", "kitten", "hamster", "rabbit", "parrot", "iguana", "fish", "turtle"];
  const FARM = ["rooster", "hen", "duck", "cow", "sheep", "pig", "goat", "horse", "donkey", "mouse"];
  const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const PL = { puppy: "puppies", fish: "fish", sheep: "sheep", mouse: "mice" };
  const plural = (a) => PL[a] || a + "s";
  const AN = (a) => (a === "iguana" ? "an " : "a ") + a;

  /* ---------- words: the 20 animals (group = the tray of Bring them home) ---------- */
  const SAY = { puppy: [" puppy", " puppies"], kitten: [" kitten", " kitty"], parrot: [" parrot"], iguana: [" iguana"], fish: [" fish"],
    sheep: [" sheep"], mouse: [" mouse", " mice"], donkey: [" donkey", " donkeys"] };
  const REJECT = { sheep: [" sheeps"], mouse: [" mouses"], fish: [" fishes"] };
  const words = {};
  PETS.forEach((a) => { words[a] = { label: a, img: C1("w-" + a), group: "home", say: SAY[a] || [" " + a], reject: REJECT[a] }; });
  FARM.forEach((a) => { words[a] = { label: a, img: C3("w-" + a), group: "farm", say: SAY[a] || [" " + a], reject: REJECT[a] }; });
  /* the trays (pictures only: answer-only words, no recording) */
  words.home = { label: "home", img: "home", phrase: true };
  words.farm = { label: "farm", img: "farm2", phrase: true };
  /* …and the other animals a child may love (Your turn on the board): answer-only words */
  const MORE = { chicken: [" chicken"], bird: [" bird"], bunny: [" bunny", " bunnies"], elephant: [" elephant"], lion: [" lion"], monkey: [" monkey"],
    giraffe: [" giraffe"], bear: [" bear"], tiger: [" tiger"], snake: [" snake"], frog: [" frog"], spider: [" spider"], zebra: [" zebra"],
    crocodile: [" crocodile"], hippo: [" hippo"] };
  Object.keys(MORE).forEach((a) => { words[a] = { label: a, img: C3("w-hen"), say: MORE[a], phrase: true }; });

  /* One or two? — write the plural ending; NEW counts. Only words whose usual error has the SAME length as the right word, so the extra letter
   * can really be used: donk-ies (for donkeys), pupp-yes (for puppies); mice: the o of mouse — QA 12-21 (sheep / fish: the slots would give it away) */
  const pw = (id, label, pic) => { words[id] = { label, img: pic }; return id; };
  const ends = (id, part, decoys) => { const t = words[id].label, i = t.lastIndexOf(part); return { word: id, gaps: [...part].map((c, k) => i + k), decoys }; };
  const PLW = [
    ends(pw("pl-donkeys", "two donkeys", "c-donkey-2"), "eys", "i"),
    ends(pw("pl-puppies", "six puppies", "c-puppy-6"), "ies", "y"),
    ends(pw("pl-mice", "six mice", "c-mouse-6"), "mice", "o")
  ];

  /* ---------- How many …? answers (speech): There is / There are + number + animal (C1's regexes + the farm animals) ---------- */
  const NUM_RX = { 1: "(?:a|an|one|won)", 2: "(?:two|to|too)", 3: "(?:three|tree)", 4: "(?:four|for)", 5: "five", 6: "six", 7: "seven",
    8: "(?:eight|ate)", 9: "nine", 10: "ten" };
  /* plural -s is not checked (speech recognition drops it) · sheeps / mouses / fishes are not accepted (the sheet's own warning) */
  const A_RX = { puppy: "(?:pupp|popp)(?:y|ies|ys)", kitten: "kitt(?:en|y|ie)s?", parrot: "(?:parrot|parent)s?", fish: "fish(?!es)",
    mouse: "(?:mouse|mice|mise)(?!s)", mice: "(?:mice|mise)", sheep: "sheep(?!s)", hen: "(?:hens?|chickens?)" };
  const arx = (a, n) => (a === "mouse" && n > 1 ? A_RX.mice : A_RX[a] || a + "s?");   /* "four mouse": a vowel change speech recognition hears (QA) */
  const THERE = { one: "\\b(?:there|their)(?: is|'s)\\b ", more: "\\b(?:there|their|they)(?: are| ?'re)\\b " };
  const LABEL = (a, n) => (n === 1 ? AN(a) : NUM[n] + " " + plural(a));
  const HOW = (a) => `How many ${plural(a)} are there?`;
  /* the answer card for a count picture: k-<a>-<n> */
  const cnt = (a, n, pic) => {
    const k = n === 1 ? "one" : "more";
    words[`k-${a}-${n}`] = { label: LABEL(a, n), img: pic, be: true, phrase: true,
      sayRx: [THERE[k] + NUM_RX[n] + " " + arx(a, n) + "\\b"],
      nearRx: ["\\b" + NUM_RX[n] + " " + arx(a, n) + "\\b", THERE[k] + arx(a, n) + "\\b"],
      reject: REJECT[a] };
    return `k-${a}-${n}`;
  };
  const MODEL = (a, n) => (n === 1 ? "There is " : "There are ") + LABEL(a, n) + ".";
  const PLURAL_LINE = { sheep: "One sheep, two sheep. Not sheeps!", mouse: "One mouse, two mice. Not mouses!", fish: "One fish, two fish. Not fishes!",
    puppy: "One puppy, two puppies!" };
  const tell = (a, n, pic, q) => Object.assign({ s: n === 1 ? "sg" : "pl", img: pic, foods: [cnt(a, n, pic)], q: q || HOW(a), model: MODEL(a, n) },
    { beLine: n === 1 ? `One ${a}: there is… Try again!` : `${NUM[n][0].toUpperCase() + NUM[n].slice(1)} ${plural(a)}: there are… Try again!` },
    PLURAL_LINE[a] ? { foodLine: "Look again! How many? " + PLURAL_LINE[a] } : {});

  /* Tell the difference: one picture, 1 above 2 — Kim says picture 1, the child tells picture 2 (the question names the animal: QA) */
  const diff = (pic, one, a, n) => tell(a, n, pic, `In picture 1, ${one}. How many ${plural(a)} are there in picture 2?`);

  /* Spot the difference (read): picture 1 + 2 · the sentence about picture 1 → finish the sentence about picture 2 (wrong: ONE thing changes) */
  const spot = (pic, one, right, a, b) => ({ prompt: { img: pic, text: `In picture 1, ${one}. In picture 2, …`,
    say: `In picture 1, ${one}. In picture 2, ${right}` }, opts: [{ text: right }, { text: a }, { text: b }], answer: 0 });

  /* Sunny Farm visit (listen, no text): Kim asks, the farmer answers → which animal is it really? */
  const visit = (q, ans, right, a, b) => ({ prompt: { img: "guide", say: [{ text: q, who: "kim" }, { text: ans, who: "oldmac" }] },
    opts: [right, a, b].map((x) => ({ img: words[x].img })), answer: 0 });

  /* Listen and choose (FL): hear the question (no text) → 1 of 3 answers; a wrong one answers the OTHER question or changes ONE thing */
  const FAV = "What's your favourite animal?";
  const hear = (pic, q, right, a, b) => ({ prompt: { img: pic, say: q }, opts: [{ text: right }, { text: a }, { text: b }], answer: 0 });

  /* Your turn on the board: a kid's card → What's your favourite animal? (both answers right; "My favourite animal is rabbits." passes:
   * speech recognition cannot tell "a rabbit" from "rabbits" reliably — the grammar is checked in reading, f-p1) */
  const turn = (pic, a) => ({ s: "favany", img: pic, foods: [a], q: FAV,
    model: `My favourite animal is ${AN(a)}. Or: I like ${plural(a)}.`,
    beLine: "Start with: My favourite animal is… Or: I like…", foodLine: "Look at the card again. Which animal is it?" });

  window.LESSON = {
    id: "C5",
    unit: "Unit C · At the farm",
    title: "From farm to home",
    subtitle: "Lesson 5 · Unit review",
    skills: ["L", "S", "R", "W"],
    img: "assets/c5/img/",
    aud: "assets/c5/audio/",
    finishLine: "Hooray! You know the pets and the farm animals!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "title",        awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "d5",           awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "k-kai-horse",  awning: "#4aa3a2" }
    ],
    focus: {
      title: { x: 0, y: 10, w: 100, h: 90 }, home: { x: 0, y: 20, w: 100, h: 80 }, farm2: { x: 0, y: 10, w: 100, h: 90 }
    },
    mapDeco: [
      { img: C1("w-rabbit"), x: 76, y: 4, r: 8 },
      { img: C3("w-cow"), x: 6, y: 44, r: -8 },
      { img: C1("w-parrot"), x: 82, y: 78, r: 8 }
    ],

    words,
    confusable: { dog: "puppy", puppy: "dog", cat: "kitten", kitten: "cat", hamster: "mouse", mouse: "hamster", rabbit: "hamster", parrot: "hen",
      iguana: "turtle", turtle: "iguana", fish: "turtle", rooster: "hen", hen: "rooster", duck: "hen", sheep: "goat", goat: "sheep",
      horse: "donkey", donkey: "horse", cow: "pig", pig: "cow" },
    /* slide 1: the farm in the window (field · pens), the pets in the room (rug · sofa) */
    street: {
      scene: "title",
      name: "Home and farm",
      carts: [
        { id: "field", name: "The field", scene: C3("farm-field"),  foods: ["cow", "horse", "donkey", "rooster", "hen"], hot: { x: 10, y: 6, w: 40, h: 52 } },
        { id: "pens",  name: "The pens",  scene: C3("farm-pens"),   foods: ["pig", "goat", "sheep", "duck", "mouse"],    hot: { x: 50, y: 6, w: 40, h: 52 } },
        { id: "rug",   name: "The rug",   scene: C1("room-middle"), foods: ["dog", "puppy", "cat", "kitten", "rabbit"],   hot: { x: 0, y: 60, w: 50, h: 40 } },
        { id: "shelf", name: "The shelf", scene: C1("room-right"),  foods: ["hamster", "parrot", "iguana", "fish", "turtle"], hot: { x: 50, y: 60, w: 50, h: 40 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: 10 pets + 10 farm animals ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Pets and farm animals", skipLabel: "Go to the room ▶",
            cues: [
              { scene: "title", line: { text: "Look! Kim's home is next to a farm!", who: "kim" } },
              { scene: "home", clear: true, line: { text: "Some animals live at home. They are pets." } },
              { scene: C1("room-middle"), clear: true, food: "dog", line: { text: "A dog is a pet." } },
              { scene: C1("room-middle"), food: "puppy", line: { text: "A puppy is a baby dog." } },
              { scene: C1("room-middle"), food: "cat", line: { text: "A cat is a pet." } },
              { scene: C1("room-middle"), food: "kitten", line: { text: "A kitten is a baby cat." } },
              { scene: C1("room-middle"), food: "rabbit", line: { text: "A rabbit is a pet, too." } },
              { scene: C1("room-right"), clear: true, food: "hamster", line: { text: "A hamster. It's small." } },
              { scene: C1("room-right"), food: "parrot", line: { text: "A parrot. It can talk!" } },
              { scene: C1("room-right"), food: "iguana", line: { text: "An iguana. It's green." } },
              { scene: C1("room-right"), food: "fish", line: { text: "A fish. It lives in water." } },
              { scene: C1("room-right"), food: "turtle", line: { text: "A turtle. It's slow." } },
              { scene: "farm2", clear: true, line: { text: "Some animals live on the farm. They are farm animals." } },
              { scene: C3("farm-field"), clear: true, food: "cow", line: { text: "A cow lives on the farm." } },
              { scene: C3("farm-field"), food: "horse", line: { text: "A horse. It's big." } },
              { scene: C3("farm-field"), food: "donkey", line: { text: "A donkey. Look at its long ears!" } },
              { scene: C3("farm-field"), food: "rooster", line: { text: "A rooster." } },
              { scene: C3("farm-field"), food: "hen", line: { text: "A hen." } },
              { scene: C3("farm-pens"), clear: true, food: "pig", line: { text: "A pig lives on the farm, too." } },
              { scene: C3("farm-pens"), food: "goat", line: { text: "A goat." } },
              { scene: C3("farm-pens"), food: "sheep", line: { text: "A sheep." } },
              { scene: C3("farm-pens"), food: "duck", line: { text: "A duck. It can swim." } },
              { scene: C3("farm-pens"), food: "mouse", line: { text: "A mouse. It's very small." } },
              { scene: "title", clear: true, line: { text: "Now tap the room and the farm. Listen!" } }
            ] },
          { type: "explore", id: "v-explore", title: "Home and farm", instruction: "Tap the farm or the room. Then tap an animal and listen.", readyWhen: "always" },

          /* P1 · Reading — Bring them home (class Ex5 HOME / FARM, a reading sort: the word only; the picture after the right tray). The mouse is not sorted. */
          { type: "sort", id: "v-p1", skill: "R", title: "Bring them home", wordOnly: true, showWords: false,
            intro: "Read the word. Is it a pet or a farm animal? Tap home or the farm!",
            trays: [{ id: "home", label: "HOME", start: "home", say: "Home: the pets!" }, { id: "farm", label: "FARM", start: "farm", say: "The farm: the farm animals!" }],
            items: ["iguana", "kitten", "hamster", "parrot", "fish", "puppy", "donkey", "goat", "hen", "duck", "sheep", "cow"],
            doneLine: "Well done! All the animals are home!" },

          /* P2 · Listening — Sunny Farm visit (no text): Kim asks "Is that a …?", the farmer answers → tap the animal. On a "No" the asked animal is a wrong option. */
          { type: "choose", id: "v-p2", skill: "L", title: "Sunny Farm visit",
            instruction: "Listen to Kim and the farmer. Which animal is it?",
            intro: "Kim is at Sunny Farm. Listen to Kim and the farmer. Which animal is it? Tap it!",
            items: [
              visit("Is that a horse?", "No, it isn't. It's a donkey.", "donkey", "horse", "cow"),
              visit("Is that a cat?", "No, it isn't. It's a kitten.", "kitten", "cat", "puppy"),
              visit("Is that a puppy?", "Yes, it is.", "puppy", "dog", "kitten"),
              visit("Is that a hamster?", "No, it isn't. It's a mouse.", "mouse", "hamster", "rabbit"),
              visit("Is that a pig?", "Yes, it is.", "pig", "cow", "sheep"),
              visit("Is that a turtle?", "No, it isn't. It's an iguana.", "iguana", "turtle", "fish"),
              visit("Is that a hen?", "No, it isn't. It's a rooster.", "rooster", "hen", "duck"),
              visit("Is that a goat?", "No, it isn't. It's a sheep.", "sheep", "goat", "donkey")
            ] },

          /* P3 · Writing — Write the name: the 6 words not written in C2 / C4; mixed-up letters + one letter children write instead (igwana, fis…) */
          { type: "spell", id: "v-p3", skill: "W", title: "Write the name",
            intro: "Look at the picture. Tap the letters in the right order! One letter is extra.",
            items: [{ word: "iguana", gaps: "all", decoys: "w" }, { word: "fish", gaps: "all", decoys: "c" }, { word: "hen", gaps: "all", decoys: "a" },
              { word: "pig", gaps: "all", decoys: "b" }, { word: "cat", gaps: "all", decoys: "k" }, { word: "dog", gaps: "all", decoys: "u" }] },

          { type: "recap", id: "v-recap", title: "Your animal words", heading: "Pets and farm animals", landCols: 10,
            words: PETS.concat(FARM),
            scores: [["v-p1", "📖 Bring them home"], ["v-p2", "👂 Sunny Farm visit"], ["v-p3", "✏️ Write the name"]] }
        ]
      },

      /* ============================ GRAMMAR: plurals · There is / There are ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "One and more", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "title", line: { text: "One animal or more animals? Let's look!", who: "kim" } },
              { scene: C1("c-dog-1"), strip: "There <b>is</b> a dog.", line: { text: "There is a dog. One dog: there is." } },
              { scene: C1("c-dog-2"), strip: "There <b>are</b> two dog<b>s</b>.", line: { text: "There are two dogs. Look at the S!" } },
              { scene: C1("c-puppy-2"), strip: "a puppy → two pupp<b>ies</b>", line: { text: "A puppy. Two puppies." } },
              { scene: C1("c-fish-3"), strip: "a fish → three <b>fish</b>", line: { text: "A fish. Three fish. Not fishes!" } },
              { scene: C3("c-sheep-2"), strip: "a sheep → two <b>sheep</b>", line: { text: "A sheep. Two sheep. Not sheeps!" } },
              { scene: C3("c-mouse-2"), strip: "a mouse → two <b>mice</b>", line: { text: "A mouse. Two mice. Not mouses!" } },
              { scene: C1("c-dog-2"), strip: "one → There <b>is</b> a … &nbsp;·&nbsp; more → There <b>are</b> two, three …",
                line: { text: "One animal: there is. More animals: there are! Now tap and listen!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "There is a", img: C1("c-turtle-1"), full: "There is a turtle.", short: "There is a turtle." },
              { chunk: "four puppies", img: C1("c-puppy-4"), full: "There are four puppies.", short: "There are four puppies." },
              { chunk: "nine fish", img: C1("c-fish-9"), full: "There are nine fish.", short: "There are nine fish." },
              { chunk: "five sheep", img: C3("c-sheep-5"), full: "There are five sheep.", short: "There are five sheep." },
              { chunk: "three mice", img: C3("c-mouse-3"), full: "There are three mice.", short: "There are three mice." }
            ] },

          /* P1 · Writing — One or two? (the plural page of the handout, NOT its table): the picture → write the ending; the extra letter = the usual error (same length) */
          { type: "spell", id: "g-p1", skill: "W", title: "One or two?",
            intro: "Look at the picture. How do we write more than one? Tap the right letters! One letter is extra.",
            items: PLW },

          /* P2 · Reading — Spot the difference: picture 1 above picture 2 (NEW pairs) → finish the sentence about picture 2 */
          { type: "choose", id: "g-p2", skill: "R", title: "Spot the difference", layout: "stack",
            intro: "Look at picture 1 and picture 2. Read. What is different in picture 2? Tap the right words!",
            items: [
              spot("d1", "there are two kittens", "there is one kitten.", "there are one kitten.", "there is one puppy."),
              spot("d4", "there is one cow", "there are four cows.", "there is four cows.", "there are four cow."),
              spot("d5", "there are two sheep", "there are three sheep.", "there are three sheeps.", "there are four sheep."),
              spot("d7", "there are two iguanas", "there is one iguana.", "there are one iguana.", "there is one turtle."),
              spot("d9", "there is one dog", "there are three dogs.", "there are three dog.", "there are three puppies."),
              spot("d10", "there are two ducks", "there are five ducks.", "there is five ducks.", "there are five hens.")
            ] },

          /* P3 · Speaking — Tell the difference (the handout's video homework idea, NEW pairs): Kim says picture 1 → the child tells picture 2 */
          { type: "answer", id: "g-p3", skill: "S", title: "Tell the difference",
            intro: "Look at picture 1 and picture 2. Kim tells you picture 1. You tell Kim picture 2! Start with there is or there are.",
            beLine: "One animal: there is. More animals: there are! Try again!",
            foodLine: "Look at picture 2 again! How many? Which animal?",
            doneLine: "Well done! You can spot the difference!",
            items: [
              diff("d2", "there is one rabbit", "rabbit", 3),
              diff("d3", "there are three puppies", "puppy", 1),
              diff("d6", "there is one pig", "pig", 4),
              diff("d8", "there is one horse", "horse", 3),
              diff("d11", "there is one rooster", "rooster", 3),
              diff("d12", "there are three kittens", "kitten", 1)
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "✏️ One or two?"], ["g-p2", "📖 Spot the difference"], ["g-p3", "🗣️ Tell the difference"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE: How many …? · What's your favourite animal? ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Two questions", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "c-cow-3", strip: "<b>How many</b> cows <b>are there</b>?", line: { text: "How many cows are there?" } },
              { scene: "c-cow-3", strip: "There are three cows.", line: { text: "There are three cows.", who: "kim" } },
              { scene: "c-hen-1", strip: "<b>How many</b> hens <b>are there</b>?", line: { text: "How many hens are there?" } },
              { scene: "c-hen-1", strip: "There is one hen.", line: { text: "There is one hen.", who: "kim" } },
              { scene: "k-hana-hamster", strip: "<b>What's your favourite animal?</b>", line: { text: FAV } },
              { scene: "k-hana-hamster", strip: "My favourite animal is <b>a</b> hamster. · I like hamster<b>s</b>.",
                line: { text: "My favourite animal is a hamster. I like hamsters.", who: "kim" } },
              { scene: "title", strip: "How many …? · What's your favourite animal?", line: { text: "Now tap and listen!" } }
            ] },
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "c-cow-3", q: "How many cows are there?", a: "There are three cows.", chunk: "How many" },
              { img: "c-hen-1", q: "How many hens are there?", a: "There is one hen.", chunk: "How many" },
              { img: "k-hana-hamster", q: FAV, a: "My favourite animal is a hamster.", chunk: "favourite" }
            ] },

          /* P1 · Listening — Listen and choose: hear the question (no text) → the right answer; a wrong one answers the other question */
          { type: "choose", id: "f-p1", skill: "L", title: "Listen and choose", layout: "stack",
            instruction: "Listen to the question. Tap the right answer!",
            intro: "Listen to Kim's question. Look at the picture. Tap the right answer!",
            items: [
              hear("c-cat-4", "How many cats are there?", "There are four cats.", "There is four cats.", "My favourite animal is a cat."),
              hear("c-iguana-3", "How many iguanas are there?", "There are three iguanas.", "There are three iguana.", "I like iguanas."),
              hear("c-pig-5", "How many pigs are there?", "There are five pigs.", "There is five pigs.", "I like pigs."),
              hear("k-an-rabbit", FAV, "My favourite animal is a rabbit.", "My favourite animal is rabbits.", "There is one rabbit."),
              hear("k-bao-turtle", FAV, "I like turtles.", "I like turtle.", "There is one turtle."),
              hear("k-kai-horse", FAV, "My favourite animal is a horse.", "My favourite animal is a donkey.", "There is one horse.")
            ] },

          /* P2 · Speaking — From farm to home (the class A3 board game, the Race home shell): How many …? (the picture) or the kid's favourite animal */
          { type: "answer", id: "f-p2", skill: "S", title: "From farm to home", board: true, home: "🏠",
            intro: "Let's play From farm to home! Listen to Kim's question and answer it. Race home!",
            beLine: "A full sentence, please! There is… There are… My favourite animal is…",
            foodLine: "Look at the picture again. Which animal? How many?",
            items: [
              tell("rabbit", 5, "c-rabbit-5"), tell("hamster", 1, "c-hamster-1"), tell("donkey", 4, "c-donkey-4"), tell("kitten", 2, "c-kitten-2"),
              tell("goat", 6, "c-goat-6"), tell("fish", 8, "c-fish-8"), tell("puppy", 5, "c-puppy-5"),
              turn("k-yuna-iguana", "iguana"), turn("k-hana-rooster", "rooster"),
              { s: "favany", pool: PETS.concat(FARM, Object.keys(MORE)), img: "title", q: "Now tell Kim about you. What's your favourite animal?",
                model: "My favourite animal is a cat. Or: I like cats.", beLine: "Start with: My favourite animal is… Or: I like…",
                foodLine: "Say an animal. I like dogs!" }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Listen and choose"], ["f-p2", "🏠 From farm to home"]] }
        ]
      }
    ]
  };
})();
