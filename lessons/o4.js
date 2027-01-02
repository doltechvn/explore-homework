/* EXPLORE Homework — Lesson pack
 * Unit O · Lesson 4 — Animal Riddles (Reading & Writing) · map: explore-unit-o/MAP-UNIT-O.md (Huy approved 31/12/2026)
 * Skills R, W only: the word / sentence is read aloud only after the answer.
 * Pictures: O1's, O3's + assets/o4/img, put together from the class pictures (explore-unit-o/scripts/o4_images.py). No generated pictures.
 *   album-<word> = a photo in Grace's album · note-shadow / what-frog = the riddle (who is it?) · monkeys-3 = three monkeys
 * Rules: a colour → It's … · legs, tail → It's got … · Has it got …? → Yes, it has. / No, it hasn't. (never is, never "it has got") ·
 *   no question about a snake's tail · the seven questions of class Exercise 7 and the riddles of Exercise 4 are not asked again.
 */
(function () {
  const O1 = (n) => "@o1/img/" + n, O3 = (n) => "@o3/img/" + n;
  /* spell = the tricky letters, as in class */
  const SPELL = { monkey: "monk[ey]", bird: "b[ir]d", snake: "sn[a]k[e]", lizard: "liz[ar]d", frog: "[fr]og", bee: "b[ee]", spider: "sp[i]der" };
  const SMALL = Object.keys(SPELL), W = {};
  SMALL.forEach((a) => { W[a] = { label: a, spell: SPELL[a], img: O3(a) }; });
  W.monkeys = { label: "monkeys", spell: "monkey[s]", img: "monkeys" };
  W.tail = { label: "tail", spell: "t[ai]l", img: "tail" };
  const WORDS = SMALL.concat("monkeys", "tail");
  /* words for the gaps only (never a picture, never spoken alone) */
  Object.entries({ green: "green", grey: "grey", orange: "orange", got: "got", is: "is", a: "a", two: "two", four: "four", six: "six", eight: "eight", its: "It's", it: "It", itsgot: "It's got", legs: "legs", leg: "leg" }).forEach(([k, label]) => { W[k] = { label, phrase: true }; });

  const photo = (w, a, b) => ({ prompt: { img: "album-" + w, say: { word: w } }, opts: [w, a, b].map((x) => ({ text: W[x].label })), answer: 0, tray: W[w].img });
  /* Has it got …? the third answer is a real mistake: is / has got */
  const answer = (pic, q, yes, slip) => { const right = yes ? "Yes, it has." : "No, it hasn't.";
    return { prompt: { img: pic, text: q, say: [q, { text: right, who: "kim" }] }, opts: [{ text: right }, { text: yes ? "No, it hasn't." : "Yes, it has." }, { text: slip }], answer: 0 }; };
  const read = (img, strip, text) => ({ scene: img, strip, line: { text } });
  const KEEP = "Don't forget the S: it's!", LEGS = "More than one leg: legs, with an S!", COLOUR = "A colour? It's!", PARTS = "Legs or a tail? It's got!", LOOK = "Look at the picture again. Try again!", ORDER = "A, then long or short, then tail!";

  /* the small zoo to read (1920 × 1072): feet x, y, width and height; the name sits at the feet */
  const SPOT = { monkey: [265, 436, 168, 208], bird: [770, 418, 180, 161], snake: [1196, 436, 190, 168], lizard: [1610, 432, 250, 125], frog: [440, 800, 215, 166], bee: [965, 800, 215, 172], spider: [1560, 790, 240, 174], monkeys: [930, 632, 320, 150], tail: [1340, 632, 200, 170] };
  const cart = (a) => { const [x, y, w, t] = SPOT[a], p = 12, r = (v, of) => +((v / of) * 100).toFixed(1);
    return { id: a, name: W[a].label, scene: a === "monkeys" ? "room-monkeys" : O3("room-" + (a === "tail" ? "short-tail" : a)), foods: [a], hot: { x: r(x - w / 2 - p, 1920), y: r(y - t - p, 1072), w: r(w + 2 * p, 1920), h: r((t + 2 * p) * (a === "monkeys" || a === "tail" ? 1.25 : 1.45), 1072) } }; };

  window.LESSON = {
    id: "O4",
    unit: "Unit O · My Zoo",
    title: "Animal Riddles",
    subtitle: "Lesson 4 · What is it? (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/o4/img/",
    aud: "assets/o4/audio/",
    finishLine: "Hooray! You can read and write animal riddles!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: O3("lizard-1"),  awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "what-frog",     awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: O3("tail-bear"), awning: "#4aa3a2" }
    ],
    mapDeco: [
      { img: O3("spider"), x: 74, y: 5, r: 3 },
      { img: O3("frog"), x: 5, y: 46, r: -3 },
      { img: O3("monkey"), x: 80, y: 80, r: 3 }
    ],

    words: W,
    confusable: { monkey: "monkeys", monkeys: "monkey", bird: "bee", snake: "lizard", lizard: "snake", frog: "lizard", bee: "bird", spider: "bee", tail: "snake" },

    street: { scene: "zoo-read", name: "The small zoo", carts: WORDS.map(cart) },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the animal words", skipLabel: "Go to the small zoo ▶",
            cues: [
              { scene: "bench", line: { text: "Look! Grace has a zoo album. Let's read the words!", who: "kim" } },
              read(O3("bird-1"), "b<b>ir</b>d", "Bird. I and R!"),
              read(O3("lizard-1"), "liz<b>ar</b>d", "Lizard. Z, then A and R!"),
              read(O3("spider-1"), "sp<b>i</b>der", "Spider. S, P, I!"),
              read(O3("frog-1"), "<b>fr</b>og", "Frog. F and R!"),
              read(O3("bee-1"), "b<b>ee</b>", "Bee. Two Es!"),
              read(O3("snake-1"), "sn<b>a</b>k<b>e</b>", "Snake. Don't forget the E at the end!"),
              read(O3("monkey-1"), "monk<b>ey</b>", "Monkey. E and Y at the end!"),
              read("monkeys-3", "monkey<b>s</b>", "Three monkeys. Add an S!"),
              read(O3("room-long-tail"), "t<b>ai</b>l", "Tail. A and I!"),
              { scene: "zoo-read", line: { text: "Now it's your turn. Tap an animal and read!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the small zoo words", instruction: "Tap an animal. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — three real words; monkey / monkeys is the class mistake */
          { type: "choose", id: "v-p1", skill: "R", title: "Grace's album",
            intro: "Look at the photo in Grace's album. Read the words. Tap the right word!",
            items: [photo("lizard", "snake", "spider"), photo("spider", "bee", "snake"), photo("monkeys", "monkey", "bird"), photo("frog", "bird", "lizard"),
              photo("snake", "spider", "lizard"), photo("bird", "bee", "frog"), photo("bee", "bird", "spider"), photo("tail", "snake", "lizard")] },

          /* P2 · Writing — other gaps than the class zoo signs */
          { type: "spell", id: "v-p2", skill: "W", title: "Word snake",
            intro: "The word snake is hungry! It ate some letters! Look at the picture. Tap the missing letters!",
            items: [
              { word: "lizard", gaps: [1, 3], decoys: "e" },       /* l_z_rd */
              { word: "spider", gaps: [3, 4, 5], decoys: "a" },    /* spi___ */
              { word: "monkeys", gaps: [4, 5, 6], decoys: "i" },   /* monk___ */
              { word: "frog", gaps: [1, 2], decoys: "l" },         /* f__g */
              { word: "snake", gaps: [1, 2], decoys: "m" },        /* s__ke */
              { word: "bird", gaps: [2, 3], decoys: "t" },         /* bi__ */
              { word: "bee", gaps: [0, 1, 2], decoys: "i" },       /* ___ */
              { word: "tail", gaps: [2, 3], decoys: "e" }          /* ta__ */
            ] },

          { type: "recap", id: "v-recap", title: "Your small zoo words", heading: "Small zoo words", words: WORDS,
            scores: [["v-p1", "📖 Grace's album"], ["v-p2", "✏️ Word snake"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Read a riddle", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "bench", line: { text: "Grace has a riddle for Nick. Let's read it!", who: "kim" } },
              { scene: "note-shadow", strip: "<b>It's</b> brown.", line: { text: "It's brown." } },
              { scene: "note-shadow", strip: "It's brown.<br><b>It's got</b> a long tail.", line: { text: "It's brown. It's got a long tail." } },
              { scene: "note-shadow", strip: "<span class='q'><b>What is it?</b></span>", line: { text: "What is it?" } },
              { scene: O3("monkey-1"), strip: "<b>It's a</b> monkey!", line: { text: "It's a monkey!", who: "kim" } },
              { scene: O3("lizard-1"), strip: "<s>It got four legs.</s><br><b>It's got</b> four legs.", line: { text: "Be careful! It's got four legs." } },
              { scene: "bench", strip: "green, brown → <b>It's</b> …<br>legs, tail → <b>It's got</b> …", line: { text: "A colour? It's! Legs or a tail? It's got! Now tap and read!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "It's",        img: O3("card-lizard"),         full: "It's green.",           short: "It's green.",           rest: "" },
              { chunk: "It's got",    img: O3("card-lizard"),         full: "It's got four legs.",   short: "It's got four legs.",   rest: "" },
              { chunk: "It's got a",  img: O3("card-tail-crocodile"), full: "It's got a long tail.", short: "It's got a long tail.", rest: "" },
              { chunk: "What is it?", img: "what-frog",               full: "What is it?",           short: "What is it?",           rest: "" }
            ] },

          /* P1 · Reading — three riddles of Grace; wrong words: another colour / number, is for got, It for It's, leg for legs */
          { type: "gaptext", id: "g-p1", skill: "R", title: "Riddle cards", heading: "Grace's riddle", wordsOnly: true, showPic: true,
            intro: "Look at the animal. Read Grace's riddle. Tap the word that fits the gap!",
            pages: [
              { img: O1("crocodile-1"), text: "It's {green|grey,orange}. It's {got|is,a} four legs. What is it?", line: "It's green. It's got four legs. What is it?" },
              { img: O3("tail-bear"),   text: "It's got {four|two,six} legs. It's got {a|is,two} short tail. What is it?", line: "It's got four legs. It's got a short tail. What is it?" },
              { img: O3("bee-1"),       text: "{its|it,itsgot} yellow. It's got six {legs|leg,tail}. What is it?", line: "It's yellow. It's got six legs. What is it?" }
            ] },

          /* P2 · Writing — one riddle line each; decoys = the class mistakes */
          { type: "build", id: "g-p2", skill: "W", title: "Write a riddle",
            intro: "Now you write a riddle! Look at the animal. Build the line!",
            items: [
              { img: O1("hippo-1"),      tiles: ["It's", "grey."],                    decoys: ["It", "It's got"],     whyWrong: { It: KEEP, "It's got": COLOUR } },
              { img: O1("zebra-1"),      tiles: ["It's got", "four", "legs."],        decoys: ["It got", "leg."],     whyWrong: { "It got": KEEP, "leg.": LEGS } },
              { img: O3("tail-tiger"),   tiles: ["It's got", "a", "long", "tail."],   decoys: ["It's", "short"],      whyWrong: { "It's": PARTS, short: LOOK, long: ORDER } },
              { img: O3("spider-1"),     tiles: ["It's got", "eight", "legs."],       decoys: ["six", "leg."],        whyWrong: { six: LOOK, "leg.": LEGS } },
              { img: O3("tail-bear"),    tiles: ["It's got", "a", "short", "tail."],  decoys: ["It got", "long"],     whyWrong: { "It got": KEEP, long: LOOK, short: ORDER } },
              { img: "what-frog",        tiles: ["What", "is", "it?"],                decoys: ["are", "got"],         whyWrong: { are: "One animal: What is it?" } }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Riddle cards"], ["g-p2", "✏️ Write a riddle"]] }
        ]
      },

      /* ============================ LET'S TALK: Has it got …? (reading) ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Has it got…?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "bench", line: { text: "Now Nick has some questions for Grace!", who: "kim" } },
              { scene: O3("frog-1"), strip: "<span class='q'><b>Has it got</b> a tail?</span>", line: { text: "Has it got a tail?" } },
              { scene: O3("frog-1"), strip: "<span class='q'>Has it got a tail?</span><br>No, <b>it hasn't</b>.", line: { text: "No, it hasn't.", who: "kim" } },
              { scene: O3("room-long-tail"), strip: "<span class='q'><b>Has it got</b> a long tail?</span>", line: { text: "Has it got a long tail?" } },
              { scene: O3("room-long-tail"), strip: "<span class='q'>Has it got a long tail?</span><br>Yes, <b>it has</b>.", line: { text: "Yes, it has.", who: "kim" } },
              { scene: O3("room-long-tail"), strip: "<s>Yes, it is.</s><br>Yes, <b>it has</b>.", line: { text: "Be careful! Has it got? Yes, it has." } },
              { scene: "bench", strip: "<span class='q'><b>Has it got</b> …?</span><br>Yes, it <b>has</b>. · No, it <b>hasn't</b>.", line: { text: "Has… got? Yes, it has. No, it hasn't. Now tap and read!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: O3("card-tail-crocodile"), q: "Has it got a long tail?",  a: "Yes, it has.",   chunk: "Yes, it has." },
              { img: O3("card-tail-crocodile"), q: "Has it got a short tail?", a: "No, it hasn't.", chunk: "No, it hasn't." },
              { img: O3("card-bird"),           q: "Has it got two legs?",     a: "Yes, it has.",   chunk: "Yes, it has." },
              { img: O3("card-tail-bear"),      q: "Has it got six legs?",     a: "No, it hasn't.", chunk: "No, it hasn't." }
            ] },

          /* P1 · Reading — not the seven questions of class Exercise 7 */
          { type: "choose", id: "f-p1", skill: "R", title: "Ask one question",
            intro: "Look at the animal. Read the question. Tap the right answer!",
            items: [
              answer(O3("tail-lizard"), "Has it got a long tail?", true, "Yes, it is."),
              answer(O3("frog-1"), "Has it got four legs?", true, "Yes, it has got."),
              answer(O3("bird-1"), "Has it got a short tail?", true, "Yes, it is."),
              answer(O3("spider-1"), "Has it got six legs?", false, "No, it isn't."),
              answer(O3("bee-1"), "Has it got eight legs?", false, "No, it isn't."),
              answer(O3("tail-bear"), "Has it got a long tail?", false, "No, it isn't.")
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Ask one question"]] }
        ]
      }
    ]
  };
})();
