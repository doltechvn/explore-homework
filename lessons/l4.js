/* EXPLORE Homework — Lesson pack
 * Unit L · Lesson 4 — The New Living Room (Reading & Writing) · map: explore-unit-l/MAP-UNIT-L.md (Huy approved 30/12/2026)
 * Skills R, W only: the word / sentence is read aloud only after the answer.
 * Pictures: L3's (@l3) + assets/l4/img, put together by code from the class pictures (explore-unit-l/scripts/l2_l5_images.py). No generated pictures.
 * Rules: "in front of" only with the sofa, "behind" only with the door · between … and … · "between" pictures never have "next to" as a wrong answer
 *   (and the other way round) · no question of the class homework.
 */
(function () {
  const L3 = (n) => "@l3/img/" + n;
  const T = (label, spell) => ({ label, spell, img: L3("obj-" + label) });
  const W = {
    door: T("door", "d[oo]r"), window: T("window", "wind[ow]"), wall: T("wall", "w[all]"), floor: T("floor", "fl[oo]r"), picture: T("picture", "pic[ture]"), rug: T("rug", "r[u]g"),
    bed: T("bed", "b[e]d"), sofa: T("sofa", "s[o]f[a]"), lamp: T("lamp", "l[am]p"), bookcase: T("bookcase", "b[oo]kcase"), cupboard: T("cupboard", "cupbo[ar]d"), box: T("box", "bo[x]")
  };
  const ALL = Object.keys(W);
  /* words for the gaps only */
  const G = (label) => ({ label, phrase: true });
  Object.assign(W, { next: G("next"), front: G("front"), between: G("between"), behind: G("behind"), to: G("to"), of: G("of"), and: G("and") });
  const tag = (w, ...others) => ({ prompt: { text: W[w].label, say: { word: w } }, opts: [w, ...others].map((x) => ({ img: W[x].img })), answer: 0 });
  const qa = (img, q, a, b, c) => ({ prompt: { img, text: q, say: [q, a] }, opts: [{ text: a }, { text: b }, { text: c }], answer: 0 });
  const BG = L3("home-living");
  const sign = (w, strip, text) => ({ scene: BG, dim: true, actors: [{ img: W[w].img, x: 38, y: 18, w: 26 }], strip, line: { text } });
  const two = (a, b, strip, text) => ({ scene: BG, dim: true, actors: [{ img: W[a].img, x: 20, y: 24, w: 26 }, { img: W[b].img, x: 54, y: 24, w: 26 }], strip, line: { text } });
  const LOOK = "Look at the picture. Where is it?";

  window.LESSON = {
    id: "L4",
    unit: "Unit L · My home",
    title: "The New Living Room",
    subtitle: "Lesson 4 · Things in my home (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/l4/img/",
    aud: "assets/l4/audio/",
    finishLine: "Hooray! The living room is ready!",
    wordCards: "below",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: L3("obj-bookcase"), awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "cat-front-sofa",   awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "cat-behind-door",  awning: "#4aa3a2" }
    ],
    focus: {
      "@l1/img/scene-house": { x: 0, y: 2, w: 100, h: 96 }, "home-new": { x: 10, y: 14, w: 86, h: 78 },
      "@l3/img/home-living": { x: 2, y: 8, w: 96, h: 90 }, "@l3/img/home-bedroom": { x: 4, y: 24, w: 92, h: 72 }, "@l3/img/home-kitchen": { x: 10, y: 8, w: 84, h: 90 }
    },
    mapDeco: [{ img: L3("obj-window"), x: 72, y: 6, r: 6 }, { img: L3("obj-cupboard"), x: 6, y: 46, r: -6 }, { img: L3("obj-lamp"), x: 82, y: 80, r: 4 }],
    words: W,
    confusable: { bookcase: "cupboard", cupboard: "bookcase", picture: "window", window: "picture", rug: "floor", floor: "rug", bed: "sofa", sofa: "bed", door: "window", wall: "floor", lamp: "box", box: "cupboard" },
    /* L3's rooms, now with words to read */
    street: {
      scene: "@l1/img/scene-house",
      name: "The house",
      carts: [
        { id: "living",  name: "Living room", scene: BG,                 foods: ["sofa", "lamp", "bookcase", "picture", "window", "rug", "door"], hot: { x: 46.5, y: 54, w: 25, h: 32 } },
        { id: "bedroom", name: "Bedroom",     scene: L3("home-bedroom"), foods: ["bed", "wall", "floor"],                                        hot: { x: 7.5, y: 26, w: 22, h: 27 } },
        { id: "kitchen", name: "Kitchen",     scene: L3("home-kitchen"), foods: ["cupboard", "box"],                                            hot: { x: 7.5, y: 54, w: 17, h: 32 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the labels", skipLabel: "Go to the house ▶",
            cues: [
              { scene: BG, line: { text: "Every box has a label. Let's read!", who: "kim" } },
              sign("cupboard", "<b>cup</b> + <b>board</b>", "Cup… board. We say: cupboard!"),
              sign("bookcase", "<b>book</b> + <b>case</b>", "Book… case. Bookcase! Two Os in book."),
              sign("picture", "pic<b>ture</b>", "Pic… ture. Picture!"),
              two("door", "floor", "d<b>oo</b>r · fl<b>oo</b>r", "Door. Floor. Two Os!"),
              sign("window", "wind<b>ow</b>", "Window. O and W at the end."),
              sign("wall", "wa<b>ll</b>", "Wall. Two Ls!"),
              { scene: BG, line: { text: "Now it's your turn. Tap a room and read!" } }
            ] },
          { type: "explore", id: "v-explore", title: "Read the labels", instruction: "Tap a room. Read the words, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — read the label, find the thing */
          { type: "choose", id: "v-p1", skill: "R", title: "Moving labels",
            intro: "Read the word on the label. Tap the right picture!",
            items: [tag("door", "window", "wall"), tag("wall", "floor", "window"), tag("floor", "wall", "door"), tag("window", "picture", "door"),
              tag("bookcase", "cupboard", "box"), tag("cupboard", "bookcase", "door"), tag("rug", "bed", "floor"), tag("picture", "window", "rug")] },

          /* P2 · Writing — the tricky letters */
          { type: "spell", id: "v-p2", skill: "W", title: "Missing letters",
            intro: "Look at the picture. Tap the missing letters!",
            items: [
              { word: "cupboard", gaps: [5, 6], decoys: "e" },     /* cupbo__d */
              { word: "bookcase", gaps: [1, 2], decoys: "u" },     /* b__kcase */
              { word: "picture", gaps: [4, 5, 6], decoys: "a" },   /* pict___ */
              { word: "window", gaps: [4, 5], decoys: "u" },       /* wind__ */
              { word: "floor", gaps: [2, 3], decoys: "a" },        /* fl__r */
              { word: "sofa", gaps: [1, 3], decoys: "e" },         /* s_f_ */
              { word: "lamp", gaps: [1, 2], decoys: "n" },         /* l__p */
              { word: "wall", gaps: [1, 2, 3], decoys: "o" }       /* w___ */
            ] },
          { type: "recap", id: "v-recap", title: "Your home things", heading: "Things at home", words: ALL, landCols: 6,
            scores: [["v-p1", "🏷️ Moving labels"], ["v-p2", "✏️ Missing letters"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Where do they go?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "home-new", line: { text: "This is the new living room. Where do the things go?", who: "kim" } },
              { scene: "lamp-next-bed", strip: "The lamp is <b>next to</b> the bed.", line: { text: "Read with me. The lamp is next to the bed." } },
              { scene: "lamp-next-bed", strip: "<b>next</b> · <b>to</b>", line: { text: "Next… to. Two words!" } },
              { scene: "box-front-sofa", strip: "The box is <b>in front of</b> the sofa.", line: { text: "The box is in front of the sofa." } },
              { scene: "box-front-sofa", strip: "<b>in</b> · <b>front</b> · <b>of</b>", line: { text: "In… front… of. Three words!" } },
              { scene: "cat-btw-tv-bookcase", strip: "The cat is <b>between</b> the TV <b class='m'>and</b> the bookcase.", line: { text: "The cat is between the TV and the bookcase." } },
              { scene: "cat-btw-tv-bookcase", strip: "<b>between</b> … <b class='m'>and</b> …", line: { text: "Between… and! They always go together." } },
              { scene: "cat-behind-door", strip: "The cat is <b>behind</b> the door.", line: { text: "Behind. Only one word! The cat is behind the door." } },
              { scene: "home-new", strip: "<b>next to</b> · <b>in front of</b> · <b>behind</b><br><b>between</b> … <b class='m'>and</b> …", line: { text: "Don't forget the little words! Now tap and read." } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "next to", img: "box-next-bookcase", full: "The box is next to the bookcase.", short: "The box is next to the bookcase.", rest: "the bookcase." },
              { chunk: "in front of", img: "box-front-sofa", full: "The box is in front of the sofa.", short: "The box is in front of the sofa.", rest: "the sofa." },
              { chunk: "between", img: "cat-btw-tv-bookcase", full: "The cat is between the TV and the bookcase.", short: "The cat is between the TV and the bookcase.", rest: "the TV and the bookcase." },
              { chunk: "behind", img: "cat-behind-door", full: "The cat is behind the door.", short: "The cat is behind the door.", rest: "the door." }
            ] },

          /* P1 · Reading — one room, two sentences */
          { type: "gaptext", id: "g-p1", skill: "R", title: "The new living room", heading: "The new living room", wordsOnly: true, showPic: true,
            intro: "Look at the living room. Read about it. Tap the word that fits the gap!",
            pages: [
              { img: "plan-1", text: "The lamp is next {to|of,and} the sofa. The box is in {front|next,behind} of the sofa.", line: "The lamp is next to the sofa. The box is in front of the sofa." },
              { img: "plan-2", text: "The cat is {between|behind,front} the TV and the bookcase. The picture is {next|between,front} to the window.", line: "The cat is between the TV and the bookcase. The picture is next to the window." },
              { img: "plan-3", text: "The cat is {behind|between,front} the door. The lamp is between the sofa {and|of,to} the TV.", line: "The cat is behind the door. The lamp is between the sofa and the TV." }
            ] },

          /* P2 · Writing — decoys: "in front" without of, "next" without to, or for and */
          { type: "build", id: "g-p2", skill: "W", title: "Write the plan",
            intro: "Look at the picture. Where is it? Build the sentence!",
            items: [
              { img: "cat-front-sofa", tiles: ["The cat", "is", "in front of", "the sofa."], decoys: ["in front", "under"], whyWrong: { "in front": "In… front… of. Three words!", under: LOOK } },
              { img: "box-behind-door", tiles: ["The box", "is", "behind", "the door."], decoys: ["on", "are"], whyWrong: { on: LOOK, are: "One box… is!" } },
              { img: "lamp-btw-sofa-tv", tiles: ["The lamp is", "between", "the sofa", "and", "the TV."], decoys: ["or", "under"], whyWrong: { or: "Between… and!", under: LOOK } },
              { img: "rug-next-bed", tiles: ["The rug", "is", "next to", "the bed."], decoys: ["next", "on"], whyWrong: { next: "Next… to. Two words!", on: LOOK } },
              { img: "picture-next-door", tiles: ["The picture", "is", "next to", "the door."], decoys: ["next", "behind"], whyWrong: { next: "Next… to. Two words!", behind: LOOK } },
              { img: "cat-btw-box-lamp", tiles: ["The cat is", "between", "the box", "and", "the lamp."], decoys: ["or", "in"], whyWrong: { or: "Between… and!", in: LOOK } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 The new living room"], ["g-p2", "✏️ Write the plan"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "box-next-bookcase", q: "Where's the box?", a: "It's next to the bookcase.", chunk: "It's next to" },
              { img: "cat-btw-tv-bookcase", q: "Where's the cat?", a: "It's between the TV and the bookcase.", chunk: "It's between" },
              { img: "box-behind-door", q: "Is the box behind the door?", a: "Yes, it is.", chunk: "Yes, it is." },
              { img: "picture-next-door", q: "Is the picture next to the window?", a: "No, it isn't. It's next to the door.", chunk: "No, it isn't." }
            ] },
          { type: "choose", id: "f-p1", skill: "R", title: "Ask Mum!", layout: "stack",
            intro: "Look at the picture. Read the question. Tap the right answer!",
            items: [
              qa("lamp-next-bookcase", "Is the lamp next to the bookcase?", "Yes, it is.", "Yes, it's.", "No, it isn't."),
              qa("picture-next-window", "Is the picture next to the door?", "No, it isn't. It's next to the window.", "No, it isn't. It's next to the door.", "Yes, it is. It's next to the window."),
              qa("cat-behind-door", "Where's the cat?", "It's behind the door.", "Yes, it is.", "It's under the sofa."),
              qa("box-btw-sofa-tv", "Is the box between the sofa and the TV?", "Yes, it is.", "Yes, he is.", "No, it isn't."),
              qa("box-front-sofa", "Where's the box?", "It's in front of the sofa.", "It's in front the sofa.", "It's on the sofa."),
              qa("lamp-next-bed", "Is the lamp on the bed?", "No, it isn't. It's next to the bed.", "No, it is. It's next to the bed.", "No, it isn't. It's on the bed.")
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 Ask Mum!"]] }
        ]
      }
    ]
  };
})();
