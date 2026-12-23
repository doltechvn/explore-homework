/* EXPLORE Homework — Lesson pack
 * Unit C · Lesson 3 — Old MacDonald's farm (Listening & Speaking) · map: explore-unit-c/MAP-UNIT-C.md (approved 2026-12-16; pictures "Duyệt, làm C3" 2026-12-18)
 * Story: Kim visits Old MacDonald's farm (slide 1 of the C3 deck: all 10 animals + Old MacDonald).
 * Pictures: assets/c3/img/ (explore-unit-c/scripts/build_c3.py, 0 AI images):
 *   w-<a> word card = the class Ex1 sticker (hen = the brown hen, rooster = the green tail — NOT the slides' yellow chick, which looks like a duckling)
 *   · n-<a> NEW faces cut from the A4 Ex3 watercolour pictures (Pop the bubble) · farm / farm-* = slide 1 + its parts
 *   · home-<a> = the empty Ex1 farm with one animal out in the field · c-<a>-<n> count pictures · m-<a>-<x>-<y> farm maths (new sums, not Ex5's)
 *   · k-<kid>-<a> = 4 NEW kids (Unit G1 pictures, new names) holding an animal card · oldmac = the slide farmer.
 * Language: rooster · hen · duck · cow · sheep · pig · goat · horse · donkey · mouse (chicken = rooster + hen, Watch only)
 *   · a sheep → two sheep · a mouse → two mice · There is / There are (revision) · What's your favourite animal? → My favourite animal is a horse. / I like horses.
 *   Likely errors (sheet STS insights): similar animals mixed up (rooster / hen, duck / hen, sheep / goat, horse / donkey) · sheeps · mouses.
 */
