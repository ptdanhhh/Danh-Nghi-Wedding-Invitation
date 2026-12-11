/**
 * ============================================================
 *  WEDDING CONFIG — the only file you need to edit.
 * ============================================================
 *  Names, dates, venue, copy, colours, fonts, music and RSVP
 *  settings all live here. No animation code needs touching.
 * ============================================================
 */

export const weddingConfig = {
  /* ---------- The couple ---------- */
  couple: {
    partnerOne: "Trí Danh",
    partnerTwo: "Gia Nghi",
    initials: ["D", "N"], // shown on the wax seal and the crest
  },

  /* ---------- Date ----------
   * `iso` drives the countdown and calendar buttons.
   * Include the venue's UTC offset so guests abroad see the right countdown.
   * The display lines are free text, so write them however you like. */
  date: {
    iso: "2026-12-20T17:30:00+07:00",
    endIso: "2026-12-20T22:00:00+07:00",
    displayLong: "Sunday, December 20, 2026",
    displayYear: "",
    displayShort: "20.12.2026",
    city: "Ho Chi Minh City, Vietnam",
  },

  /* ---------- Envelope intro ---------- */
  intro: {
    tapLabel: "Tap to open",
    hostLine: "Together with our families",
    tagline:
      "request the pleasure of your company at the celebration of our marriage",
  },

  /* ---------- Hero ---------- */
  hero: {
    hostLine: "Together with our families",
    inviteLine: "invite you to celebrate our marriage",
  },

  /* ---------- Countdown ---------- */
  countdown: {
    script: "Until we",
    title: "Say I do",
    afterMessage: "We are married. Thank you for celebrating with us.",
  },

  /* ---------- Our story ---------- */
  story: {
    script: "Our",
    title: "Story",
    paragraphs: [
      "We met on a rainy October evening in a secondhand bookshop, both reaching for the last copy of the same novel. Ronald let Estelle have it, on the condition that she tell him how it ended over coffee.",
      "That coffee became dinner, dinner became weekends away, and six years later, on the same street corner, he asked the question with a ring tucked inside that very book.",
      "We cannot wait to begin the next chapter surrounded by the people who have written the story with us.",
    ],
    signature: "Danh & Nghi",
  },

  /* ---------- Program / event details ----------
   * icon: 'rings' | 'glasses' | 'dinner' | 'dance' | 'sparkle'| 'arch'| 'ringset' | 'plate' | 'bouquet' | 'dress'|
  | 'suit' | 'church' */
  events: {
    script: "Wedding",
    title: "Timeline",
    items: [
      {
        icon: "arch",
        time: "7:30 AM",
        title: "Rước Dâu",
        location: "Nhà cô dâu",
        note: "023 lô A chung cư Lạc Long Quân, P. Hòa Bình",
      },
      {
        icon: "church",
        time: "9:30 AM",
        title: "Thánh lễ Hôn phối",
        location: "Nhà thờ Giáo xứ Phú Bình",
        note: "423 Lạc Long Quân",
      },
      {
        icon: "dinner",
        time: "6:30 PM",
        title: "Reception & dinner",
        location: "The Grand Ballroom",
        note: "Seating plan at the ballroom doors",
      },
      {
        icon: "dance",
        time: "8:30 PM",
        title: "First dance",
        location: "The Grand Ballroom",
        note: "Followed by dancing until late",
      },
      {
        icon: "sparkle",
        time: "11:00 PM",
        title: "Sparkler send-off",
        location: "Front courtyard",
        note: "",
      },
    ],
  },

  /* ---------- Calendar button ---------- */
  calendar: {
    title: "Wedding of Danh & Nghi",
    description: "We cannot wait to celebrate with you.",
    location:
      "White Palace Hoang Van Thu, 194 Hoàng Văn Thụ, Quận Phú Nhuận, Hồ Chí Minh 72108, Vietnam",
  },

  /* ---------- Dress code ---------- */
  dressCode: {
    title: "Dresscode",
    looks: [
      {
        icon: "dress",
        title: "For Ladies",
        text: "Kindly dress in an elegant long dress",
      },
      {
        icon: "suit",
        title: "For Gentlemen",
        text: "Kindly dress in a formal suit",
      },
    ],
  },

  /* ---------- Venue ----------
   * Leave mapEmbedUrl empty to auto-generate a map from the address.
   * Or paste Google Maps > Share > Embed a map > the src="..." URL. */
  venue: {
    script: "The",
    title: "Venue",
    name: "White Palace Hoang Van Thu",
    address: "194 Hoàng Văn Thụ, Quận Phú Nhuận, Hồ Chí Minh 72108, Vietnam",
    details: "",
    mapEmbedUrl: "",
    directionsUrl: "", // optional custom link; defaults to Google Maps directions
  },

  /* ---------- Gallery ----------
   * Two ways to add the couple's photos:
   *  1. Import them at the top of this file (like the demo artwork), or
   *  2. Put them in /public/gallery and use src: '/gallery/01.jpg'.
   * Empty `src` shows an elegant placeholder tile. */
  gallery: {
    script: "Our",
    title: "Gallery",
    images: [
      {
        src: "/gallery/1.jpg",
        alt: "Illustration of two wedding rings",
        caption: "The rings",
      },
      {
        src: "/gallery/2.jpg",
        alt: "Illustration of two champagne flutes",
        caption: "A toast to us",
      },
      {
        src: "/gallery/3.jpg",
        alt: "Illustration of a chapel doorway with a rose arch",
        caption: "The chapel",
      },
      {
        src: "/gallery/4.jpg",
        alt: "Illustration of a rose bouquet",
        caption: "The bouquet",
      },
      {
        src: "/gallery/5.jpg",
        alt: "Illustration of a three-tier wedding cake",
        caption: "Sweet beginnings",
      },
      {
        src: "/gallery/6.jpg",
        alt: "Illustration of a sealed love letter",
        caption: "Love letters",
      },
    ],
  },

  /* ---------- RSVP ----------
   * endpoint: leave '' for demo mode (success animation only),
   * or paste a Formspree URL like 'https://formspree.io/f/xxxxxx'. */
  rsvp: {
    script: "Kindly",
    title: "RSVP",
    deadline: "by the nineteenth of October",
    maxGuests: 4,
    meals: [
      "Beef tenderloin",
      "Herb-crusted salmon",
      "Wild mushroom risotto (vegetarian)",
      "Children's menu",
    ],
    endpoint: "",
    acceptLabel: "Joyfully accepts",
    declineLabel: "Regretfully declines",
  },

  /* ---------- Gifts ---------- */
  registry: {
    enabled: true,
    script: "Gifts",
    title: "Registry",
    intro:
      "Your presence is the greatest gift. Should you wish to honour us with something more, we have shared a few options below.",
    items: [
      {
        title: "Honeymoon fund",
        description:
          "We are dreaming of the Amalfi coast. A contribution toward our trip would mean the world.",
        link: {
          label: "Contribute to the fund",
          url: "https://example.com/honeymoon",
        },
      },
      {
        title: "Bank transfer",
        description: "For guests who prefer a direct transfer.",
        details: [
          { label: "Account name", value: "Estelle & Ronald Hart" },
          { label: "Bank", value: "First Heritage Bank" },
          { label: "Account no.", value: "0123 4567 8910", copy: true },
          { label: "Reference", value: "E&R Wedding", copy: true },
        ],
      },
      {
        title: "Gift registry",
        description:
          "A small collection of things for our first home together.",
        link: {
          label: "View our registry",
          url: "https://example.com/registry",
        },
      },
    ],
  },

  /* ---------- QR code ----------
   * Leave url empty to use the page's own address. */
  qr: {
    url: "https://wedding.danhpham.dev",
    caption:
      "Scan to open this invitation on another phone or share it with your plus-one.",
  },

  /* ---------- Footer ---------- */
  footer: {
    script: "Thank you",
    message:
      "for being part of our story. We cannot wait to celebrate with you.",
  },

  /* ---------- Music ----------
   * Add a track at /public/music/wedding.mp3. */
  music: {
    enabled: true,
    src: "/music/wedding.mp3",
    volume: 0.3,
    startOnUnseal: true, // tapping the seal counts as a user gesture, so browsers allow play
  },

  /* ---------- Theme ---------- */
  theme: {
    colors: {
      wine: "#5c1a1a",
      wineDeep: "#3a0e10",
      wineLight: "#7a2323",
      gold: "#c9a25a",
      goldLight: "#e6cf9c",
      ivory: "#fbf7f0",
      ivoryDeep: "#f3e9da",
      ink: "#3b2622",
      wax: "#d9b99b", // champagne wax seal
    },
    fonts: {
      script: "Pinyon Script",
      serif: "Cormorant Garamond",
      googleFontsUrl:
        "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Pinyon+Script&display=swap",
    },
  },
};

export default weddingConfig;
