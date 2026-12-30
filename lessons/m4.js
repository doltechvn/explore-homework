/* EXPLORE Homework — Lesson pack
 * Unit M · Lesson 4 — Who Plays What? (Reading & Writing) · map: explore-unit-m/MAP-UNIT-M.md (Huy approved 30/12/2026)
 * Skills R, W only: the word / sentence is read aloud only after the answer.
 * Pictures: M3's (@m3) + assets/m4/img, put together from the class pictures (explore-unit-m/scripts/m4_images.py). No generated pictures.
 * Rules: he / she plays · doesn't play (no s) · Does he / she play …? Yes, he does. / No, he doesn't. He plays … (always say the real sport) ·
 *   "play tennis", never "play the tennis" · wrong answers are the class errors ("He doesn't plays", "He don't play", "Yes, he is.") or he / she ·
 *   the questions of the class homework (Dad baseball? Kim hockey? Hugo badminton?) are not asked again.
 */
(function () {
  const M3 = (n) => "@m3/img/" + n;
  /* spell = the tricky letters, as in class */
  const W = {
    football:    { label: "football",     spell: "f[oo]tba[ll]",  img: M3("play-football") },
    basketball:  { label: "basketball",   spell: "bas[ke]tball",  img: M3("play-basketball") },
    baseball:    { label: "baseball",     spell: "ba[se]ball",    img: M3("play-baseball") },
    tennis:      { label: "tennis",       spell: "te[nn]is",      img: M3("play-tennis") },
    tabletennis: { label: "table tennis", spell: "ta[bl]e tennis", img: M3("play-tabletennis") },
    badminton:   { label: "badminton",    spell: "bad[mi]nton",   img: M3("play-badminton") },
    hockey:      { label: "hockey",       spell: "ho[ck]ey",      img: M3("play-hockey") }
  };
  const SPORTS = Object.keys(W);
  /* words for the gaps only (never a picture, never spoken alone) */
  Object.entries({ plays: "plays", play: "play", doesnt: "doesn't", dont: "don't", isnt: "isn't" }).forEach(([k, label]) => { W[k] = { label, phrase: true }; });
  const NEAR = { football: ["basketball", "baseball"], basketball: ["baseball", "football"], baseball: ["basketball", "football"], tennis: ["table tennis", "badminton"], tabletennis: ["tennis", "badminton"], badminton: ["table tennis", "tennis"], hockey: ["badminton", "football"] };
  const locker = (w) => ({ prompt: { img: "locker-" + w, say: { word: w } }, opts: [W[w].label, ...NEAR[w]].map((text) => ({ text })), answer: 0, tray: "locker-" + w });
  const bag = (kid, q, a, b, c) => ({ prompt: { img: "bag-" + kid, text: q, say: [q, a] }, opts: [{ text: a }, { text: b }, { text: c }], answer: 0 });
  const read = (w, strip, text) => ({ scene: "lockers", dim: true, actors: [{ img: W[w].img, x: 36, y: 12, w: 28 }], strip, line: { text } });
  const chart = (img, strip, text) => ({ scene: "lockers", dim: true, actors: [{ img, x: 30, y: 12, w: 40 }], strip, line: { text } });
  const HE = "Is it a he or a she? He…", SHE = "Is it a he or a she? She…";
  const S = "He or she? Plays, with S!", NO_S = "Doesn't play! No S after doesn't!", DONT = "He or she? Doesn't, not don't!";
  const yes = (img, He, sport) => ({ img, tiles: [He, "plays", sport + "."], decoys: ["play", He === "He" ? "She" : "He"], whyWrong: { play: S, She: HE, He: SHE } });
  const no = (img, He, sport) => ({ img, tiles: [He, "doesn't", "play", sport + "."], decoys: ["plays", "don't"], whyWrong: { plays: NO_S, "don't": DONT } });

  window.LESSON = {
    id: "M4",
    unit: "Unit M · My Day",
    title: "Who Plays What?",
    subtitle: "Lesson 4 · Sports (Reading & Writing)",
    skills: ["R", "W"],
    img: "assets/m4/img/",
    aud: "assets/m4/audio/",
    finishLine: "Hooray! You can read and write about sports!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "locker-football",        awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: "hugo-hockey-afternoon",  awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: M3("mum-tennis-morning"),              awning: "#4aa3a2" }
    ],
    focus: { lockers: { x: 3, y: 2, w: 94, h: 96 } },
    mapDeco: [
      { img: M3("cut-hugo-football"), x: 74, y: 5, r: 4 },
      { img: M3("cut-mum-tennis"), x: 6, y: 46, r: -4 },
      { img: M3("cut-kim-badminton"), x: 80, y: 80, r: 4 }
    ],

    words: W,
    /* map rule 8 */
    confusable: { tennis: "tabletennis", tabletennis: "tennis", basketball: "baseball", baseball: "basketball", badminton: "tennis", football: "hockey", hockey: "football" },

    /* The team's changing room: seven open lockers */
    street: {
      scene: "lockers",
      name: "The lockers",
      carts: SPORTS.map((w, i) => ({ id: w, name: "Locker " + (i + 1), scene: M3("zone-" + w), foods: [w], hot: { x: 5.3 + (i % 4) * 23.2, y: 4 + Math.floor(i / 4) * 44.3, w: 17.6, h: 43 } }))
    },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "Read the sports", skipLabel: "Go to the lockers ▶",
            cues: [
              { scene: "lockers", line: { text: "Look! These are the lockers. Let's read the sports!", who: "kim" } },
              read("football", "foot + <b>ball</b> → foot<b>ball</b>", "Foot, ball. Football! One word!"),
              read("basketball", "basket + <b>ball</b> → basket<b>ball</b>", "Basket, ball. Basketball! One word!"),
              read("baseball", "base + <b>ball</b> → base<b>ball</b>", "Base, ball. Baseball! One word!"),
              read("tennis", "te<b>nn</b>is", "Tennis. Two Ns!"),
              read("tabletennis", "<b>table</b> te<b>nn</b>is", "Table tennis. Two words!"),
              read("badminton", "bad·<b>min</b>·ton", "Bad, min, ton. Badminton!"),
              read("hockey", "ho<b>ck</b>ey", "Hockey. C and K."),
              { scene: "lockers", line: { text: "Now it's your turn. Open a locker and read!" } }
            ] },

          { type: "explore", id: "v-explore", title: "Read the sports words", instruction: "Tap a locker. Read the word, then tap and listen.", readyWhen: "always" },

          /* P1 · Reading — two words that look or mean nearly the same */
          { type: "choose", id: "v-p1", skill: "R", title: "Open the lockers",
            intro: "What's in the locker? Read the words. Tap the right sport!",
            items: SPORTS.map(locker) },

          /* P2 · Writing — the tricky letters */
          { type: "spell", id: "v-p2", skill: "W", title: "Team list",
            intro: "Look at the picture. Tap the missing letters!",
            items: [
              { word: "football", gaps: [1, 2], decoys: "u" },     /* f__tball */
              { word: "tennis", gaps: [2, 3], decoys: "m" },       /* te__is */
              { word: "hockey", gaps: [2, 3], decoys: "g" },       /* ho__ey */
              { word: "baseball", gaps: [2, 3], decoys: "i" },     /* ba__ball */
              { word: "tabletennis", gaps: [2, 3], decoys: "p" },  /* ta__e tennis */
              { word: "basketball", gaps: [3, 4], decoys: "i" },   /* bas__tball */
              { word: "badminton", gaps: [3, 4], decoys: "e" }     /* bad__nton */
            ] },

          { type: "recap", id: "v-recap", title: "Your sports words", heading: "Sports", words: SPORTS,
            scores: [["v-p1", "📖 Open the lockers"], ["v-p2", "✏️ Team list"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "He plays, he doesn't play", skipLabel: "Go to the cards ▶",
            cues: [
              { scene: M3("kim-badminton-afternoon"), strip: "I <b>play</b> badminton.", line: { text: "I play badminton.", who: "kim" } },
              { scene: "hugo-hockey-afternoon", strip: "He <b class='m'>plays</b> hockey.", line: { text: "And Hugo? He plays hockey." } },
              { scene: M3("kim-hockey-no-afternoon"), strip: "I <b>don't play</b> hockey.", line: { text: "Hockey? No! I don't play hockey.", who: "kim" } },
              chart("chart-hugo-badminton-no", "He <b class='m'>doesn't play</b> badminton.", "And Hugo? He doesn't play badminton."),
              chart(M3("chart-kim-tennis-no"), "She <b class='m'>doesn't play</b> tennis.", "And Kim? She doesn't play tennis."),
              chart("chart-hugo-badminton-no", "<s>He doesn't plays.</s><br>He <b class='m'>doesn't play</b>.", "Be careful! He doesn't play. No S after doesn't!"),
              { scene: "lockers", dim: true, strip: "✓ He / She <b class='m'>plays</b> …<br>✗ He / She <b class='m'>doesn't play</b> …", line: { text: "He plays. He doesn't play. Now tap and read!" } }
            ] },

          /* the sentence with I first, then he / she */
          { type: "chunks", id: "g-explore", title: "Tap and read", instruction: "Tap a card and listen.",
            cards: [
              { chunk: "plays",        img: "hugo-hockey-afternoon",       full: "I play hockey.",          short: "He plays hockey.",            rest: "" },
              { chunk: "doesn't play", img: "chart-hugo-badminton-no",     full: "I don't play badminton.", short: "He doesn't play badminton.",  rest: "" },
              { chunk: "plays",        img: M3("mum-tennis-morning"),      full: "I play tennis.",          short: "She plays tennis.",           rest: "" },
              { chunk: "doesn't play", img: "chart-mum-football-no",       full: "I don't play football.",  short: "She doesn't play football.",  rest: "" }
            ] },

          /* P1 · Reading — ✓ and ✗ on each card: the verb form and the meaning */
          { type: "gaptext", id: "g-p1", skill: "R", title: "Team cards", heading: "Team card", wordsOnly: true, showPic: true,
            intro: "Look at the team card. Tick or cross? Tap the word that fits the gap!",
            pages: [
              { img: "team-hugo", text: "This is Hugo. He {plays|play,doesnt} basketball. He {doesnt|dont,isnt} play tennis.", line: "This is Hugo. He plays basketball. He doesn't play tennis." },
              { img: "team-kim", text: "This is Kim. She plays {tabletennis|tennis,baseball}. She doesn't {play|plays,isnt} baseball.", line: "This is Kim. She plays table tennis. She doesn't play baseball." },
              { img: "team-dad", text: "This is Dad. He {plays|play,doesnt} football. He doesn't play {tabletennis|tennis,football}.", line: "This is Dad. He plays football. He doesn't play table tennis." }
            ] },

          /* P2 · Writing — decoys: plays after doesn't, don't, he / she */
          { type: "build", id: "g-p2", skill: "W", title: "Coach's board",
            intro: "Look at the picture. Tick or cross? Build the sentence!",
            items: [
              yes("chart-hugo-hockey-yes", "He", "hockey"),
              no(M3("chart-kim-tennis-no"), "She", "tennis"),
              yes(M3("chart-kim-badminton-yes"), "She", "badminton"),
              no("chart-hugo-baseball-no", "He", "baseball"),
              yes(M3("chart-dad-baseball-yes"), "He", "baseball"),
              no("chart-mum-football-no", "She", "football")
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "📖 Team cards"], ["g-p2", "✏️ Coach's board"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "qa", id: "f-explore", title: "Questions and answers", instruction: "Tap a card. Read the question and the answer.",
            cards: [
              { img: "hugo-hockey-afternoon",         q: "Does Hugo play hockey?",      a: "Yes, he does.",                         chunk: "he does" },
              { img: M3("kim-badminton-afternoon"),   q: "Does Kim play tennis?",       a: "No, she doesn't. She plays badminton.", chunk: "she doesn't" },
              { img: M3("mum-tennis-morning"),        q: "Does Mum play tennis?",       a: "Yes, she does.",                        chunk: "she does" },
              { img: M3("dad-baseball-morning"),      q: "Does Dad play table tennis?", a: "No, he doesn't. He plays baseball.",    chunk: "he doesn't" }
            ] },

          /* P1 · Reading — M3's friends. Right · is / don't · he / she */
          { type: "choose", id: "f-p1", skill: "R", title: "What's in the bag?", layout: "stack",
            intro: "Look in the bag. Read the question. Tap the right answer!",
            items: [
              bag("lily", "Does Lily play tennis?", "Yes, she does.", "Yes, she is.", "Yes, he does."),
              bag("ben", "Does Ben play tennis?", "No, he doesn't. He plays table tennis.", "No, he don't. He plays table tennis.", "Yes, he does."),
              bag("mark", "Does Mark play football?", "Yes, he does.", "Yes, he is.", "Yes, she does."),
              bag("dan", "Does Dan play baseball?", "No, he doesn't. He plays basketball.", "No, he isn't. He plays basketball.", "Yes, he does."),
              bag("anna", "Does Anna play baseball?", "Yes, she does.", "Yes, she is.", "No, she doesn't."),
              bag("leo", "Does Leo play tennis?", "No, he doesn't. He plays badminton.", "No, he don't. He plays badminton.", "Yes, he does.")
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "📖 What's in the bag?"]] }
        ]
      }
    ]
  };
})();