(function () {
  const ANIMALS = ["rooster", "hen", "duck", "cow", "sheep", "pig", "goat", "horse", "donkey", "mouse"];
  const PETS = ["dog", "puppy", "cat", "kitten", "hamster", "rabbit", "parrot", "iguana", "fish", "turtle"];
  const C1 = (n) => "@c1/img/" + n;
  const W = (label, say, reject) => ({ label, img: "w-" + label, say, reject });
  const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

  /* plurals: two sheep, two mice (the sheet's plural page) */
  const PL = { sheep: "sheep", mouse: "mice" };
  const plural = (a) => PL[a] || a + "s";

  const words = {
    rooster: W("rooster", [" rooster"]),
    hen:     W("hen",     [" hen"]),
    duck:    W("duck",    [" duck"]),
    cow:     W("cow",     [" cow"]),
    sheep:   W("sheep",   [" sheep"], [" sheeps"]),
    pig:     W("pig",     [" pig"]),
    goat:    W("goat",    [" goat"]),
    horse:   W("horse",   [" horse"]),
    donkey:  W("donkey",  [" donkey", " donkeys"]),
    mouse:   W("mouse",   [" mouse", " mice"], [" mouses"])
  };
  /* Pop the bubble: the same words with the NEW faces · Time to go home: the same words out in the field */
  ANIMALS.forEach((a) => {
    words["f-" + a] = Object.assign({}, words[a], { img: "n-" + a });
    words["h-" + a] = Object.assign({}, words[a], { img: "home-" + a });
  });
  /* Your turn (about the child): any pet of the unit is a right answer too */
  const PET_SAY = { puppy: [" puppy", " puppies"], kitten: [" kitten", " kitty"], parrot: [" parrot"], iguana: [" iguana"], fish: [" fish"] };
  PETS.forEach((p) => { words[p] = { label: p, img: C1("w-" + p), say: PET_SAY[p] || [" " + p] }; });
  /* …and the other animals a child may love (Starters list + chicken / bird / bunny): answer-only words (phrase: no recording) */
  const MORE = { chicken: [" chicken"], bird: [" bird"], bunny: [" bunny", " bunnies"], elephant: [" elephant"], lion: [" lion"], monkey: [" monkey"],
    giraffe: [" giraffe"], bear: [" bear"], tiger: [" tiger"], snake: [" snake"], frog: [" frog"], spider: [" spider"], zebra: [" zebra"],
    crocodile: [" crocodile"], hippo: [" hippo"], cat: [" cat"], dog: [" dog"] };
  Object.keys(MORE).forEach((a) => { if (!words[a]) words[a] = { label: a, img: "w-hen", say: MORE[a], phrase: true }; });

  /* ---------- Farm maths: There are + the sum + the animal. Words speech recognition writes for a number: to / too, for, tree, ate ---------- */
  const NUM_RX = { 2: "(?:two|to|too)", 3: "(?:three|tree)", 4: "(?:four|for)", 5: "five", 6: "six" };
  /* plural -s is not checked (speech recognition drops it) · "sheeps" / "mouses" are not accepted (the sheet's own warning) */
  const A_RX = { duck: "ducks?", mouse: "(?:mice|mise)", sheep: "sheep(?!s)", goat: "goats?", cow: "cows?", hen: "(?:hens?|chickens?)" };   /* hens are chickens (Watch) */
  const THERE = "\\b(?:there|their|they)(?: are| ?'re)\\b ";
  const sum = (a, x, y) => {
    const n = x + y;
    words[`k-${a}-${n}`] = { label: NUM[n] + " " + plural(a), img: `m-${a}-${x}-${y}`, be: true, phrase: true,
      sayRx: [THERE + NUM_RX[n] + " " + A_RX[a] + "\\b"], nearRx: ["\\b" + NUM_RX[n] + " " + A_RX[a] + "\\b"],
      reject: a === "sheep" ? [" sheeps"] : a === "mouse" ? [" mouses"] : undefined };
    return Object.assign({ s: "pl", img: `m-${a}-${x}-${y}`, foods: [`k-${a}-${n}`], q: `How many ${plural(a)} are there?`,
      model: `There are ${NUM[n]} ${plural(a)}.` },
      a === "sheep" ? { foodLine: "Count again! And one sheep, two sheep. Not sheeps!" } : {},
      a === "mouse" ? { foodLine: "Count again! And one mouse, two mice. Not mouses!" } : {});
  };
  const MATHS = [sum("duck", 2, 3), sum("mouse", 1, 2), sum("sheep", 4, 2), sum("goat", 3, 1), sum("cow", 2, 3), sum("hen", 1, 3)];

  /* Right or silly? — listen (no text) + picture; a silly sentence changes ONE thing: how many / which animal / sheeps / mouses */
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const rs = (pic, s, fix) => ({ prompt: { img: pic, say: s }, opts: [TICK, CROSS], answer: fix ? 1 : 0, fixedOrder: true, fix: fix || null,
    after: fix ? [{ text: fix, who: "kim" }] : null });

  /* Your turn: a card → What's your favourite animal? Both answers are right (I like pigs. / My favourite animal is a pig.) */
  const FAV_Q = "What's your favourite animal?";
  const turn = (a) => ({ s: "favany", img: "w-" + a, foods: [a], q: FAV_Q,
    model: a === "mouse" ? "My favourite animal is a mouse. Or: I like mice." : `My favourite animal is a ${a}. Or: I like ${plural(a)}.`,
    beLine: `Start with: My favourite animal is… Or: I like…`, foodLine: `Look at the card again. Which animal is it?` });

  window.LESSON = {
    id: "C3",
    unit: "Unit C · At the farm",
    title: "Old MacDonald's Farm",
    subtitle: "Lesson 3 · Farm animals",
    skills: ["L", "S"],
    img: "assets/c3/img/",
    aud: "assets/c3/audio/",
    finishLine: "Hooray! You know the farm animals!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "farm",        awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "c-sheep-5",   awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "k-an-horse",  awning: "#4aa3a2" }
    ],
    focus: {
      "farm": { x: 0, y: 25, w: 100, h: 75 }, "home-empty": { x: 0, y: 20, w: 100, h: 80 }
    },
    mapDeco: [
      { img: "w-rooster", x: 76, y: 4, r: 8 },
      { img: "w-pig", x: 6, y: 44, r: -8 },
      { img: "w-sheep", x: 82, y: 78, r: 8 }
    ],

    words,
    /* the sheet's pairs: Pop the bubble always shows the pair together */
    confusable: { "f-rooster": "f-hen", "f-hen": "f-rooster", "f-duck": "f-hen", "f-sheep": "f-goat", "f-goat": "f-sheep",
      "f-horse": "f-donkey", "f-donkey": "f-horse", "f-cow": "f-pig", "f-pig": "f-cow", "f-mouse": "f-pig",
      rooster: "hen", hen: "rooster", duck: "hen", sheep: "goat", goat: "sheep", horse: "donkey", donkey: "horse", cow: "pig", pig: "cow", mouse: "pig" },
    street: {
      scene: "farm",
      name: "Old MacDonald's farm",
      carts: [
        { id: "pens",  name: "The pens",  scene: "farm-pens",  foods: ["pig", "goat", "sheep", "duck"], hot: { x: 0, y: 32, w: 44, h: 54 } },
        { id: "path",  name: "The path",  scene: "farm-path",  foods: ["horse", "donkey"],               hot: { x: 46, y: 36, w: 28, h: 38 } },
        { id: "field", name: "The field", scene: "farm-field", foods: ["cow", "rooster", "hen", "mouse"], hot: { x: 58, y: 44, w: 42, h: 56 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: 10 farm animals ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Old MacDonald's farm", skipLabel: "Go to the farm ▶",
            cues: [
              { scene: "farm", line: { text: "Look! It's Old MacDonald's farm! Let's meet the animals!", who: "kim" } },
              { scene: "farm-field", clear: true, food: "rooster", line: { text: "A rooster. Cock-a-doodle-doo!" } },
              { scene: "farm-field", food: "hen", line: { text: "A hen. Cluck, cluck! A rooster and a hen are chickens." } },
              { scene: "farm-pens", clear: true, food: "duck", line: { text: "A duck. Quack, quack! A duck can swim. A hen can't swim." } },
              { scene: "farm-pens", food: "sheep", line: { text: "A sheep. Baa, baa! A sheep has lots of wool." } },
              { scene: "farm-pens", food: "goat", line: { text: "A goat. Look! A goat has horns." } },
              { scene: "farm-pens", food: "pig", line: { text: "A pig. Oink, oink!" } },
              { scene: "farm-path", clear: true, food: "horse", line: { text: "A horse. Neigh! A horse can run fast." } },
              { scene: "farm-path", food: "donkey", line: { text: "A donkey. Hee-haw! A donkey has long ears." } },
              { scene: "farm-field", clear: true, food: "cow", line: { text: "A cow. Moo!" } },
              { scene: "farm-field", food: "mouse", line: { text: "And a little mouse. Squeak, squeak!" } },
              { scene: "farm", clear: true, line: { text: "Now tap the farm and listen!" } }
            ] },
          { type: "explore", id: "v-explore", title: "Old MacDonald's farm", instruction: "Tap a part of the farm. Then tap an animal and listen.", readyWhen: "always" },

          /* P1 · Listening — Pop the bubble: Kim says an animal → pop it. NEW faces (the A4 watercolours); the pair of the sheet is always there */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Pop the bubble", instruction: "Listen. Pop the right animal!",
            intro: "Listen to the animal. Then pop the right bubble!",
            targets: ["f-hen", "f-rooster", "f-goat", "f-sheep", "f-donkey", "f-horse", "f-duck", "f-mouse"], options: 3,
            pool: ANIMALS.map((a) => "f-" + a) },

          /* P2 · Speaking — Time to go home! (Ex4): an animal is out in the field → say its name → it goes home */
          { type: "say", id: "v-p2", skill: "S", title: "Time to go home!", instruction: "What animal is it? Say it!",
            intro: "Old MacDonald is tired. It's time to go home! Look at the animal. Say its name!",
            ask: "What animal is it? Say it!", doneLine: "Well done! All the animals are home!",
            items: ["h-cow", "h-pig", "h-hen", "h-rooster", "h-goat", "h-sheep", "h-donkey", "h-mouse"] },   /* the class "mouse chase" turn (Ex4 special rule) needs a moving scene: not in the say step (SOT 12-18) */

          { type: "recap", id: "v-recap", title: "Your farm words", heading: "Farm animals", words: ANIMALS }
        ]
      },

      /* ============================ GRAMMAR: one → two (sheep, mice) · There is / There are ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "One, two!", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "farm", line: { text: "Let's count the animals!", who: "kim" } },
              { scene: "c-goat-1", strip: "a goat", line: { text: "A goat. There is a goat." } },
              { scene: "c-goat-2", strip: "two goat<b>s</b>", line: { text: "Two goats. There are two goats." } },
              { scene: "c-sheep-1", strip: "a sheep", line: { text: "A sheep. There is a sheep." } },
              { scene: "c-sheep-2", strip: "two <b>sheep</b>", line: { text: "Two sheep. Not sheeps! There are two sheep." } },
              { scene: "c-mouse-1", strip: "a mouse", line: { text: "A mouse. There is a mouse." } },
              { scene: "c-mouse-2", strip: "two <b>mice</b>", line: { text: "Two mice. Not mouses! There are two mice." } },
              { scene: "c-sheep-2", strip: "one → There <b>is</b> a … &nbsp;·&nbsp; more → There <b>are</b> two …",
                line: { text: "One animal: there is. More animals: there are! Now tap and listen!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "two goats", img: "c-goat-2", full: "There are two goats.", short: "Two goats." },
              { chunk: "two sheep", img: "c-sheep-2", full: "There are two sheep.", short: "Two sheep." },
              { chunk: "two mice", img: "c-mouse-2", full: "There are two mice.", short: "Two mice." },
              { chunk: "There is a", img: "c-mouse-1", full: "There is a mouse.", short: "A mouse." }
            ] },

          /* P1 · Listening — Right or silly? Listen (no words on screen) + look: ✓ or ✗. 4 right, 4 silly (one change each) */
          { type: "choose", id: "g-p1", skill: "L", title: "Right or silly?",
            intro: "Look at the picture. Listen to the sentence. Is it right or silly? Tap the tick or the cross!",
            items: [
              rs("c-mouse-3", "There are three mouses.", "There are three mice."),
              rs("c-sheep-5", "There are five sheeps.", "There are five sheep."),
              rs("c-duck-6", "There are six ducks."),
              rs("c-horse-4", "There are four donkeys.", "There are four horses."),
              rs("c-pig-1", "There is a pig."),
              rs("c-cow-2", "There are three cows.", "There are two cows."),
              rs("c-donkey-3", "There are three donkeys."),
              rs("c-hen-8", "There are eight hens.")
            ] },

          /* P2 · Speaking — Farm maths (Ex5 idea, NEW sums): two pens → "There are five ducks." Checked like C1 + sheep / mice */
          { type: "answer", id: "g-p2", skill: "S", title: "Farm maths",
            intro: "Let's do some maths! Count all the animals. Start with there are!",
            beLine: "More animals: there are! Try again!",
            foodLine: "Count again! How many? Which animal?",
            doneLine: "Well done! You can count the farm animals!",
            items: MATHS },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Right or silly?"], ["g-p2", "🗣️ Farm maths"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE: What's your favourite animal? ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "My favourite animal", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "oldmac", strip: "What's your <b>favourite</b> animal?", line: { text: "What's your favourite animal, Old MacDonald?", who: "kim" } },
              { scene: "w-cow", strip: "My favourite animal is <b>a</b> cow.", line: { text: "My favourite animal is a cow.", who: "oldmac" } },
              { scene: "farm", strip: "What's your <b>favourite</b> animal?", line: { text: "What's your favourite animal, Kim?", who: "oldmac" } },
              { scene: "w-duck", strip: "I like duck<b>s</b>.", line: { text: "I like ducks!", who: "kim" } },
              { scene: "w-horse", strip: "My favourite animal is <b>a</b> horse. = I like horse<b>s</b>.",
                line: { text: "My favourite animal is a horse. I like horses. One horse, or lots of horses!", who: "kim" } }
            ] },
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "w-cow", q: "What's your favourite animal?", a: "My favourite animal is a cow.", chunk: "My favourite animal" },
              { img: "w-duck", q: "What's your favourite animal?", a: "I like ducks.", chunk: "I like" },
              { img: "w-mouse", q: "What's your favourite animal?", a: "I like mice.", chunk: "I like" }
            ] },

          /* P1 · Listening — Who said it? 4 NEW kids hold a card; a sentence → the kid. The pairs stand together (horse / donkey, sheep / goat); 1 kid is left */
          { type: "names", id: "f-p1", skill: "L", title: "Who said it?",
            instruction: "Listen. Who said it? Tap the friend!",
            intro: "Four friends hold an animal card. Listen to the friend. Tap the right one!",
            kids: [
              { id: "mai", img: "k-an-horse" }, { id: "tom", img: "k-bao-donkey" },
              { id: "linh", img: "k-hana-sheep" }, { id: "sam", img: "k-yuna-goat" }
            ],
            rounds: [
              { name: "Tom", kid: "tom", q: FAV_Q, a: "My favourite animal is a donkey." },
              { name: "Linh", kid: "linh", q: FAV_Q, a: "I like sheep." },
              { name: "Sam", kid: "sam", q: FAV_Q, a: "I like goats." }
            ] },

          /* P2 · Speaking — Your turn! (Ex7 cards): a card → "My favourite animal is a pig." or "I like pigs." + one question about the child */
          { type: "answer", id: "f-p2", skill: "S", title: "Your turn!",
            intro: "Pick a card! What's your favourite animal? Say: My favourite animal is… Or: I like…",
            doneLine: "Well done! You can talk about your favourite animal!",
            items: [turn("pig"), turn("horse"), turn("sheep"), turn("mouse"), turn("goat"),
              { s: "favany", pool: ANIMALS.concat(PETS, Object.keys(MORE).filter((a) => !PETS.includes(a))), img: "farm", q: "And you? What's your favourite animal?",
                model: "My favourite animal is a rabbit. Or: I like rabbits.", beLine: "Start with: My favourite animal is… Or: I like…",
                foodLine: "Say an animal. My favourite animal is a horse!" }] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Who said it?"], ["f-p2", "🗣️ Your turn!"]] }
        ]
      }
    ]
  };
})();
