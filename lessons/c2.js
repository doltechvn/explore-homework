/* EXPLORE Homework — Lesson pack
 * Unit C · Lesson 2 — Read and write: pets (Reading & Writing) · map: explore-unit-c/MAP-UNIT-C.md (approved 2026-12-16; pictures "Duyệt, làm C2" 2026-12-18)
 * Skills R, W only (decision #34). The word / sentence is read aloud only AFTER the answer (decision #36).
 * Pictures: word cards + number bubbles are C1's (@c1/img/…); new → assets/c2/img/ (explore-unit-c/scripts/build_c2.py, 0 AI images):
 *   shop = the class "My Pet Shop" A3 (Ex6) with the pets placed in code — 2 parrots · 6 hamsters · 2 rabbits · 4 kittens · 2 turtles · 1 iguana
 *   · 11 fish · 5 puppies · 1 dog · 1 cat; shop-cages / shop-tanks / shop-floor = its explore parts · s-<pet> = the Ex4 sticker faces (NEW faces)
 *   · z-* = close-ups of one cage / tank (Let's Talk) · c-<pet>-<n> = count pictures with NEW counts (not C1's, not the class homework's).
 * Language: There is a / an / one + pet · There are + number + pets (puppies, fish) · How many … are there?
 *   Likely errors (sheet + handout Ex3): spelling (pupy, kiten, parot…), is ↔ are, "fishes", "puppys".
 */
