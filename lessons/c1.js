/* EXPLORE Homework — Lesson pack
 * Unit C · Lesson 1 — Pets + numbers 1–12 (Listening & Speaking) · map: explore-unit-c/MAP-UNIT-C.md (approved 2026-12-16 "Duyệt, tải C1" / "Duyệt, làm C1")
 * Story: Kim visits the pet room of a farmhouse (slide 4 of the C1 deck). No shopkeeper: the slide room has no people; Kim tells it.
 * Pictures: slides C1 (Canva) → assets/c1/img/ (explore-unit-c/scripts/build_c1.py, 2026-12-16): w-<pet> flashcard poses · n-<pet> the Ex2 sticker
 *   poses (new faces for Find my pet; parrot / fish / iguana have one pose only → mirrored) · c-<pet>-<n> count pictures composed in code (no AI images).
 *   Grown-up vs young (slides): dog / cat wear a GREEN SCARF · puppy has a bell collar, kitten nothing — every picture keeps this.
 * Language rules (sheet C1 + WHW "Unit 3"): number only (a / one / 2–12, no some / lots of — that is Unit D) · There is a / one + 1 pet · There are + number + pets
 *   · 2 fish (no s) · puppy → puppies · an iguana. C1 has no FL stage in the sheet → no Let's Talk block (like D1 / G3).
 */
