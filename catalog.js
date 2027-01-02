/* EXPLORE Homework — catalog of units and lessons (the home screens read this).
 * skills: what the lesson practises in class (DLP "Skill focus"). The engine only runs practice steps
 * whose `skill` is in the lesson pack's `skills` — L = Listening, S = Speaking, R = Reading, W = Writing.
 * ready:false → shown as "Coming soon".
 * Pictures (optional): cover = picture of the unit / lesson · bg = people-free theme scene behind the splash, the unit path
 * and the lesson roadmap (blurred + washed evenly by the engine).
 * Rewards (decision #57, optional per unit — a unit without them simply shows no carts / street / logo):
 *   nick, badge     short name + emoji placeholder on the passport cover (until the unit has its own logo art)
 *   logo            { img, text }: round badge; `text` is written on its empty ribbon
 *   street          { img, title, spots: [[x%, y%] centre of each chalk circle, one per lesson], cart: { w: width % of the street, base: wheels below the centre, % of its height } }
 *   rewardPrompt    the line on the "pick a reward" screen · rewardButton: its button (default "ADD TO MY STREET") · rewardGoal: under the street (*…* = bold) · logoSay: Kim's line when the logo is earned (a recorded line)
 *   lesson.rewards  the 3–4 things the child picks from when the lesson is finished: [{ id, img, name }]
 */
