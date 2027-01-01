/* EXPLORE Homework — Lesson pack
 * Unit O · Lesson 5 — Our Zoo Show (revision: Listening, Speaking, Reading & Writing) · map: explore-unit-o/MAP-UNIT-O.md (Huy approved 31/12/2026)
 * Pictures: @o1, @o3 + assets/o5/img, put together by code from the class pictures (explore-unit-o/scripts/o5_images.py). No generated pictures.
 *   many-<animal> = 2 or 3 of them, cut out (bubbles) · <animal>-swim / -fly / -jump = doing it · show-… = Grace and Nick at the zoo show
 * Rules: the whole animal → It's … · legs, tail → It's got … · actions → It can + plain verb (only swim, fly, jump, and only what you can see) ·
 *   one → It's a / an · more → They're …s · is → is, has → has, can → can · no question about a snake's tail · no question of the class homework.
 */
(function () {
  const O1 = (n) => "@o1/img/" + n, O3 = (n) => "@o3/img/" + n;
  const BIG = ["lion", "tiger", "zebra", "giraffe", "elephant", "hippo", "crocodile", "bear", "polar-bear"], SMALL = ["monkey", "bird", "snake", "lizard", "frog", "bee", "spider"];
  const ALL = BIG.concat(SMALL), NAME = (a) => a.replace("-", " "), W = {};
  BIG.forEach((a) => { W[a] = { label: NAME(a), img: O1(a), group: "big" }; });
  SMALL.forEach((a) => { W[a] = { label: a, img: O3(a), group: "small" }; });
  /* the two gates (signs only) */
  W["g-big"] = { label: "BIG ANIMALS", img: O1("elephant"), phrase: true };
  W["g-small"] = { label: "SMALL ANIMALS", img: O3("bee"), phrase: true };

  /* bubbles: one (It's a tiger.) or more (They're tigers.) — the same animal is always there in the other number */
  const POP = ["tiger", "bear", "zebra", "crocodile", "bird", "snake", "frog", "bee"], MIX = {};
  POP.forEach((a) => { W["one-" + a] = { label: `It's a ${a}.`, img: W[a].img }; W["many-" + a] = { label: `They're ${a}s.`, img: "many-" + a };
    MIX["one-" + a] = "many-" + a; MIX["many-" + a] = "one-" + a; });

  /* spoken sentences: the whole sentence is ONE word with a sayRx */
  const IS = "\\bit(?: ?'?s| is) (?:(?:very|so) )?(?:[a-z]+ and )?", NUM = { two: "(?:two|to|too)", eight: "(?:eight|ate)" };
  const adj = (id, label, rx) => { W[id] = { label, img: "zoo", be: true, phrase: true, say: [" "], sayRx: [`${IS}(?:${rx})\\b`], nearRx: [`\\b(?:${rx})\\b`] }; };
  adj("is-hippo", "big", "big|gr[ea]y"); adj("is-polar-bear", "white", "white");
  ["two", "eight"].forEach((n) => { W["legs-" + n] = { label: n + " legs", img: "zoo", verb: "got", phrase: true, say: [` ${n} legs`], sayRx: [`\\b${NUM[n]} legs\\b`], nearRx: [`\\b${NUM[n]} legs?\\b`] }; });
  W["got-long"] = { label: "a long tail", img: "zoo", verb: "got", phrase: true, say: [" long tail"], sayRx: ["\\ba long (?:tail|tale)\\b"], nearRx: ["\\blong (?:tail|tale)\\b|\\b(?:tail|tale) long\\b"] };
  W["do-jump"] = { label: "jump", img: "frog-jump", phrase: true, say: [" jump"] };
  W["do-fly"] = { label: "fly", img: "bird-fly", phrase: true, say: [" fly", " flies"] };
  W["s-spider"] = { label: "a spider", img: O3("spider"), be: true, phrase: true, say: [" spider"], sayRx: ["\\ba spider\\b(?!'s)"], nearRx: ["\\bspiders?\\b"] };
  W["p-crocodile"] = { label: "crocodiles", img: O1("crocodile"), be: true, phrase: true, say: [" crocodile"], sayRx: ["(?<!\\ba )\\bcrocodiles\\b"], nearRx: ["\\bcrocodiles?\\b"] };

  /* words for the gaps only */
  Object.entries({ small: "small", big: "big", green: "green", its: "It's", itsgot: "It's got", it: "It", can: "can", is: "is", has: "has", fly: "fly", swim: "swim", jump: "jump" })
    .forEach(([k, label]) => { W[k] = { label, phrase: true }; });

  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const match = (q, a, ok, fix) => ({ prompt: { say: [q, { text: a, who: "kim" }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix });
  const read = (img, strip, text) => ({ scene: img, strip, line: { text } });
  const q = (img, question, a) => ({ scene: img, strip: `<span class='q'>${question}</span><br>${a}`, line: { text: `${question} ${a}`.replace(/<[^>]+>/g, "") } });
  const PLAIN = "After can, no S!", PARTS = "Legs or a tail? It's got!", LOOK = "Look at the picture again. Try again!";

  window.LESSON = {
    id: "O5",
    unit: "Unit O · My Zoo",
    title: "Our Zoo Show",
    subtitle: "Lesson 5 · Integrated revision",
    skills: ["L", "S", "R", "W"],
    img: "assets/o5/img/",
    aud: "assets/o5/audio/",
    finishLine: "Hooray! What a great zoo show!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: O1("lion-1"),      awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "frog-jump",       awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "polar-bear-swim", awning: "#4aa3a2" }
    ],
    focus: { [O1("zoo-map")]: { x: 1, y: 12.5, w: 98, h: 86 } },
    mapDeco: [
      { img: O1("giraffe"), x: 74, y: 5, r: 3 },
      { img: O3("bird"), x: 5, y: 46, r: -3 },
      { img: O1("lion"), x: 80, y: 80, r: 3 }
    ],

    words: W,
    confusable: Object.assign({ lion: "tiger", tiger: "lion", bear: "polar-bear", "polar-bear": "bear", hippo: "elephant", elephant: "hippo", zebra: "giraffe", giraffe: "zebra", crocodile: "lizard",
      monkey: "bear", bird: "bee", snake: "lizard", lizard: "crocodile", frog: "lizard", bee: "spider", spider: "bee" }, MIX),

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "The whole zoo",
            cues: [
              { scene: "gate", line: { text: "Today is the zoo show! Let's see all the animals!", who: "kim" } },
              read(O1("zoo-map"), "BIG ANIMALS<br>lion · tiger · zebra · giraffe", "Big animals! Lion, tiger, zebra, giraffe!"),
              read(O1("zoo-map"), "BIG ANIMALS<br>elephant · hippo · crocodile · bear · polar bear", "Elephant, hippo, crocodile, bear, polar bear!"),
              read("small-zoo", "SMALL ANIMALS<br>monkey · bird · snake · lizard", "Small animals! Monkey, bird, snake, lizard!"),
              read("small-zoo", "SMALL ANIMALS<br>frog · bee · spider", "Frog, bee, spider!"),
              read(O1("elephant-1"), "1 → <b>It's an</b> elephant.", "One! It's an elephant."),
              read(O1("lion-3"), "3 → <b>They're</b> lion<b>s</b>.", "More than one! They're lions."),
              { scene: "gate", line: { text: "You know all the animals! Now you try!" } }
            ] },

          /* P1 · Reading — the card shows the word only; the picture comes after the right gate */
          { type: "sort", id: "v-p1", skill: "R", title: "Two zoo gates", wordOnly: true, showWords: false,
            intro: "Read the word. Is it a big animal or a small animal? Tap the right gate!",
            trays: [{ id: "big", label: "BIG ANIMALS", start: "g-big", say: "Big animals!" }, { id: "small", label: "SMALL ANIMALS", start: "g-small", say: "Small animals!" }],
            items: ["lion", "zebra", "giraffe", "hippo", "crocodile", "bear", "monkey", "snake", "lizard", "frog", "bird", "spider"], doneLine: "Well done!" },

          /* P2 · Listening — one or more */
          { type: "bubbles", id: "v-p2", skill: "L", title: "Pop the animals", instruction: "Listen. Pop the right one!",
            intro: "One or more? Listen. Then pop the right picture!", pool: Object.keys(MIX),
            targets: ["many-tiger", "one-bear", "many-zebra", "one-crocodile", "many-bird", "one-snake", "many-frog", "one-bee"], options: 3 },

          /* P3 · Writing — the whole word */
          { type: "spell", id: "v-p3", skill: "W", title: "Name the animals",
            intro: "The letters are mixed up. Look at the animal. Tap the letters in the right order!",
            items: ["lion", "tiger", "zebra", "hippo", "bird", "snake", "monkey", "spider"].map((word) => ({ word, gaps: "all" })) },

          { type: "recap", id: "v-recap", title: "Your zoo words", heading: "All your animals", words: ALL, landCols: 8,
            scores: [["v-p1", "📖 Two zoo gates"], ["v-p2", "👂 Pop the animals"], ["v-p3", "🔤 Name the animals"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "The zoo show",
            cues: [
              { scene: "show", line: { text: "Shh! The show starts now! Look at the animals!", who: "kim" } },
              read(O3("frog-1"), "<b>It's</b> green.", "It's green."),
              read(O3("frog-1"), "It's green.<br><b>It's got</b> four legs.", "It's green. It's got four legs."),
              read("show-frog", "<b>It can</b> jump.", "Wow! It can jump!"),
              read("show-bird", "<b>It can</b> fly.", "Look at the bird! It can fly!"),
              read("show-bird", "<s>It can flies.</s><br><b>It can</b> fly.", "Be careful! It can fly. After can, no S!"),
              { scene: "show", strip: "<b>It's</b> … · <b>It's got</b> … · <b>It can</b> …", line: { text: "It's… It's got… It can… Now you try!" } }
            ] },

          /* P1 · Speaking — two It's, two It's got, two It can */
          { type: "answer", id: "g-p1", skill: "S", title: "Zoo guide",
            intro: "You are the zoo guide! Look at the animal, listen and say the full sentence, like this: It's green! It's got four legs! It can jump!",
            doneLine: "Well done! You are a great zoo guide!", foodLine: "Look at the picture again. Try again!",
            items: [
              { s: "it", img: O1("hippo-1"), q: "Big or small? Tell me!", foods: ["is-hippo"], model: "It's big.", beLine: "Full sentence, please! It's…" },
              { s: "it", img: O1("polar-bear-1"), q: "What colour is it?", foods: ["is-polar-bear"], model: "It's white.", beLine: "Full sentence, please! It's…" },
              { s: "it", img: O3("spider-1"), q: "Look at the legs! Tell me!", foods: ["legs-eight"], model: "It's got eight legs.", beLine: "Full sentence, please! It's got…" },
              { s: "it", img: O3("room-long-tail"), q: "Look at the tail! Tell me!", foods: ["got-long"], alsoOk: ["legs-two"], model: "It's got a long tail.", beLine: "Full sentence, please! It's got…" },
              { s: "it", img: "frog-jump", q: "What can it do?", can: true, foods: ["do-jump"], model: "It can jump." },
              { s: "it", img: "bird-fly", q: "What can it do?", can: true, foods: ["do-fly"], model: "It can fly." }
            ] },

          /* P2 · Reading */
          { type: "gaptext", id: "g-p2", skill: "R", title: "Nick's notebook", heading: "Nick's notebook", wordsOnly: true, showPic: true,
            intro: "Look at the animal. Read Nick's notebook. Tap the word that fits the gap!",
            pages: [
              { img: "crocodile-swim", text: "{its|itsgot,it} big and green. It {can|is,has} swim.", line: "It's big and green. It can swim." },
              { img: "bee-fly", text: "It's {small|big,green}. It's got six legs. It can {fly|swim,jump}.", line: "It's small. It's got six legs. It can fly." },
              { img: "monkey-jump", text: "{itsgot|its,it} a long tail. It can {jump|swim,fly}.", line: "It's got a long tail. It can jump." }
            ] },

          /* P3 · Writing */
          { type: "build", id: "g-p3", skill: "W", title: "Zoo poster",
            intro: "Let's make a zoo poster! Look at the picture. Build the sentence!",
            items: [
              { img: O1("elephant-1"), tiles: ["It's", "an", "elephant."], decoys: ["a", "They're"], whyWrong: { a: "An elephant! Not a!", "They're": "One animal: It's!" } },
              { img: O1("zebra-3"), tiles: ["They're", "zebras."], decoys: ["It's", "zebra."], whyWrong: { "It's": "More than one: They're!", "zebra.": "More than one: add an S!" } },
              { img: O3("tail-lizard"), tiles: ["It's got", "a", "long", "tail."], decoys: ["It's", "short"], whyWrong: { "It's": PARTS, short: LOOK, long: "A, then long or short, then tail!" } },
              { img: O3("bee-1"), tiles: ["It's got", "six", "legs."], decoys: ["eight", "leg."], whyWrong: { eight: LOOK, "leg.": "More than one leg: legs, with an S!" } },
              { img: "polar-bear-swim", tiles: ["It", "can", "swim."], decoys: ["swims.", "is"], whyWrong: { "swims.": PLAIN, is: "Say what it can do!" } },
              { img: "bird-fly", tiles: ["It", "can", "fly."], decoys: ["flies.", "It's"], whyWrong: { "flies.": PLAIN, "It's": "Say what it can do!" } }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "🗣️ Zoo guide"], ["g-p2", "📖 Nick's notebook"], ["g-p3", "✏️ Zoo poster"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Five questions",
            cues: [
              { scene: "show", line: { text: "Grace and Nick ask five questions. Listen!", who: "kim" } },
              q(O1("giraffe-1"), "What is it?", "<b>It's</b> a giraffe."),
              q(O1("bear-3"), "What are they?", "<b>They're</b> bears."),
              q(O1("lion-1"), "Is it big?", "Yes, it <b>is</b>."),
              q(O3("frog-1"), "Has it got a tail?", "No, it <b>hasn't</b>."),
              q("crocodile-swim", "Can it swim?", "Yes, it <b>can</b>."),
              { scene: "show", strip: "<b>Is</b> → is · <b>Has</b> → has · <b>Can</b> → can", line: { text: "Listen to the first word. It comes back in the answer!" } }
            ] },

          /* P1 · Listening — the question and the answer must go together; one thing is wrong */
          { type: "choose", id: "f-p1", skill: "L", title: "Does it match?", layout: "mark",
            intro: "Listen to the question and the answer. Do they match? Tap tick. No? Tap cross!",
            items: [
              match("What is it?", "It's a lizard.", true),
              match("What are they?", "It's a bear.", false, "They're bears."),
              match("Is it big?", "Yes, it is.", true),
              match("Has it got a tail?", "Yes, it is.", false, "Yes, it has."),
              match("Can it jump?", "Yes, it can.", true),
              match("Can it swim?", "No, it isn't.", false, "No, it can't."),
              match("Has it got four legs?", "No, it hasn't.", true),
              match("Is it green?", "Yes, it has.", false, "Yes, it is.")
            ] },

          /* P2 · Speaking — five kinds of question on the way out */
          { type: "answer", id: "f-p2", skill: "S", title: "Way out of the zoo", board: true, home: "🚪",
            intro: "Let's find the way out of the zoo! Look at the picture. Listen to the first word and answer!",
            doneLine: "Hooray! You are out of the zoo! You can ask and answer!", foodLine: "Look at the picture again. Try again!",
            items: [
              { s: "it", img: O3("spider-1"), q: "What is it?", foods: ["s-spider"], model: "It's a spider.", beLine: "Full sentence, please! It's a…" },
              { s: "they", img: O1("crocodile-3"), q: "What are they?", foods: ["p-crocodile"], model: "They're crocodiles.", beLine: "More than one! Say: they're… And don't forget the S!" },
              { s: "it", img: O1("elephant-1"), q: "Is it small?", short: "No, it isn't." },
              { s: "it", img: O3("bee-1"), q: "Has it got six legs?", short: "Yes, it has." },
              { s: "it", img: "polar-bear-swim", q: "Can it swim?", short: "Yes, it can." },
              { s: "it", img: O1("tiger-1"), q: "Can it fly?", short: "No, it can't." }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Does it match?"], ["f-p2", "🚪 Way out of the zoo"]] }
        ]
      }
    ]
  };
})();
