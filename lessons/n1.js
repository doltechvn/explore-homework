/* EXPLORE Homework — Lesson pack
 * Unit N · Lesson 1 — Things at the Beach (Listening & Speaking) · map: explore-unit-n/MAP-UNIT-N.md (Huy approved 31/12/2026)
 * Pictures: assets/n1/img, put together from the class pictures of N1 (explore-unit-n/scripts/n1_images.py). No generated pictures.
 *   Count pictures: rows of five, so 11–20 can be counted. Explore cards use the square item-* pictures: shown whole, no thing cut off.
 * Rules: 1 → There is a boat · 2+ → There are fifteen shells · fish / jellyfish never take -s · sea and sand never in There is / are here ·
 *   How many …? is answered with the full sentence · each wrong picture changes one thing (the number or the thing) · no "an".
 * Not used again from the paper homework: 15 shells, 12 boats, 20 kites, 13 fish, 18 balls, 13 kites, a boat, 17 fish, 20 balls.
 */
(function () {
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const NUM = { 1: "a", 11: "eleven", 12: "twelve", 13: "thirteen", 14: "fourteen", 15: "fifteen", 16: "sixteen", 17: "seventeen", 18: "eighteen", 19: "nineteen", 20: "twenty" };
  const many = (t) => (/fish$/.test(t) ? t : t + "s");
  const thing = (t, n) => `${NUM[n]} ${n === 1 ? t : many(t)}`;
  const there = (t, n) => `There ${n === 1 ? "is" : "are"} ${thing(t, n)}.`;
  const howMany = (t) => `How many ${many(t)} are there?`;

  /* ---------- speaking: there + is / are + number + thing (the C1 way). teens: true → the engine reads "15" as "fifteen".
   * Plural -s is not checked (speech recognition drops it), "fishes" is. ---------- */
  const NUM_RX = Object.assign({}, NUM, { 1: "(?:a|one|won)" });
  const THING_RX = { shell: "(?:shell|shall)s?", boat: "(?:boat|bolt)s?", fish: "fish(?!es)", jellyfish: "jelly ?fish(?!es)", ball: "(?:ball|bowl)s?", hat: "hats?", kite: "(?:kite|kid)s?" };
  const THERE = { one: "\\b(?:there|their)(?: is|'s)\\b ", more: "\\b(?:there|their|they)(?: are| ?'re)\\b " };
  const count = (t, n) => { const be = THERE[n === 1 ? "one" : "more"]; return { label: thing(t, n), img: `${t}-${n}`, be: true, phrase: true,
    sayRx: [be + NUM_RX[n] + " " + THING_RX[t] + "\\b"],
    nearRx: ["\\b" + NUM_RX[n] + " " + THING_RX[t] + "\\b", be + THING_RX[t] + "\\b"],
    reject: /fish$/.test(t) ? [" fishes", " jellyfishes"] : undefined }; };
  const tell = (t, n, q) => ({ s: n === 1 ? "sg" : "pl", img: `${t}-${n}`, foods: [`k-${t}-${n}`], q, model: there(t, n) });
  const P2 = [["shell", 12], ["fish", 19], ["kite", 1], ["boat", 14], ["jellyfish", 11], ["ball", 17]];
  const F2 = [["shell", 18], ["fish", 15], ["hat", 1], ["boat", 16], ["jellyfish", 20], ["kite", 14]];
  const HINTS = { beLine: "One thing: there is. More things: there are! Try again!", foodLine: "Look again! What is it? How many?" };

  /* Beach camera: right · another number · another thing */
  const pic = (t, n, n2, t2) => ({ say: there(t, n), opts: [`${t}-${n}`, `${t}-${n2}`, `${t2}-${n}`], answer: 0 });
  /* Silly Mark: Kim asks, Mark (the narrator's voice) answers. said = Mark's number */
  const mark = (t, n, said) => ({ prompt: { img: `${t}-${n}`, say: [{ text: howMany(t), who: "kim" }, there(t, said)] }, opts: [TICK, CROSS], answer: n === said ? 0 : 1, fixedOrder: true, fix: n === said ? null : there(t, n), tray: `${t}-${n}` });
  const numCard = (n) => ({ chunk: NUM[n], img: `item-num-${n}`, full: NUM[n], short: NUM[n], rest: "" });
  const ask = (t, n) => ({ img: `item-${t}-${n}`, q: howMany(t), a: there(t, n), chunk: `There ${n === 1 ? "is" : "are"} ${NUM[n]}` });

  const words = {
    sea:       { label: "sea",       img: "sea",       say: [" sea ", " see ", " c "] },
    sand:      { label: "sand",      img: "sand",      say: [" sand", " send "] },
    shell:     { label: "shell",     img: "shell",     say: [" shell", " shall "] },
    boat:      { label: "boat",      img: "boat",      say: [" boat", " bolt "] },
    fish:      { label: "fish",      img: "fish",      say: [" fish"], reject: [" jelly", " fishes"] },
    jellyfish: { label: "jellyfish", img: "jellyfish", say: [" jellyfish", " jelly fish"] }
  };
  P2.concat(F2).forEach(([t, n]) => { words[`k-${t}-${n}`] = count(t, n); });

  window.LESSON = {
    id: "N1",
    unit: "Unit N · At the beach",
    title: "Things at the Beach",
    subtitle: "Lesson 1 · How many shells?",
    skills: ["L", "S"],
    img: "assets/n1/img/",
    aud: "assets/n1/audio/",
    teens: true,
    finishLine: "Hooray! What a great day at the beach!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "see-shell",   awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "plan-jill", awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "plan-talk",   awning: "#4aa3a2" }
    ],
    focus: {
      "scene-all": { x: 2, y: 20, w: 96, h: 78 }, "run": { x: 0, y: 20, w: 62, h: 80 }, "see-sand": { x: 28, y: 12, w: 46, h: 82 }, "see-sea": { x: 30, y: 25, w: 68, h: 60 },
      "see-shell": { x: 25, y: 2, w: 60, h: 95 }, "see-boat": { x: 5, y: 15, w: 50, h: 60 }, "see-fish": { x: 28, y: 22, w: 50, h: 72 }, "see-jellyfish": { x: 26, y: 3, w: 60, h: 95 },
      "jill-shells": { x: 5, y: 20, w: 85, h: 78 }, "mark-jill": { x: 10, y: 12, w: 50, h: 85 }, "nums": { x: 1, y: 8, w: 98, h: 84 }
    },
    mapDeco: [
      { img: "cut-kite", x: 76, y: 5, r: 6 },
      { img: "cut-shell", x: 6, y: 46, r: -8 },
      { img: "cut-boat", x: 80, y: 80, r: 4 }
    ],

    words,
    /* map rule 10 */
    confusable: { sea: "sand", sand: "sea", fish: "jellyfish", jellyfish: "fish", shell: "sand", boat: "fish" },

    /* Mental model: one beach — on the sand · on the sea · in the water */
    street: {
      scene: "scene-all",
      name: "The beach",
      carts: [
        { id: "sand",  name: "On the sand",   scene: "at-sand",  foods: ["sand", "shell"],      hot: { x: 3, y: 68, w: 30, h: 30 } },
        { id: "sea",   name: "On the sea",    scene: "at-sea",   foods: ["sea", "boat"],        hot: { x: 10, y: 24, w: 32, h: 41 } },
        { id: "water", name: "Under the sea", scene: "at-water", foods: ["fish", "jellyfish"],  hot: { x: 54, y: 36, w: 41, h: 38 } }
      ]
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "To the beach!", skipLabel: "Go to the beach ▶",
            cues: [
              { scene: "run", line: { text: "Good morning! Look! Mark and Jill are at the beach!", who: "kim" } },
              { scene: "see-sand", strip: "<b>sand</b>", line: { text: "Ooh, it's warm! It's sand!" } },
              { scene: "see-sea", strip: "<b>sea</b>", line: { text: "Look at the big blue water! It's the sea!" } },
              { scene: "see-shell", strip: "<b>shell</b>", line: { text: "What's this? It's a shell!" } },
              { scene: "see-boat", strip: "<b>boat</b>", line: { text: "Look over there! It's a boat!" } },
              { scene: "see-fish", strip: "<b>fish</b>", line: { text: "Splash! It's a fish!" } },
              { scene: "see-jellyfish", strip: "<b>jellyfish</b>", line: { text: "Oh no! Be careful, Jill! It's a jellyfish!" } },
              { scene: "scene-all", line: { text: "Now it's your turn. Tap a place in the picture!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Look around the beach", instruction: "Tap a place. Then tap the cards and listen.", readyWhen: "always" },

          /* P1 · Listening — sea / sand and fish / jellyfish come side by side; the two hard pairs come twice */
          { type: "bubbles", id: "v-p1", skill: "L", title: "Pop the bubbles", instruction: "Listen. Pop the right one!",
            intro: "Let's play! Listen. Then pop the right picture!",
            targets: ["shell", "sand", "jellyfish", "boat", "sea", "fish", "sand", "jellyfish"], options: 3,
            pool: ["sea", "sand", "shell", "boat", "fish", "jellyfish"] },

          /* P2 · Speaking — one word */
          { type: "say", id: "v-p2", skill: "S", title: "What's this?", instruction: "Look at the picture. Say it!",
            intro: "Now it's your turn to talk! Look at the picture. What is it? Say the word!",
            ask: "What's this? Say it!", doneLine: "Well done! You know the beach words!",
            items: ["shell", "sea", "jellyfish", "sand", "boat", "fish"] },

          { type: "recap", id: "v-recap", title: "Your beach words", heading: "Beach words", words: ["sea", "sand", "shell", "boat", "fish", "jellyfish"] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "Jill counts", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "jill-shells", line: { text: "Jill has lots of shells. Let's count with Jill!" } },
              { scene: "nums", line: { text: "Eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty!" } },
              { scene: "ball-1", strip: "There <b>is a</b> ball.", line: { text: "There is a ball." } },
              { scene: "shell-16", strip: "There <b>are</b> 16 shell<b>s</b>.", line: { text: "There are sixteen shells." } },
              { scene: "fish-12", strip: "There <b>are</b> 12 <b>fish</b>.", line: { text: "There are twelve fish. Not fishes!" } },
              { scene: "jellyfish-14", strip: "There <b>are</b> 14 <b>jellyfish</b>.", line: { text: "There are fourteen jellyfish." } },
              { scene: "beach", strip: "one → There <b>is a</b> …<br>11, 12, 13 … → There <b>are</b> …", line: { text: "One thing: there is. More things: there are! Now tap and listen!" } }
            ] },

          { type: "chunks", id: "g-explore", title: "Tap and listen", instruction: "Tap a card and listen.",
            cards: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(numCard).concat([["ball", 1], ["boat", 13], ["fish", 11], ["jellyfish", 12]].map(([t, n]) =>
              ({ chunk: `There ${n === 1 ? "is" : "are"} ${NUM[n]}`, img: `item-${t}-${n}`, full: there(t, n), short: there(t, n), rest: "" }))) },

          /* P1 · Listening — right · another number · another thing */
          { type: "pick", id: "g-p1", skill: "L", title: "Beach camera",
            intro: "Let's take photos! Listen. What is it? How many? Tap the right photo!",
            items: [pic("shell", 20, 12, "ball"), pic("jellyfish", 13, 15, "fish"), pic("boat", 15, 13, "kite"), pic("ball", 1, 11, "hat"), pic("kite", 19, 16, "ball"), pic("fish", 18, 12, "jellyfish")] },

          /* P2 · Speaking — the full sentence */
          Object.assign({ type: "answer", id: "g-p2", skill: "S", title: "Count the beach",
            intro: "Look at the picture and count! Start with there is or there are!",
            doneLine: "Well done! You can count the beach!",
            items: P2.map(([t, n]) => tell(t, n, "What's in the picture?")) }, HINTS),

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "👂 Beach camera"], ["g-p2", "🗣️ Count the beach"]] }
        ]
      },

      /* ======================= FUNCTIONAL LANGUAGE (Let's Talk) ======================= */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Mark can't see!", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: "mark-jill", line: { text: "The sun is very big! Mark can't see. He asks Jill." } },
              { scene: "boat-11", strip: "<span class='q'><b>How many</b> boat<b>s</b> are there?</span>", line: { text: "How many boats are there?" } },
              { scene: "boat-11", strip: "<span class='q'><b>How many</b> boats are there?</span><br>There <b>are</b> 11 boats.", line: { text: "There are eleven boats.", who: "kim" } },
              { scene: "fish-12", strip: "<span class='q'><b>How many</b> fish are there?</span>", line: { text: "How many fish are there?" } },
              { scene: "fish-12", strip: "<span class='q'><b>How many</b> fish are there?</span><br>There <b>are</b> 12 fish.", line: { text: "There are twelve fish.", who: "kim" } },
              { scene: "ball-1", strip: "<span class='q'><b>How many</b> balls are there?</span>", line: { text: "How many balls are there?" } },
              { scene: "ball-1", strip: "<span class='q'><b>How many</b> balls are there?</span><br>There <b>is a</b> ball.", line: { text: "There is a ball.", who: "kim" } },
              { scene: "mark-jill", strip: "<span class='q'><b>How many</b> … are there?</span><br>There <b>is</b> … / There <b>are</b> …", line: { text: "How many? There is, or there are! Now tap and listen!" } }
            ] },

          { type: "qa", id: "f-explore", title: "Ask and answer", instruction: "Tap a card. Listen to the question and the answer.",
            cards: [ask("shell", 19), ask("kite", 17), ask("jellyfish", 14), ask("hat", 1)] },

          /* P1 · Listening — by ear, no text to read. A wrong answer changes the number only */
          { type: "choose", id: "f-p1", skill: "L", title: "Silly Mark", layout: "mark",
            intro: "Mark is counting in the sun! Look at the picture and count. Listen to Mark. Is he right? Tap tick. Is he silly? Tap cross!",
            items: [mark("hat", 12, 20), mark("boat", 11, 11), mark("shell", 14, 13), mark("ball", 16, 16), mark("kite", 1, 1), mark("fish", 16, 11)] },

          /* P2 · Speaking — open the beach hut, answer How many …? */
          Object.assign({ type: "answer", id: "f-p2", skill: "S", title: "Beach huts", style: "garage",
            intro: "Tap the door and look! Then listen to my question. Count and answer: there is, or there are!",
            doneLine: "Well done! You can ask and answer!", doorLine: "Tap the door!",
            items: F2.map(([t, n]) => tell(t, n, howMany(t))) }, HINTS),

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Silly Mark"], ["f-p2", "🛖 Beach huts"]] }
        ]
      }
    ]
  };
})();
