/* EXPLORE Homework — Lesson pack
 * Unit K · Lesson 5 — Town Day (revision: Listening, Speaking, Reading & Writing) · map: explore-unit-k/MAP-UNIT-K.md (Huy approved 29/12/2026)
 * Pictures: @k1, @k2, @k3 + assets/k5/img, put together by code from the class cut-outs (explore-unit-k/scripts/k2_k5_images.py). No generated pictures.
 * Rules: all 7 place words mixed · bus = on / under · car, lorry = in / under · "next to" and "between" are never each other's wrong answer ·
 *   groups as in class: things / buildings / outdoor places (street = outdoor place) · no question of the class homework.
 */
(function () {
  const K1 = (n) => "@k1/img/" + n, K3 = (n) => "@k3/img/" + n;
  const w1 = (label, group, say, spell) => ({ label, img: K1("obj-" + label), group, say, spell });
  const w3 = (label, group, say, spell) => ({ label, img: K3("obj-" + label), group, say, spell });
  const X = (label, say) => ({ label, say, adj: true, phrase: true });
  const G = (label, img) => ({ label, img, phrase: true });
  const W = {
    tree: w1("tree", "things", [" tree"]), flower: w1("flower", "things", [" flower"]), car: w1("car", "things", [" car "]), lorry: w1("lorry", "things", [" lorry"]),
    bus: w1("bus", "things", [" bus "]), bike: w1("bike", "things", [" bike"]), motorbike: w1("motorbike", "things", [" motorbike"]),
    shop: w3("shop", "buildings", [" shop"]), bookshop: w3("bookshop", "buildings", [" bookshop"]), school: w3("school", "buildings", [" school"]),
    street: w1("street", "places", [" street"]), park: w3("park", "places", [" park"]), playground: w3("playground", "places", [" playground"]), zoo: w3("zoo", "places", [" zoo"])
  };
  const ALL = Object.keys(W);
  const PLACE = { shop: ["shop"], bookshop: ["bookshop", "book shop"], school: ["school"], park: ["park"], playground: ["playground", "play ground"], zoo: ["zoo", "zoos"], car: ["car"], bus: ["bus"], bike: ["bike"] };
  const PREP = { in: "in", on: "on", under: "under", next: "next to", front: "in front of", behind: "behind" };
  const at = (p, t) => X(`${PREP[p]} the ${t}`, PLACE[t].map((k) => ` ${PREP[p]} the ${k} `));
  const btw = (a, b) => X(`between the ${a} and the ${b}`, PLACE[a].flatMap((x) => PLACE[b].flatMap((y) => [` between the ${x} and the ${y} `, ` between the ${y} and the ${x} `])));
  const WHERE = {
    "in-car": at("in", "car"), "on-bike": at("on", "bike"), "under-bus": at("under", "bus"), "front-playground": at("front", "playground"), "next-zoo": at("next", "zoo"),
    "btw-shop-school": btw("shop", "school"), "behind-bookshop": at("behind", "bookshop"), "front-shop": at("front", "shop"), "btw-park-zoo": btw("park", "zoo")
  };
  Object.assign(W, WHERE, {
    "w-ball": X("ball", [" ball ", " ball's "]), "w-dog": X("dog", [" dog ", " dog's "]), "w-cat": X("cat", [" cat ", " cat's "]),
    "w-lorry": X("lorry", [" lorry ", " lorry's ", " lorries ", " lori ", " laurie ", " truck ", " truck's "]), "w-motorbike": X("motorbike", [" motorbike ", " motorbike's ", " motor bike "]), "w-flower": X("flower", [" flower ", " flower's ", " flour "]),
    "t-things": G("things", "t-things"), "t-buildings": G("buildings", "t-buildings"), "t-places": G("outdoor places", "t-places"),
    in: G("in"), on: G("on"), under: G("under"), next: G("next"), front: G("front"), between: G("between"), behind: G("behind"), of: G("of"), to: G("to"), and: G("and")
  });
  const tell = (who, where, img) => ({ s: "sg", img, q: `Look at the ${who}!`, foods: ["w-" + who, where], model: `The ${who} is ${WHERE[where].label}.`, beLine: `Full sentence, please! The ${who} is…` });
  const road = (who, where, img) => ({ s: "it", sAlt: ["sg"], img, q: `Where's the ${who}?`, foods: [where], model: `It's ${WHERE[where].label}.`, beLine: "Full sentence, please! It's…" });
  const yn = (img, q, yes) => ({ s: "it", img, q, short: yes ? "Yes, it is." : "No, it isn't." });
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const match = (q, a, ok, fix) => ({ prompt: { say: [q, { text: a, who: "kim" }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix });
  const LOOK = "Look at the picture. Where is it?";

  window.LESSON = {
    id: "K5",
    unit: "Unit K · My street & my town",
    title: "Town Day",
    subtitle: "Lesson 5 · Integrated revision",
    skills: ["L", "S", "R", "W"],
    img: "assets/k5/img/",
    aud: "assets/k5/audio/",
    finishLine: "Hooray! What a great Town Day!",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: "t-things",             awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: K3("box-between"),      awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "motorbike-next-zoo",   awning: "#4aa3a2" }
    ],
    mapDeco: [{ img: K3("obj-zoo"), x: 72, y: 6, r: 6 }, { img: K1("obj-lorry"), x: 6, y: 46, r: -6 }, { img: K1("obj-tree"), x: 80, y: 80, r: 4 }],
    words: W,
    confusable: { bike: "motorbike", motorbike: "bike", car: "lorry", lorry: "car", tree: "street", street: "tree", bus: "lorry", flower: "tree", shop: "bookshop", bookshop: "shop", park: "playground", playground: "park", school: "shop", zoo: "park" },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "It's Town Day!",
            cues: [
              { scene: "scene-town", line: { text: "It's Town Day! Walk with me!", who: "kim" } },
              { scene: "scene-town", focus: { x: 0, y: 28, w: 36, h: 66 }, strip: "shop · bookshop<br>motorbike · car", line: { text: "A shop and a bookshop. A motorbike and a car." } },
              { scene: "scene-town", focus: { x: 30, y: 22, w: 42, h: 72 }, strip: "tree · school · park<br>street · bus", line: { text: "A tree and a school. A park. And a bus in the street." } },
              { scene: "scene-town", focus: { x: 64, y: 28, w: 36, h: 66 }, strip: "playground · flower · zoo<br>lorry · bike", line: { text: "A playground, a flower and a zoo. A lorry and a bike." } },
              { scene: "scene-town", strip: "<b>things</b>: car, tree, bus<br><b>buildings</b>: shop, school<br><b>outdoor places</b>: park, zoo, street", line: { text: "Things, buildings and outdoor places. Now you try!" } }
            ] },

          /* P1 · Reading — three groups, as on the class board */
          { type: "sort", id: "v-p1", skill: "R", title: "Sort the town", showWords: true,
            intro: "Read the word. A thing? A building? An outdoor place? Tap the right box!",
            trays: [{ id: "things", label: "THINGS", start: "t-things", say: "Things: bus, bike, lorry, flower, motorbike." },
                    { id: "buildings", label: "BUILDINGS", start: "t-buildings", say: "Buildings: shop, bookshop, school." },
                    { id: "places", label: "OUTDOOR PLACES", start: "t-places", say: "Outdoor places: park, playground, zoo, street." }],
            items: ["bus", "bike", "lorry", "flower", "motorbike", "shop", "bookshop", "school", "park", "playground", "zoo", "street"], doneLine: "Well done!" },

          /* P2 · Listening — both word sets mixed */
          { type: "bubbles", id: "v-p2", skill: "L", title: "Pop the town", instruction: "Listen. Pop the right one!",
            intro: "Let's play! Listen to the word. Then pop the right one!", pool: ALL,
            targets: ["shop", "bookshop", "playground", "park", "bike", "motorbike", "street", "lorry"], options: 3 },

          /* P3 · Writing — letters mixed up */
          { type: "spell", id: "v-p3", skill: "W", title: "Town signs",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: ["tree", "street", "lorry", "flower", "school", "shop", "park", "zoo"].map((word) => ({ word, gaps: "all" })) },
          { type: "recap", id: "v-recap", title: "Your street and town words", heading: "All your town words", words: ALL, landCols: 7,
            scores: [["v-p1", "📖 Sort the town"], ["v-p2", "👂 Pop the town"], ["v-p3", "🔤 Town signs"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Seven places for a cat",
            cues: [
              { scene: K1("box-in"), strip: "<b>in</b> the box", line: { text: "Where's the cat? It's in the box." } },
              { scene: K1("box-on"), strip: "<b>on</b> the box", line: { text: "On the box." } },
              { scene: K1("box-under"), strip: "<b>under</b> the box", line: { text: "Under the box." } },
              { scene: K3("box-next"), strip: "<b>next to</b> the box", line: { text: "Next to the box." } },
              { scene: K3("box-front"), strip: "<b>in front of</b> the box", line: { text: "In front of the box." } },
              { scene: K3("box-behind"), strip: "<b>behind</b> the box", line: { text: "Behind the box." } },
              { scene: K3("box-between"), strip: "<b>between</b> the boxes", line: { text: "And between the boxes!" } },
              { scene: "scene-town", strip: "<b>in · on · under · behind</b><br><b>next to · in front of</b><br><b>between</b> … <b>and</b> …", line: { text: "Seven places! Now you try." } }
            ] },

          /* P1 · Speaking — place words of the street and of the town mixed */
          { type: "answer", id: "g-p1", skill: "S", title: "Where is it now?",
            intro: "Where are they now? Look and say the full sentence, like this: The cat is in the box!",
            doneLine: "Well done! You found them all!",
            moreLine: "Look again! What is it? And where?", foodLine: "Look at the picture again. Try again!",
            items: [tell("ball", "in-car", K1("ball-in-car")), tell("dog", "on-bike", K1("dog-on-bike")), tell("cat", "under-bus", "@k2/img/cat-under-bus"),
              tell("lorry", "front-playground", "lorry-front-playground"), tell("motorbike", "next-zoo", "motorbike-next-zoo"), tell("flower", "btw-shop-school", "flower-between")] },

          /* P2 · Reading */
          { type: "gaptext", id: "g-p2", skill: "R", title: "Town news", heading: "Town news", wordsOnly: true, showPic: true,
            intro: "Look at the picture. Read the town news. Tap the word that fits the gap!",
            pages: [
              { img: "news-1", text: "The dog is {under|on,behind} the tree. The tree is {next|between,front} to the shop.", line: "The dog is under the tree. The tree is next to the shop." },
              { img: "news-2", text: "The bookshop is {between|behind,under} the park and the zoo. The bike is {behind|on,between} the zoo.", line: "The bookshop is between the park and the zoo. The bike is behind the zoo." },
              { img: "news-3", text: "The ball is {under|on,in} the bike. The bike is in front {of|to,and} the school.", line: "The ball is under the bike. The bike is in front of the school." }
            ] },

          /* P3 · Writing */
          { type: "build", id: "g-p3", skill: "W", title: "Write the news",
            intro: "Look at the picture. Where is it? Build the sentence!",
            items: [
              { img: K1("bird-on-motorbike"), tiles: ["The bird", "is", "on", "the motorbike."], decoys: ["in", "are"], whyWrong: { in: LOOK, are: "One bird… is!" } },
              { img: K1("cat-in-lorry"), tiles: ["The cat", "is", "in", "the lorry."], decoys: ["under", "it"], whyWrong: { under: LOOK, it: "The cat… is!" } },
              { img: K1("ball-under-tree"), tiles: ["The ball", "is", "under", "the tree."], decoys: ["in", "are"], whyWrong: { in: LOOK, are: "One ball… is!" } },
              { img: "lorry-behind-school", tiles: ["The lorry", "is", "behind", "the school."], decoys: ["in front of", "next"], whyWrong: { "in front of": LOOK, next: LOOK } },
              { img: "flower-front-bookshop", tiles: ["The flower", "is", "in front of", "the bookshop."], decoys: ["front of", "behind"], whyWrong: { "front of": "In… front… of. Three words!", behind: LOOK } },
              { img: "dog-between", tiles: ["The dog is", "between", "the shop", "and", "the park."], decoys: ["or", "behind"], whyWrong: { or: "Between… and!", behind: LOOK } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "🗣️ Where is it now?"], ["g-p2", "📖 Town news"], ["g-p3", "✏️ Write the news"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Where or Is?",
            cues: [
              { scene: "motorbike-next-zoo", strip: "<span class='q'><b>Where's</b> the motorbike?</span><br><b>It's</b> next to the zoo.", line: { text: "Where's the motorbike? It's next to the zoo." } },
              { scene: "motorbike-next-zoo", strip: "<span class='q'><b>Is it</b> next to the zoo?</span><br>Yes, it <b>is</b>.", line: { text: "Is it next to the zoo? Yes, it is." } },
              { scene: "lorry-behind-school", strip: "<span class='q'><b>Is</b> the lorry in front of the school?</span><br>No, it <b>isn't</b>. It's behind the school.", line: { text: "Is the lorry in front of the school? No, it isn't. It's behind the school." } },
              { scene: "scene-town", strip: "<b>Where's</b> …? → <b>It's</b> next to the …<br><b>Is</b> …? → <b>Yes, it is.</b> / <b>No, it isn't.</b>", line: { text: "Listen to the first word: where or is!" } }
            ] },

          /* P1 · Listening — the question word and the answer must go together */
          { type: "choose", id: "f-p1", skill: "L", title: "Right or silly?", layout: "mark",
            intro: "Listen to the question and the answer. Is it right? Tap tick. Is it silly? Tap cross!",
            items: [
              match("Where's the cat?", "It's under the lorry.", true),
              match("Where's the school?", "Yes, it is.", false, "It's next to the park."),
              match("Is the ball in the car?", "No, it isn't.", true),
              match("Is the bike next to the shop?", "It's a bike.", false, "Yes, it is."),
              match("Where's the dog?", "It's behind the tree.", true),
              match("Where's the bookshop?", "No, it isn't.", false, "It's next to the shop."),
              match("Is the zoo behind the school?", "Yes, it is.", true),
              match("Is the bus in front of the zoo?", "It's a zoo.", false, "No, it isn't.")
            ] },

          /* P2 · Speaking — two kinds of question */
          { type: "answer", id: "f-p2", skill: "S", title: "Walk home", board: true, sNot: true, home: "🏠",
            intro: "Listen to the first word: where or is! Look at the picture and answer. Let's walk home!",
            doneLine: "Well done! You can ask and answer!", foodLine: "Look at the picture again. Try again!",
            items: [
              road("bird", "behind-bookshop", "bird-behind-bookshop"), road("school", "btw-park-zoo", "pin-school"), road("dog", "front-shop", "dog-front-shop"),
              yn("lorry-behind-park", "Is the lorry in front of the park?", false), yn("row-playground-zoo", "Is the playground next to the zoo?", true), yn(K1("ball-under-flower"), "Is the ball under the flower?", true)
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Right or silly?"], ["f-p2", "🏠 Walk home"]] }
        ]
      }
    ]
  };
})();
