/* EXPLORE Homework — Lesson pack
 * Unit N · Lesson 2 — Sand, Shells and Water (Reading & Writing) · map: explore-unit-n/MAP-UNIT-N.md (Huy approved 31/12/2026)
 * Skills R, W only: a word / sentence is read aloud only after the answer.
 * Pictures: N1's (@n1) + assets/n2/img, put together from the class pictures (explore-unit-n/scripts/n2_images.py). No generated pictures.
 *   Count pictures (n-*) keep the top left corner free: the speaker button sits there.
 * Rules: 1 → There is a boat · 2+ → There are … shells · sand / water: There is sand (no a, no number, no s), water always in a glass or a boat ·
 *   never "Is there sand?" · fish / jellyfish without -s · wrong answers are the class errors ("There is a sand", "Yes, it is").
 * Not asked again from the paper homework: fourteen shells, twenty fish, twelve jellyfish, nineteen balls, eleven kites, seventeen hats,
 *   "There is water in the boat", Is there a kite / hat / jellyfish? Are there balls / fish?
 */
(function () {
  const N1 = (n) => "@n1/img/" + n;
  const NUM = { 11: "eleven", 12: "twelve", 13: "thirteen", 14: "fourteen", 15: "fifteen", 16: "sixteen", 17: "seventeen", 18: "eighteen", 19: "nineteen", 20: "twenty" };
  /* spell = the tricky letters, as in class · group = the tray of "Can you count it?" */
  const W = {
    sea:       { label: "sea",       spell: "s[ea]",       img: N1("sea") },
    sand:      { label: "sand",      spell: "sa[nd]",      img: N1("sand") },
    shell:     { label: "shell",     spell: "[sh]e[ll]",   img: N1("shell"),     group: "yes" },
    boat:      { label: "boat",      spell: "b[oa]t",      img: N1("boat"),      group: "yes" },
    fish:      { label: "fish",      spell: "fi[sh]",      img: N1("fish"),      group: "yes" },
    jellyfish: { label: "jellyfish", spell: "je[ll]yfi[sh]", img: N1("jellyfish"), group: "yes" },
    water:     { label: "water",     spell: "wat[er]",     img: "water",         group: "no" }
  };
  const BEACH = Object.keys(W);
  for (let n = 11; n <= 20; n++) W["n" + n] = { label: NUM[n], spell: n >= 13 && n <= 19 ? NUM[n].replace("teen", "[teen]") : NUM[n], img: "num-" + n };
  /* sorting only: more things to count, and sand / water where they really are */
  Object.assign(W, {
    ball: { label: "ball", img: "ball", group: "yes" }, hat: { label: "hat", img: "hat", group: "yes" },
    "sand-hat": { label: "sand", img: "sand-hat", group: "no" }, "sand-boat": { label: "sand", img: "sand-boat", group: "no" }, "water-boat": { label: "water", img: "water-boat", group: "no" },
    "t-count": { label: "count", img: "t-count", phrase: true }, "t-sand": { label: "sand", img: "t-sand", phrase: true }
  });

  const many = (t) => (/fish$/.test(t) ? t : t + "s");
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  /* Bottle notes: right · another number · another thing */
  const note = (t, n, n2, t2) => ({ prompt: { img: `n-${t}-${n}`, say: cap(`${NUM[n]} ${many(t)}.`) }, opts: [`${NUM[n]} ${many(t)}`, `${NUM[n2]} ${many(t)}`, `${NUM[n]} ${many(t2)}`].map((text) => ({ text })), answer: 0, tray: `n-${t}-${n}` });
  const look = (img, q, a, b, c) => ({ prompt: { img, text: q, say: [q, a] }, opts: [{ text: a }, { text: b }, { text: c }], answer: 0 });
  const read = (img, strip, text) => ({ scene: "sand-page", actors: [{ img, x: 38, y: 16, w: 24 }], strip, line: { text } });
  const ONE = "One thing: there is!", MORE = "More than one: there are!", NO_A = "You can't count it. No A!", NO_S = "No S! One jellyfish, two jellyfish!", WITH_S = "More than one! Don't forget the S!";

  window.LESSON = {
    id: "N2",
    unit: "Unit N · At the beach",
    title: "Sand, Shells and Water",
    subtitle: "Lesson 2 · At the beach (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/n2/img/",
    aud: "assets/n2/audio/",
    finishLine: "Hooray! You can read and write at the beach!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "plan-bottle", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "plan-sand",   awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "item-look1",  awning: "#4aa3a2" }
    ],
    focus: {
      "scene-read": { x: 2, y: 3, w: 96, h: 94 }, "sand-page": { x: 15, y: 5, w: 70, h: 90 },
      "nums-teen": { x: 3, y: 7, w: 94, h: 86 }, "nums-special": { x: 20, y: 7, w: 60, h: 86 },
      "say-shells": { x: 20, y: 3, w: 76, h: 95 }, "say-boat": { x: 20, y: 5, w: 72, h: 92 }, "say-sand": { x: 22, y: 5, w: 62, h: 92 }, "say-water": { x: 18, y: 8, w: 66, h: 88 }
    },
    mapDeco: [
      { img: "cut-bottle", x: 76, y: 5, r: 8 },
      { img: "cut-fish", x: 5, y: 47, r: -6 },
      { img: "cut-water", x: 81, y: 80, r: 4 }
    ],

    words: W,
    confusable: { sea: "sand", sand: "sea", fish: "jellyfish", jellyfish: "fish", shell: "sand", boat: "fish", water: "sea" },

    /* N1's beach, now with words to read, a glass of water and the number words */
    street: {
      scene: "scene-read",
      name: "The beach",
      carts: [
        { id: "sand",  name: "On the sand",   scene: N1("at-sand"),  foods: ["sand", "shell"],                   hot: { x: 3, y: 62, w: 28, h: 34 } },
        { id: "sea",   name: "On the sea",    scene: N1("at-sea"),   foods: ["sea", "boat"],                     hot: { x: 20, y: 17, w: 26, h: 42 } },
        { id: "under", name: "Under the sea", scene: N1("at-water"), foods: ["fish", "jellyfish"],               hot: { x: 52, y: 36, w: 44, h: 30 } },
        { id: "towel", name: "On the towel",  scene: "at-towel",     foods: ["water"],                           hot: { x: 62, y: 63, w: 32, h: 34 } },
        { id: "n11",   name: "Numbers",      scene: N1("at-sand"), foods: ["n11", "n12", "n13", "n14", "n15"], hot: { x: 49, y: 3, w: 22, h: 31 } },
        { id: "n16",   name: "More numbers", scene: N1("at-sand"), foods: ["n16", "n17", "n18", "n19", "n20"], hot: { x: 74, y: 3, w: 22, h: 31 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Words in the sand", skipLabel: "Go to the beach ▶",
            cues: [
              { scene: "sand-page", line: { text: "Look! Words in the sand! Read them, quick! Here comes the sea!", who: "kim" } },
              read(N1("sea"), "s<b>ea</b>", "Sea. E and A."),
              read(N1("shell"), "<b>sh</b>e<b>ll</b>", "Shell. S and H. Two Ls!"),
              read(N1("boat"), "b<b>oa</b>t", "Boat. O and A."),
              read(N1("fish"), "fi<b>sh</b>", "Fish. S and H again!"),
              read("water", "wat<b>er</b>", "A new word! Water. E and R."),
              { scene: "nums-teen", line: { text: "Thirteen, fourteen, fifteen. Look: teen, teen, teen!" } },
              { scene: "nums-special", line: { text: "Eleven, twelve, twenty. No teen here!" } },
              { scene: "scene-read", line: { text: "Now it's your turn. Tap a place and read!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the beach words", instruction: "Tap a place. Read the words, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — the number word and the thing */
          { type: "choose", id: "v-p1", skill: "R", title: "Bottle notes", layout: "stack",
            intro: "Look at the picture and count! Read the notes from the bottle. Tap the right note!",
            items: [note("shell", 16, 18, "boat"), note("boat", 11, 12, "fish"), note("fish", 19, 16, "ball"), note("jellyfish", 14, 15, "fish"),
              note("ball", 20, 12, "shell"), note("kite", 15, 13, "boat"), note("hat", 12, 20, "ball"), note("boat", 13, 14, "kite")] },

          /* P2 · Writing — the tricky letters */
          { type: "spell", id: "v-p2", skill: "W", title: "Write in the sand",
            intro: "Oh no! The sea took some letters! Look at the picture. Tap the missing letters!",
            items: [
              { word: "shell", gaps: [0, 1], decoys: "c" },      /* __ell */
              { word: "sea", gaps: [1, 2], decoys: "i" },        /* s__ */
              { word: "boat", gaps: [1, 2], decoys: "u" },       /* b__t */
              { word: "sand", gaps: [2, 3], decoys: "m" },       /* sa__ */
              { word: "water", gaps: [3, 4], decoys: "a" },      /* wat__ */
              { word: "fish", gaps: [2, 3], decoys: "c" },       /* fi__ */
              { word: "jellyfish", gaps: [2, 3], decoys: "i" }   /* je__yfish */
            ] },

          { type: "recap", id: "v-recap", title: "Your beach words", heading: "Beach words", words: BEACH.concat(["n11", "n12", "n13", "n14", "n15", "n16", "n17", "n18", "n19", "n20"]), landCols: 9,
            scores: [["v-p1", "📖 Bottle notes"], ["v-p2", "✏️ Write in the sand"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Can you count it?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "say-shells", strip: "There <b>are</b> 12 shell<b>s</b>.", line: { text: "Look, Mark! There are twelve shells!" } },
              { scene: "say-boat", strip: "There <b>is a</b> boat.", line: { text: "There is a boat." } },
              { scene: "hand-count", strip: "✓ <b>COUNT IT</b>", line: { text: "One, two, three. You can count shells!" } },
              { scene: "say-sand", strip: "There <b>is</b> sand.", line: { text: "Look! There is sand in the hat!" } },
              { scene: "hand-sand", strip: "✗ <b>CAN'T COUNT IT</b>", line: { text: "One, two… Oh no! You can't count sand!" } },
              { scene: "say-water", strip: "There <b>is</b> water.", line: { text: "Oh no! There is water! You can't count water." } },
              { scene: "hand-sand", strip: "<s>There is a sand.</s><br>There <b>is</b> sand.", line: { text: "Be careful! There is sand. No A, no number, no S!" } },
              { scene: N1("beach"), strip: "✓ There <b>is a</b> boat. · There <b>are</b> 12 shells.<br>✗ There <b>is</b> sand.", line: { text: "Can you count it? Now tap and read!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "There is a",         img: N1("item-hat-1"),    full: "There is a hat.",            short: "There is a hat.",            rest: "" },
              { chunk: "There are nineteen", img: N1("item-shell-19"), full: "There are nineteen shells.", short: "There are nineteen shells.", rest: "" },
              { chunk: "There is",           img: "item-sand",         full: "There is sand.",             short: "There is sand.",             rest: "" },
              { chunk: "There is",           img: "item-water",        full: "There is water.",            short: "There is water.",            rest: "" }
            ] },

          /* P1 · Reading — the sand is in a hat / a boat: read the word, not only the picture */
          { type: "sort", id: "g-p1", skill: "R", title: "Can you count it?", showWords: true,
            intro: "Look at the picture and read the word. Can you count it? Tap the right box!",
            trays: [{ id: "yes", label: "COUNT IT", start: "t-count", say: "Boats, shells, fish. You can count them!" },
                    { id: "no", label: "CAN'T COUNT IT", start: "t-sand", say: "Sand and water. You can't count them!" }],
            items: ["shell", "sand-hat", "boat", "water", "jellyfish", "hat", "sand-boat", "fish", "water-boat", "ball"], doneLine: "Well done!" },

          /* P2 · Writing — decoys: is / are, a, the thing with or without s */
          { type: "build", id: "g-p2", skill: "W", title: "Jill's postcard",
            intro: "Jill is writing a postcard. Look at the picture. Build the sentence!",
            items: [
              { img: "boat-1", tiles: ["There is", "a", "boat."], decoys: ["There are", "boats."], whyWrong: { "There are": ONE, "boats.": ONE } },
              { img: "n-shell-18", tiles: ["There are", "eighteen", "shells."], decoys: ["There is", "shell."], whyWrong: { "There is": MORE, "shell.": WITH_S } },
              { img: "sand-in-boat", tiles: ["There is", "sand", "in the boat."], decoys: ["There are", "a"], whyWrong: { "There are": "You can't count sand. There is!", a: NO_A } },
              { img: "n-jellyfish-11", tiles: ["There are", "eleven", "jellyfish."], decoys: ["There is", "jellyfishes."], whyWrong: { "There is": MORE, "jellyfishes.": NO_S } },
              { img: "glass", tiles: ["There is", "water."], decoys: ["There are", "a", "waters."], whyWrong: { "There are": "You can't count water. There is!", a: NO_A, "waters.": "You can't count water. No S!" } },
              { img: "n-kite-17", tiles: ["There are", "seventeen", "kites."], decoys: ["There is", "kite."], whyWrong: { "There is": MORE, "kite.": WITH_S } }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Can you count it?"], ["g-p2", "✏️ Jill's postcard"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "item-look1", q: "Is there a boat?",     a: "Yes, there is.",    chunk: "there is" },
              { img: "item-look2", q: "Is there a kite?",     a: "No, there isn't.",  chunk: "there isn't" },
              { img: "item-look1", q: "Are there shells?",    a: "Yes, there are.",   chunk: "there are" },
              { img: "item-look2", q: "Are there jellyfish?", a: "No, there aren't.", chunk: "there aren't" }
            ] },

          /* P1 · Reading — wrong: yes ↔ no, is ↔ are, "it is" / "they are" */
          { type: "choose", id: "f-p1", skill: "R", title: "Look at the beach", layout: "stack",
            intro: "Look at the picture. Read the question. Tap the right answer!",
            items: [
              look("look-a", "Is there a boat?", "Yes, there is.", "No, there isn't.", "Yes, it is."),
              look("look-b", "Are there shells?", "Yes, there are.", "No, there aren't.", "Yes, there is."),
              look("look-c", "Are there kites?", "No, there aren't.", "Yes, there are.", "No, there isn't."),
              look("look-d", "Is there a ball?", "No, there isn't.", "Yes, there is.", "No, it isn't."),
              look("look-e", "Are there hats?", "Yes, there are.", "No, there aren't.", "Yes, they are."),
              look("look-f", "Are there jellyfish?", "No, there aren't.", "Yes, there are.", "No, there isn't.")
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Look at the beach"]] }
        ]
      }
    ]
  };
})();
