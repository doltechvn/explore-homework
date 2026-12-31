/* EXPLORE Homework — Lesson pack
 * Unit M · Lesson 5 — Kim and Hugo's Monday (revision: Listening, Speaking, Reading & Writing) · map: explore-unit-m/MAP-UNIT-M.md (Huy approved 30/12/2026)
 * Pictures: @m1–@m4 + assets/m5/img, put together by code from the class pictures (explore-unit-m/scripts/m5_images.py). No generated pictures.
 * Rules: three verb houses HAVE / GO / PLAY as in class (GET has one phrase: the model) · he / she gets, has, goes, plays, doesn't play ·
 *   4 kinds of question: What do you …? What does he …? Do you …? Does he …? · after "No, she doesn't." say the real sport ·
 *   a question about the child: yes and no are both right · no question of the class homework
 *   (Kim tennis? Hugo in the evening? you football? you in the morning? Kim at night?).
 */
(function () {
  const M1 = (n) => "@m1/img/" + n, M2 = (n) => "@m2/img/" + n, M3 = (n) => "@m3/img/" + n, M4 = (n) => "@m4/img/" + n;
  const day = (id, spell) => ({ label: id.replace(/-/g, " "), spell, img: M1(id) });
  const sport = (name, spell) => ({ label: "play " + name, spell, img: M3("play-" + name.replace(" ", "")) });
  const W = {
    "get-up": day("get-up", "get up"), "have-breakfast": day("have-breakfast", "have br[ea]kfast"), "go-to-school": day("go-to-school", "go to s[ch]ool"), "have-lunch": day("have-lunch", "have lun[ch]"),
    "go-home": day("go-home", "go home"), "have-dinner": day("have-dinner", "have di[nn]er"), "have-a-bath": day("have-a-bath", "have a ba[th]"), "go-to-bed": day("go-to-bed", "go to bed"),
    football: sport("football", "play f[oo]tba[ll]"), basketball: sport("basketball", "play bas[ke]tball"), baseball: sport("baseball", "play ba[se]ball"), tennis: sport("tennis", "play te[nn]is"),
    tabletennis: sport("table tennis", "play ta[bl]e tennis"), badminton: sport("badminton", "play bad[mi]nton"), hockey: sport("hockey", "play ho[ck]ey")
  };
  const ALL = Object.keys(W);
  /* Three verb houses: the card shows the phrase without its verb; the voice says the whole phrase (recorded in M1 / M3) */
  const rest = (group, w, label, u) => { W["r-" + w] = { label: "… " + label, img: W[w].img, group, phrase: true, audio: "@common/vo-m/" + u }; return "r-" + w; };
  const HOUSE = [
    rest("have", "have-breakfast", "breakfast", "u003"), rest("have", "have-lunch", "lunch", "u005"), rest("have", "have-dinner", "dinner", "u007"), rest("have", "have-a-bath", "a bath", "u008"),
    rest("go", "go-to-school", "to school", "u004"), rest("go", "go-home", "home", "u006"), rest("go", "go-to-bed", "to bed", "u009"),
    rest("play", "football", "football", "u140"), rest("play", "tennis", "tennis", "u143"), rest("play", "tabletennis", "table tennis", "u144"), rest("play", "badminton", "badminton", "u145"), rest("play", "hockey", "hockey", "u146")
  ];
  ["have", "go", "play"].forEach((v) => { W["t-" + v] = { label: v, img: "house-" + v, phrase: true }; });
  /* words for the gaps only */
  Object.entries({ get: "get", gets: "gets", has: "has", goes: "goes", plays: "plays", "v-have": "have", "v-go": "go", "v-play": "play", home: "home", bed: "bed", school: "school", morning: "morning", afternoon: "afternoon", evening: "evening" })
    .forEach(([k, label]) => { W[k] = { label, phrase: true }; });

  const when = (t) => (t === "night" ? "at night" : `in the ${t}`);
  const NAME = { hugo: ["he", "hugo"], kim: ["she", "kim"], mum: ["she", "mum|mom"], dad: ["he", "dad"] };
  /* Tell us about them: "He gets up in the morning." · "She doesn't play hockey." */
  const tell = (who, img, v, thing, t, neg) => ({ s: NAME[who][0], name: NAME[who][1], img, q: "Look! Tell me about this person!", ps: [v, thing], t, neg: !!neg });
  const TICK = { text: "✓", mark: "tick" }, CROSS = { text: "✗", mark: "cross" };
  const match = (q, a, ok, fix) => ({ prompt: { say: [q, { text: a, who: "kim" }] }, opts: [TICK, CROSS], answer: ok ? 0 : 1, fixedOrder: true, fix: ok ? null : fix });
  /* Way home: a question about the child (yes / no both right) */
  const you = (sp) => ({ s: "i", short: "Yes, I do.", any: true, img: M3("play-" + sp), q: `Do you play ${sp}?`, model: "Yes, I do. Or: No, I don't.", shortLine: "Say: Yes, I do! Or: No, I don't!", ynLine: "Yes or no? Do you play it?" });
  const show = (img, strip, text) => ({ scene: "homes", dim: true, actors: [{ img, x: 36, y: 10, w: 28 }], strip, line: { text } });
  const HE = "Is it a he or a she? He…", SHE = "Is it a he or a she? She…", S = "He or she? Look at the end of the verb!";

  window.LESSON = {
    id: "M5",
    unit: "Unit M · My Day",
    title: "Kim and Hugo's Monday",
    subtitle: "Lesson 5 · Integrated revision",
    skills: ["L", "S", "R", "W"],
    img: "assets/m5/img/",
    aud: "assets/m5/audio/",
    finishLine: "Hooray! What a great Monday!",

    plan: [
      { id: "vocab",   label: "Vocabulary", img: "house-have",                     awning: "#e5534b" },
      { id: "grammar", label: "Grammar",    img: M2("hugo-get-up-morning"),        awning: "#e8b33a" },
      { id: "fl",      label: "Let's Talk", img: "dinner",                         awning: "#4aa3a2" }
    ],
    mapDeco: [
      { img: M1("cut-go-to-school"), x: 74, y: 5, r: 4 },
      { img: M3("cut-hugo-football"), x: 6, y: 46, r: -4 },
      { img: M3("cut-kim-badminton"), x: 80, y: 80, r: 4 }
    ],

    words: W,
    confusable: { "get-up": "go-to-bed", "go-to-bed": "get-up", "go-to-school": "go-home", "go-home": "go-to-school", "have-lunch": "have-dinner", "have-dinner": "have-lunch", "have-breakfast": "have-dinner", "have-a-bath": "go-to-bed",
      tennis: "tabletennis", tabletennis: "tennis", basketball: "baseball", baseball: "basketball", badminton: "tennis", football: "hockey", hockey: "football" },

    blocks: [
      /* ============================ VOCABULARY ============================ */
      {
        id: "vocab", name: "Vocabulary",
        steps: [
          { type: "watch", id: "v-watch", title: "It's Monday!",
            cues: [
              { scene: "homes", line: { text: "It's Monday! This is my house, and this is Hugo's house.", who: "kim" } },
              show(W["get-up"].img, "<b>get</b> up", "Look! Get up!"),
              show("house-have", "<b>have</b> breakfast · lunch · dinner<br><b>have</b> a bath", "The red house is HAVE. Have breakfast, have lunch, have dinner, have a bath!"),
              show("house-go", "<b>go</b> to school · <b>go</b> home<br><b>go</b> to bed", "The green house is GO. Go to school, go home, go to bed!"),
              show("house-play", "<b>play</b> + football, tennis, hockey …", "The blue house is PLAY. Play football, play tennis, play hockey!"),
              show(W.football.img, "<s>play the football</s><br><b>play</b> football", "Be careful! Play football!"),
              { scene: "homes", strip: "<b>have · go · play</b>", line: { text: "Have, go and play. Now you try!" } }
            ] },

          /* P1 · Reading — the verb is missing on the card, so the verb must be known */
          { type: "sort", id: "v-p1", skill: "R", title: "Three verb houses", showWords: true,
            intro: "Read the words. Have, go or play? Tap the right house!",
            trays: [{ id: "have", label: "HAVE", start: "t-have", say: "Have breakfast, have lunch, have dinner, have a bath!" },
                    { id: "go", label: "GO", start: "t-go", say: "Go to school, go home, go to bed!" },
                    { id: "play", label: "PLAY", start: "t-play", say: "Play football, play tennis, play table tennis, play badminton, play hockey!" }],
            items: HOUSE, doneLine: "Well done!" },

          /* P2 · Listening — both word sets mixed */
          { type: "bubbles", id: "v-p2", skill: "L", title: "Pop the day", instruction: "Listen. Pop the right one!",
            intro: "Let's play! Listen. Then pop the right picture!", pool: ALL,
            targets: ["go-to-school", "tabletennis", "have-dinner", "baseball", "go-home", "tennis", "have-lunch", "badminton"], options: 3 },

          /* P3 · Writing — the last word of each phrase, letters mixed up */
          { type: "spell", id: "v-p3", skill: "W", title: "Day and sports signs",
            intro: "The letters are mixed up. Tap them in the right order!",
            items: [
              { word: "go-home", gaps: [3, 4, 5, 6] },
              { word: "have-lunch", gaps: [5, 6, 7, 8, 9] },
              { word: "tennis", gaps: [5, 6, 7, 8, 9, 10] },
              { word: "have-a-bath", gaps: [7, 8, 9, 10] },
              { word: "hockey", gaps: [5, 6, 7, 8, 9, 10] },
              { word: "go-to-school", gaps: [6, 7, 8, 9, 10, 11] },
              { word: "have-dinner", gaps: [5, 6, 7, 8, 9, 10] },
              { word: "football", gaps: [5, 6, 7, 8] }
            ] },

          { type: "recap", id: "v-recap", title: "Your day and sports words", heading: "All your words", words: ALL, landCols: 8,
            scores: [["v-p1", "📖 Three verb houses"], ["v-p2", "👂 Pop the day"], ["v-p3", "🔤 Day and sports signs"]] }
        ]
      },

      /* ============================ GRAMMAR ============================ */
      {
        id: "grammar", name: "Grammar",
        steps: [
          { type: "watch", id: "g-watch", title: "I and she",
            cues: [
              { scene: M1("get-up-morning"), strip: "I <b>get</b> up.", line: { text: "I get up in the morning.", who: "kim" } },
              { scene: M1("get-up-morning"), strip: "She <b class='m'>gets</b> up.", line: { text: "This is Kim. She gets up in the morning." } },
              { scene: M1("have-dinner-evening"), strip: "She <b class='m'>has</b> dinner.", line: { text: "She has dinner in the evening." } },
              { scene: M1("go-to-bed-night"), strip: "She <b class='m'>goes</b> to bed.", line: { text: "She goes to bed at night." } },
              { scene: M3("kim-badminton-afternoon"), strip: "She <b class='m'>plays</b> badminton.", line: { text: "She plays badminton in the afternoon." } },
              { scene: M3("kim-hockey-no-afternoon"), strip: "I <b>don't play</b> hockey.", line: { text: "Hockey? No! I don't play hockey.", who: "kim" } },
              { scene: M3("kim-hockey-no-afternoon"), strip: "She <b class='m'>doesn't play</b> hockey.", line: { text: "She doesn't play hockey." } },
              { scene: "homes", dim: true, strip: "He / She <b class='m'>gets · has · goes · plays</b><br>He / She <b class='m'>doesn't play</b>", line: { text: "He or she: gets, has, goes, plays, doesn't play. Now you try!" } }
            ] },

          /* P1 · Speaking — four verbs, he / she, two crosses */
          { type: "answer", id: "g-p1", skill: "S", title: "Tell us about them",
            intro: "Look and tell me about Kim, Hugo and Mum! He or she? Say the full sentence, like this: She has dinner in the evening!",
            doneLine: "Well done! You told me about them all!",
            whoLine: "Who is it? He or she?", whenLine: "Good! Morning, afternoon, evening or night? Say it too!", timeLine: "Look at the sky. When is it?",
            polarLine: "Tick or cross? Look again!", foodLine: "Look at the picture again. Try again!",
            items: [tell("hugo", M2("hugo-get-up-morning"), "get", "up", "morning"), tell("kim", M1("have-a-bath-evening"), "have", "bath", "evening"), tell("hugo", M2("hugo-go-home-afternoon"), "go", "home", "afternoon"),
              tell("mum", M3("chart-mum-tennis-yes"), "play", "tennis"), tell("hugo", "chart-hugo-tennis-no", "play", "tennis", undefined, true), tell("kim", "chart-kim-hockey-no", "play", "hockey", undefined, true)] },

          /* P2 · Reading */
          { type: "gaptext", id: "g-p2", skill: "R", title: "Monday news", heading: "Monday news", wordsOnly: true, showPic: true,
            intro: "Look at the pictures. Read the Monday news. Tap the word that fits the gap!",
            pages: [
              { img: "news-1", text: "Kim {gets|get,goes} up in the morning. She {goes|v-go,has} to school.", line: "Kim gets up in the morning. She goes to school." },
              { img: "news-2", text: "Hugo {has|v-have,goes} lunch at school. He goes {home|school,bed} in the afternoon.", line: "Hugo has lunch at school. He goes home in the afternoon." },
              { img: "news-3", text: "Kim {plays|v-play,goes} badminton in the afternoon. She has dinner in the {evening|morning,afternoon}.", line: "Kim plays badminton in the afternoon. She has dinner in the evening." }
            ] },

          /* P3 · Writing */
          { type: "build", id: "g-p3", skill: "W", title: "Write the news",
            intro: "Look at the picture. Build the sentence for the Monday news!",
            items: [
              { img: M2("hugo-have-breakfast-morning"), tiles: ["He", "has", "breakfast", "in the morning."], decoys: ["have", "She"], whyWrong: { have: S, She: HE } },
              { img: M1("go-home-afternoon"), tiles: ["She", "goes", "home", "in the afternoon."], decoys: ["go", "He"], whyWrong: { go: S, He: SHE } },
              { img: M3("hugo-basketball-evening"), tiles: ["He", "plays", "basketball", "in the evening."], decoys: ["play", "She"], whyWrong: { play: S, She: HE } },
              { img: M2("hugo-have-a-bath-evening"), tiles: ["He", "has", "a bath", "in the evening."], decoys: ["have", "She"], whyWrong: { have: S, She: HE } },
              { img: M3("chart-kim-baseball-no"), tiles: ["She", "doesn't", "play", "baseball."], decoys: ["plays", "don't"], whyWrong: { plays: "Doesn't play! No S after doesn't!", "don't": "He or she? Doesn't, not don't!" } },
              { img: "chart-hugo-tabletennis-no", tiles: ["He", "doesn't", "play", "table tennis."], decoys: ["plays", "don't"], whyWrong: { plays: "Doesn't play! No S after doesn't!", "don't": "He or she? Doesn't, not don't!" } }
            ] },

          { type: "done", id: "g-done", title: "Grammar done!", scores: [["g-p1", "🗣️ Tell us about them"], ["g-p2", "📖 Monday news"], ["g-p3", "✏️ Write the news"]] }
        ]
      },

      /* ============================ LET'S TALK ============================ */
      {
        id: "fl", name: "Let's Talk",
        steps: [
          { type: "watch", id: "f-watch", title: "Four questions",
            cues: [
              { scene: "dinner", line: { text: "Kim and Hugo have dinner. Listen to the questions!" } },
              { scene: M1("have-a-bath-evening"), strip: "<span class='q'><b>What do</b> you do in the evening?</span><br>I have a bath.", line: { text: "What do you do in the evening? I have a bath." } },
              { scene: M3("hugo-football-afternoon"), strip: "<span class='q'><b>What does</b> Hugo do in the afternoon?</span><br>He plays football.", line: { text: "What does Hugo do in the afternoon? He plays football." } },
              { scene: M3("kim-tabletennis-afternoon"), strip: "<span class='q'><b>Do</b> you play table tennis?</span><br>Yes, I <b>do</b>.", line: { text: "Do you play table tennis? Yes, I do." } },
              { scene: M4("hugo-hockey-afternoon"), strip: "<span class='q'><b>Does</b> Hugo play tennis?</span><br>No, he <b>doesn't</b>. He plays hockey.", line: { text: "Does Hugo play tennis? No, he doesn't. He plays hockey." } },
              { scene: "dinner", strip: "<b>What</b> …? → I … / He … / She …<br><b>Do / Does</b> …? → <b>Yes</b> … / <b>No</b> …", line: { text: "Listen to the first word: what, do or does!" } }
            ] },

          /* P1 · Listening — the question and the answer must go together; one thing is wrong */
          { type: "choose", id: "f-p1", skill: "L", title: "Does it match?", layout: "mark",
            intro: "Listen to the question and the answer. Do they match? Tap tick. No? Tap cross!",
            items: [
              match("What do you do in the evening?", "I have dinner.", true),
              match("Do you play badminton?", "I have breakfast.", false, "Yes, I do."),
              match("Does Dad play football?", "Yes, he does.", true),
              match("What does Mum do in the morning?", "Yes, she does.", false, "She plays tennis."),
              match("Does Kim play baseball?", "No, she doesn't.", true),
              match("What does Hugo do at night?", "I go to bed.", false, "He goes to bed."),
              match("Do you play table tennis?", "Yes, I do.", true),
              match("Does Hugo play hockey?", "Yes, he is.", false, "Yes, he does.")
            ] },

          /* P2 · Speaking — four kinds of question on the way home */
          { type: "answer", id: "f-p2", skill: "S", title: "Way home", board: true, home: "🏠",
            intro: "Let's walk home! Listen to the first word: what, do or does! Look at the picture and answer!",
            doneLine: "Well done! You're home! You can ask and answer!",
            whoLine: "Who is it? I, he or she?", foodLine: "Look at the picture again. Try again!", thenLine: "Good! What does she play? Say it too!",
            items: [
              { s: "i", img: M1("go-to-bed-night"), q: "What do you do at night?", ps: ["go", "bed"] },
              you("hockey"),
              { s: "she", name: "kim", img: M1("go-to-school-morning"), q: "What does Kim do in the morning?", ps: ["go", "school"] },
              { s: "he", img: M4("chart-hugo-hockey-yes"), q: "Does Hugo play hockey?", short: "Yes, he does." },
              you("baseball"),
              { s: "she", name: "mum|mom", img: "team-mum", q: "Does Mum play football?", short: "No, she doesn't.", ps: ["play", "tennis"] }
            ] },

          { type: "done", id: "f-done", title: "Let's Talk done!", scores: [["f-p1", "👂 Does it match?"], ["f-p2", "🏠 Way home"]] }
        ]
      }
    ]
  };
})();