(function () {
  const PETS = ["dog", "puppy", "cat", "kitten", "hamster", "rabbit", "parrot", "iguana", "fish", "turtle"];
  const W = (label, say, reject) => ({ label, img: "w-" + label, say, reject });
  const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  /* a number bubble (Jump to the number!): the word is the number said aloud */
  const N = (n) => ({ label: NUM[n], img: "num-" + n, say: [" " + NUM[n]] });

  /* ---------- Count and tell: there + is / are + number + pet. The engine turns digits into words ("4" → "four") first.
   * Words speech recognition often writes for a number: to / too (two), for (four), ate (eight), won (one). ---------- */
  const NUM_RX = { 1: "(?:a|an|one|won)", 2: "(?:two|to|too)", 3: "(?:three|tree)", 4: "(?:four|for)", 5: "five", 6: "six", 7: "seven",
    8: "(?:eight|ate)", 9: "nine", 10: "ten", 11: "eleven", 12: "twelve" };
  /* the pet, one or more: plural -s is not checked (speech recognition drops it) · "fishes" is not accepted (the sheet's own warning) */
  const PET_RX = { dog: "dogs?", puppy: "(?:pupp|popp)(?:y|ies|ys)", cat: "cats?", kitten: "kitt(?:en|y|ie)s?", hamster: "hamsters?", rabbit: "rabbits?",
    parrot: "(?:parrot|parent)s?", iguana: "iguanas?", fish: "fish(?!es)", turtle: "turtles?" };
  /* is / are must come right after there ("There is some pears. They are green." passed on the second "are" in D1 — QA3) */
  const THERE = { one: "\\b(?:there|their)(?: is|'s)\\b ", more: "\\b(?:there|their|they)(?: are| ?'re)\\b " };
  const LABEL = (p, n) => (n === 1 ? (p === "iguana" ? "an iguana" : "a " + p) : NUM[n] + " " + (p === "puppy" ? "puppies" : p === "fish" ? "fish" : p + "s"));
  const count = (p, n) => ({ label: LABEL(p, n), img: `c-${p}-${n}`, be: true, phrase: true,
    sayRx: [THERE[n === 1 ? "one" : "more"] + NUM_RX[n] + " " + PET_RX[p] + "\\b"],
    nearRx: ["\\b" + NUM_RX[n] + " " + PET_RX[p] + "\\b", THERE[n === 1 ? "one" : "more"] + PET_RX[p] + "\\b"],   /* "there is cat" (no a) → the there is / are hint */
    reject: p === "fish" ? [" fishes"] : undefined });
  const ASK = "How many are there?";
  const tell = (p, n) => Object.assign({ s: n === 1 ? "sg" : "pl", img: `c-${p}-${n}`, foods: [`k-${p}-${n}`], q: ASK,
    model: (n === 1 ? "There is " : "There are ") + LABEL(p, n) + "." },
    n === 1 ? { beLine: `One ${p}. Say: there is… Try again!` } : {},
    p === "fish" ? { foodLine: "Look again! How many fish? One fish, two fish. Not fishes!" } : {});
  /* Which picture? — the wrong pictures change ONE thing: how many OR which pet (the confusable pet of the sheet) */
  const pic = (say, a, b, c) => ({ say, opts: ["c-" + a, "c-" + b, "c-" + c], answer: 0 });
  /* Find my pet — Kim says the pet; 3 cards in the NEW poses; the pet the sheet pairs with it is always there */
  const find = (say, a, b, c) => ({ say, opts: ["n-" + a, "n-" + b, "n-" + c], answer: 0 });

  const words = {
    dog:     W("dog",     [" dog"], [" dogs"]),
    puppy:   W("puppy",   [" puppy", " puppies", " poppy"]),
    cat:     W("cat",     [" cat"], [" cats"]),
    kitten:  W("kitten",  [" kitten", " kitty"]),
    hamster: W("hamster", [" hamster", " ham ster"]),
    rabbit:  W("rabbit",  [" rabbit", " bunny"]),
    parrot:  W("parrot",  [" parrot", " parent"]),
    iguana:  W("iguana",  [" iguana", " guana", " iwana"]),
    fish:    W("fish",    [" fish"]),
    turtle:  W("turtle",  [" turtle"])
  };
  for (let n = 1; n <= 12; n++) words["n" + n] = N(n);
  [["kitten", 1], ["hamster", 9], ["fish", 2], ["puppy", 10], ["rabbit", 4], ["turtle", 1], ["parrot", 8], ["kitten", 12]]
    .forEach(([p, n]) => { words[`k-${p}-${n}`] = count(p, n); });

  window.LESSON = {
    id: "C1",
    unit: "Unit C · At the farm",
    title: "The Pet Room",
    subtitle: "Lesson 1 · Pets and numbers",
    skills: ["L", "S"],
    img: "assets/c1/img/",
    aud: "assets/c1/audio/",
    finishLine: "Hooray! You know the pet words!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "scene-room-pets", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "scene-window",    awning: "#e8b33a" }
    ],
    focus: {
      "scene-farm": { x: 10, y: 30, w: 60, h: 70 }, "scene-room-pets": { x: 0, y: 30, w: 100, h: 70 }, "scene-window": { x: 0, y: 20, w: 100, h: 80 },
      "nums-row": { x: 0, y: 10, w: 100, h: 80 }
    },
    mapDeco: [
      { img: "w-parrot", x: 74, y: 4, r: 8 },
      { img: "w-hamster", x: 6, y: 44, r: -8 },
      { img: "w-puppy", x: 82, y: 78, r: 8 }
    ],

    /* ---------- Vocabulary: 10 pets (Set 1) · the numbers 1–12 (Jump to the number!) · the count phrases of Count and tell (phrase: not recorded) ---------- */
    words,
    /* the pairs the sheet teaches side by side (C1 vocab stage) */
    confusable: { dog: "puppy", puppy: "dog", cat: "kitten", kitten: "cat", parrot: "iguana", iguana: "parrot", turtle: "fish", fish: "turtle", hamster: "rabbit", rabbit: "hamster",
      n1: "n7", n2: "n3", n3: "n8", n4: "n5", n5: "n4", n6: "n7", n7: "n6", n8: "n3", n9: "n6", n10: "n11", n11: "n12", n12: "n11" },

    /* Mental model: the pet room, three parts — cages (left) · the floor (middle) · the water (right) */
    street: {
      scene: "scene-room-pets",
      name: "The pet room",
      carts: [
        { id: "left",   name: "Cages", scene: "room-left",   foods: ["parrot", "hamster", "rabbit"],        hot: { x: 2, y: 30, w: 42, h: 68 } },
        { id: "middle", name: "Floor", scene: "room-middle", foods: ["cat", "kitten", "dog", "puppy"],      hot: { x: 44, y: 48, w: 26, h: 52 } },
        { id: "right",  name: "Water", scene: "room-right",  foods: ["fish", "iguana", "turtle"],          hot: { x: 70, y: 38, w: 30, h: 60 } }
      ]
    },

    blocks: [
      {
        id: "vocab",
        name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "The pet room", skipLabel: "Go to the pets ▶",
            cues: [
              { scene: "scene-farm", line: { text: "Look! A farm! And a big red barn." } },
              { scene: "scene-room", line: { text: "Wow! A room for pets!", who: "kim" } },
              { scene: "scene-room-pets", line: { text: "So many pets! What are they? Let's find out!" } },

              { scene: "room-left", clear: true, food: "parrot", wordFirst: true, line: { text: "It's green, blue and red. It's a bird!" } },
              { scene: "room-left", food: "hamster", wordFirst: true, line: { text: "It's small and round." } },
              { scene: "room-left", food: "rabbit", wordFirst: true, line: { text: "It has long ears." } },

              { scene: "room-middle", clear: true, food: "dog", wordFirst: true, line: { text: "It's a dog." } },
              { scene: "room-middle", food: "puppy", wordFirst: true, line: { text: "A puppy is a baby dog. It's small." } },
              { scene: "room-middle", food: "cat", wordFirst: true, line: { text: "It's a cat." } },
              { scene: "room-middle", food: "kitten", wordFirst: true, line: { text: "A kitten is a baby cat. It's small." } },

              { scene: "room-right", clear: true, food: "fish", wordFirst: true, line: { text: "It's orange. It lives in the water." } },
              { scene: "room-right", food: "turtle", wordFirst: true, line: { text: "It lives in the water, too. It's slow." } },
              { scene: "room-right", food: "iguana", wordFirst: true, line: { text: "It's green. It has a long tail." } },

              { scene: "nums-row", clear: true, line: { text: "Now let's count to twelve! One, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve!" } },
              { scene: "scene-room-pets", line: { text: "Now it's your turn. Tap the pets!" } }
            ] },

          { type: "explore", id: "v-explore", title: "The pet room", instruction: "Tap a part of the room. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — Find my pet (Ex1 find me / Ex2 choose the correct pet): "A kitten." → 1 of 3 cards in NEW poses (the room shows the flashcard poses).
           * The pet the sheet pairs with it is always there (puppy / dog, cat / kitten…). */
          { type: "pick", id: "v-p1", skill: "L", title: "Find my pet", instruction: "Listen. Which pet is it? Tap the right one!",
            intro: "The pets are playing! Listen. Which pet is it? Tap the right one!",
            items: [
              find("A kitten.", "kitten", "cat", "puppy"),
              find("A dog.", "dog", "puppy", "cat"),
              find("A puppy.", "puppy", "dog", "kitten"),
              find("A cat.", "cat", "kitten", "dog"),
              find("A parrot.", "parrot", "iguana", "fish"),
              find("An iguana.", "iguana", "parrot", "turtle"),
              find("A turtle.", "turtle", "fish", "iguana"),
              find("A rabbit.", "rabbit", "hamster", "kitten"),
              find("A hamster.", "hamster", "rabbit", "puppy"),
              find("A fish.", "fish", "turtle", "parrot")
            ] },

          /* P2 · Speaking — Say it (Ex3 guess the animals): one pet → the word */
          { type: "say", id: "v-p2", skill: "S", title: "Say it!", instruction: "What pet is it? Say it!",
            intro: "Now it's your turn to talk! Look at the pet. What is it? Say the word. I'm listening!",
            ask: "What pet is it? Say it!", doneLine: "Well done! You know the pets!",
            items: ["puppy", "kitten", "iguana", "parrot", "hamster", "turtle"] },

          /* P3 · Listening — Jump to the number! (Ex4): Kim says a number → pop its bubble. 11 / 12 and 6 / 7 come side by side (the sheet: 11, 12 are new) */
          { type: "bubbles", id: "v-p3", skill: "L", title: "Jump to the number!", instruction: "Listen. Pop the right number!",
            intro: "Numbers now! Listen to the number. Then pop the right bubble!",
            targets: ["n11", "n12", "n7", "n6", "n3", "n8", "n10", "n4"], options: 3,
            pool: ["n1", "n2", "n3", "n4", "n5", "n6", "n7", "n8", "n9", "n10", "n11", "n12"] },   /* the third bubble is a number too, never a pet */

          { type: "recap", id: "v-recap", title: "Your pet words", heading: "Pet words", words: PETS }
        ]
      },

      /* ============================ GRAMMAR: There is a / one … · There are + number + …s ============================ */
      {
        id: "grammar",
        name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "How many?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-window", line: { text: "Look! A dog and puppies! How many dogs are there?" } },
              { scene: "c-dog-1", strip: "There <b>is</b> <b>a</b> dog.", line: { text: "One dog. There is a dog." } },
              { scene: "c-dog-1", strip: "There <b>is</b> <b>one</b> dog.", line: { text: "There is one dog. A dog, one dog. They are the same!" } },
              { scene: "c-dog-2", strip: "There <b>are</b> two dog<b>s</b>.", line: { text: "One, two. There are two dogs." } },
              { scene: "scene-window", strip: "There <b>are</b> four pupp<b>ies</b>.", line: { text: "One, two, three, four. There are four puppies." } },
              { scene: "c-puppy-2", strip: "a puppy → two pupp<b>ies</b>", line: { text: "One puppy. Two puppies." } },
              { scene: "c-fish-3", strip: "a fish → three <b>fish</b>", line: { text: "One fish. Three fish. Not fishes!" } },
              { scene: "scene-window", strip: "one → There <b>is</b> a … &nbsp;·&nbsp; more → There <b>are</b> two, three …",
                line: { text: "One pet: there is. More pets: there are! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "There is a", img: "c-dog-1", full: "There is a dog.", short: "There is a dog." },
              { chunk: "There are two", img: "c-dog-2", full: "There are two dogs.", short: "There are two dogs." },
              { chunk: "There are four", img: "c-puppy-4", full: "There are four puppies.", short: "There are four puppies." },
              { chunk: "There are three", img: "c-fish-3", full: "There are three fish.", short: "There are three fish." }
            ] },

          /* P1 · Listening — Which picture? (Ex6 describe the pictures, turned round): "There are seven rabbits." → 1 of 3 pictures.
           * Each wrong picture changes ONE thing: how many (one more / fewer, or 11 ↔ 12) OR which pet (the sheet's pair). */
          { type: "pick", id: "g-p1", skill: "L", title: "Which picture?", instruction: "Listen. Which picture is it? Tap the right one!",
            intro: "Let's count the pets! Listen. Which picture is it? Tap the right one!",
            items: [
              pic("There are seven rabbits.", "rabbit-7", "rabbit-6", "hamster-7"),
              pic("There are twelve puppies.", "puppy-12", "puppy-10", "dog-12"),
              pic("There are three kittens.", "kitten-3", "kitten-8", "cat-3"),
              pic("There are six parrots.", "parrot-6", "parrot-7", "iguana-6"),
              pic("There are ten fish.", "fish-10", "fish-11", "turtle-10"),
              pic("There is an iguana.", "iguana-1", "iguana-2", "parrot-1"),
              pic("There are nine turtles.", "turtle-9", "turtle-6", "fish-9"),
              pic("There are four dogs.", "dog-4", "dog-5", "puppy-4")
            ] },

          /* P2 · Speaking — Count and tell (Ex6 / homework with NEW counts): the picture → "There are six hamsters."
           * Checked: there + is (one) / are (more) + the number (a / one for one) + the pet. Plural -s is not checked (speech recognition), "fishes" is. */
          { type: "answer", id: "g-p2", skill: "S", title: "Count and tell",
            intro: "Look at the picture. How many pets are there? Start with there is or there are!",
            beLine: "One pet: there is. More pets: there are! Try again!",
            foodLine: "Look again! Which pet? How many?",
            doneLine: "Well done! You can count the pets!",
            items: [tell("kitten", 1), tell("hamster", 9), tell("fish", 2), tell("puppy", 10), tell("rabbit", 4), tell("turtle", 1), tell("parrot", 8), tell("kitten", 12)] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Which picture?"], ["g-p2", "🗣️ Count and tell"]] }
        ]
      }
    ]
  };
})();
