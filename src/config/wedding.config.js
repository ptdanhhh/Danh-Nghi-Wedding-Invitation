/**
 * ============================================================
 *  WEDDING CONFIG — the only file you need to edit.
 * ============================================================
 *  Names, dates, venue, copy, colours, fonts, music and RSVP
 *  settings all live here. No animation code needs touching.
 *
 *  LANGUAGES: any text can be a plain string (shown in both
 *  languages) or a pair: { vi: "Tiếng Việt", en: "English" }.
 *  Guests switch with the VI / EN button above the music button.
 * ============================================================
 */

export const weddingConfig = {
  /* ---------- Language ----------
   * How the site picks the language a guest sees first
   * (once a guest uses the VI / EN button, their choice is remembered):
   *   "vi" / "en" → always start in that language
   *   "geo"       → by the guest's country (Cloudflare IP detection), using `geo` below;
   *                 falls back to the browser language when the country is unknown (e.g. local dev)
   *   "auto"      → by the guest's browser/phone language */
  language: {
    default: "geo",

    geo: {
      countries: { VN: "vi" }, // country code → language; add more if you like, e.g. US: "en"
      fallback: "en", // any country not listed above
    },
  },

  /* ---------- The couple ---------- */
  couple: {
    partnerOne: "Trí Danh",
    partnerTwo: "Gia Nghi",
    initials: ["D", "N"], // shown on the wax seal and the crest, but this currently unable to use
  },

  /* ---------- Date ----------
   * `iso` drives the countdown and calendar buttons.
   * Include the venue's UTC offset so guests abroad see the right countdown.
   * The display lines are free text, so write them however you like. */
  date: {
    iso: "2026-12-20T17:30:00+07:00",
    endIso: "2026-12-20T22:00:00+07:00",
    displayLong: {
      en: "Sunday, December 20, 2026",
      vi: "Chủ Nhật, Ngày 20 Tháng 12 Năm 2026",
    },
    displayYear: "",
    displayShort: "20.12.2026",
    city: { en: "Ho Chi Minh City, Vietnam", vi: "TP. Hồ Chí Minh, Việt Nam" },
  },

  /* ---------- Envelope intro ---------- */
  intro: {
    tapLabel: { en: "Tap to open", vi: "Chạm để mở" },
    hostLine: {
      en: "Together with our families",
      vi: "Cùng với gia đình hai bên",
    },
    tagline: {
      en: "request the pleasure of your company at the celebration of our marriage",
      vi: "Trân trọng kính mời quý khách đến chung vui trong ngày thành hôn của chúng tôi",
    },
  },

  /* ---------- Hero ---------- */
  hero: {
    hostLine: {
      en: "Together with our families",
      vi: "Cùng với gia đình hai bên",
    },
    inviteLine: {
      en: "Invite you to celebrate our marriage",
      vi: "Trân trọng kính mời cô/chú/anh/chị đến chung vui ngày cưới của chúng con",
    },
  },

  /* ---------- Countdown ----------
   * `script` + `title` show while counting down to the date. Once it has
   * passed, the timer counts up and `afterScript` + `afterTitle` show instead. */
  countdown: {
    script: { en: "Until we", vi: "Chờ ngày" },
    title: { en: "Say I do", vi: "Về chung nhà" },
    afterScript: { en: "We are married!", vi: "Chính thức về chung một nhà!" },
    afterTitle: {
      en: "Thank you for celebrating with us",
      vi: "Chân thành cảm ơn mọi người",
    },
  },

  /* ---------- Bride & Groom ----------
   * Photos: put portrait photos (about 3:4) in /public/gallery and set
   * photo: "/gallery/groom.webp". Empty `photo` shows an elegant placeholder.
   * `relation` + `parents` show under the name ("Son of" / "Con trai của",
   * then one parent per line). Replace the "…" with the parents' names, e.g.
   * { en: "Mr. Phạm Văn A", vi: "Ông Phạm Văn A" }. Empty `parents: []` hides it. */
  brideGroom: {
    script: { en: "Bride & Groom", vi: "Cô Dâu & Chú Rể" },
    title: { en: "Lovebirds", vi: "Đôi Uyên Ương" },
    people: [
      {
        role: { en: "The Groom", vi: "Chú Rể" },
        name: "Phạm Trí Danh",
        photo: "/gallery/groom-v2.webp",
        relation: { en: "Son of", vi: "Con trai của" },
        parents: [
          { en: "Mr. Phạm Công Tiến", vi: "Ông Phạm Công Tiến" },
          { en: "Mrs. Trần Thụy Thục Uyên", vi: "Bà Trần Thụy Thục Uyên" },
        ],
      },
      {
        role: { en: "The Bride", vi: "Cô Dâu" },
        name: "Đinh Thị Gia Nghi",
        photo: "/gallery/bride.webp",
        relation: { en: "Daughter of", vi: "Con gái của" },
        parents: [
          { en: "Mr. Đinh Chí Thông", vi: "Ông Đinh Chí Thông" },
          { en: "Mrs. Trần Thị Thúy Ly", vi: "Bà Trần Thị Thúy Ly" },
        ],
      },
    ],
  },

  /* ---------- Our story ---------- */
  story: {
    script: { en: "Our", vi: "Câu Chuyện" },
    title: { en: "Love Story", vi: "Tình yêu" },
    paragraphs: [
      {
        en: "Our journey began as high school classmates back in August 2014, crossing paths in the hallways of Diên Hồng High School in 2015. Life took us in different directions for a while, until a simple Instagram story reply from Danh in 2017 sparked a reconnection.",
        vi: "Hành trình của chúng mình bắt đầu từ những năm tháng cấp 3 vào tháng 8 năm 2014, với lần đầu gặp mặt tại mái trường Diên Hồng năm 2015. Cuộc sống cuốn mỗi người đi một hướng, cho đến một ngày năm 2017, tin nhắn trả lời story Instagram đầy chủ động của Danh đã kết nối hai đứa lại với nhau.",
      },
      {
        en: "From there, late-night conversations on Facebook Messenger bridged the miles between us, leading to July 1, 2019—the day we officially became a couple. Later that same year, Danh flew back to Vietnam for our very first meeting as partners, turning years of messages into reality.",
        vi: "Những dòng tin nhắn trên Facebook Messenger dần thu hẹp mọi khoảng cách địa lý, để rồi ngày 01 tháng 07 năm 2019, chúng mình chính thức bước vào đời nhau. Cũng trong năm ấy, Danh lần đầu trở về Việt Nam kể từ khi yêu, biến những năm tháng chờ đợi qua màn hình thành cái nắm tay ngoài đời thực.",
      },
      {
        en: "Over the years, love meant crossing oceans—eight trips back to Vietnam, each averaging a month together, including a special two-month stay after graduation in 2024. That milestone year also brought our proposal in early 2024 and our engagement ceremony mid-year. Every flight, every goodbye, and every reunion has led us to this moment, where distance finally gives way to forever.",
        vi: "Suốt chặng đường yêu xa, tình yêu được đong đếm bằng 8 chuyến bay trở về Việt Nam—mỗi lần ở lại trung bình một tháng, và đặc biệt là hai tháng trọn vẹn sau khi tốt nghiệp vào năm 2024. Năm 2024 đầy dấu ấn ấy cũng chứng kiến lời cầu hôn ngọt ngào vào đầu năm và lễ đính hôn ấm cúng vào giữa năm. Từng chuyến đi, từng lần tiễn đưa và đoàn tụ đã đưa chúng mình đến ngày hôm nay, nơi khoảng cách khép lại để mở ra hành trình mãi mãi bên nhau.",
      },
    ],
    signature: "Danh & Nghi",
  },

  /* ---------- Program / event details ----------
   * icon: 'rings' | 'glasses' | 'dinner' | 'dance' | 'sparkle'| 'arch'| 'ringset' | 'plate' | 'bouquet' | 'dress'|
  | 'suit' | 'church' */
  events: {
    script: { en: "Wedding", vi: "Lịch trình" },
    title: { en: "Timeline", vi: "Ngày cưới" },
    items: [
      {
        icon: "arch",
        time: { en: "7:30 AM", vi: "7:30 sáng" },
        title: { en: "Bride's Procession", vi: "Rước Dâu" },
        location: { en: "Nghi's Home", vi: "Nhà cô dâu" },
        note: {
          en: "023 lot A Lac Long Quan Apartment, Ward Hoa Binh, HCMC",
          vi: "023 lô A chung cư Lạc Long Quân, P.5, Q.11",
        },
      },
      {
        icon: "church",
        time: { en: "9:30 AM", vi: "9:30 sáng" },
        title: { en: "Wedding Mass", vi: "Nghi Thức Phép Chuẩn Hôn Phối" },
        location: {
          en: "Phu Binh Parish Church",
          vi: "Nhà thờ Giáo xứ Phú Bình",
        },
        note: {
          en: "423 Lac Long Quan, Ward Hoa Binh, HCMC",
          vi: "423 Lạc Long Quân, P.5, Q.11",
        },
      },
      {
        icon: "arch",
        time: { en: "10:30 AM", vi: "10:30 sáng" },
        title: { en: "Go to Groom's home", vi: "Về nhà trai" },
        location: {
          en: "Danh's Home",
          vi: "Nhà chú rể",
        },
        note: {
          en: "261/21 Ngo Quyen, Ward Dien Hong, HCMC",
          vi: "261/21 Ngô Quyền, P.6, Q.10",
        },
      },
      {
        icon: "plate",
        time: { en: "11:00 PM", vi: "11:00 sáng" },
        title: { en: "Lunch", vi: "Ăn Trưa" },
        location: {
          en: "Danh's Home",
          vi: "Nhà chú rể",
        },
        note: "",
      },
      {
        icon: "arch",
        time: { en: "5:30 PM-6:30 PM", vi: "5:30 chiều-6:30 chiều" },
        title: { en: "Welcome & Photobooth", vi: "Đón Khách & Photobooth" },
        location: {
          en: "White Palace Hoang Van Thu",
          vi: "White Palace Hoàng Văn Thụ",
        },
        note: {
          en: "Diwa 2 Hall (All the way to the left)",
          vi: "Sảnh Diwa2 (Trong cùng bên trái)",
        },
      },
      {
        icon: "ringset",
        time: { en: "7:00 PM", vi: "7:00 tối" },
        title: { en: "Wedding Ceremony", vi: "Nghi Lễ" },
        location: {
          en: "White Palace Hoang Van Thu",
          vi: "White Palace Hoàng Văn Thụ",
        },
        note: "",
      },
      {
        icon: "plate",
        time: { en: "7:30 PM", vi: "7:30 tối" },
        title: {
          en: "Dinner",
          vi: "Tiệc Tối",
        },
        location: {
          en: "White Palace Hoang Van Thu",
          vi: "White Palace Hoàng Văn Thụ",
        },
        note: "",
      },
      {
        icon: "bouquet",
        time: { en: "8:00 PM", vi: "8:00 tối" },
        title: {
          en: "Gameshow",
          vi: "Chương Trình Tiệc",
        },
        location: {
          en: "White Palace Hoang Van Thu",
          vi: "White Palace Hoàng Văn Thụ",
        },
        note: "",
      },
    ],
  },

  /* ---------- Calendar button ---------- */
  calendar: {
    title: { en: "Wedding of Danh & Nghi", vi: "Lễ cưới Danh & Nghi" },
    description: {
      en: "We cannot wait to celebrate with you.",
      vi: "Rất mong được chung vui cùng bạn.",
    },
    location:
      "White Palace Hoàng Văn Thụ, 194 Hoàng Văn Thụ, Quận Phú Nhuận, TP.Hồ Chí Minh 72108, Việt Nam",
  },

  /* ---------- Dress code ---------- */
  dressCode: {
    title: { en: "Dresscode", vi: "Trang phục" },
    looks: [
      {
        icon: "dress",
        title: { en: "For Ladies", vi: "Dành cho Nữ" },
        text: {
          en: "Kindly dress in an elegant long dress",
          vi: "Vui lòng mặc đầm dài thanh lịch (nếu có thể)",
        },
      },
      {
        icon: "suit",
        title: { en: "For Gentlemen", vi: "Dành cho Nam" },
        text: {
          en: "Kindly dress in a formal suit",
          vi: "Vui lòng mặc vest trang trọng (nếu có thể)",
        },
      },
    ],
  },

  /* ---------- Venue ----------
   * Leave mapEmbedUrl empty to auto-generate a map from the address.
   * Or paste Google Maps > Share > Embed a map > the src="..." URL. */
  venue: {
    script: { en: "The", vi: "Địa điểm" },
    title: { en: "Venue", vi: "Tiệc cưới" },
    name: "White Palace Hoàng Văn Thụ",
    address: "194 Hoàng Văn Thụ, Quận Phú Nhuận, Hồ Chí Minh 72108, Vietnam",
    details: "",
    mapEmbedUrl: "",
    directionsUrl: "", // optional custom link; defaults to Google Maps directions
  },

  /* ---------- Gallery ----------
   * Two ways to add the couple's photos:
   *  1. Import them at the top of this file (like the demo artwork), or
   *  2. Put them in /public/gallery and use src: "/gallery/1.webp" (lightbox)
   *     plus optional thumb: "/gallery/1-thumb.webp" (smaller grid image).
   * Empty `src` shows an elegant placeholder tile. */
  gallery: {
    script: { en: "Our", vi: "Album" },
    title: { en: "Gallery", vi: "Ảnh cưới" },
    images: [
      {
        src: "/gallery/1-v3.webp",
        thumb: "/gallery/1-v3-thumb.webp",
        alt: {
          en: "Timeless",
          vi: "Timeless",
        },
        caption: { en: "Timeless", vi: "Timeless" },
      },
      {
        src: "/gallery/2-v4.webp",
        thumb: "/gallery/2-v4-thumb.webp",
        alt: {
          en: "Old fashioned",
          vi: "Old fashioned",
        },
        caption: { en: "Old fashioned", vi: "Old fashioned" },
      },
      {
        src: "/gallery/3-v3.webp",
        thumb: "/gallery/3-v3-thumb.webp",
        alt: {
          en: "Golden Hour",
          vi: "Golden Hour",
        },
        caption: { en: "Golden Hour", vi: "Golden Hour" },
      },
      // {
      //   src: "/gallery/4-v2.webp",
      //   thumb: "/gallery/4-v2-thumb.webp",
      //   alt: {
      //     en: "20.12.2026",
      //     vi: "20.12.2026",
      //   },
      //   caption: { en: "20.12.2026", vi: "20.12.2026" },
      // },
      {
        src: "/gallery/5-v3.webp",
        thumb: "/gallery/5-v3-thumb.webp",
        alt: {
          en: "Stillness in the Grandeur",
          vi: "Stillness in the Grandeur",
        },
        caption: {
          en: "Stillness in the Grandeur",
          vi: "Stillness in the Grandeur",
        },
      },
      {
        src: "/gallery/6-v3.webp",
        thumb: "/gallery/6-v3-thumb.webp",
        alt: {
          en: "Two Hearts, One Frame",
          vi: "Two Hearts, One Frame",
        },
        caption: {
          en: "Two Hearts, One Frame",
          vi: "Two Hearts, One Frame",
        },
      },
      {
        src: "/gallery/7-v3.webp",
        thumb: "/gallery/7-v3-thumb.webp",
        alt: {
          en: "Chapter One",
          vi: "Chapter One",
        },
        caption: {
          en: "Chapter One",
          vi: "Chapter One",
        },
      },
    ],
  },

  /* ---------- RSVP ----------
   * endpoint: leave '' for demo mode (success animation only),
   * or paste a Formspree URL like 'https://formspree.io/f/xxxxxx'. */
  rsvp: {
    script: { en: "Kindly", vi: "Gửi" },
    title: { en: "RSVP", vi: "Lời Yêu Thương" },
    deadline: {
      en: "by the December 20",
      vi: "trước ngày 20 tháng 12",
    },
    maxGuests: 8,
    // Set VITE_RSVP_ENDPOINT in .env.local (git-ignored). Empty = demo mode.
    endpoint: import.meta.env.VITE_RSVP_ENDPOINT || "",
    acceptLabel: { en: "Joyfully accepts", vi: "Sẽ tham dự" },
    declineLabel: { en: "Regretfully declines", vi: "Rất tiếc không thể đến" },
  },

  /* ---------- Gifts ---------- */
  registry: {
    enabled: true,
    script: { en: "Gifts", vi: "Quà cưới" },
    title: { en: "Registry", vi: "Mừng cưới" },
    intro: {
      en: "Your presence is the greatest gift. Should you wish to honour us with something more, we have shared a few options below.",
      vi: "Sự hiện diện của bạn là món quà quý giá nhất. Nếu bạn muốn gửi thêm lời chúc phúc, chúng mình xin chia sẻ vài lựa chọn bên dưới.",
    },
    items: [
      {
        title: { en: "Honeymoon fund", vi: "Quỹ trăng mật" },
        description: {
          en: "We are dreaming of the Amalfi coast. A contribution toward our trip would mean the world.",
          vi: "Chúng mình đang mơ về bờ biển Amalfi. Một chút đóng góp cho chuyến đi sẽ là niềm hạnh phúc lớn.",
        },
        link: {
          label: { en: "Contribute to the fund", vi: "Góp vào quỹ" },
          url: "https://example.com/honeymoon",
        },
      },
      {
        title: { en: "Bank transfer", vi: "Chuyển khoản" },
        description: {
          en: "For guests who prefer a direct transfer.",
          vi: "Dành cho khách muốn chuyển khoản trực tiếp.",
        },
        details: [
          { label: { en: "Account name", vi: "Chủ tài khoản" }, value: "Danh" },
          { label: { en: "Bank", vi: "Ngân hàng" }, value: "BOA" },
          {
            label: { en: "Account no.", vi: "Số tài khoản" },
            value: "0123 4567 8910",
            copy: true,
          },
          {
            label: { en: "Reference", vi: "Nội dung" },
            value: "D&N Wedding",
            copy: true,
          },
        ],
      },
      {
        title: { en: "Gift registry", vi: "Danh sách quà" },
        description: {
          en: "A small collection of things for our first home together.",
          vi: "Vài món đồ nhỏ cho tổ ấm đầu tiên của chúng mình.",
        },
        link: {
          label: { en: "View our registry", vi: "Xem danh sách quà" },
          url: "https://example.com/registry",
        },
      },
    ],
  },

  /* ---------- QR code ----------
   * Leave url empty to use the page's own address. */
  qr: {
    script: { en: "Join", vi: "Tham gia" },
    title: {
      en: "Photo Challenge",
      vi: "Thử thách chụp ảnh",
    },
    url: "https://wedding-photo.danhpham.dev/",
    caption: {
      en: "Scan to Join the Photo Challenge & Win!",
      vi: "Quét mã tham gia Thử thách Chụp ảnh & Nhận quà!",
    },
    /* Label for the button that opens the link. Leave empty to hide it. */
    button: {
      en: "Join the Photo Challenge",
      vi: "Tham gia Thử thách",
    },
  },

  /* ---------- Footer ---------- */
  footer: {
    script: { en: "Thank You", vi: "Cảm Ơn" },
    message: {
      en: "For being part of our story. We cannot wait to celebrate with you.",
      vi: "Vì đã là một phần trong câu chuyện của chúng mình. Rất mong được chung vui cùng bạn.",
    },
  },

  /* ---------- Music ----------
   * Add a track at /public/music/wedding.mp3. */
  music: {
    enabled: true,
    src: "/music/wedding.mp3",
    volume: 0.5,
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
