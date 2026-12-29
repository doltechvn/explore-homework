/* EXPLORE Homework — Lesson pack
 * Unit K · Lesson 2 — Street Signs (Reading & Writing) · map: explore-unit-k/MAP-UNIT-K.md (Huy approved 29/12/2026)
 * Skills R, W only: the word / sentence is read aloud only after the answer.
 * Pictures: K1's (@k1) + assets/k2/img, cut from the class pictures (explore-unit-k/scripts/k2_k5_images.py). No generated pictures.
 * Rules: in / on / under only · bus = on / under, never "in the bus" · "Yes, it's." and "No, it is." are the class errors · no question of the class homework.
 */
(function () {
  const K1 = (n) => "@k1/img/" + n;
  /* spell = the tricky letters */
  const W = {
    tree:      { label: "tree",      spell: "tr[ee]",       img: K1("obj-tree") },
    flower:    { label: "flower",    spell: "fl[ow]er",     img: K1("obj-flower") },
    street:    { label: "street",    spell: "str[ee]t",     img: K1("obj-street") },
    car:       { label: "car",       spell: "c[ar]",        img: K1("obj-car") },
    lorry:     { label: "lorry",     spell: "lo[rry]",      img: K1("obj-lorry") },
    bus:       { label: "bus",       spell: "b[u]s",        img: K1("obj-bus") },
    bike:      { label: "bike",      spell: "b[i]k[e]",     img: K1("obj-bike") },
    motorbike: { label: "motorbike", spell: "m[o]t[o]rbike", img: K1("obj-motorbike") }
  };
  const ALL = Object.keys(W);
  /* words for the gaps only (never a picture, never spoken alone) */
  const G = (label) => ({ label, phrase: true });
  Object.assign(W, { in: G("in"), on: G("on"), under: G("under") });
  const NEAR = { tree: ["street", "car"], street: ["tree", "flower"], bike: ["motorbike", "bus"], motorbike: ["bike", "lorry"], lorry: ["car", "flower"], car: ["lorry", "bus"], bus: ["bike", "street"], flower: ["tree", "lorry"] };
  const label = (w) => ({ prompt: { img: W[w].img, say: { word: w } }, opts: [w, ...NEAR[w]].map((x) => ({ text: W[x].label })), answer: 0, tray: W[w].img });
  const qa = (img, q, a, b, c) => ({ prompt: { img: K1(img), text: q, say: [q, a] }, opts: [{ text: a }, { text: b }, { text: c }], answer: 0 });
  const BG = K1("bg-k1");
  const sign = (w, strip, text) => ({ scene: BG, dim: true, actors: [{ img: W[w].img, x: 38, y: 18, w: 26 }], strip, line: { text } });
  const two = (a, b, strip, text) => ({ scene: BG, dim: true, actors: [{ img: W[a].img, x: 20, y: 24, w: 26 }, { img: W[b].img, x: 54, y: 24, w: 26 }], strip, line: { text } });
  const LOOK = "Look at the picture. Where is it?";

  window.LESSON = {
    id: "K2",
    unit: "Unit K · My street & my town",
    title: "Street Signs",
    subtitle: "Lesson 2 · My street (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/k2/img/",
    aud: "assets/k2/audio/",
    finishLine: "Hooray! You finished all the street signs!",
    wordCards: "below",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: K1("obj-lorry"),  awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "cat-under-bus",  awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: K1("cat-on-motorbike"), awning: "#4aa3a2" }
    ],
    focus: {
      "@k1/img/scene-street": { x: 0, y: 2, w: 100, h: 94 },
      "@k1/img/street-garden": { x: 4, y: 4, w: 78, h: 78 }, "@k1/img/street-road": { x: 2, y: 10, w: 96, h: 80 }, "@k1/img/street-path": { x: 6, y: 20, w: 90, h: 72 }
    },
    mapDeco: [{ img: K1("obj-tree"), x: 72, y: 6, r: 6 }, { img: K1("obj-motorbike"), x: 6, y: 46, r: -6 }, { img: K1("obj-bus"), x: 80, y: 80, r: 6 }],
    words: W,
    confusable: { bike: "motorbike", motorbike: "bike", car: "lorry", lorry: "car", tree: "street", street: "tree", bus: "bike", flower: "tree" },
    /* K1's street, now with words to read */
    street: {
      scene: K1("scene-street"),
      name: "The street",
      carts: [
        { id: "garden", name: "The garden", scene: K1("street-garden"), foods: ["tree", "flower"],                hot: { x: 9.5, y: 2, w: 17, h: 91 } },
        { id: "road",   name: "The road",   scene: K1("street-road"),   foods: ["street", "car", "lorry", "bus"], hot: { x: 27.5, y: 41, w: 72, h: 32 } },
        { id: "path",   name: "The path",   scene: K1("street-path"),   foods: ["bike", "motorbike"],             hot: { x: 54, y: 74, w: 44, h: 22 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the street", skipLabel: "Go to the street ▶",
            cues: [
              { scene: K1("scene-street"), line: { text: "My street needs new signs. Let's read!", who: "kim" } },
              two("tree", "street", "tr<b>ee</b> · str<b>ee</b>t", "Tree. Street. Two Es!"),
              two("bike", "motorbike", "b<b>i</b>k<b>e</b> · <b>motor</b> + bike", "Bike. Motor… bike. Motorbike!"),
              sign("lorry", "lo<b>rr</b><b>y</b>", "Lorry. Two Rs, and Y at the end."),
              sign("flower", "fl<b>ow</b>er", "Flower. O and W."),
              sign("car", "c<b>ar</b>", "Car. A and R."),
              sign("bus", "b<b>u</b>s", "Bus. U in the middle."),
              { scene: K1("scene-street"), line: { text: "Now it's your turn. Tap a place and read!" } }
            ] },
          { type: "explore", id: "v-explore", title: "Read the signs", instruction: "Tap a place. Read the words, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — the word that looks or means nearly the same is always there */
          { type: "choose", id: "v-p1", skill: "R", title: "Label the street",
            intro: "Look at the picture. Read the words. Tap the right word!",
            items: ALL.map(label) },

          /* P2 · Writing — the tricky letters */
          { type: "spell", id: "v-p2", skill: "W", title: "Street signs",
            intro: "Look at the picture. Tap the missing letters!",
            items: [
              { word: "tree", gaps: [2, 3], decoys: "a" },       /* tr__ */
              { word: "street", gaps: [3, 4], decoys: "i" },     /* str__t */
              { word: "bike", gaps: [1, 3], decoys: "a" },       /* b_k_ */
              { word: "motorbike", gaps: [1, 3], decoys: "u" },  /* m_t_rbike */
              { word: "lorry", gaps: [2, 3, 4], decoys: "i" },   /* lo___ */
              { word: "flower", gaps: [2, 3], decoys: "u" },     /* fl__er */
              { word: "car", gaps: [1, 2], decoys: "o" },        /* c__ */
              { word: "bus", gaps: [1], decoys: "a" }            /* b_s */
            ] },
          { type: "recap", id: "v-recap", title: "Your street words", heading: "Street words", words: ALL,
            scores: [["v-p1", "📖 Label the street"], ["v-p2", "✏️ Street signs"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Read: where is it?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: K1("cat-under-car"), strip: "The cat <b>is</b> <b class='m'>under</b> the car.", line: { text: "Read with me. The cat is under the car." } },
              { scene: K1("cat-under-car"), strip: "The cat + <b>is</b> + <b class='m'>under</b> + the car", line: { text: "The cat… is… under… the car." } },
              { scene: K1("ball-in-lorry"), strip: "The ball <b>is</b> <b class='m'>in</b> the lorry.", line: { text: "The ball is in the lorry." } },
              { scene: K1("bird-on-motorbike"), strip: "The bird <b>is</b> <b class='m'>on</b> the motorbike.", line: { text: "The bird is on the motorbike." } },
              { scene: K1("bird-on-motorbike"), strip: "<s>The bird on the motorbike.</s><br>The bird <b>is</b> on the motorbike.", line: { text: "Don't forget is! The bird is on the motorbike." } },
              { scene: K1("scene-street"), strip: "The … <b>is</b> <b class='m'>in / on / under</b> the …", line: { text: "Is, then in, on or under. Now tap and read!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "is in", img: "bird-in-car", full: "The bird is in the car.", short: "The bird is in the car.", rest: "the car." },
              { chunk: "is on", img: K1("dog-on-bus"), full: "The dog is on the bus.", short: "The dog is on the bus.", rest: "the bus." },
              { chunk: "is under", img: K1("ball-under-bike"), full: "The ball is under the bike.", short: "The ball is under the bike.", rest: "the bike." }
            ] },

          /* P1 · Reading — two pictures, two sentences on each note */
          { type: "gaptext", id: "g-p1", skill: "R", title: "Kim's notes", heading: "Kim's notes", wordsOnly: true, showPic: true,
            intro: "Look at the two pictures. Read my notes. Tap the word that fits the gap!",
            pages: [
              { img: "note-1", text: "The cat is {in|on,under} the lorry. The ball is under the {bus|car,bike}.", line: "The cat is in the lorry. The ball is under the bus." },
              { img: "note-2", text: "The dog is {on|in,under} the bike. The bird is under the {tree|street,flower}.", line: "The dog is on the bike. The bird is under the tree." },
              { img: "note-3", text: "The cat is {under|on,in} the flower. The dog is in the {car|lorry,bike}.", line: "The cat is under the flower. The dog is in the car." }
            ] },

          /* P2 · Writing — decoys: the wrong place word, no "is" (are / it) */
          { type: "build", id: "g-p2", skill: "W", title: "Write the note",
            intro: "Look at the picture. Where is it? Build the sentence!",
            items: [
              { img: "cat-under-bus", tiles: ["The cat", "is", "under", "the bus."], decoys: ["on", "are"], whyWrong: { on: LOOK, are: "One cat… is!" } },
              { img: K1("dog-on-motorbike"), tiles: ["The dog", "is", "on", "the motorbike."], decoys: ["under", "it"], whyWrong: { under: LOOK, it: "The dog… is!" } },
              { img: "bird-in-car", tiles: ["The bird", "is", "in", "the car."], decoys: ["on", "are"], whyWrong: { on: LOOK, are: "One bird… is!" } },
              { img: K1("ball-under-flower"), tiles: ["The ball", "is", "under", "the flower."], decoys: ["in", "it"], whyWrong: { in: LOOK, it: "The ball… is!" } },
              { img: K1("dog-under-lorry"), tiles: ["The dog", "is", "under", "the lorry."], decoys: ["in", "are"], whyWrong: { in: LOOK, are: "One dog… is!" } },
              { img: K1("cat-on-bike"), tiles: ["The cat", "is", "on", "the bike."], decoys: ["under", "it"], whyWrong: { under: LOOK, it: "The cat… is!" } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Kim's notes"], ["g-p2", "✏️ Write the note"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: K1("ball-in-car"), q: "Is the ball in the car?", a: "Yes, it is.", chunk: "Yes, it is." },
              { img: K1("cat-on-bus"), q: "Is the cat under the bus?", a: "No, it isn't.", chunk: "No, it isn't." },
              { img: K1("dog-under-tree"), q: "Is the dog under the tree?", a: "Yes, it is.", chunk: "Yes, it is." },
              { img: K1("bird-in-lorry"), q: "Is the bird on the bike?", a: "No, it isn't.", chunk: "No, it isn't." }
            ] },
          { type: "choose", id: "f-p1", skill: "R", title: "Guess where!", layout: "stack",
            intro: "Look at the picture. Read the question. Tap the right answer!",
            items: [
              qa("ball-under-car", "Is the ball in the car?", "No, it isn't.", "No, it is.", "Yes, it is."),
              qa("cat-on-motorbike", "Is the cat on the motorbike?", "Yes, it is.", "Yes, it's.", "No, it isn't."),
              qa("bird-under-flower", "Is the bird under the flower?", "Yes, it is.", "Yes, it's.", "Yes, he is."),
              qa("dog-in-lorry", "Is the dog under the lorry?", "No, it isn't.", "No, it is.", "Yes, it is."),
              qa("ball-under-bike", "Is the ball under the motorbike?", "No, it isn't.", "No, he isn't.", "Yes, it is."),
              qa("cat-under-tree", "Is the cat under the tree?", "Yes, it is.", "Yes, it isn't.", "Yes, it's.")
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Guess where!"]] }
        ]
      }
    ]
  };
})();
