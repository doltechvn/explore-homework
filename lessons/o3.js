/* EXPLORE Homework — Lesson pack
 * Unit O · Lesson 3 — Small Animals at the Zoo (Listening & Speaking) · map: explore-unit-o/MAP-UNIT-O.md (Huy approved 31/12/2026)
 * Pictures: assets/o3/img, put together from the class pictures of O3 (explore-unit-o/scripts/o3_images.py). No generated pictures.
 *   <animal> = cut-out · <animal>-1 = in its place · v-<animal> = upright, its home in the small zoo · tail-… / …-tail = a red ring on the tail · card-… = middle only (cards)
 * Rules: the whole animal → It's … · legs, tail → It's got … · long / short only with tail · never ask about a snake's tail (nor the tail of an elephant, hippo, zebra, bee) ·
 *   no Has it got …? (O4), no can (O5), It hasn't got is not used.
 * Speaking: two sentences are ONE word (t-<animal>) with a sayRx that looks at both, so "It's got green" / "It's four legs" are caught without an engine change.
 */
(function () {
  const O1 = (n) => "@o1/img/" + n;
  const SMALL = ["monkey", "bird", "snake", "lizard", "frog", "bee", "spider"];

  const words = {
    monkey: { label: "monkey", img: "monkey", say: [" monkey"] },
    bird:   { label: "bird",   img: "bird",   say: [" bird"] },
    snake:  { label: "snake",  img: "snake",  say: [" snake"] },
    lizard: { label: "lizard", img: "lizard", say: [" lizard"] },
    frog:   { label: "frog",   img: "frog",   say: [" frog"] },
    bee:    { label: "bee",    img: "bee",    say: [" bee ", " bees ", " be ", " b "] },
    spider: { label: "spider", img: "spider", say: [" spider"] },
    "long-tail":  { label: "a long tail",  img: "long-tail",  phrase: true, say: [" long tail", " long tale"] },
    "short-tail": { label: "a short tail", img: "short-tail", phrase: true, say: [" short tail", " short tale"] }
  };

  /* one sentence: It's got … */
  const NUM = { two: "(?:two|to|too)", four: "(?:four|for)", six: "six", eight: "(?:eight|ate)" };
  const legs = (n) => `\\b${NUM[n]} legs\\b`, tail = (l) => `\\ba ${l} (?:tail|tale)\\b`;
  Object.keys(NUM).forEach((n) => { words["legs-" + n] = { label: n + " legs", img: "bee", verb: "got", phrase: true, say: [" " + n + " legs"], sayRx: [legs(n)], nearRx: [`\\b${NUM[n]} legs?\\b`] }; });
  ["long", "short"].forEach((l) => { words["got-" + l] = { label: `a ${l} tail`, img: l + "-tail", verb: "got", phrase: true, say: [` ${l} tail`], sayRx: [tail(l)], nearRx: [`\\b${l} (?:tail|tale)\\b|\\b(?:tail|tale) ${l}\\b`] }; });

  /* two sentences: any true It's … + any true It's got … (in any order) */
  const IS = "\\bit(?: ?'?s| is) (?:(?:very|so) )?(?:[a-z]+ and )?", HAS = "\\bit(?: ?'?s| has) got ";
  const two = (a, adj, parts, model) => {
    words["t-" + a] = { label: model, img: "bee", be: true, phrase: true, say: [" "], sayRx: [`(?=.*${IS}(?:${adj})\\b)(?=.*${HAS}(?:${parts.join("|")}))`], nearRx: [`\\b(?:${adj})\\b|\\blegs?\\b|\\b(?:tail|tale)\\b`] };
    return { s: "it", foods: ["t-" + a], q: "Tell me about it!", model, beLine: "Two sentences, please! It's… It's got…" };
  };

  const closer = (img, part, w, label, ok) => ({ s: "it", img, q: `Look at the ${part}! Tell me!`, foods: [w], model: `It's got ${label}.`, alsoOk: ok });
  const meet = (a, text) => ({ scene: a + "-1", strip: `<b>${a}</b>`, line: { text } });
  const where = (a, b, c) => ({ say: `Where is the ${a}?`, opts: [a, b, c].map((x) => "v-" + x), answer: 0 });
  const which = (say, ...opts) => ({ prompt: { say }, opts: opts.map((img) => ({ img })), answer: 0, fix: say });

  /* the small zoo (1920 × 1072): feet x, y, width and height of each animal; the name sits at the feet */
  const SPOT = { monkey: [265, 436, 168, 208], bird: [770, 418, 180, 161], snake: [1196, 436, 190, 168], lizard: [1610, 432, 250, 125], frog: [440, 800, 215, 166], bee: [965, 800, 215, 172], spider: [1560, 790, 240, 174], "long-tail": [985, 632, 170, 198], "short-tail": [1340, 632, 200, 170] };
  const cart = (a) => { const [x, y, w, t] = SPOT[a], p = 12, r = (v, of) => +((v / of) * 100).toFixed(1);
    return { id: a, name: words[a].label, scene: "room-" + a, foods: [a], hot: { x: r(x - w / 2 - p, 1920), y: r(y - t - p, 1072), w: r(w + 2 * p, 1920), h: r((t + 2 * p) * (a.includes("tail") ? 1.25 : 1.45), 1072) } }; };

  window.LESSON = {
    id: "O3",
    unit: "Unit O · My Zoo",
    title: "Small Animals at the Zoo",
    subtitle: "Lesson 3 · It's green. It's got four legs.",
    skills: ["L", "S"],
    img: "assets/o3/img/",
    aud: "assets/o3/audio/",
    finishLine: "Hooray! You can talk about the small animals!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "monkey-1",  awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "spider-1",  awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "frog-1",    awning: "#4aa3a2" }
    ],
    mapDeco: [
      { img: "bird", x: 74, y: 5, r: 3 },
      { img: "lizard", x: 5, y: 46, r: -3 },
      { img: "bee", x: 80, y: 80, r: 3 }
    ],

    words,
    /* map rule 10 */
    confusable: { monkey: "bird", bird: "monkey", snake: "lizard", lizard: "snake", frog: "lizard", bee: "spider", spider: "bee", "long-tail": "short-tail", "short-tail": "long-tail" },

    /* Mental model: the small zoo, every animal in its home */
    street: { scene: "small-zoo", name: "The small zoo", carts: SMALL.concat("long-tail", "short-tail").map(cart) },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "The small zoo", skipLabel: "Go to the small zoo ▶",
            cues: [
              { scene: "small-gate", line: { text: "Look! Grace and Nick are at the small zoo. Let's count the legs!", who: "kim" } },
              meet("snake", "No legs! A snake!"),
              meet("monkey", "Two legs, and a banana! A monkey!"),
              meet("bird", "Two legs! A bird!"),
              meet("lizard", "Four legs! A lizard!"),
              meet("frog", "Four legs! Jump, jump! A frog!"),
              meet("bee", "Six legs! Buzz, buzz! A bee!"),
              meet("spider", "Wow! Eight legs! A spider!"),
              { scene: "room-long-tail", strip: "<b>a long tail</b>", line: { text: "Look at the monkey. A long tail!" } },
              { scene: "room-short-tail", strip: "<b>a short tail</b>", line: { text: "Look at the bird. A short tail!" } },
              { scene: "small-zoo", line: { text: "Now it's your turn. Tap an animal!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Look around the small zoo", instruction: "Tap an animal. Then tap the card and listen.", readyWhen: "always" },

          /* P1 · Listening — the confusable animal is always there */
          { type: "pick", id: "v-p1", skill: "L", title: "Where is it?",
            intro: "Listen. Where is the animal? Tap the right home!",
            items: [where("lizard", "snake", "frog"), where("spider", "bee", "lizard"), where("bird", "monkey", "bee"), where("snake", "lizard", "monkey"), where("frog", "lizard", "bird"), where("bee", "spider", "bird"), where("monkey", "bird", "frog")] },

          /* P2 · Speaking */
          { type: "say", id: "v-p2", skill: "S", title: "Small zoo photos", instruction: "Look at the photo. Say it!",
            intro: "Now it's your turn to talk! Look at the photos. Say the animal, a long tail or a short tail!",
            ask: "What's this? Say it!", doneLine: "Well done! You said the small animals!",
            items: SMALL.concat("long-tail", "short-tail") },

          { type: "recap", id: "v-recap", title: "Your small zoo words", heading: "Small animals", words: SMALL.concat("long-tail", "short-tail") }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Legs and tails", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "s3a-spider", strip: "<b>It's got</b> eight leg<b>s</b>.", line: { text: "Look at the spider! It's got eight legs." } },
              { scene: "s3a-lizard", strip: "<b>It's got</b> four leg<b>s</b>.", line: { text: "Look at the lizard! It's got four legs." } },
              { scene: "s3a-monkey-b", strip: "<b>It's got a</b> long tail.", line: { text: "Look at the monkey! It's got a long tail." } },
              { scene: "s3a-bird", strip: "<b>It's got a</b> short tail.", line: { text: "Look at the bird! It's got a short tail." } },
              { scene: "tail-tiger", strip: "<s>It's a long tail.</s><br><b>It's got a</b> long tail.", line: { text: "Be careful! It's got a long tail." } },
              { scene: "small-gate", strip: "<b>It's got</b> … leg<b>s</b>.<br><b>It's got a</b> … tail.", line: { text: "Legs and tails: it's got! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "It's got",   img: "card-bird",           full: "It's got two legs.",    short: "It's got two legs.",    rest: "" },
              { chunk: "It's got",   img: "card-bee",            full: "It's got six legs.",    short: "It's got six legs.",    rest: "" },
              { chunk: "It's got",   img: "card-spider",         full: "It's got eight legs.",  short: "It's got eight legs.",  rest: "" },
              { chunk: "It's got a", img: "card-tail-crocodile", full: "It's got a long tail.", short: "It's got a long tail.", rest: "" },
              { chunk: "It's got a", img: "card-tail-bear",      full: "It's got a short tail.", short: "It's got a short tail.", rest: "" }
            ] },

          /* P1 · Listening — wrong = another number of legs, or the other tail */
          { type: "pick", id: "g-p1", skill: "L", title: "Legs and tails",
            intro: "Listen. Count the legs and look at the tails. Tap the right animal!",
            items: [
              { say: "It's got six legs.",     opts: ["bee", "spider", "frog"], answer: 0 },
              { say: "It's got two legs.",     opts: ["bird", "lizard", "bee"], answer: 0 },
              { say: "It's got four legs.",    opts: [O1("zebra"), "bird", "spider"], answer: 0 },
              { say: "It's got eight legs.",   opts: ["spider", "bee", O1("crocodile")], answer: 0 },
              { say: "It's got a long tail.",  opts: [O1("tiger"), O1("bear"), "bird"], answer: 0 },
              { say: "It's got a short tail.", opts: [O1("bear"), "monkey", O1("crocodile")], answer: 0 }
            ] },

          /* P2 · Speaking — one sentence: It's got … (another true It's got … is right too) */
          { type: "answer", id: "g-p2", skill: "S", title: "Look closer",
            intro: "Look closer! Look at the legs or the tail. Say the full sentence, like this: It's got four legs! It's got a long tail!",
            doneLine: "Well done! You looked very closely!", foodLine: "Look at the picture again. Try again!", beLine: "Full sentence, please! It's got…",
            items: [
              closer("bee-1", "legs", "legs-six", "six legs"),
              closer(O1("zebra-1"), "legs", "legs-four", "four legs"),
              closer("bird-1", "legs", "legs-two", "two legs", ["got-short"]),
              closer("tail-tiger", "tail", "got-long", "a long tail", ["legs-four"]),
              closer("tail-bear", "tail", "got-short", "a short tail", ["legs-four"]),
              closer("tail-lizard", "tail", "got-long", "a long tail", ["legs-four"])
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Legs and tails"], ["g-p2", "🔍 Look closer"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Tell me about it", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "s3b-frog", line: { text: "Look at the frog! Tell me about it!", who: "kim" } },
              { scene: "s3b-frog", strip: "<b>It's</b> green.", line: { text: "It's green." } },
              { scene: "s3b-frog", strip: "It's green.<br><b>It's got</b> four legs.", line: { text: "It's green. It's got four legs." } },
              { scene: "s3b-spider", line: { text: "Look at the spider! Tell me about it!", who: "kim" } },
              { scene: "s3b-spider", strip: "It's black.<br><b>It's got</b> eight legs.", line: { text: "It's black. It's got eight legs." } },
              { scene: "s3b-frog", strip: "<s>It's got green.</s><br><b>It's</b> green.", line: { text: "Be careful! It's green." } },
              { scene: "small-gate", strip: "green, small → <b>It's</b> …<br>legs, tail → <b>It's got</b> …", line: { text: "Green? It's! Legs and tails? It's got! Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Tell me about it", instruction: "Tap a card and listen.",
            cards: [
              { img: "card-lizard",        q: "Tell me about it!", a: "It's green. It's got a long tail.",  chunk: "It's got" },
              { img: O1("card-elephant-1"), q: "Tell me about it!", a: "It's big. It's got four legs.",      chunk: "It's got" },
              { img: "card-bee",           q: "Tell me about it!", a: "It's small. It's got six legs.",     chunk: "It's got" },
              { img: "card-tail-bear",     q: "Tell me about it!", a: "It's brown. It's got a short tail.", chunk: "It's got" }
            ] },

          /* P1 · Listening — two sentences; each wrong animal fits one of them at most */
          { type: "choose", id: "f-p1", skill: "L", title: "Which animal?",
            intro: "Listen to two sentences. Which animal is it? Tap the right one!",
            items: [
              which("It's green. It's got a long tail.", O1("crocodile"), "frog", "monkey"),
              which("It's brown. It's got a short tail.", O1("bear"), "monkey", O1("polar-bear")),
              which("It's small. It's got eight legs.", "spider", "bee", "bird"),
              which("It's yellow. It's got six legs.", "bee", "spider", O1("tiger")),
              which("It's orange. It's got a long tail.", O1("tiger"), O1("bear"), O1("crocodile")),
              which("It's grey. It's got four legs.", O1("hippo"), "spider", "lizard")
            ] },

          /* P2 · Speaking — two sentences move Kim along the path */
          { type: "answer", id: "f-p2", skill: "S", title: "Race to the frog pond", board: true, home: "🐸",
            intro: "Let's race to the frog pond! Look at the animal. Say two sentences, like this: It's green. It's got four legs!",
            doneLine: "Hooray! You are at the frog pond!", foodLine: "Look at the picture again. Try again!",
            items: [
              Object.assign({ img: "bee-1" }, two("bee", "yellow|small|black", [legs("six")], "It's yellow. It's got six legs.")),
              Object.assign({ img: "lizard-1" }, two("lizard", "green|small", [legs("four"), tail("long")], "It's green. It's got a long tail.")),
              Object.assign({ img: O1("crocodile-1") }, two("crocodile", "green|big", [legs("four"), tail("long")], "It's big. It's got a long tail.")),
              Object.assign({ img: O1("bear-1") }, two("bear", "brown|big", [legs("four"), tail("short")], "It's brown. It's got a short tail.")),
              Object.assign({ img: O1("tiger-1") }, two("tiger", "orange|big|black", [legs("four"), tail("long")], "It's orange. It's got a long tail.")),
              Object.assign({ img: O1("elephant-1") }, two("elephant", "gr[ea]y|big", [legs("four"), tail("(?:long|short)")], "It's grey. It's got four legs."))
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Which animal?"], ["f-p2", "🐸 Race to the frog pond"]] }
        ]
      }
    ]
  };
})();
