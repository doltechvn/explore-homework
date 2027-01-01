/* EXPLORE Homework — Lesson pack
 * Unit N · Lesson 3 — Fun at the Beach (Listening & Speaking) · map: explore-unit-n/MAP-UNIT-N.md (Huy approved 31/12/2026)
 * Pictures: assets/n3/img, the class people put on the class beach (explore-unit-n/scripts/n3_images.py). No generated pictures.
 *   throwing: small lines between the hand and the ball · catching: small lines on the far side of the ball.
 * Rules: the whole phrase (kicking a ball, flying a kite, taking photos) · isn't / aren't always comes with the true sentence:
 *   "He isn't fishing. He's swimming." · never they + throwing / catching · no Is he …? / Are they …? (N4) ·
 *   each wrong picture changes one thing: the action or the person.
 * Not used again from the paper homework: Mark swimming → kicking · Jill fishing → flying a kite · What are they doing? They're fishing. · What is she doing? She's taking photos.
 */
(function () {
  const PRON = { he: "He's", she: "She's", they: "They're" }, NOT = { he: "He isn't", she: "She isn't", they: "They aren't" };
  const WHO = { boy: "he", girl: "she", two: "they", man: "he", tour: "she" };
  /* action → [phrase, -ing verb, the words after it] */
  const ACT = { swim: ["swimming", "swimming", []], fish: ["fishing", "fishing", []], kite: ["flying a kite", "flying", ["akite"]], photos: ["taking photos", "taking", ["aphotos"]],
    kick: ["kicking a ball", "kicking", ["aball"]], throw: ["throwing a ball", "throwing", ["aball"]], catch: ["catching a ball", "catching", ["aball"]] };
  const W = (a, img, say) => ({ label: ACT[a][0], img, say });
  const SAY = { swim: [" swimming"], fish: [" fishing"], kite: ["flying a kite", "flying the kite", "flying kites"], photos: ["taking photos", "taking a photo", "taking pictures"],
    kick: ["kicking a ball", "kicking the ball", "kicking a bowl"], throw: ["throwing a ball", "throwing the ball", "throwing a bowl"], catch: ["catching a ball", "catching the ball", "catching a bowl"] };
  const words = {
    swimming: W("swim", "w-swimming", SAY.swim), fishing: W("fish", "w-fishing", SAY.fish), kite: W("kite", "w-kite", SAY.kite), photos: W("photos", "w-photos", SAY.photos),
    kick: W("kick", "w-kick", SAY.kick), throw: W("throw", "w-throw", SAY.throw), catch: W("catch", "w-catch", SAY.catch),
    /* Name the photo: the same words, other people */
    "s-swim": W("swim", "p-girl-swim", SAY.swim), "s-fish": W("fish", "p-mark-fish", SAY.fish), "s-kite": W("kite", "p-mark-kite", SAY.kite), "s-photos": W("photos", "p-mark-photos", SAY.photos),
    "s-kick": W("kick", "p-mark-kick", SAY.kick), "s-throw": W("throw", "p-girl-throw", SAY.throw), "s-catch": W("catch", "p-boy-catch", SAY.catch),
    /* only for the speaking check: the words after the -ing verb */
    aball: { label: "a ball", img: "w-kick", phrase: true, say: [" a ball", " the ball", " a bowl"] }, akite: { label: "a kite", img: "w-kite", phrase: true, say: [" a kite", " the kite", " kites"] },
    aphotos: { label: "photos", img: "w-photos", phrase: true, say: [" photo", " a photo", " pictures"] }
  };
  const SEVEN = ["swimming", "fishing", "kite", "photos", "kick", "throw", "catch"];

  const who = (img) => WHO[img.split("-")[0]], act = (img) => ACT[img.split("-")[1]];
  const is = (img) => `${PRON[who(img)]} ${act(img)[0]}.`;
  const isnt = (img, a) => `${NOT[who(img)]} ${ACT[a][0]}. ${is(img)}`;
  const I = (x) => "item-" + x, P = (x) => "p-" + x;   /* item-*: shown whole on the Explore cards · p-*: fills the answer card */
  /* Snap!: right · the action it is mixed up with · another action (same person) */
  const snap = (a, p, b, c) => ({ say: ACT[a][0], opts: [a, b, c].map((x) => P(`${p}-${x}`)), answer: 0 });
  /* Not that one!: right · the action after "not" · another person */
  const notThat = (img, a, other) => ({ say: isnt(img, a), opts: [P(img), P(`${img.split("-")[0]}-${a}`), P(`${other}-${img.split("-")[1]}`)], answer: 0 });
  /* Fix it!: Kim guesses wrong, the child says both sentences */
  const fix = (img, a) => ({ s: who(img), img, q: `Look! ${PRON[who(img)]} ${ACT[a][0]}!`, verb: ACT[a][1], foods: ACT[a][2], neg: true, then: [act(img)[1], act(img)[2]], model: isnt(img, a) });
  const Q = { he: "What is he doing?", she: "What is she doing?", they: "What are they doing?" };
  const doing = (img, pic) => ({ s: who(img), img: pic || img, q: Q[who(img)], verb: act(img)[1], foods: act(img)[2], model: is(img) });
  const CHECK = { checkVerb: true, ing: true, verbSet: ["swimming", "fishing", "flying", "taking", "kicking", "throwing", "catching"],
    whoLine: "He, she or they? Look again!", verbLine: "What's the action? Look again!", foodLine: "Look at the picture again. Say all the words!" };

  window.LESSON = {
    id: "N3",
    unit: "Unit N · At the beach",
    title: "Fun at the Beach",
    subtitle: "Lesson 3 · What is he doing?",
    skills: ["L", "S"],
    img: "assets/n3/img/",
    aud: "assets/n3/audio/",
    finishLine: "Hooray! What great beach photos!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "item-mark-photos", awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "item-two-kick",    awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "item-girl-catch",  awning: "#4aa3a2" }
    ],
    focus: {
      "scene-all": { x: 10, y: 10, w: 82, h: 82 }, "tour-0": { x: 20, y: 5, w: 52, h: 93 }, "tour-1": { x: 18, y: 15, w: 60, h: 70 }, "tour-2": { x: 24, y: 5, w: 66, h: 88 }, "tour-3": { x: 22, y: 8, w: 58, h: 90 },
      "tour-4": { x: 18, y: 2, w: 66, h: 96 }, "tour-5": { x: 34, y: 2, w: 42, h: 96 }, "show": { x: 6, y: 15, w: 90, h: 83 }
    },
    mapDeco: [
      { img: "cut-kite", x: 75, y: 4, r: 4 },
      { img: "cut-swim", x: 5, y: 47, r: -4 },
      { img: "cut-ball", x: 82, y: 79, r: 4 }
    ],

    words,
    confusable: { swimming: "fishing", fishing: "swimming", kick: "throw", throw: "catch", catch: "throw", kite: "photos", photos: "kite",
      "s-swim": "s-fish", "s-fish": "s-swim", "s-kick": "s-throw", "s-throw": "s-catch", "s-catch": "s-throw", "s-kite": "s-photos", "s-photos": "s-kite" },

    /* Mental model: one beach, seven people, seven actions */
    street: {
      scene: "scene-all",
      name: "The beach",
      carts: [
        { id: "swim",   name: "Swimming", scene: "@n1/img/at-sea", foods: ["swimming"], hot: { x: 12, y: 32, w: 17, h: 28 } },
        { id: "fish",   name: "Fishing",  scene: "@n1/img/at-sea", foods: ["fishing"],  hot: { x: 35, y: 28, w: 15, h: 38 } },
        { id: "kite",   name: "Kite",     scene: "shore",          foods: ["kite"],     hot: { x: 65, y: 12, w: 20, h: 52 } },
        { id: "photos", name: "Photos",   scene: "shore",          foods: ["photos"],   hot: { x: 81, y: 42, w: 12, h: 54 } },
        { id: "kick",   name: "Kicking",  scene: "shore",          foods: ["kick"],     hot: { x: 14, y: 57, w: 20, h: 43 } },
        { id: "throw",  name: "Throwing", scene: "shore",          foods: ["throw"],    hot: { x: 49, y: 48, w: 15, h: 42 } },
        { id: "catch",  name: "Catching", scene: "shore",          foods: ["catch"],    hot: { x: 66, y: 56, w: 13, h: 44 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Jill's camera", skipLabel: "Go to the beach ▶",
            cues: [
              { scene: "tour-0", line: { text: "Look! Jill has a camera! Let's look for fun at the beach!", who: "kim" } },
              { scene: "tour-1", strip: "<b>swimming</b>", line: { text: "Splash, splash! Swimming!" } },
              { scene: "tour-4", strip: "<b>fishing</b>", line: { text: "Wow, a big fish! Fishing!" } },
              { scene: "tour-2", strip: "<b>flying</b> a kite", line: { text: "Up, up, up! Flying a kite!" } },
              { scene: "tour-3", strip: "<b>taking</b> photos", line: { text: "Click, click! Taking photos!" } },
              { scene: "tour-5", strip: "<b>kicking</b> a ball", line: { text: "One, two, three, kick! Kicking a ball!" } },
              { scene: "girl-throw", strip: "<b>throwing</b> a ball", line: { text: "The ball goes up! Throwing a ball!" } },
              { scene: "boy-catch", strip: "<b>catching</b> a ball", line: { text: "Here comes the ball! Catching a ball!" } },
              { scene: "scene-all", line: { text: "Now it's your turn. Tap the people on the beach!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Look around the beach", instruction: "Tap the people. Then tap the card and listen.", readyWhen: "always" },

          /* P1 · Listening — same child, three actions */
          { type: "pick", id: "v-p1", skill: "L", title: "Snap!",
            intro: "Let's take photos with Jill! Listen. Then tap the right photo!",
            items: [snap("swim", "girl", "fish", "kite"), snap("fish", "boy", "swim", "kick"), snap("kite", "two", "kick", "fish"), snap("photos", "girl", "catch", "kick"),
              snap("kick", "boy", "throw", "photos"), snap("throw", "girl", "catch", "kick"), snap("catch", "boy", "throw", "kite")] },

          /* P2 · Speaking — the whole phrase */
          { type: "say", id: "v-p2", skill: "S", title: "Name the photo", instruction: "Look at the photo. Say it!",
            intro: "Now it's your turn to talk! Look at the photo. What's the action? Say all the words!",
            ask: "Look at the photo. Say it!", doneLine: "Well done! You know the beach actions!",
            items: ["s-kick", "s-swim", "s-photos", "s-throw", "s-kite", "s-fish", "s-catch"] },

          { type: "recap", id: "v-recap", title: "Your beach actions", heading: "Beach actions", words: SEVEN,
            scores: [["v-p1", "👂 Snap!"], ["v-p2", "🗣️ Name the photo"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Mark's funny guesses", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "show", line: { text: "Jill has lots of photos. Mark wants to guess!" } },
              { scene: "girl-kite", strip: "She<b>'s</b> fly<b>ing</b> a kite.", line: { text: "She's flying a kite." } },
              { scene: "two-kick", strip: "They<b>'re</b> kick<b>ing</b> a ball.", line: { text: "They're kicking a ball." } },
              { scene: "boy-swim", strip: "<s>He's fishing.</s>", line: { text: "Mark says: He's fishing! Oh no, Mark!" } },
              { scene: "boy-swim", strip: "He <b class='m'>isn't</b> fishing.<br>He<b>'s</b> swimming.", line: { text: "He isn't fishing. He's swimming." } },
              { scene: "two-kite", strip: "They <b class='m'>aren't</b> kicking a ball.<br>They<b>'re</b> flying a kite.", line: { text: "They aren't kicking a ball. They're flying a kite." } },
              { scene: "mark-photos", strip: "I<b class='m'>'m not</b> swimming.<br>I<b>'m</b> taking photos.", line: { text: "And Mark? I'm not swimming. I'm taking photos!" } },
              { scene: "shore", strip: "He / She <b>is</b> …ing · He / She <b class='m'>isn't</b> …ing<br>They <b>are</b> …ing · They <b class='m'>aren't</b> …ing", line: { text: "He isn't. She isn't. They aren't! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [["boy-throw", null, "He's"], ["two-swim", null, "They're"], ["girl-kick", "catch", "She isn't"], ["two-kite", "fish", "They aren't"]].map(([img, a, chunk]) =>
              ({ chunk, img: I(img), full: a ? isnt(img, a) : is(img).replace(/'s /, " is ").replace(/'re /, " are "), short: a ? isnt(img, a) : is(img), rest: "" })) },

          /* P1 · Listening — the first action they hear is the wrong one */
          { type: "pick", id: "g-p1", skill: "L", title: "Not that one!",
            intro: "Listen to all the words! Mark's guess is wrong. Tap the right photo!",
            items: [notThat("two-fish", "swim", "boy"), notThat("boy-swim", "fish", "girl"), notThat("girl-kite", "photos", "boy"), notThat("two-kick", "kite", "girl"), notThat("girl-catch", "throw", "boy"), notThat("boy-photos", "kick", "girl")] },

          /* P2 · Speaking — two sentences: not …, then the true one */
          Object.assign({ type: "answer", id: "g-p2", skill: "S", title: "Fix it!", polarity: true,
            intro: "I'm guessing, but I'm silly today! Look at the photo. Say: He isn't! Then say the true sentence!",
            doneLine: "Well done! You can fix my silly sentences!", thenLine: "Good! And what's the true sentence? Say it too!", negLine: "I'm wrong! Say isn't or aren't first!",
            items: [fix("boy-fish", "swim"), fix("girl-catch", "throw"), fix("two-swim", "fish"), fix("boy-photos", "kite"), fix("girl-kick", "catch"), fix("two-kite", "kick")] }, CHECK),

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Not that one!"], ["g-p2", "🗣️ Fix it!"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [["boy-kick", "He's"], ["girl-swim", "She's"], ["two-kite", "They're"], ["girl-throw", "She's"]].map(([img, chunk]) => ({ img: I(img), q: Q[who(img)], a: is(img), chunk })) },

          /* P1 · Listening — three boys, three girls; the girl throwing a ball is never called */
          { type: "names", id: "f-p1", skill: "L", title: "Who is it?",
            intro: "Listen to the question and my answer. Who is it? Tap the right friend. The name goes there!",
            kids: ["girl-catch", "girl-fish", "girl-throw", "boy-kick", "boy-photos", "boy-swim"].map((x) => ({ id: x, img: P(x), foods: [] })),
            rounds: [["Lily", "girl-catch"], ["Amy", "girl-fish"], ["Dan", "boy-kick"], ["Leo", "boy-photos"], ["Jack", "boy-swim"]].map(([name, kid]) => ({ name, kid, q: `What is ${name} doing?`, a: is(kid) })) },

          /* P2 · Speaking — each right answer moves Kim to the ice cream */
          Object.assign({ type: "answer", id: "f-p2", skill: "S", title: "Walk to the ice cream", board: true, home: "🍦",
            intro: "Let's walk to the ice cream! Look at the picture. Listen to my question and answer!",
            doneLine: "Well done! Here's your ice cream!",
            items: [doing("boy-throw"), doing("boy-catch"), doing("tour-kite", "tour-2"), doing("girl-fish"), doing("two-kick"), doing("two-swim")] }, CHECK),

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Who is it?"], ["f-p2", "🍦 Walk to the ice cream"]] }
        ]
      }
    ]
  };
})();
