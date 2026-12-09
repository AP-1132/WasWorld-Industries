//this contains the data for the games on the website, including title, logo, screenshots, description, credits, and play link, and game status (live, inDevelopment). this data is used to populate the game modal when a game is clicked on the homepage.

//games can have a youtube video id, which will be embedded in the modal, or screenshots, which will be displayed in the modal. if a game has both, the youtube video will be displayed first, followed by the screenshots.

const gameData = {
  ghools: {
    title: "Ghools & Gunkheads",
    logo: "assets/logos/gools-and-gunkheads/ghools-logo-cropped.png",
    screenshots: [
      "assets/screens/gools-and-gunkheads/gools-screen2.png",
      "assets/screens/gools-and-gunkheads/gools-screen3.png",
      "assets/screens/gools-and-gunkheads/gools-screen4.png",
    ],
    description: [
      "Take on Cryptids of the night as Bayou Hillbilly!",
      "As you jump around avoiding all sorts of attacks from creatures of the night using the arrow keys or the D-pad, make sure to keep an eye on the guitar strings up top!",
      "Whenever a shell gets to the bridge, hit Z or B to load shells, then hit X or A to shoot!",
    ],
    credits: [
      { name: "Zach Dicken", role: "Lead Programmer" },
      { name: "Haven Hamelin", role: "Programmer" },
      { name: "Johnathan Shaw", role: "Lead Artist" },
      { name: "Logan Douglass", role: "Composer" },
      { name: "Alli Johnson", role: "Sound Effects" },
      { name: "Regan Pope", role: "Beat Mapper" },
      { name: "Samuel Barks", role: "Game Designer" },
    ],
    playLink: "https://wasworldindustries.itch.io/ghools-gunkheads",
    status: "live",
  },
  cornpopper: {
    title: "The Corn Popper",
    logo: "assets/logos/cornpopper/cornpopper-logo.png",
    youtubeId: "gX8_-Eh2d6E",
    screenshots: [
      "assets/screens/corn-popper/corn-popper-screen2.png",
      "assets/screens/corn-popper/corn-popper-screen4.png",
    ],
    description: [
      "Click Corn! Make Popcorn! Spend Popcorn! PROFIT!",
      "Each click on our wonderful cob will give you one popcorn!",
      "Spend your popcorn on upgrades to make even MORE POPCORN!",
      "HAVE FUN!!!",
    ],
    credits: [
      { name: "Logan Douglass", role: "Lead Programmer" },
      { name: "Haven Hamelin", role: "Programmer" },
      {
        name: "Samuel Barks",
        role: "Programmer / Game Designer / Voice Actor",
      },
      { name: "Alli Johnson", role: "Composer / UI Artist / Game Designer" },
      { name: "Johnathan Shaw", role: "Background Artist" },
      { name: "Regan Pope", role: "3D Artist" },
    ],
    playLink: "https://wasworldindustries.itch.io/the-corn-popper",
    status: "live",
  },
  travellinSweet: {
    title: "travellin' sweet",
    logo: "assets/logos/travellin-sweet/Graffiti_Splash_Logo.webp",
    youtubeId: "9CtcPsp413M",
    description: [
      "travellin' sweet is a 2D action adventure that follows the coming of age of a group of young adults making their way through a grungy, Y2K, near-future cityscape. You'll perform wicked skate tricks, meet wacky characters, and explore a strange world in this experience you won't soon forget.",
    ],
    playLink: "https://wasworldindustries.itch.io/travellin-sweet",
    status: "inDevelopment",
  },
  handsOfFake: {
    title: "Hands of Fake",
    logo: "assets/logos/hands-of-fake/handsoffake-logo-noBackground.gif",
    screenshots: [
      "assets/screens/hands-of-fake/hof-screen2.png",
      "assets/screens/hands-of-fake/hof-screen3.png",
      "assets/screens/hands-of-fake/hof-screen4.png",
    ],
    description: [
      "Goat, Rabbit, Crow.",
      "Pick the door that matches your choice. Your captor is playing too.Pick the animal that trumps his, and you'll be set free. If his animal beats yours, or if you chose the same, you lose and must continue to play.",
      "The goat beats the rabbit. The rabbit is no much for the goat's strong hooves. The rabbit beats the crow. The rabbit's powerful foot kicks the crow. The crow beats the goat. His beak pecks the goats eyes.",
      "Choose wisely, your escape depends on it.",
    ],
    credits: [
      { name: "Samuel Barks", role: "Game Designer" },
      { name: "Blue Pinegar", role: "Designer" },
      { name: "Johnathan Shaw", role: "Artist" },
      { name: "Alli Johnson", role: "Music and Sound Effects" },
      { name: "Zach Dicken", role: "Programmer" },
    ],
    playLink: "https://wasworldindustries.itch.io/hands-of-fake",
    status: "live",
  },
  spaceGummyBears: {
    title:
      "Space Gummy Bears Looking For Love, And The Train Track Robot is Here to Help!",
    logo: "assets/logos/space-gummy-bears/space-gummy-logo.png",
    screenshots: [
      "assets/screens/space-gummy-bears/spacegummybears-screen1.png",
      "assets/screens/space-gummy-bears/spacegummybears-screen2.png",
      "assets/screens/space-gummy-bears/spacegummybears-screen3.png",
    ],
    description: [
      "Press Left and Right arrows to avoid the meteors as you spit tracks out for the train, making sure to keep the train out of harms way!",
    ],
    credits: [
      { name: "Haven Hamelin", role: "Lead Programmer" },
      { name: "Zach Dicken", role: "Programmer" },
      { name: "Samuel Barks", role: "Game Designer" },
      { name: "Johnathan Shaw", role: "2D Artist" },
      { name: "Regan Pope", role: "3D Artist" },
      { name: "DJ Bebus", role: "Title Screen Composer" },
      { name: "Hootan Ghaffarisaravai", role: "Theme Composer" },
    ],
    playLink: "https://wasworldindustries.itch.io/love-and-gummy-bears",
    status: "live",
  },
};

export default gameData;
