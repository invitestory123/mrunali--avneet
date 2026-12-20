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
      name: "Mrunali Bhatt",
      parents: "D/o Mr Manoj Kumar Bhatt and Mrs Sheetal Bhatt",
      grandparents:
        "Grand D/o Mr Jagdishchandra Bhatt and Mrs Meenaben Jagdishchandra Bhatt",
      brother: "Brother: Dhruv Bhatt",
    },
    groom: {
      name: "Avneet Gulati",
      parents: "S/o Mr Arvind Singh Gulati and Mrs Kanwaljeet Kaur Gulati",
      grandparents:
        "Grand S/o Mr Amarjeet S Gulati and Mrs Harbans K Gulati",
      brother: "Brother: Guronak Singh Gulati",
    },
  },
  dateISO: "2027-01-28T19:00:00+05:30",
  dateLabel: "28 & 29 January 2027",
  timeLabel: "Sangeet · 7:00 PM | Baraat & Main Wedding · 4:30 PM",
  venue: {
    name: "Laxmi Vilas Palace",
    address: "Vadodara, Gujarat",
    mapsQuery: "Laxmi Vilas Palace Vadodara",
    mapsUrl: "https://maps.app.goo.gl/4cVeGU9vG7pqoQpD9",
  },
  events: [
    {
      title: "Sangeet",
      dateISO: "2027-01-28T19:00:00+05:30",
      dateLabel: "Thursday, 28 January 2027",
      timeLabel: "7:00 PM",
      venue: "Laxmi Vilas Palace, Gate No. 3, Vadodara",
      mapsUrl: "https://maps.app.goo.gl/4cVeGU9vG7pqoQpD9",
      durationHours: 4,
    },
    {
      title: "Baraat & Main Wedding",
      dateISO: "2027-01-29T16:30:00+05:30",
      dateLabel: "Friday, 29 January 2027",
      timeLabel: "4:30 PM",
      venue: "Laxmi Vilas Palace, Vadodara",
      mapsUrl: "https://maps.app.goo.gl/4cVeGU9vG7pqoQpD9",
      durationHours: 5,
    },
  ],
  hero: {
    kicker: "Together with their families",
    eyebrow: "28 & 29 January 2027",
    blessing: "Two hearts, one forever",
  },
  story: {
    title: "The Two of Them",
    subtitle: "With the blessings of their families",
    bride: {
      name: "Mrunali Bhatt",
      role: "The Bride",
      parents: "D/o Mr Manoj Kumar Bhatt and Mrs Sheetal Bhatt",
      grandparents:
        "Grand D/o Mr Jagdishchandra Bhatt and Mrs Meenaben Jagdishchandra Bhatt",
      brother: "Brother: Dhruv Bhatt",
    },
    groom: {
      name: "Avneet Gulati",
      role: "The Groom",
      parents: "S/o Mr Arvind Singh Gulati and Mrs Kanwaljeet Kaur Gulati",
      grandparents:
        "Grand S/o Mr Amarjeet S Gulati and Mrs Harbans K Gulati",
      brother: "Brother: Guronak Singh Gulati",
    },
  },
  storyHeading: {
    eyebrow: "Chapter Three",
    title: "How It Happened",
    note: "Four chapters. One forever.",
    closing: "The story continues…",
  },
  chapters: [
    {
      no: "I",
      title: "A Little Act of Kindness",
      when: "APRIL 2022",
      text: "It began with a helping hand on a new beginning. A simple gesture turned into conversations, shared laughter, and an unexpected friendship. What neither knew then was that this chance encounter would become the beginning of a beautiful love story.",
    },
    {
      no: "II",
      title: "A Thousand Miles Together",
      when: "2022 — 2024",
      text: "From their first date at Point Pelee to spontaneous road trips, new cities, and their first flight together, every adventure brought them closer. Somewhere between the long drives, shared dreams, and everyday moments, they became each other's favourite place to be.",
    },
    {
      no: "III",
      title: "A Promise in the Winter",
      when: "JANUARY 2026",
      text: "On a freezing winter evening, with temperatures at minus thirty, a little red surprise awaited by the riverside. He got down on one knee and asked her to be his forever. With a smile and a heartfelt yes, she made the moment unforgettable. And just like that, their forever had a promise.",
    },
    {
      no: "IV",
      title: "And Now, You",
      when: "JANUARY 2027",
      text: "From one shared dream to a lifetime of new adventures, their story has always been about love, friendship, and family. Now, amidst the grandeur of a palace and surrounded by the people who matter most, Avneet and Mrunali invite you to celebrate the next beautiful chapter of their forever.",
    },
  ],
  footer: {
    line1: "Come early. Stay late.",
    line2: "Celebrate with us.",
    signoff: "With all our love, Mrunali & Avneet",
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
