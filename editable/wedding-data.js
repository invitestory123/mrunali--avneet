/**
 * wedding-data.js — Customer-facing editable data layer for ever-after-bloom
 * Edit this file to update couple names, wedding date, story, chapters, venue, and images.
 */

window.WEDDING_DATA = {
  couple: {
    bride: "Mrunali",
    groom: "Avneet",
    brideFull: "Mrunali Bhatt",
    groomFull: "Avneet Gulati",
    initials: "M & A",
  },
  families: {
    bride: {
      heading: "Bride's Family",
      name: "Mrunali Bhatt",
      parents: "Parents - Mr Manoj Kumar Bhatt & Mrs Sheetal Bhatt",
      grandparents:
        "Grandparents - Mr Jagdishchandra Bhatt & Mrs Meenaben Jagdishchandra Bhatt",
      brother: "Brother - Dhruv Bhatt",
    },
    groom: {
      heading: "Groom's Family",
      name: "Avneet Gulati",
      parents: "Parents - Mr Arvind Singh Gulati & Mrs Kanwaljeet Kaur Gulati",
      grandparents:
        "Grandparents - Mr Amarjeet S Gulati & Mrs Harbans K Gulati",
      brother: "Brother - Guronak Singh Gulati",
    },
  },
  invitationLead:
    "With the divine blessings of Lord Ganesha, together with their families, cordially invite you to celebrate the wedding of",
  beautifulBeginning: {
    title: "A Beautiful Beginning",
    paragraphs: [
      "With hearts full of gratitude and joy, we, the Bhatt family, warmly invite you to join us in celebrating the wedding of our beloved daughter, Mrunali, with Avneet, as they begin their beautiful journey together.",
      "Surrounded by love, laughter and cherished blessings, we look forward to welcoming you for a memorable celebration in the beautiful city of Vadodara.",
      "Your presence and blessings will make this special occasion even more meaningful to our family.",
    ],
  },
  dateISO: "2027-01-28T19:00:00+05:30",
  dateLabel: "28 & 29 January 2027",
  timeLabel: "Sangeet · 7:00 PM | Hastmelap · 4:30 PM",
  venue: {
    name: "Laxmi Vilas Palace, Gate No. 3",
    address: "Vadodara, Gujarat",
    mapsQuery: "Laxmi Vilas Palace Gate No. 3 Vadodara",
    mapsUrl: "https://maps.app.goo.gl/Hbvoeg6aRLytaiYG6?g_st=iw",
  },
  events: [
    {
      title: "Sangeet",
      dateISO: "2027-01-28T19:00:00+05:30",
      dateLabel: "Thursday, 28 January 2027",
      timeLabel: "7:00 PM",
      venue: "Laxmi Vilas Palace, Gate No. 3, Vadodara",
      mapsUrl: "https://maps.app.goo.gl/Hbvoeg6aRLytaiYG6?g_st=iw",
      durationHours: 4,
    },
    {
      title: "Hastmelap",
      dateISO: "2027-01-29T16:30:00+05:30",
      dateLabel: "Friday, 29 January 2027",
      timeLabel: "4:30 PM",
      venue: "Laxmi Vilas Palace, Gate No. 3, Vadodara",
      mapsUrl: "https://maps.app.goo.gl/Hbvoeg6aRLytaiYG6?g_st=iw",
      durationHours: 5,
    },
  ],
  hero: {
    kicker: "",
    eyebrow: "28 & 29 January 2027",
    blessing: "Two hearts, one forever",
  },
  countdownHeading: "Until the wedding celebrations begin",
  story: {
    title: "The Two of Them",
    subtitle: "With the blessings of their families",
    bride: {
      name: "Mrunali Bhatt",
      role: "The Bride",
      parents: "Parents - Mr Manoj Kumar Bhatt & Mrs Sheetal Bhatt",
      grandparents:
        "Grandparents - Mr Jagdishchandra Bhatt & Mrs Meenaben Jagdishchandra Bhatt",
      brother: "Brother - Dhruv Bhatt",
    },
    groom: {
      name: "Avneet Gulati",
      role: "The Groom",
      parents: "Parents - Mr Arvind Singh Gulati & Mrs Kanwaljeet Kaur Gulati",
      grandparents:
        "Grandparents - Mr Amarjeet S Gulati & Mrs Harbans K Gulati",
      brother: "Brother - Guronak Singh Gulati",
    },
  },
  closing: {
    eyebrow: "With all our hearts",
    title: "Your presence is our present",
    text: "Your love, blessings, and presence at our celebration are the greatest gifts we could ever ask for.",
    tagline: "Two hearts, one beautiful journey.",
    wish: "We can't wait to celebrate with you.",
  },
  audio: {
    src: "./editable/assets/bgm.mp3",
    title: "Shubhaarambh",
  },
  images: {
    seal: "./editable/assets/invite-seal.png",
    openVideo: "./editable/assets/invite-open.mp4",
    lantern: "./editable/assets/lantern.png",
    heroPalace: "./editable/assets/hero-palace.jpg",
    bougainvillea: "./editable/assets/bougainvillea.png",
    goldFlourish: "./editable/assets/gold-flourish.png",
    portraitBride: "./editable/assets/portrait-bride.jpg",
    portraitGroom: "./editable/assets/portrait-groom.jpg",
    mapPlate: "./editable/assets/map-plate.jpg",
    weddingCar: "./editable/assets/wedding-car.png",
    gardenCourtyard: "./editable/assets/garden-courtyard.jpg",
    sceneDancing: "./editable/assets/scene-dancing.jpg",
    sceneWalking: "./editable/assets/scene-walking.jpg",
    sceneBalcony: "./editable/assets/scene-balcony.jpg",
    sceneHands: "./editable/assets/scene-hands.jpg",
    coupleLanterns: "./editable/assets/couple-lanterns.png",
    sunsetSky: "./editable/assets/sunset-sky.jpg",
  },
};