(function () {
  const C1 = (n) => "@c1/img/" + n;
  const PETS = ["dog", "puppy", "cat", "kitten", "hamster", "rabbit", "parrot", "iguana", "fish", "turtle"];
  /* a pet word: spell = the tricky letters marked on the cards (Watch / Explore / Recap) */
  const W = (label, spell) => ({ label, spell, img: C1("w-" + label) });
  const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const words = {
    dog: W("dog", "dog"), puppy: W("puppy", "pu[pp]y"), cat: W("cat", "cat"), kitten: W("kitten", "ki[tt]en"),
    hamster: W("hamster", "ham[s]ter"), rabbit: W("rabbit", "ra[bb]it"), parrot: W("parrot", "pa[rr]ot"),
    iguana: W("iguana", "i[gu]ana"), fish: W("fish", "fi[sh]"), turtle: W("turtle", "t[ur]tle")
  };
  /* number words (Number words step): the C1 number bubble is the picture */
  [3, 7, 8, 9, 11, 12].forEach((n) => { words["n" + n] = { label: NUM[n], img: C1("num-" + n) }; });

  /* Circle the name (handout Ex3): a NEW sticker face → the right spelling + 2 spellings children write, each one letter off:
   * one of the class's Ex3 errors + one NEW (QA 12-18: not the Ex3 pair, so it cannot be answered from memory) */
  const name = (w, a, b) => ({ prompt: { img: "s-" + w, say: { word: w } }, opts: [{ text: w }, { text: a }, { text: b }], answer: 0 });
  /* Tick or cross: picture + sentence; a wrong sentence changes ONE thing (how many / which pet / is-are / fishes) */
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const tf = (pic, s, fix) => ({ prompt: { img: pic, text: s, say: fix || s }, opts: [TICK, CROSS], answer: fix ? 1 : 0, fixedOrder: true,
    fix: fix || null });   /* the right sentence is read once after the answer (prompt.say) */
  /* My pet shop: a part of the shop + How many …? → 3 answers; the wrong ones change ONE thing */
  const shop = (pic, q, right, a, b) => ({ prompt: { img: pic, text: q, say: [q, { text: right, who: "kim" }] },
    opts: [{ text: right }, { text: a }, { text: b }], answer: 0 });
  const ONE = "One pet: there is!", MORE = "More pets: there are!";

  window.LESSON = {
    id: "C2",
    unit: "Unit C · At the farm",
    title: "Read & Write: Pets",
    subtitle: "Lesson 2 · Pets (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/c2/img/",
    aud: "assets/c2/audio/",
    finishLine: "Hooray! You can read and write the pet words!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "shop",           awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "c-cat-3",        awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "scene-shop-boy", awning: "#4aa3a2" }
    ],
    focus: {
      "shop": { x: 12, y: 8, w: 80, h: 90 }, "scene-shop-boy": { x: 30, y: 10, w: 66, h: 88 }
    },
    mapDeco: [
      { img: C1("w-parrot"), x: 74, y: 4, r: 8 },
      { img: C1("w-kitten"), x: 6, y: 44, r: -8 },
      { img: C1("w-turtle"), x: 82, y: 78, r: 8 }
    ],

    words,
    confusable: { dog: "puppy", puppy: "dog", cat: "kitten", kitten: "cat", parrot: "iguana", iguana: "parrot", turtle: "fish", fish: "turtle", hamster: "rabbit", rabbit: "hamster" },
    /* the pet shop: cages (top) · tanks (middle) · floor (the pen + the shop's own dog and cat) */
    street: {
      scene: "shop",
      name: "My pet shop",
      carts: [
        { id: "cages", name: "Cages", scene: "shop-cages", foods: ["parrot", "hamster", "rabbit", "kitten"], hot: { x: 14, y: 6, w: 46, h: 44 } },
        { id: "tanks", name: "Tanks", scene: "shop-tanks", foods: ["turtle", "iguana", "fish"],              hot: { x: 16, y: 56, w: 56, h: 18 } },
        { id: "floor", name: "Floor", scene: "shop-floor", foods: ["puppy", "dog", "cat"],                   hot: { x: 36, y: 78, w: 52, h: 22 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY: read and spell the 10 pets + number words ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the pet words", skipLabel: "Go to the pets ▶",
            cues: [
              { scene: "shop", line: { text: "Welcome to my pet shop! Let's read the pet words!", who: "kim" } },
              { scene: "shop-cages", clear: true, food: "parrot", wordFirst: true, line: { text: "Parrot has two R's." } },
              { scene: "shop-cages", food: "hamster", wordFirst: true, line: { text: "Hamster has an S in the middle." } },
              { scene: "shop-cages", food: "rabbit", wordFirst: true, line: { text: "Rabbit has two B's." } },
              { scene: "shop-cages", food: "kitten", wordFirst: true, line: { text: "Kitten has two T's." } },
              { scene: "shop-tanks", clear: true, food: "turtle", wordFirst: true, line: { text: "Turtle. Look at the letters U and R. They are together." } },
              { scene: "shop-tanks", food: "iguana", wordFirst: true, line: { text: "Iguana. Look at the letters G and U. They are together." } },
              { scene: "shop-tanks", food: "fish", wordFirst: true, line: { text: "Fish ends with S and H." } },
              { scene: "shop-floor", clear: true, food: "puppy", wordFirst: true, line: { text: "Puppy has two P's in the middle. It ends with Y." } },
              { scene: "shop-floor", food: "dog", wordFirst: true, line: { text: "Dog has three letters." } },
              { scene: "shop-floor", food: "cat", wordFirst: true, line: { text: "Cat has three letters, too." } },
              { scene: "shop", clear: true, line: { text: "Now tap the shop. Read and listen!" } }
            ] },
          { type: "explore", id: "v-explore", title: "My pet shop", instruction: "Tap a part of the shop. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — Circle the name (handout Ex3): NEW sticker faces; the wrong spellings are the ones children write */
          { type: "choose", id: "v-p1", skill: "R", title: "Circle the name",
            intro: "Look at the pet. Read the names. Tap the right one!",
            items: [
              name("puppy", "pupy", "puppey"),
              name("turtle", "turle", "tertle"),
              name("hamster", "hamter", "hamstr"),
              name("rabbit", "rabit", "rabbet"),
              name("iguana", "iguna", "iguena"),
              name("kitten", "kiten", "kittin"),
              name("parrot", "parot", "parret"),
              name("fish", "fis", "fich")
            ] },

          /* P2 · Writing — Mixed-up letters (the class filled in the vowels in Ex4 → here every letter) */
          { type: "spell", id: "v-p2", skill: "W", title: "Mixed-up letters",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: [{ word: "puppy", gaps: "all" }, { word: "kitten", gaps: "all" }, { word: "rabbit", gaps: "all" },
              { word: "parrot", gaps: "all" }, { word: "turtle", gaps: "all" }, { word: "hamster", gaps: "all" }] },

          /* P3 · Writing — Number words (sheet: children know 1–10 aloud, but not 11, 12 written) */
          { type: "spell", id: "v-p3", skill: "W", title: "Number words",
            intro: "Look at the number. Tap the letters in the right order!",
            items: [{ word: "n7", gaps: "all" }, { word: "n11", gaps: "all" }, { word: "n12", gaps: "all" },
              { word: "n8", gaps: "all" }, { word: "n3", gaps: "all" }, { word: "n9", gaps: "all" }] },

          { type: "recap", id: "v-recap", title: "Your pet words", heading: "Pet words to read",
            words: PETS,
            scores: [["v-p1", "📖 Circle the name"], ["v-p2", "🔤 Mixed-up letters"], ["v-p3", "🔢 Number words"]] }
        ]
      },

      /* ============================ GRAMMAR: There is a … · There are + number + …s ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "There is, there are", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "scene-shop-boy", line: { text: "Let's read about the pets!", who: "kim" } },
              { scene: "c-cat-1", strip: "There <b>is</b> <b>a</b> cat.", line: { text: "There is a cat. One cat: there is." } },
              { scene: "c-cat-3", strip: "There <b>are</b> three cat<b>s</b>.", line: { text: "There are three cats. Look at the S!" } },
              { scene: "c-puppy-2", strip: "a puppy → two pupp<b>ies</b>", line: { text: "A puppy. Two puppies. Look at the letters I, E, S." } },
              { scene: "c-fish-4", strip: "a fish → four <b>fish</b>", line: { text: "A fish. Four fish. Not fishes!" } },
              { scene: "c-cat-3", strip: "one → There <b>is</b> a … &nbsp;·&nbsp; more → There <b>are</b> two, three …",
                line: { text: "One pet: there is. More pets: there are! Now tap and read!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "There is a", img: "c-cat-1", full: "There is a cat.", short: "There is a cat." },
              { chunk: "There are three", img: "c-cat-3", full: "There are three cats.", short: "There are three cats." },
              { chunk: "There are two", img: "c-puppy-2", full: "There are two puppies.", short: "There are two puppies." },
              { chunk: "There are four", img: "c-fish-4", full: "There are four fish.", short: "There are four fish." }
            ] },

          /* P1 · Reading — Tick or cross (Ex5 Look and tick or cross, read instead of listen; NEW counts) */
          { type: "choose", id: "g-p1", skill: "R", title: "Tick or cross",
            intro: "Look at the picture. Read the sentence. Is it right? Tap the tick or the cross!",
            items: [
              tf("c-turtle-5", "There are five turtles."),
              tf("c-hamster-8", "There are six hamsters.", "There are eight hamsters."),
              tf("c-puppy-3", "There are three kittens.", "There are three puppies."),
              tf("c-parrot-1", "There is a parrot."),
              tf("c-parrot-11", "There are eleven parrots."),
              tf("c-fish-7", "There are seven fishes.", "There are seven fish."),
              tf("c-kitten-10", "There are ten kittens."),
              tf("c-rabbit-12", "There is twelve rabbits.", "There are twelve rabbits.")
            ] },

          /* P2 · Writing — Build the sentence (trap cards: is / are, no -s, "puppys", "fishes") */
          { type: "build", id: "g-p2", skill: "W", title: "Build the sentence",
            intro: "Look at the picture. Build the sentence!",
            items: [
              { img: "c-dog-3", tiles: ["There", "are", "three", "dogs."], decoys: ["is", "dog."], whyWrong: { "is": MORE, "dog.": "Three dogs: look at the S!" } },
              { img: "c-rabbit-1", tiles: ["There", "is", "a", "rabbit."], decoys: ["are", "rabbits."], whyWrong: { "are": ONE, "rabbits.": "One rabbit: no S!" } },
              { img: "c-puppy-7", tiles: ["There", "are", "seven", "puppies."], decoys: ["is", "puppys."], whyWrong: { "is": MORE, "puppys.": "Puppies: the letters I, E, S!" } },
              { img: "c-fish-5", tiles: ["There", "are", "five", "fish."], decoys: ["is", "fishes."], whyWrong: { "is": MORE, "fishes.": "Five fish. Not fishes!" } },
              { img: "c-cat-6", tiles: ["There", "are", "six", "cats."], decoys: ["is", "seven"], whyWrong: { "is": MORE, "seven": "Count again!" } },
              { img: "c-turtle-8", tiles: ["There", "are", "eight", "turtles."], decoys: ["is", "turtle."], whyWrong: { "is": MORE, "turtle.": "Eight turtles: look at the S!" } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Tick or cross"], ["g-p2", "✏️ Build the sentence"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE: How many … are there? (short R&W — decision #35) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "How many?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "z-rabbits", strip: "<b>How many</b> rabbits <b>are there</b>?", line: { text: "How many rabbits are there?" } },
              { scene: "z-rabbits", strip: "There are two rabbits.", line: { text: "There are two rabbits.", who: "kim" } },
              { scene: "z-iguana", strip: "<b>How many</b> iguanas <b>are there</b>?", line: { text: "How many iguanas are there?" } },
              { scene: "z-iguana", strip: "There is one iguana.", line: { text: "There is one iguana.", who: "kim" } },
              { scene: "z-pen", strip: "<b>How many</b> puppies <b>are there</b>?", line: { text: "How many puppies are there?" } },
              { scene: "z-pen", strip: "There are five puppies.", line: { text: "There are five puppies.", who: "kim" } },
              { scene: "shop", strip: "How many …s are there? → There <b>is</b> one … / There <b>are</b> two, three …",
                line: { text: "How many? One: there is. More: there are! Now tap and read!" } }
            ] },
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "z-rabbits", q: "How many rabbits are there?", a: "There are two rabbits.", chunk: "How many" },
              { img: "z-iguana", q: "How many iguanas are there?", a: "There is one iguana.", chunk: "How many" },
              { img: "z-pen", q: "How many puppies are there?", a: "There are five puppies.", chunk: "How many" }
            ] },

          /* P1 · Reading — My pet shop (Ex6): a close-up of one cage / tank of the shop (z-*) + How many …? → 1 of 3 answers (other pets than the cards) */
          { type: "choose", id: "f-p1", skill: "R", title: "My pet shop", layout: "stack",
            intro: "Look at the shop. Read the question. Tap the right answer!",
            items: [
              shop("z-hamsters", "How many hamsters are there?", "There are six hamsters.", "There is six hamsters.", "There are seven hamsters."),
              shop("z-kittens", "How many kittens are there?", "There are four kittens.", "There are four cats.", "There are three kittens."),
              shop("z-parrots", "How many parrots are there?", "There are two parrots.", "There is two parrots.", "There are three parrots."),
              shop("z-turtles", "How many turtles are there?", "There are two turtles.", "There are two fish.", "There are three turtles."),
              shop("z-fish", "How many fish are there?", "There are eleven fish.", "There are eleven fishes.", "There are twelve fish."),
              shop("z-dogcat", "How many dogs are there?", "There is one dog.", "There are one dog.", "There is one puppy."),
              shop("z-dogcat", "How many cats are there?", "There is one cat.", "There are one cat.", "There is one kitten.")
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 My pet shop"]] }
        ]
      }
    ]
  };
})();