(function () {
  const cart = (id, name) => ({ id, img: "assets/unit-i/cart-" + id + ".webp", name });
  const pet = (id, name) => ({ id, img: "assets/unit-f/pet-" + id + ".webp", name });
  const act = (id, name) => ({ id, img: "assets/unit-j/act-" + id + ".webp", name });
  const club = (id, name) => ({ id, img: "assets/unit-l/club-" + id + ".webp", name });
  const kite = (id, name) => ({ id, img: "assets/unit-m/kite-" + id + ".webp", name });
  const sea = (id, name) => ({ id, img: "assets/unit-n/sea-" + id + ".webp", name });
  const dino = (id, name) => ({ id, img: "assets/unit-o/dino-" + id + ".webp", name });
  const bld = (id, name) => ({ id, img: "assets/unit-k/bld-" + id + ".webp", name });
  const costume = (id, name) => ({ id, img: "assets/unit-h/costume-" + id + ".webp", name });
  const toy = (id, name) => ({ id, img: "assets/unit-e/toy-" + id + ".webp", name });
  const shelfToy = (id, name) => ({ id, img: "assets/unit-b/toy-" + id + ".webp", name });   /* Unit B: toys for My Toy Shelf (not unit words, not vehicles) */
  const farm = (id, name) => ({ id, img: "assets/unit-c/farm-" + id + ".webp", name });   /* Unit C: farm things for My Farm (no animals) */
  const plant = (id, name) => ({ id, img: "assets/unit-d/plant-" + id + ".webp", name });   /* Unit D: My Garden (not unit words) */
  const monster = (id, name) => ({ id, img: "assets/unit-g/monster-" + id + ".webp", name });   /* Unit G: friendly monster guests, each shows a look / body word (unit language: no "beautiful" for it, numbers only a / two) */
  window.CATALOG = {
    splash: { bg: "assets/unit-i/bg-unit.webp" },
    units: [
      { id: "A", title: "At school", badge: "🎒" },
      {
        /* Unit B — Toys (syllabus "Unit 2 - At home"; this / that / these / those). B1 built 2026-12-16 on branch unit-b.
         * Rewards "My Toy Shelf" (theme A, approved with the map 2026-12-16; drawn 2026-12-24, tools/image-jobs-b.json): a shelf with 5 cubbies,
         * 20 toys (not unit words, not vehicles), the TOY BOX logo, bg-unit = an empty playroom. */
        id: "B", title: "Toys", nick: "Toy Box", badge: "🧸", ready: true,
        cover: "assets/b1/img/scene-shelf.webp", bg: "assets/unit-b/bg-unit.webp",
        logo: { img: "assets/unit-b/logo.webp", text: "TOY BOX" },
        street: { img: "assets/unit-b/street.webp", title: "My Toy Shelf",
          spots: [[16.9, 72], [33.5, 72], [50, 72], [66.4, 72], [82.6, 72]], cart: { w: 12, base: 14.5 } },
        rewardPrompt: "Pick a toy for your shelf!",
        rewardButton: "ADD TO MY SHELF",
        rewardGoal: "Fill all 5 spots to get the *Toy Box logo*!",
        logoSay: "Hooray! You finished Toys!",
        lessons: [
          { id: "B1", title: "This and that", skills: ["L", "S"], file: "lessons/b1.js", ready: true, cover: "assets/b1/img/scene-shelf.webp", bg: "assets/b1/img/scene-this.webp",
            rewards: [shelfToy("yoyo", "Yo-yo"), shelfToy("top", "Spinning top"), shelfToy("duck", "Rubber duck"), shelfToy("jackbox", "Jack-in-the-box")] },
          { id: "B2", title: "Read and write: toy friends", skills: ["R", "W"], file: "lessons/b2.js", ready: true, cover: "assets/b2/img/scene-isthis-2.webp", bg: "assets/b2/img/scene-isthat-2.webp",
            rewards: [shelfToy("rockinghorse", "Rocking horse"), shelfToy("drum", "Drum"), shelfToy("xylophone", "Xylophone"), shelfToy("musicbox", "Music box")] },
          { id: "B3", title: "These and those", skills: ["L", "S"], file: "lessons/b3.js", ready: true, cover: "assets/b3/img/scene-toys.webp", bg: "assets/b3/img/scene-these.webp",
            rewards: [shelfToy("beachball", "Beach ball"), shelfToy("rings", "Stacking rings"), shelfToy("jumprope", "Jump rope"), shelfToy("crown", "Toy crown")] },
          { id: "B4", title: "Read and write: indoor & outdoor fun", skills: ["R", "W"], file: "lessons/b4.js", ready: true, cover: "assets/b4/img/g-room-yes.webp", bg: "assets/b4/img/g-park-yes.webp",
            rewards: [shelfToy("marbles", "Marbles"), shelfToy("toypiano", "Toy piano"), shelfToy("kaleidoscope", "Kaleidoscope"), shelfToy("snowglobe", "Snow globe")] },
          { id: "B5", title: "Tidy-up time: revision", skills: ["L", "S", "R", "W"], file: "lessons/b5.js", review: true, ready: true, cover: "assets/b5/img/scene-tidy.webp", bg: "assets/b5/img/scene-mess.webp",
            rewards: [shelfToy("unicorn", "Unicorn"), shelfToy("castle", "Toy castle"), shelfToy("wand", "Magic wand"), shelfToy("chest", "Treasure chest")] }
        ]
      },
      {
        /* Unit C (C1–C5 built 2026-12-16…22 on branch unit-c; map explore-unit-c/MAP-UNIT-C.md). Rewards "My Farm": farm THINGS, not animals
         * (Unit F Pet Park has lamb, duckling, chick, mouse) — Image Pipeline 12-22 (tools/image-jobs-c.json): street / logo / 20 farm things;
         * bg-unit / bg-c2…c5 from the slides (people-free; bg-c1 = the C1 pet room). */
        id: "C", title: "At the farm", nick: "My Farm", badge: "🐄", ready: true,
        cover: "assets/c1/img/scene-room-pets.webp", bg: "assets/unit-c/bg-unit.webp",
        logo: { img: "assets/unit-c/logo.webp", text: "MY FARM" },
        street: { img: "assets/unit-c/street.webp", title: "My Farm",
          spots: [[12, 81.6], [30.7, 81.6], [50, 81.6], [69, 81.6], [88.5, 81.6]], cart: { w: 17, base: 2 } },
        rewardPrompt: "Pick a thing for your farm!",
        rewardButton: "ADD TO MY FARM",
        rewardGoal: "Fill all 5 spots to get the *My Farm logo*!",
        logoSay: "Hooray! You finished At the farm!",
        lessons: [
          { id: "C1", title: "The pet room", skills: ["L", "S"], file: "lessons/c1.js", ready: true, cover: "assets/c1/img/scene-room-pets.webp", bg: "assets/c1/img/bg-room2.webp",
            rewards: [farm("barn", "Red barn"), farm("windmill", "Windmill"), farm("tractor", "Tractor"), farm("haystack", "Haystack")] },
          { id: "C2", title: "Read and write: pets", skills: ["R", "W"], file: "lessons/c2.js", ready: true, cover: "assets/c2/img/shop.webp", bg: "assets/unit-c/bg-c2.webp",
            rewards: [farm("scarecrow", "Scarecrow"), farm("pond", "Pond"), farm("beehive", "Beehive"), farm("appletree", "Apple tree")] },
          { id: "C3", title: "Old MacDonald's farm", skills: ["L", "S"], file: "lessons/c3.js", ready: true, cover: "assets/c3/img/farm.webp", bg: "assets/unit-c/bg-c3.webp",
            rewards: [farm("well", "Water well"), farm("wheelbarrow", "Wheelbarrow"), farm("truck", "Farm truck"), farm("pumpkins", "Pumpkins")] },
          { id: "C4", title: "Read and write: farm animals", skills: ["R", "W"], file: "lessons/c4.js", ready: true, cover: "assets/c4/img/st-pond.webp", bg: "assets/unit-c/bg-c4.webp",
            rewards: [farm("birdhouse", "Birdhouse"), farm("sunflowers", "Sunflowers"), farm("wateringcan", "Watering can"), farm("gate", "Farm gate")] },
          { id: "C5", title: "From farm to home", skills: ["L", "S", "R", "W"], file: "lessons/c5.js", review: true, ready: true, cover: "assets/c5/img/title.webp", bg: "assets/unit-c/bg-c5.webp",
            rewards: [farm("strawberries", "Strawberries"), farm("veggies", "Vegetable bed"), farm("picnic", "Picnic table"), farm("balloon", "Hot-air balloon")] }
        ]
      },
      {
        /* Unit D — D1 built 2026-12-03, D2 + D3 2026-12-04, D4 + D5 2026-12-06 on branch unit-d. Rewards: plants → "My Garden"
         * (theme A, Thanh 2026-12-03; Image Pipeline 2026-12-07: bg-unit / street / logo / 20 plants drawn (QA 12-07: giant pumpkin → tulip, pomegranate redrawn, cut-out pockets removed); bg-d2…d5 from the slides, bg-d1 = d1 bg-shop).
         * The plants are NOT unit words (lemon / lime / corn and the 18 fruit + vegetable words stay out). */
        id: "D", title: "At the market", nick: "Garden", badge: "🌻", ready: true,
        cover: "assets/d1/img/scene-market.webp", bg: "assets/unit-d/bg-unit.webp",
        logo: { img: "assets/unit-d/logo.webp", text: "MY GARDEN" },
        street: { img: "assets/unit-d/street.webp", title: "My Garden",
          spots: [[11.7, 81.6], [31, 81.6], [50, 81.6], [69.2, 81.6], [88.5, 81.6]], cart: { w: 17, base: 2 } },
        rewardPrompt: "Pick a plant for your garden!",
        rewardButton: "ADD TO MY GARDEN",
        rewardGoal: "Fill all 5 spots to get the *Garden logo*!",
        logoSay: "Hooray! You got the Garden logo!",   /* like G: "You finished At the market!" read badly and came right after D5's "You finished Market day!" (QA 12-07) */
        lessons: [
          { id: "D1", title: "Fruits", skills: ["L", "S"], file: "lessons/d1.js", ready: true, cover: "assets/d1/img/scene-table.webp", bg: "assets/d1/img/bg-shop.webp",
            rewards: [plant("strawberry", "Strawberry"), plant("cherry", "Cherry"), plant("blueberry", "Blueberry"), plant("peach", "Peach")] },
          { id: "D2", title: "Read and write: fruits", skills: ["R", "W"], file: "lessons/d2.js", ready: true, cover: "assets/d2/img/scene-read.webp", bg: "assets/unit-d/bg-d2.webp",
            rewards: [plant("plum", "Plum"), plant("raspberry", "Raspberry"), plant("avocado", "Avocado"), plant("papaya", "Papaya")] },
          { id: "D3", title: "Vegetables", skills: ["L", "S"], file: "lessons/d3.js", ready: true, cover: "assets/d3/img/scene-table.webp", bg: "assets/unit-d/bg-d3.webp",
            rewards: [plant("pumpkin", "Pumpkin"), plant("broccoli", "Broccoli"), plant("cabbage", "Cabbage"), plant("cucumber", "Cucumber")] },
          { id: "D4", title: "Read and write: vegetables", skills: ["R", "W"], file: "lessons/d4.js", ready: true, cover: "assets/d4/img/scene-garden.webp", bg: "assets/unit-d/bg-d4.webp",
            rewards: [plant("pepper", "Pepper"), plant("lettuce", "Lettuce"), plant("aubergine", "Aubergine"), plant("radish", "Radish")] },
          { id: "D5", title: "Market day", skills: ["L", "S", "R", "W"], file: "lessons/d5.js", review: true, ready: true, cover: "assets/d5/img/scene-racks.webp", bg: "assets/unit-d/bg-d5.webp",
            rewards: [plant("sunflower", "Sunflower"), plant("dragonfruit", "Dragon fruit"), plant("pomegranate", "Pomegranate"), plant("tulip", "Tulip")] }
        ]
      },
      {
        /* Unit E (branch unit-e, 2026-11-30–). Title from the sheet / handout "At the town". Rewards: toy vehicles (none from the unit's words) → "My Toy Garage"
           (Image Pipeline 12-16, tools/image-jobs-e.json; bg-e1 / bg-e3 / bg-e4 from the slides). */
        id: "E", title: "At the town", nick: "Toy Garage", badge: "🚌", ready: true,
        cover: "assets/e1/img/scene-main.webp", bg: "assets/unit-e/bg-unit.webp",
        logo: { img: "assets/unit-e/logo.webp", text: "TOY GARAGE" },
        street: { img: "assets/unit-e/street.webp", title: "My Toy Garage",
          spots: [[12.4, 80.3], [30.7, 80.3], [49.65, 80.3], [68.2, 80.3], [86.4, 80.3]], cart: { w: 17, base: 1.6 } },
        rewardPrompt: "Pick a toy for your garage!",
        rewardButton: "ADD TO MY GARAGE",
        rewardGoal: "Fill all 5 spots to get the *Toy Garage logo*!",
        logoSay: "Hooray! You finished Toy Garage!",
        lessons: [
          { id: "E1", title: "What colour is it?", skills: ["L", "S"], file: "lessons/e1.js", ready: true, cover: "assets/e1/img/item-bus.webp", bg: "assets/unit-e/bg-e1.webp",
            rewards: [toy("racecar", "Race car"), toy("bulldozer", "Bulldozer"), toy("gokart", "Go-kart"), toy("icecream", "Ice-cream van")] },
          { id: "E2", title: "A blue train!", skills: ["R", "W"], file: "lessons/e2.js", ready: true, cover: "assets/e2/img/g-train-orange.webp", bg: "assets/unit-e/bg-e2.webp",
            rewards: [toy("monster", "Monster truck"), toy("mixer", "Cement mixer"), toy("digger", "Digger"), toy("scooter", "Scooter")] },
          { id: "E3", title: "Town helpers", skills: ["L", "S"], file: "lessons/e3.js", ready: true, cover: "assets/e3/img/item-fire-truck.webp", bg: "assets/unit-e/bg-e3.webp",
            rewards: [toy("garbage", "Garbage truck"), toy("crane", "Crane"), toy("roller", "Steamroller"), toy("rescue", "Rescue boat")] },
          { id: "E4", title: "Big, small, fast, slow", skills: ["R", "W"], file: "lessons/e4.js", ready: true, cover: "assets/e4/img/item-helicopter.webp", bg: "assets/unit-e/bg-e4.webp",
            rewards: [toy("balloon", "Hot-air balloon"), toy("rocket", "Rocket"), toy("submarine", "Submarine"), toy("sailboat", "Sailboat")] },
          { id: "E5", title: "Vehicle show", skills: ["L", "S", "R", "W"], review: true, file: "lessons/e5.js", ready: true, cover: "assets/e5/img/v-bus.webp", bg: "assets/unit-e/bg-e5.webp",
            rewards: [toy("steam", "Steam train"), toy("airship", "Airship"), toy("cablecar", "Cable car"), toy("hovercraft", "Hovercraft")] }
        ]
      },
      {
        /* Unit F (F1 built 2026-11-26, F2 + F3 2026-11-30, F4 + F5 2026-12-01 on branch unit-f). Rewards: pets → "My Pet Park"
         * (Image Pipeline 12-02, theme approved by Thanh: bg-unit / bg-f5 / street / logo / 20 pets drawn; bg-f1…f4 from the slides). */
        id: "F", title: "People around us", nick: "Pet Park", badge: "🐾", ready: true,
        cover: "assets/f1/img/scene-main.webp", bg: "assets/unit-f/bg-unit.webp",
        logo: { img: "assets/unit-f/logo.webp", text: "PET PARK" },
        street: { img: "assets/unit-f/street.webp", title: "My Pet Park",
          spots: [[11.7, 81.6], [31, 81.6], [50, 81.6], [69.2, 81.6], [88.5, 81.6]], cart: { w: 17, base: 2 } },
        rewardPrompt: "Pick a pet for your park!",
        rewardButton: "ADD TO MY PARK",
        rewardGoal: "Fill all 5 spots to get the *Pet Park logo*!",
        logoSay: "Hooray! You finished People around us!",
        lessons: [
          { id: "F1", title: "Family members", skills: ["L", "S"], file: "lessons/f1.js", ready: true, cover: "assets/f1/img/scene-family.webp", bg: "assets/f1/img/scene-room.webp",
            rewards: [pet("puppy", "Puppy"), pet("kitten", "Kitten"), pet("bunny", "Bunny"), pet("hamster", "Hamster")] },
          { id: "F2", title: "Read and write: family & people", skills: ["R", "W"], file: "lessons/f2.js", ready: true, cover: "assets/f2/img/party-lila.webp", bg: "assets/f2/img/party-room.webp",
            rewards: [pet("parrot", "Parrot"), pet("goldfish", "Goldfish"), pet("turtle", "Turtle"), pet("guineapig", "Guinea pig")] },
          { id: "F3", title: "How are they?", skills: ["L", "S"], file: "lessons/f3.js", ready: true, cover: "assets/f3/img/scene-rooms.webp", bg: "assets/f3/img/scene-mess.webp",
            rewards: [pet("pony", "Pony"), pet("duckling", "Duckling"), pet("hedgehog", "Hedgehog"), pet("lamb", "Lamb")] },
          { id: "F4", title: "Read and write: feelings", skills: ["R", "W"], file: "lessons/f4.js", ready: true, cover: "assets/f4/img/p-babies.webp", bg: "assets/unit-f/bg-f4.webp",
            rewards: [pet("frog", "Frog"), pet("chick", "Chick"), pet("mouse", "Mouse"), pet("lizard", "Lizard")] },
          { id: "F5", title: "Who? How? Is…?", skills: ["L", "S", "R", "W"], file: "lessons/f5.js", review: true, ready: true, cover: "assets/f5/img/h-babies-tired.webp", bg: "assets/unit-f/bg-f5.webp",
            rewards: [pet("panda", "Panda"), pet("koala", "Koala"), pet("penguin", "Penguin"), pet("fox", "Fox")] }
        ]
      },
      {
        /* Unit G — G1, G2 built 2026-11-24, G3, G4, G5 2026-11-25 on branch unit-g; backgrounds (slides), 20 monster guests, party room + logo (Image Pipeline) 2026-11-30. */
        id: "G", title: "Appearance & body", nick: "Looks", badge: "👀", ready: true,
        cover: "assets/g1/img/scene-main.webp", bg: "assets/unit-g/bg-unit.webp",
        logo: { img: "assets/unit-g/logo.webp", text: "LOOKS" },
        street: { img: "assets/unit-g/street.webp", title: "My Monster Party",
          spots: [[12.76, 82.9], [31.43, 83.3], [50.21, 83.5], [68.8, 83.3], [87.63, 83.9]], cart: { w: 20, base: 1.6 } },
        rewardPrompt: "Pick a monster friend for the party!",
        rewardButton: "INVITE TO MY PARTY",
        rewardGoal: "Fill all 5 spots to get the *Looks logo*!",
        logoSay: "Hooray! You got the Looks logo!",   /* not "You finished Looks!": "Looks" alone can sound like the verb (QA 11-30) */
        lessons: [
          { id: "G1", title: "Describing characters", skills: ["L", "S"], file: "lessons/g1.js", ready: true, cover: "assets/g1/img/scene-album.webp", bg: "assets/unit-g/bg-g1.webp",
            rewards: [monster("tall", "Tall monster"), monster("small", "Small monster"), monster("big", "Big monster"), monster("short", "Short monster")] },
          { id: "G2", title: "Read and write: looks", skills: ["R", "W"], file: "lessons/g2.js", ready: true, cover: "assets/g2/img/ph-bigman.webp", bg: "assets/unit-g/bg-g2.webp",
            rewards: [monster("old", "Old monster"), monster("young", "Young monster"), monster("flower", "Flower monster"), monster("silly", "Silly monster")] },
          { id: "G3", title: "Body parts", skills: ["L", "S"], file: "lessons/g3.js", ready: true, cover: "assets/g3/img/scene-body.webp", bg: "assets/unit-g/bg-g3.webp",
            rewards: [monster("eyes", "Two big eyes"), monster("ears", "Two big ears"), monster("head", "A big head"), monster("hair", "Rainbow hair")] },
          { id: "G4", title: "Read and write: body", skills: ["R", "W"], file: "lessons/g4.js", ready: true, cover: "assets/g4/img/ph-robots.webp", bg: "assets/unit-g/bg-g4.webp",
            rewards: [monster("oneeye", "A big eye"), monster("feet", "Two big feet"), monster("mouth", "A big mouth"), monster("nose", "A big nose")] },
          { id: "G5", title: "Party guests: revision", skills: ["L", "S", "R", "W"], file: "lessons/g5.js", review: true, ready: true, cover: "assets/g5/img/scene-bags.webp", bg: "assets/unit-g/bg-g5.webp",
            rewards: [monster("heads", "Two heads"), monster("arms", "Two big arms"), monster("hands", "Two big hands"), monster("robot", "Robot")] }
        ]
      },
      {
        /* Unit H (H1–H5 built 2026-11-24/25). Rewards: costumes on a dress form → "My Dress-up Shop" (Image Pipeline 11-25; bg-h1 / bg-h3 from the slides). */
        id: "H", title: "Clothes", nick: "Dress-up", badge: "👕", ready: true,
        cover: "assets/h1/img/scene-main.webp", bg: "assets/unit-h/bg-unit.webp",
        logo: { img: "assets/unit-h/logo.webp", text: "DRESS-UP" },
        street: { img: "assets/unit-h/street.webp", title: "My Dress-up Shop",
          spots: [[12.5, 80.4], [30.73, 80.4], [49.64, 80.4], [68.23, 80.4], [86.46, 80.4]], cart: { w: 20, base: 1.6 } },
        rewardPrompt: "Pick a costume for your shop!",
        rewardButton: "ADD TO MY SHOP",
        rewardGoal: "Fill all 5 spots to get the *Dress-up logo*!",
        logoSay: "Hooray! You finished Dress-up!",
        lessons: [
          { id: "H1", title: "What are they wearing?", skills: ["L", "S"], file: "lessons/h1.js", ready: true, cover: "assets/h1/img/scene-main.webp", bg: "assets/unit-h/bg-h1.webp",
            rewards: [costume("pirate", "Pirate"), costume("princess", "Princess"), costume("superhero", "Superhero"), costume("wizard", "Wizard")] },
          { id: "H2", title: "Read and dress", skills: ["R", "W"], file: "lessons/h2.js", ready: true, cover: "assets/h2/img/g-jill-pink-skirt.webp", bg: "assets/unit-h/bg-h2.webp",
            rewards: [costume("fairy", "Fairy"), costume("clown", "Clown"), costume("ballerina", "Ballerina"), costume("cowboy", "Cowboy")] },
          { id: "H3", title: "Wearing or holding?", skills: ["L", "S"], file: "lessons/h3.js", ready: true, cover: "assets/h3/img/scene-main.webp", bg: "assets/unit-h/bg-h3.webp",
            rewards: [costume("chef", "Chef"), costume("doctor", "Doctor"), costume("firefighter", "Firefighter"), costume("police", "Police officer")] },
          { id: "H4", title: "Lost and Found", skills: ["R", "W"], file: "lessons/h4.js", ready: true, cover: "assets/h4/img/scene-box.webp", bg: "assets/unit-h/bg-h4.webp",
            rewards: [costume("astronaut", "Astronaut"), costume("knight", "Knight"), costume("ninja", "Ninja"), costume("sailor", "Sailor")] },
          { id: "H5", title: "Photo Day", skills: ["L", "S", "R", "W"], file: "lessons/h5.js", review: true, ready: true, cover: "assets/h5/img/scene-main.webp", bg: "assets/unit-h/bg-h5.webp",
            rewards: [costume("football", "Football player"), costume("builder", "Builder"), costume("farmer", "Farmer"), costume("explorer", "Explorer")] }
        ]
      },
      {
        id: "I", title: "Food & drink", nick: "Food Street", badge: "🛒", ready: true,
        cover: "assets/i1/img/scene-main.webp", bg: "assets/unit-i/bg-unit.webp",
        logo: { img: "assets/unit-i/logo.webp", text: "FOOD STREET" },
        street: { img: "assets/unit-i/street.webp", title: "My Food Street",
          spots: [[12.5, 73.5], [31.46, 73.5], [49.95, 73.5], [68.28, 73.5], [87.24, 73.5]], cart: { w: 18.6, base: 3 } },
        rewardPrompt: "Pick a cart for your Food Street!",
        rewardGoal: "Fill all 5 spots to get the *Food Street logo*!",
        logoSay: "Hooray! You finished Food Street!",
        lessons: [
          { id: "I1", title: "What are they eating?", skills: ["L", "S"], file: "lessons/i1.js", ready: true, cover: "assets/i1/img/scene-main.webp", bg: "assets/unit-i/bg-i1.webp",
            rewards: [cart("icecream", "Ice cream cart"), cart("noodle", "Noodle cart"), cart("fruit", "Fruit cart"), cart("popcorn", "Popcorn cart")] },
          { id: "I2", title: "Read and write: food", skills: ["R", "W"], file: "lessons/i2.js", ready: true, cover: "assets/i1/img/g-bill-burger.webp", bg: "assets/unit-i/bg-i2.webp",
            rewards: [cart("pizza", "Pizza cart"), cart("juice", "Juice cart"), cart("donut", "Donut cart"), cart("corn", "Corn cart")] },
          { id: "I3", title: "Eating or drinking?", skills: ["L", "S"], file: "lessons/i3.js", ready: true, cover: "assets/i3/img/scene-street5.webp", bg: "assets/unit-i/bg-i3.webp",
            rewards: [cart("lemonade", "Lemonade cart"), cart("smoothie", "Smoothie cart"), cart("tea", "Tea cart"), cart("milk", "Milk cart")] },
          { id: "I4", title: "Read and write: drinks & desserts", skills: ["R", "W"], file: "lessons/i4.js", ready: true, cover: "assets/i4/img/fs-scene.webp", bg: "assets/unit-i/bg-i4.webp",
            rewards: [cart("cake", "Cake cart"), cart("candy", "Candy cart"), cart("cookie", "Cookie cart"), cart("pancake", "Pancake cart")] },
          { id: "I5", title: "Breakfast, lunch and dinner", skills: ["L", "S", "R", "W"], file: "lessons/i5.js", review: true, ready: true, cover: "assets/i5/img/sky-lunch.webp", bg: "assets/unit-i/bg-i5.webp",
            rewards: [cart("soup", "Soup cart"), cart("sandwich", "Sandwich cart"), cart("hotdog", "Hot dog cart"), cart("dumpling", "Dumpling cart")] }
        ]
      },
      {
        id: "J", title: "Actions & hobbies", nick: "Talent Show", badge: "🎤", ready: true,
        cover: "assets/j1/img/scene-closed.webp", bg: "assets/unit-j/bg-unit.webp",
        logo: { img: "assets/unit-j/logo.webp", text: "TALENT SHOW" },
        street: { img: "assets/unit-j/street.webp", title: "My Talent Show",
          spots: [[12.5, 81.5], [30.7, 81.5], [49.8, 81.5], [68.3, 81.5], [86.6, 81.5]], cart: { w: 16.5, base: 2 } },
        rewardPrompt: "Pick a star for your show!",
        rewardButton: "ADD TO MY SHOW",
        rewardGoal: "Fill all 5 spots to get the *Talent Show logo*!",
        logoSay: "Hooray! You finished the Talent Show!",
        lessons: [
          { id: "J1", title: "What can you do?", skills: ["L", "S"], file: "lessons/j1.js", ready: true, cover: "assets/j1/img/show-1.webp", bg: "assets/unit-j/bg-j1.webp",
            rewards: [act("rabbit", "Magic rabbit"), act("bear", "Juggling bear"), act("penguin", "Dancing penguin"), act("cat", "Singing cat")] },
          { id: "J2", title: "Read and write: actions", skills: ["R", "W"], file: "lessons/j2.js", ready: true, cover: "assets/j2/img/s3c-6-paint.webp", bg: "assets/unit-j/bg-j2.webp",
            rewards: [act("dog", "Clown dog"), act("hippo", "Ballet hippo"), act("panda", "Hula-hoop panda"), act("lion", "Superstar lion")] },
          { id: "J3", title: "What are you doing?", skills: ["L", "S"], file: "lessons/j3.js", ready: true, cover: "assets/j3/img/scene-town.webp", bg: "assets/unit-j/bg-j3.webp",
            rewards: [act("monkey", "Drummer monkey"), act("elephant", "Trumpet elephant"), act("fox", "Violin fox"), act("koala", "DJ koala")] },
          { id: "J4", title: "Read and write: hobbies", skills: ["R", "W"], file: "lessons/j4.js", ready: true, cover: "assets/j4/img/ex7-photo-1.webp", bg: "assets/unit-j/bg-j4.webp",
            rewards: [act("turtle", "Skateboard turtle"), act("duck", "Roller-skate duck"), act("cub", "Unicycle bear cub"), act("giraffe", "Balloon giraffe")] },
          { id: "J5", title: "Star Wall", skills: ["L", "S", "R", "W"], file: "lessons/j5.js", review: true, ready: true, cover: "assets/j5/img/wall-all.webp", bg: "assets/unit-j/bg-j5.webp",
            rewards: [act("tiger", "Trophy tiger"), act("zebra", "Rock star zebra"), act("owl", "Conductor owl"), act("pig", "Confetti pig")] }
        ]
      },
      {
        /* Unit K — My street & my town (map approved 29/12/2026). Rewards = "My Little Town": 5 plots, 1 of 4 buildings per lesson. */
        id: "K", title: "My street & my town", nick: "Little Town", badge: "🏘️", ready: true,
        cover: "assets/k1/img/scene-street.webp", bg: "assets/unit-k/bg-unit.webp",
        logo: { img: "assets/unit-k/logo.webp", text: "LITTLE TOWN" },
        street: { img: "assets/unit-k/street.webp", title: "My Little Town",
          spots: [[12.8, 84], [31.4, 84], [50, 84], [68.7, 84], [87.2, 84]], cart: { w: 15, base: 2 } },
        rewardPrompt: "Pick a building for your town!",
        rewardButton: "BUILD IT",
        rewardGoal: "Fill all 5 plots to get the *Little Town logo*!",
        logoSay: "Hooray! What a great Town Day!",
        lessons: [
          { id: "K1", title: "In my street", skills: ["L", "S"], file: "lessons/k1.js", ready: true, cover: "assets/k1/img/scene-street.webp", bg: "assets/unit-k/bg-k1.webp",
            rewards: [bld("treehouse", "Treehouse"), bld("igloo", "Igloo"), bld("mushroom", "Mushroom house"), bld("teapot", "Teapot house")] },
          { id: "K2", title: "Read and write: my street", skills: ["R", "W"], file: "lessons/k2.js", ready: true, cover: "assets/k2/img/cat-under-bus.webp", bg: "assets/unit-k/bg-k2.webp",
            rewards: [bld("lighthouse", "Lighthouse"), bld("clocktower", "Clock tower"), bld("bridge", "Bridge"), bld("fountain", "Fountain")] },
          { id: "K3", title: "In my town", skills: ["L", "S"], file: "lessons/k3.js", ready: true, cover: "assets/k3/img/scene-town.webp", bg: "assets/unit-k/bg-k3.webp",
            rewards: [bld("circus", "Circus tent"), bld("cinema", "Cinema"), bld("aquarium", "Aquarium"), bld("pool", "Swimming pool")] },
          { id: "K4", title: "Read and write: my town", skills: ["R", "W"], file: "lessons/k4.js", ready: true, cover: "assets/k4/img/tree-behind-playground.webp", bg: "assets/unit-k/bg-k4.webp",
            rewards: [bld("ferriswheel", "Ferris wheel"), bld("merrygoround", "Merry-go-round"), bld("rollercoaster", "Roller coaster"), bld("bouncy", "Bouncy castle")] },
          { id: "K5", title: "Around my town", skills: ["L", "S", "R", "W"], file: "lessons/k5.js", review: true, ready: true, cover: "assets/k5/img/scene-town.webp", bg: "assets/unit-k/bg-k5.webp",
            rewards: [bld("space", "Space centre"), bld("stadium", "Football stadium"), bld("icepalace", "Ice palace"), bld("gingerbread", "Gingerbread house")] }
        ]
      },
      {
        /* Unit L — My home (map approved 30/12/2026). Rewards = "My Secret Clubhouse": an attic with 5 spots, 1 of 4 things per lesson. */
        id: "L", title: "My home", nick: "Clubhouse", badge: "🏠", ready: true,
        cover: "assets/l1/img/scene-house.webp", bg: "assets/unit-l/bg-unit.webp",
        logo: { img: "assets/unit-l/logo.webp", text: "CLUBHOUSE" },
        street: { img: "assets/unit-l/street.webp", title: "My Secret Clubhouse",
          spots: [[12.5, 82], [30.7, 82], [49.6, 82], [68.3, 82], [86.5, 82]], cart: { w: 16, base: 2 } },
        rewardPrompt: "Pick a thing for your clubhouse!",
        rewardButton: "ADD TO MY CLUBHOUSE",
        rewardGoal: "Fill all 5 spots to get the *Clubhouse logo*!",
        logoSay: "Hooray! What a great party!",
        lessons: [
          { id: "L1", title: "Rooms in my home", skills: ["L", "S"], file: "lessons/l1.js", ready: true, cover: "assets/l1/img/scene-house.webp", bg: "assets/unit-l/bg-l1.webp",
            rewards: [club("hammock", "Hammock"), club("beanbag", "Beanbag"), club("playtent", "Play tent"), club("swing", "Swing")] },
          { id: "L2", title: "Room signs", skills: ["R", "W"], file: "lessons/l2.js", ready: true, cover: "assets/l1/img/house-down.webp", bg: "assets/unit-l/bg-l2.webp",
            rewards: [club("telescope", "Telescope"), club("globe", "Globe"), club("cuckoo", "Cuckoo clock"), club("mirror", "Magic mirror")] },
          { id: "L3", title: "Things in my home", skills: ["L", "S"], file: "lessons/l3.js", ready: true, cover: "assets/l3/img/scene-lorry.webp", bg: "assets/unit-l/bg-l3.webp",
            rewards: [club("slide", "Slide"), club("ballpit", "Ball pit"), club("trampoline", "Trampoline"), club("tunnel", "Tunnel")] },
          { id: "L4", title: "The new living room", skills: ["R", "W"], file: "lessons/l4.js", ready: true, cover: "assets/l4/img/home-new.webp", bg: "assets/unit-l/bg-l4.webp",
            rewards: [club("arcade", "Arcade machine"), club("jukebox", "Jukebox"), club("gumball", "Gumball machine"), club("bubble", "Bubble machine")] },
          { id: "L5", title: "New home party", skills: ["L", "S", "R", "W"], file: "lessons/l5.js", review: true, ready: true, cover: "assets/l5/img/lr-both.webp", bg: "assets/unit-l/bg-l5.webp",
            rewards: [club("disco", "Disco ball"), club("fireplace", "Fireplace"), club("trainset", "Train set"), club("dino", "Dinosaur skeleton")] }
        ]
      },
      {
        /* Unit M — My Day (map approved 30/12/2026). Kite strings are drawn by code (explore-unit-m/scripts/build_unit_m.py). */
        id: "M", title: "My Day", nick: "My Day", badge: "🪁", ready: true,
        kim: "assets/unit-m/kim/",   /* Kim as in the class pictures of this unit (red T-shirt, hairband) */
        cover: "assets/m1/img/get-up-morning.webp", bg: "assets/m1/img/scene-day.webp",
        logo: { img: "assets/unit-m/logo.webp", text: "MY DAY" },
        street: { img: "assets/unit-m/street.webp", title: "My Kite Sky",
          spots: [[12.5, 80], [30.7, 80], [49.7, 80], [68.3, 80], [86.6, 80]], cart: { w: 18, base: 0.5 } },
        rewardPrompt: "Pick a kite for your sky!",
        rewardButton: "FLY IT",
        rewardGoal: "Fly all 5 kites to get the *My Day logo*!",
        logoSay: "Hooray! What a great day!",
        lessons: [
          { id: "M1", title: "My Day", skills: ["L", "S"], file: "lessons/m1.js", ready: true, cover: "assets/m1/img/get-up-morning.webp", bg: "assets/m1/img/scene-day.webp",
            rewards: [kite("butterfly", "Butterfly kite"), kite("bee", "Bee kite"), kite("ladybird", "Ladybird kite"), kite("rooster", "Rooster kite")] },
          { id: "M2", title: "Read and write: Kim and Hugo's day", skills: ["R", "W"], file: "lessons/m2.js", ready: true, cover: "assets/m2/img/hugo-have-breakfast-morning.webp", bg: "assets/m2/img/schoolyard.webp",
            rewards: [kite("rainbow", "Rainbow kite"), kite("sun", "Sun kite"), kite("cloud", "Cloud kite"), kite("fish", "Fish kite")] },
          { id: "M3", title: "Sports in the park", skills: ["L", "S"], file: "lessons/m3.js", ready: true, cover: "assets/m3/img/hugo-football-afternoon.webp", bg: "assets/m3/img/park.webp",
            rewards: [kite("dragon", "Dragon kite"), kite("shark", "Shark kite"), kite("octopus", "Octopus kite"), kite("pirate", "Pirate ship kite")] },
          { id: "M4", title: "Read and write: who plays what?", skills: ["R", "W"], file: "lessons/m4.js", ready: true, cover: "assets/m4/img/hugo-hockey-afternoon.webp", bg: "assets/m4/img/lockers.webp",
            rewards: [kite("dinosaur", "Dinosaur kite"), kite("peacock", "Peacock kite"), kite("flamingo", "Flamingo kite"), kite("robot", "Robot kite")] },
          { id: "M5", title: "Kim and Hugo's Monday", skills: ["L", "S", "R", "W"], file: "lessons/m5.js", review: true, ready: true, cover: "assets/m5/img/dinner.webp", bg: "assets/m5/img/homes.webp",
            rewards: [kite("moon", "Moon kite"), kite("star", "Star kite"), kite("bat", "Bat kite"), kite("spaceship", "Spaceship kite")] }
        ]
      },
      {
        /* Unit N — At the beach (map approved 31/12/2026). Reward pictures: explore-unit-n/scripts/build_unit_n.py. */
        id: "N", title: "At the beach", nick: "Beach Day", badge: "🏖️", ready: true,
        cover: "assets/n1/img/run.webp", bg: "assets/n1/img/beach.webp",
        logo: { img: "assets/unit-n/logo.webp", text: "BEACH DAY" },
        street: { img: "assets/unit-n/street.webp", title: "My Coral Reef",
          spots: [[12.5, 81], [30.8, 81], [49.7, 81], [68.3, 81], [86.5, 81]], cart: { w: 16.5, base: 2 } },
        rewardPrompt: "Pick a sea friend for your reef!",
        rewardButton: "ADD TO MY REEF",
        rewardGoal: "Get all 5 sea friends to win the *Beach Day logo*!",
        logoSay: "Hooray! What a great beach day!",
        lessons: [
          { id: "N1", title: "Things at the Beach", skills: ["L", "S"], file: "lessons/n1.js", ready: true, cover: "assets/n1/img/see-shell.webp", bg: "assets/n1/img/beach.webp",
            rewards: [sea("starfish", "Starfish"), sea("seahorse", "Seahorse"), sea("crab", "Crab"), sea("clownfish", "Clownfish")] },
          { id: "N2", title: "Read and write: Sand, Shells and Water", skills: ["R", "W"], file: "lessons/n2.js", ready: true, cover: "assets/n2/img/say-shells.webp", bg: "assets/n2/img/sand-page.webp",
            rewards: [sea("dolphin", "Dolphin"), sea("whale", "Whale"), sea("seal", "Seal"), sea("pufferfish", "Pufferfish")] },
          { id: "N3", title: "Fun at the Beach", skills: ["L", "S"], file: "lessons/n3.js", ready: true, cover: "assets/n3/img/tour-0.webp", bg: "assets/n3/img/shore.webp",
            rewards: [sea("stingray", "Stingray"), sea("lobster", "Lobster"), sea("squid", "Squid"), sea("swordfish", "Swordfish")] },
          { id: "N4", title: "Read and write: Jill's Beach Photos", skills: ["R", "W"], file: "lessons/n4.js", ready: true, cover: "assets/n4/img/jill.webp", bg: "assets/n4/img/beach.webp",
            rewards: [sea("narwhal", "Narwhal"), sea("walrus", "Walrus"), sea("otter", "Sea otter"), sea("manatee", "Manatee")] },
          { id: "N5", title: "Our Beach Day", skills: ["L", "S", "R", "W"], file: "lessons/n5.js", review: true, ready: true, cover: "assets/n5/img/day-kite.webp", bg: "assets/n5/img/beach.webp",
            rewards: [sea("mermaid", "Mermaid"), sea("seadragon", "Sea dragon"), sea("anglerfish", "Anglerfish"), sea("clam", "Pearl clam")] }
        ]
      },
      {
        /* Unit O — My Zoo (map approved 31/12/2026). Reward pictures: explore-unit-o/scripts/build_unit_o.py. */
        id: "O", title: "At the zoo", nick: "My Zoo", badge: "🦁", ready: true,
        cover: "assets/o1/img/lion-1.webp", bg: "assets/unit-o/bg-unit.webp",
        logo: { img: "assets/unit-o/logo.webp", text: "ZOO STAR" },
        street: { img: "assets/unit-o/street.webp", title: "My Dino Island",
          spots: [[12.4, 80], [30.7, 80], [49.7, 80], [68.2, 80], [86.5, 80]], cart: { w: 16.5, base: 2 } },
        rewardPrompt: "Pick a dino for your island!",
        rewardButton: "ADD TO MY ISLAND",
        rewardGoal: "Get all 5 dinos to win the *My Zoo logo*!",
        logoSay: "Hooray! What a great zoo show!",
        lessons: [
          { id: "O1", title: "Big animals at the zoo", skills: ["L", "S"], file: "lessons/o1.js", ready: true, cover: "assets/o1/img/elephant-1.webp", bg: "assets/unit-o/bg-o1.webp",
            rewards: [dino("trex", "T-rex"), dino("threehorn", "Three-horn dino"), dino("longneck", "Long-neck dino"), dino("spiky", "Spiky-back dino")] },
          { id: "O2", title: "Read and write: big or small?", skills: ["R", "W"], file: "lessons/o2.js", ready: true, cover: "assets/o2/img/elephant-11s.webp", bg: "assets/o2/img/baby-house.webp",
            rewards: [dino("egg", "Baby dino in an egg"), dino("sleepy", "Sleepy baby dino"), dino("twins", "Dino twins"), dino("mummy", "Mummy and baby dino")] },
          { id: "O3", title: "Small animals at the zoo", skills: ["L", "S"], file: "lessons/o3.js", ready: true, cover: "assets/o3/img/monkey-1.webp", bg: "assets/unit-o/bg-o3.webp",
            rewards: [dino("swim", "Swimming dino"), dino("fly", "Flying dino"), dino("duckbill", "Duck-bill dino"), dino("fishing", "Fishing dino")] },
          { id: "O4", title: "Read and write: animal riddles", skills: ["R", "W"], file: "lessons/o4.js", ready: true, cover: "assets/o3/img/lizard-1.webp", bg: "assets/unit-o/bg-o4.webp",
            rewards: [dino("rainbow", "Rainbow dino"), dino("crystal", "Crystal dino"), dino("reading", "Reading dino"), dino("detective", "Detective dino")] },
          { id: "O5", title: "Our zoo show", skills: ["L", "S", "R", "W"], file: "lessons/o5.js", review: true, ready: true, cover: "assets/o5/img/frog-jump.webp", bg: "assets/o5/img/zoo.webp",
            rewards: [dino("king", "King dino"), dino("rock", "Rock star dino"), dino("party", "Party dino"), dino("lava", "Lava dino")] }
        ]
      }
    ]
  };
})();
