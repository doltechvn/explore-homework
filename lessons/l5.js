/* EXPLORE Homework — Lesson pack
 * Unit L · Lesson 5 — New Home Party (revision: Listening, Speaking, Reading & Writing) · map: explore-unit-l/MAP-UNIT-L.md (Huy approved 30/12/2026)
 * Pictures: @l1, @l3, @l4 + assets/l5/img, put together by code from the class pictures (explore-unit-l/scripts/l2_l5_images.py). No generated pictures.
 * Rules: people and the cat in the rooms → close up: where the things are · no word sorting (class brief) · one bedroom only ·
 *   "in front of" only with the sofa, "behind" only with the door · no question of the class homework.
 */
(function () {
  const L1 = (n) => "@l1/img/" + n, L3 = (n) => "@l3/img/" + n, L4 = (n) => "@l4/img/" + n;
  const room = (key, label) => ({ label, img: L1("obj-" + key), say: [" " + label] });
  const T = (label) => ({ label, img: L3("obj-" + label), say: [" " + label] });
  const X = (label, say) => ({ label, say, adj: true, phrase: true });
  const G = (label) => ({ label, phrase: true });
  const W = {
    kitchen: room("kitchen", "kitchen"), bathroom: room("bathroom", "bathroom"), bedroom: room("bedroom", "bedroom"), living: room("living", "living room"), dining: room("dining", "dining room"), garden: room("garden", "garden"), house: room("house", "house"),
    door: T("door"), window: T("window"), wall: T("wall"), floor: T("floor"), picture: T("picture"), rug: T("rug"), bed: T("bed"), sofa: T("sofa"), lamp: T("lamp"), bookcase: T("bookcase"), cupboard: T("cupboard"), box: T("box")
  };
  const ALL = Object.keys(W);
  const inRoom = (label, ...rooms) => X("in the " + label, rooms.flatMap((r) => ["the", "her", "his", "their"].map((d) => ` in ${d} ${r} `)));
  Object.assign(W, {
    "in-living": inRoom("living room", "living room", "livingroom"), "in-bedroom": inRoom("bedroom", "bedroom", "bed room"), "in-dining": inRoom("dining room", "dining room", "diningroom", "dinning room"),
    "next-bookcase": X("next to the bookcase", [" next to the bookcase ", " next to the book case ", " between the tv and the bookcase ", " between the t v and the bookcase "]),   /* the box stands between them: both are right */
    "on-bed": X("on the bed", [" on the bed ", " on the bad "]), "behind-door": X("behind the door", [" behind the door "]),
    "w-mum": X("Mum", [" mum ", " mum's ", " mom ", " mom's ", " mums "]), "w-dan": X("Dan", [" dan ", " dan's ", " den ", " dans "]),
    "w-both": X("Eva and Dan", ["eva", "ava", "ever", "eve"].flatMap((e) => ["dan", "den"].map((d) => ` ${e} and ${d} `))),
    "w-box": X("box", [" box ", " box's "]), "w-rug": X("rug", [" rug ", " rug's ", " rag "]), "w-cat": X("cat", [" cat ", " cat's "]),
    in: G("in"), on: G("on"), under: G("under"), next: G("next"), front: G("front"), between: G("between"), behind: G("behind"), and: G("and"), or: G("or"), to: G("to"), is: G("is"), are: G("are"), am: G("am")
  });
  /* Zoom in!: the room, then the thing in it. A name starts the sentence here: "Mum is in the living room." */
  const zoom = (s, who, name, where, img) => ({ s, img, q: s === "pl" || /^[A-Z]/.test(name) ? `Look at ${name}!` : `Look at the ${name}!`, foods: ["w-" + who, where],
    model: `${/^[A-Z]/.test(name) ? name : "The " + name} ${s === "pl" ? "are" : "is"} ${W[where].label}.`, beLine: `Full sentence, please! ${/^[A-Z]/.test(name) ? name : "The " + name} ${s === "pl" ? "are" : "is"}…` });
  const SHORT = { he: "He's", she: "She's", it: "It's", they: "They're" };
  const road = (s, img, q, where) => ({ s, img, q, foods: [where], model: `${SHORT[s]} ${W[where].label}.`, beLine: `Start with: ${SHORT[s]}…!` });
  const yn = (s, img, q, short) => ({ s, img, q, short });
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const sign = (w, wrong) => ({ prompt: { img: W[w].img, text: W[wrong || w].label, say: { word: w } }, opts: [TICK, CROSS], answer: wrong ? 1 : 0, fixedOrder: true, fix: wrong ? W[w].label : null, tray: W[w].img });
  const match = (q, a, ok, fix) => ({ prompt: { say: [q, { text: a, who: "kim" }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix });
  const LOOK = "Look at the picture. Where is it?";
  const HOUSE = L1("scene-house");

  window.LESSON = {
    id: "L5",
    unit: "Unit L · My home",
    title: "New Home Party",
    subtitle: "Lesson 5 · Integrated revision",
    skills: ["L", "S", "R", "W"],
    img: "assets/l5/img/",
    aud: "assets/l5/audio/",
    finishLine: "Hooray! What a great party!",
    plan: [
      { id: "vocab",   label: "Vocabulary", img: L1("obj-house"), awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "lr-both",       awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: L4("cat-behind-door"), awning: "#4aa3a2" }
    ],
    mapDeco: [{ img: L3("obj-sofa"), x: 70, y: 6, r: 6 }, { img: L1("obj-kitchen"), x: 6, y: 46, r: -6 }, { img: L3("obj-lamp"), x: 82, y: 80, r: 4 }],
    words: W,
    confusable: { bedroom: "bathroom", bathroom: "bedroom", living: "dining", dining: "living", kitchen: "dining", garden: "house", house: "garden",
      bookcase: "cupboard", cupboard: "bookcase", picture: "window", window: "picture", rug: "floor", floor: "rug", bed: "sofa", sofa: "bed", door: "window", wall: "floor", lamp: "box", box: "cupboard" },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Welcome to the party!",
            cues: [
              { scene: L1("house-out"), line: { text: "Welcome to the new home party! Come in!", who: "kim" } },
              { scene: L1("house-out"), strip: "house · garden", line: { text: "A house and a garden." } },
              { scene: L1("house-up"), strip: "bedroom · bathroom", line: { text: "A bedroom and a bathroom." } },
              { scene: L1("house-down"), strip: "kitchen · dining room<br>living room", line: { text: "A kitchen, a dining room and a living room." } },
              { scene: L3("home-living"), strip: "sofa · lamp · rug<br>bookcase · picture", line: { text: "A sofa, a lamp and a rug. A bookcase and a picture." } },
              { scene: L3("home-bedroom"), strip: "bed · door · window<br>wall · floor", line: { text: "A bed, a door and a window. The wall and the floor." } },
              { scene: L3("home-kitchen"), strip: "cupboard · box", line: { text: "A cupboard and a box. Now you try!" } }
            ] },

          /* P1 · Reading — the look-alike word is the wrong one */
          { type: "choose", id: "v-p1", skill: "R", title: "Tick or cross", layout: "mark",
            intro: "Look at the picture. Read the word. Is it right? Tap tick. Is it wrong? Tap cross!",
            items: [sign("kitchen"), sign("bedroom", "bathroom"), sign("lamp"), sign("cupboard", "bookcase"), sign("garden"), sign("picture", "window"), sign("rug"), sign("dining", "living")] },

          /* P2 · Listening — both word sets mixed */
          { type: "bubbles", id: "v-p2", skill: "L", title: "Pop the house", instruction: "Listen. Pop the right one!",
            intro: "Let's play! Listen to the word. Then pop the right one!", pool: ALL,
            targets: ["bathroom", "dining", "house", "window", "cupboard", "floor", "door", "bed"], options: 3 },

          /* P3 · Writing — letters mixed up */
          { type: "spell", id: "v-p3", skill: "W", title: "House words",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: ["kitchen", "garden", "house", "window", "door", "sofa", "lamp", "picture"].map((word) => ({ word, gaps: "all" })) },
          { type: "recap", id: "v-recap", title: "Your home words", heading: "All your home words", words: ALL, landCols: 7,
            scores: [["v-p1", "📖 Tick or cross"], ["v-p2", "👂 Pop the house"], ["v-p3", "🔤 House words"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Look, then zoom in",
            cues: [
              { scene: HOUSE, line: { text: "First, look at the rooms. Who is there?", who: "kim" } },
              { scene: L1("dad-garden"), strip: "Dad <b>is in the</b> garden.", line: { text: "Dad is in the garden." } },
              { scene: L1("both-kitchen"), strip: "Eva and Dan <b>are in the</b> kitchen.", line: { text: "Two people? Are! Eva and Dan are in the kitchen." } },
              { scene: "lr-party", line: { text: "Now zoom in! Where are the things?", who: "kim" } },
              { scene: L4("cat-front-sofa"), strip: "The cat is <b>in front of</b> the sofa.", line: { text: "The cat is in front of the sofa." } },
              { scene: L4("lamp-btw-sofa-tv"), strip: "The lamp is <b>between</b> the sofa <b class='m'>and</b> the TV.", line: { text: "The lamp is between the sofa and the TV." } },
              { scene: HOUSE, strip: "<b>in the</b> + room<br><b>in · on · under · next to</b><br><b>behind · in front of · between</b>", line: { text: "Rooms first, then things. Now you try!" } }
            ] },

          /* P1 · Speaking — in pairs: who is in the room → where is the thing */
          { type: "answer", id: "g-p1", skill: "S", title: "Zoom in!", keepOrder: true,
            intro: "Look at the room, then zoom in! Say the full sentence, like this: Dad is in the garden!",
            doneLine: "Well done! You found them all!",
            moreLine: "Look again! Who or what is it? And where?", foodLine: "Look at the picture again. Try again!",
            items: [
              zoom("sg", "mum", "Mum", "in-living", "lr-mum"), zoom("sg", "box", "box", "next-bookcase", "box-next-bookcase2"),
              zoom("sg", "dan", "Dan", "in-bedroom", L1("dan-bedroom")), zoom("sg", "rug", "rug", "on-bed", "rug-on-bed2"),
              zoom("pl", "both", "Eva and Dan", "in-living", "lr-both"), zoom("sg", "cat", "cat", "behind-door", L4("cat-behind-door"))
            ] },

          /* P2 · Reading */
          { type: "gaptext", id: "g-p2", skill: "R", title: "Party letter", heading: "Party letter", wordsOnly: true, showPic: true,
            intro: "Look at the picture. Read the letter. Tap the word that fits the gap!",
            pages: [
              { img: "party-1", text: "Dan is {in|on,under} the bedroom. The lamp is {on|in,under} the bed.", line: "Dan is in the bedroom. The lamp is on the bed." },
              { img: "party-2", text: "Eva and Dan {are|is,am} in the living room. The cat is in {front|next,behind} of the sofa.", line: "Eva and Dan are in the living room. The cat is in front of the sofa." },
              { img: "party-3", text: "Mum {is|are,am} in the living room. The box is between the TV {and|or,to} the bookcase.", line: "Mum is in the living room. The box is between the TV and the bookcase." }
            ] },

          /* P3 · Writing */
          { type: "build", id: "g-p3", skill: "W", title: "Write the letter",
            intro: "Look at the picture. Read the words. Build the sentence!",
            items: [
              { img: L1("dad-bathroom"), tiles: ["Dad", "is", "in the", "bathroom."], decoys: ["are", "on the"], whyWrong: { are: "One person… is!", "on the": "Rooms… in the!" } },
              { img: L1("both-garden"), tiles: ["Eva and Dan", "are", "in the", "garden."], decoys: ["is", "on the"], whyWrong: { is: "Two people… are!", "on the": "Rooms… in the!" } },
              { img: L3("picture-on-wall"), tiles: ["The picture", "is", "on", "the wall."], decoys: ["in", "are"], whyWrong: { in: "We say: on the wall!", are: "One picture… is!" } },
              { img: L4("lamp-next-bookcase"), tiles: ["The lamp", "is", "next to", "the bookcase."], decoys: ["next", "on"], whyWrong: { next: "Next… to. Two words!", on: LOOK } },
              { img: L3("cat-under-table"), tiles: ["The cat", "is", "under", "the table."], decoys: ["on", "are"], whyWrong: { on: LOOK, are: "One cat… is!" } },
              { img: "box-btw-lamp-sofa", tiles: ["The box is", "between", "the lamp", "and", "the sofa."], decoys: ["or", "under"], whyWrong: { or: "Between… and!", under: LOOK } }
            ] },
          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "🔍 Zoom in!"], ["g-p2", "📖 Party letter"], ["g-p3", "✏️ Write the letter"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Where, Is or Are?",
            cues: [
              { scene: L1("mum-garden"), strip: "<span class='q'><b>Where's</b> Mum?</span><br><b>She's</b> in the garden.", line: { text: "Where's Mum? She's in the garden." } },
              { scene: L1("mum-garden"), strip: "<span class='q'><b>Is</b> Mum in the garden?</span><br>Yes, she <b>is</b>.", line: { text: "Is Mum in the garden? Yes, she is." } },
              { scene: L1("both-kitchen"), strip: "<span class='q'><b>Are</b> Eva and Dan in the bathroom?</span><br>No, they <b>aren't</b>.", line: { text: "Are Eva and Dan in the bathroom? No, they aren't." } },
              { scene: HOUSE, strip: "<b>Where</b> …? → <b>She's</b> in the …<br><b>Is / Are</b> …? → <b>Yes, she is.</b> / <b>No, they aren't.</b>", line: { text: "Listen to the first word: where, is or are!" } }
            ] },

          /* P1 · Listening — the question and the answer must go together */
          { type: "choose", id: "f-p1", skill: "L", title: "Right or silly?", layout: "mark",
            intro: "Listen to the question and the answer. Is it right? Tap tick. Is it silly? Tap cross!",
            items: [
              match("Where's Mum?", "She's in the kitchen.", true),
              match("Where's the lamp?", "Yes, it is.", false, "It's on the table."),
              match("Is Dad in the garden?", "Yes, he is.", true),
              match("Are Eva and Dan in the bedroom?", "No, she isn't.", false, "No, they aren't."),
              match("Where are Eva and Dan?", "They're in the living room.", true),
              match("Is the cat under the bed?", "It's a cat.", false, "Yes, it is."),
              match("Where's the box?", "It's behind the door.", true),
              match("Is Eva in the bathroom?", "Yes, he is.", false, "Yes, she is.")
            ] },

          /* P2 · Speaking — three kinds of question. sFull: he / she must be right in the short answers */
          { type: "answer", id: "f-p2", skill: "S", title: "Walk to the party", board: true, sNot: true, sFull: true, home: "🎉",
            intro: "Listen to the first word: where, is or are! Look at the picture and answer. Let's go to the party!",
            doneLine: "Well done! You can ask and answer!", whoLine: "Who is it? He, she, it or they? Look again!", foodLine: "Look at the picture again. Try again!",
            items: [
              road("she", L1("mum-dining"), "Where's Mum?", "in-dining"), road("it", L4("cat-behind-door"), "Where's the cat?", "behind-door"), road("they", L1("both-bedroom"), "Where are Eva and Dan?", "in-bedroom"),
              yn("he", L1("dad-living"), "Is Dad in the living room?", "Yes, he is."), yn("it", L3("lamp-on-cupboard"), "Is the lamp on the bed?", "No, it isn't."), yn("she", L1("eva-dining"), "Is Eva in the bathroom?", "No, she isn't."),
              yn("they", L1("both-living"), "Are Eva and Dan in the living room?", "Yes, they are."), yn("they", L1("parents-dining"), "Are Mum and Dad in the kitchen?", "No, they aren't.")
            ] },
          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Right or silly?"], ["f-p2", "🎉 Walk to the party"]] }
        ]
      }
    ]
  };
})();
