/* EXPLORE Homework — Lesson pack
 * Unit L · Lesson 3 — Things in My Home (Listening & Speaking) · map: explore-unit-l/MAP-UNIT-L.md (Huy approved 30/12/2026)
 * Pictures: assets/l3/img, put together by code from the class things and rooms (explore-unit-l/scripts/l2_l5_images.py). No generated pictures.
 * Rules: in / on / under only · door, window, wall, floor, cupboard are never the subject · only the picture is "on the wall" ·
 *   no "under the box", no "in the wall" · table is a landmark, not a new word · each wrong picture changes one thing.
 */
(function () {
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const match = (img, q, a, ok, fix) => ({ prompt: { img, say: [q, { text: a, who: "kim" }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix, tray: img });
  const X = (label, say) => ({ label, say, adj: true, phrase: true });
  const NAME = { sofa: ["sofa", "sofas"], bed: ["bed", "bad"], table: ["table"], cupboard: ["cupboard", "cup board"], bookcase: ["bookcase", "book case"], box: ["box"], wall: ["wall"], floor: ["floor", "flaw"] };
  const WHERE = {};
  [["on", "cupboard"], ["in", "cupboard"], ["on", "bed"], ["under", "bed"], ["on", "sofa"], ["under", "sofa"], ["on", "table"], ["under", "table"], ["on", "bookcase"], ["in", "box"], ["on", "wall"], ["on", "floor"]]
    .forEach(([p, t]) => { WHERE[p + "-" + t] = X(`${p} the ${t}`, NAME[t].map((k) => ` ${p} the ${k} `)); });
  const T = (label, say) => ({ label, img: "obj-" + label, say });
  /* Tell Kim: "The lamp is under the table." */
  const tell = (who, where) => ({ s: "sg", img: `${who}-${where}`, q: `Look at the ${who}!`, foods: ["w-" + who, where], model: `The ${who} is ${WHERE[where].label}.`, beLine: `Full sentence, please! The ${who} is…` });
  /* Doors: "It's on the sofa." ("The box is on the sofa." is right too) */
  const door = (who, where) => ({ s: "it", sAlt: ["sg"], img: `${who}-${where}`, q: `Where's the ${who}?`, foods: [where], model: `It's ${WHERE[where].label}.`, beLine: "Full sentence, please! It's…" });
  const get = (w, a, b) => ({ say: `The ${w}, please!`, opts: [w, a, b].map((x) => "obj-" + x), answer: 0 });
  const hunt = (say, ...opts) => ({ say, opts, answer: 0 });

  window.LESSON = {
    id: "L3",
    unit: "Unit L · My home",
    title: "Things in My Home",
    subtitle: "Lesson 3 · Where's the lamp?",
    skills: ["L", "S"],
    img: "assets/l3/img/",
    aud: "assets/l3/audio/",
    finishLine: "Hooray! Everything is in the new house!",
    wordCards: "below",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: "obj-sofa",        awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "cat-in-box",      awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "lamp-on-bookcase", awning: "#4aa3a2" }
    ],
    focus: {
      "@l1/img/scene-house": { x: 0, y: 2, w: 100, h: 96 }, "scene-lorry": { x: 16, y: 4, w: 82, h: 92 },
      "home-living": { x: 2, y: 8, w: 96, h: 90 }, "home-bedroom": { x: 4, y: 24, w: 92, h: 72 }, "home-kitchen": { x: 10, y: 8, w: 84, h: 90 }
    },
    mapDeco: [{ img: "obj-lamp", x: 74, y: 5, r: 6 }, { img: "obj-bookcase", x: 6, y: 46, r: -6 }, { img: "obj-rug", x: 80, y: 80, r: 4 }],
    words: Object.assign({
      door: T("door", [" door", " doors"]), window: T("window", [" window"]), wall: T("wall", [" wall "]), floor: T("floor", [" floor ", " flaw ", " floors "]),
      picture: T("picture", [" picture"]), rug: T("rug", [" rug ", " rugs ", " rag "]), bed: T("bed", [" bed ", " beds "]), sofa: T("sofa", [" sofa"]),
      lamp: T("lamp", [" lamp ", " lamps ", " lamb "]), bookcase: T("bookcase", [" bookcase", " book case"]), cupboard: T("cupboard", [" cupboard", " cup board"]), box: T("box", [" box "]),
      "w-cat": X("cat", [" cat ", " cat's "]), "w-lamp": X("lamp", [" lamp ", " lamp's ", " lamb "]), "w-box": X("box", [" box ", " box's "]),
      "w-picture": X("picture", [" picture ", " picture's ", " pictures "]), "w-rug": X("rug", [" rug ", " rug's ", " rag "])
    }, WHERE),
    /* map rule 11: bookcase–cupboard, picture–window, rug–floor */
    confusable: { bookcase: "cupboard", cupboard: "bookcase", picture: "window", window: "picture", rug: "floor", floor: "rug", bed: "sofa", sofa: "bed", door: "window", wall: "floor", lamp: "box", box: "cupboard" },

    /* Mental model: the new house, three rooms with things */
    street: {
      scene: "@l1/img/scene-house",
      name: "The house",
      carts: [
        { id: "living",  name: "Living room", scene: "home-living",  foods: ["sofa", "lamp", "bookcase", "picture", "window", "rug", "door"], hot: { x: 46.5, y: 54, w: 25, h: 32 } },
        { id: "bedroom", name: "Bedroom",     scene: "home-bedroom", foods: ["bed", "wall", "floor"],                                        hot: { x: 7.5, y: 26, w: 22, h: 27 } },
        { id: "kitchen", name: "Kitchen",     scene: "home-kitchen", foods: ["cupboard", "box"],                                            hot: { x: 7.5, y: 54, w: 17, h: 32 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "The big lorry", skipLabel: "Go to the house ▶",
            cues: [
              { scene: "scene-lorry", line: { text: "Beep, beep! The lorry is here! What's in it?", who: "kim" } },
              { scene: "scene-lorry", food: "sofa", wordFirst: true, line: { text: "A big, soft sofa." } },
              { scene: "scene-lorry", food: "bed", wordFirst: true, line: { text: "Good night! It's a bed." } },
              { scene: "scene-lorry", clear: true, food: "lamp" },
              { scene: "scene-lorry", food: "rug", wordFirst: true, line: { text: "A red rug for the floor." } },
              { scene: "scene-lorry", clear: true, food: "bookcase", wordFirst: true, line: { text: "Lots of books! It's a bookcase." } },
              { scene: "scene-lorry", food: "cupboard", wordFirst: true, line: { text: "This is for the kitchen." } },
              { scene: "scene-lorry", clear: true, food: "picture" },
              { scene: "scene-lorry", food: "box" },
              { scene: "home-living", clear: true, food: "door", wordFirst: true, line: { text: "Open the door!" } },
              { scene: "home-living", food: "window" },
              { scene: "home-bedroom", clear: true, food: "wall" },
              { scene: "home-bedroom", food: "floor" },
              { scene: "@l1/img/scene-house", clear: true, line: { text: "Now it's your turn. Tap a room in the house!" } }
            ] },
          { type: "explore", id: "v-explore", title: "Look in the rooms", instruction: "Tap a room. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — the look-alike thing is always there */
          { type: "pick", id: "v-p1", skill: "L", title: "What's in the lorry?",
            intro: "Help me with the lorry! Listen. What do we need? Tap the right thing!",
            items: [get("bookcase", "cupboard", "door"), get("cupboard", "bookcase", "window"), get("picture", "window", "wall"), get("rug", "floor", "bed"),
              get("sofa", "bed", "rug"), get("lamp", "door", "box"), get("bed", "sofa", "floor"), get("box", "cupboard", "lamp")] },

          /* P2 · Speaking */
          { type: "say", id: "v-p2", skill: "S", title: "Name it!", instruction: "Look at the picture. Say the word!",
            intro: "Now it's your turn to talk! Look at the picture and say the word!",
            ask: "What's the word?", doneLine: "Well done! You said all the words!",
            items: ["cupboard", "bookcase", "rug", "lamp", "window", "floor", "picture", "sofa"] },
          { type: "recap", id: "v-recap", title: "Your home things", heading: "Things at home", words: ["door", "window", "wall", "floor", "picture", "rug", "bed", "sofa", "lamp", "bookcase", "cupboard", "box"], landCols: 6 }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "In, on, under", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "cat-in-box", strip: "The cat is <b>in</b> the box.", line: { text: "Look! The cat is in the box." } },
              { scene: "cat-on-box", strip: "The cat is <b>on</b> the box.", line: { text: "Now the cat is on the box." } },
              { scene: "cat-under-table", strip: "The cat is <b>under</b> the table.", line: { text: "And now? The cat is under the table!" } },
              { scene: "picture-on-wall", strip: "The picture is <b>on</b> the wall.", line: { text: "Be careful! We say: on the wall. The picture is on the wall." } },
              { scene: "@l1/img/scene-house", strip: "The … is <b>in</b> / <b>on</b> / <b>under</b> the …", line: { text: "In, on, under. Now tap and listen!" } }
            ] },
          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "in the box",      img: "cat-in-box",      full: "The cat is in the box.",       short: "The cat is in the box.",       rest: "" },
              { chunk: "on the table",    img: "lamp-on-table",   full: "The lamp is on the table.",    short: "The lamp is on the table.",    rest: "" },
              { chunk: "under the bed",   img: "picture-under-bed", full: "The picture is under the bed.", short: "The picture is under the bed.", rest: "" },
              { chunk: "on the wall",     img: "picture-on-wall", full: "The picture is on the wall.",  short: "The picture is on the wall.",  rest: "" }
            ] },

          /* P1 · Listening — right / wrong place word / wrong thing */
          { type: "pick", id: "g-p1", skill: "L", title: "Cat and lamp hunt",
            intro: "Look at the pictures. Listen. Where is it? Tap the right picture!",
            items: [
              hunt("The cat is on the cupboard.", "cat-on-cupboard", "cat-in-cupboard", "cat-on-bed"),
              hunt("The lamp is on the table.", "lamp-on-table", "lamp-under-table", "lamp-on-cupboard"),
              hunt("The box is on the sofa.", "box-on-sofa", "box-under-sofa", "box-on-table"),
              hunt("The picture is under the bed.", "picture-under-bed", "picture-on-bed", "picture-under-sofa"),
              hunt("The rug is on the sofa.", "rug-on-sofa", "rug-on-floor", "rug-on-bed"),
              hunt("The cat is in the box.", "cat-in-box", "cat-on-box", "cat-in-cupboard")
            ] },

          /* P2 · Speaking — the full sentence: what + is + where */
          { type: "answer", id: "g-p2", skill: "S", title: "Tell Kim",
            intro: "Where are they? Look and say the full sentence, like this: The cat is in the box!",
            doneLine: "Well done! You found them all!",
            moreLine: "Look again! What is it? And where?", foodLine: "Look at the picture again. Try again!",
            items: [tell("lamp", "under-table"), tell("picture", "on-wall"), tell("box", "under-sofa"), tell("cat", "on-bed"), tell("rug", "on-floor"), tell("lamp", "in-cupboard")] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Cat and lamp hunt"], ["g-p2", "🗣️ Tell Kim"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Where's the lamp?", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "home-living", line: { text: "So many things! Where's the lamp?", who: "kim" } },
              { scene: "lamp-on-bookcase", strip: "<span class='q'>Where's the lamp?</span>", line: { text: "Where's the lamp?" } },
              { scene: "lamp-on-bookcase", strip: "<span class='q'>Where's the lamp?</span><br><b>It's on</b> the bookcase.", line: { text: "It's on the bookcase.", who: "kim" } },
              { scene: "cat-in-cupboard", strip: "<span class='q'>Where's the cat?</span><br><b>It's in</b> the cupboard.", line: { text: "Where's the cat? It's in the cupboard." } },
              { scene: "box-under-table", strip: "<span class='q'>Where's the box?</span><br><b>It's under</b> the table.", line: { text: "Where's the box? It's under the table." } },
              { scene: "home-living", strip: "<span class='q'><b>Where's</b> the …?</span><br><b>It's</b> in / on / under the …", line: { text: "Where's the lamp? It's… Now tap and listen!" } }
            ] },
          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [
              { img: "lamp-on-bookcase", q: "Where's the lamp?", a: "It's on the bookcase.", chunk: "It's on" },
              { img: "cat-in-cupboard", q: "Where's the cat?", a: "It's in the cupboard.", chunk: "It's in" },
              { img: "box-under-table", q: "Where's the box?", a: "It's under the table.", chunk: "It's under" },
              { img: "picture-on-wall", q: "Where's the picture?", a: "It's on the wall.", chunk: "It's on" }
            ] },

          /* P1 · Listening — by ear, no text to read. A wrong answer changes the place word or the thing */
          { type: "choose", id: "f-p1", skill: "L", title: "Right or silly?", layout: "mark",
            intro: "Look at the picture. Listen to the question and the answer. Is it right? Tap tick. Is it silly? Tap cross!",
            items: [
              match("lamp-on-bookcase", "Where's the lamp?", "It's on the bookcase.", true),
              match("cat-under-sofa", "Where's the cat?", "It's on the sofa.", false, "It's under the sofa."),
              match("picture-on-sofa", "Where's the picture?", "It's on the sofa.", true),
              match("box-on-table", "Where's the box?", "It's under the table.", false, "It's on the table."),
              match("rug-on-table", "Where's the rug?", "It's on the table.", true),
              match("cat-in-box", "Where's the cat?", "It's in the cupboard.", false, "It's in the box.")
            ] },

          /* P2 · Speaking — open the door, answer Kim */
          { type: "answer", id: "f-p2", skill: "S", title: "Open the doors", style: "garage",
            intro: "Hide and seek! Tap the door. Listen to my question and answer: It's…!",
            doneLine: "Well done! You can ask and answer!",
            foodLine: "Where is it? Look again!", doorLine: "Tap the door!",
            items: [door("cat", "under-bed"), door("lamp", "on-cupboard"), door("picture", "on-table"), door("box", "on-sofa"), door("rug", "on-bed"), door("cat", "in-box")] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Right or silly?"], ["f-p2", "🚪 Open the doors"]] }
        ]
      }
    ]
  };
})();
