/**
 * ============================================================================
 *  BIRTHDAY WEBSITE PERSONALIZATION CONFIG (data.js)
 *  Editorial Luxury Magazine ("Special Edition")
 *  Edit the values below to personalize every part of the issue!
 * ============================================================================
 */
window.BIRTHDAY_CONFIG = {
  // 1. Basic Details
  recipientName: "Han Chhengkeang",
  recipientNickname: "Z'keang",
  senderName: "Nov Raksa",
  birthdayDate: "December 17, 2026",   // <-- Replace with [BIRTHDAY_DATE]
  issueLabel: "ISSUE NO. 01 • SPECIAL DAY",
  mastheadTitle: "HER CELEBRATION",
  editionLabel: "BIRTHDAY EDITION",
  khmerGreeting: "",

  // 2. Intro Gate (Classic 6-Step Lights-On Sequence -> Luxury Magazine Reveal)
  intro: {
    eyebrow: "ISSUE NO. 01 • SPECIAL DAY",
    masthead: "HER CELEBRATION",
    title: "A Special Birthday Edition",
    subtitle: "Turn your sound on and follow along to open your personal birthday issue.",
    buttonText: "Open Special Edition"
  },
  introSequence: {
    skipText: "Skip to Magazine →",
    steps: [
      {
        eyebrow: "PROLOGUE • BEFORE WE BEGIN",
        title: "It's a Little Dark in Here…",
        khmer: "",
        subtitle: "Tap the glowing switch below to light up your birthday evening.",
        buttonText: "Turn On Lights 💡"
      },
      {
        eyebrow: "01 • LET THERE BE LIGHT",
        title: "Now Let's Add Some Music",
        khmer: "",
        subtitle: "Press play to start your birthday music box melody.",
        buttonText: "Play Birthday Music ♪"
      },
      {
        eyebrow: "02 • MELODY PLAYING",
        title: "Let's Dress Up the Room",
        khmer: "",
        subtitle: "Drop the special edition birthday banner and golden garlands.",
        buttonText: "Decorate the Room 🎀"
      },
      {
        eyebrow: "03 • DECORATED",
        title: "Release the Balloons",
        khmer: "",
        subtitle: "Send blush, rose, and champagne balloons floating into the air.",
        buttonText: "Fly the Balloons 🎈"
      },
      {
        eyebrow: "04 • UP IN THE AIR",
        title: "Time for the Sweetest Part",
        khmer: "",
        subtitle: "Bring out your handcrafted patisserie birthday cake.",
        buttonText: "Bring Out the Cake 🎂"
      },
      {
        eyebrow: "05 • MAKE IT GLOW",
        title: "Light Your Birthday Candles",
        khmer: "",
        subtitle: "Spark the golden flames and get ready for your special edition.",
        buttonText: "Light the Candles ✨"
      },
      {
        eyebrow: "06 • HAPPY BIRTHDAY",
        title: "Happy Birthday, Z'keang!",
        khmer: "",
        subtitle: "Your personal Luxury Magazine Birthday Edition is ready inside.",
        buttonText: "Open Your Special Edition →"
      }
    ]
  },

  // 3. Cover Spread & 9:16 Vertical Birthday Film
  hero: {
    kicker: "COVER FEATURE FILM • 0:41",
    headlineStart: "Happy",
    headlineItalic: "Birthday,",
    headlineSecondLine: "Always Shining.",
    quote:
      "“Wishing you endless joy, quiet warmth, good health, and every single dream your heart holds close.”",
    portraitSrc: "assets/images/hero.jpg",
    portraitAlt: "Han Chhengkeang (Z'keang) birthday cover portrait",
    // Drop a real 9:16 vertical MP4 at assets/video/birthday.mp4 to play it directly in the Cover Frame.
    // Until added, the Cover Frame plays the interactive 5-scene vertical Birthday Tribute!
    videoSrc: "assets/video/birthday.mp4",
    videoPoster: "assets/images/memory-1.jpg",
    figureCaptionLeft: "FIG. 01 — BIRTHDAY TRIBUTE",
    figureCaptionRight: "9:16 VERTICAL FILM",
    tocItems: [
      { num: "01", label: "Sunshine by the Ocean", sceneIndex: 1 },
      { num: "02", label: "Too Cute (Even Grumpy)", sceneIndex: 2 },
      { num: "03", label: "Favorite Video Call", sceneIndex: 3 },
      { num: "04", label: "Sweet Wishes & Letter", sceneIndex: 4 }
    ],
    scenes: [
      {
        id: "intro",
        label: "Intro",
        badge: "✨ SPECIAL DAY ✨",
        isIntro: true,
        emoji: "🎂",
        script: "Happy Birthday!",
        khmer: "",
        pill: "💗 To someone so special 💗",
        sub: "Happy Birthday! Today is the most special day for the most special person!"
      },
      {
        id: "m1",
        label: "01 Sunshine",
        badge: "❤️ MOMENT 01 • SUNSHINE ✨",
        tape: "#f2be5c",
        bg: "linear-gradient(180deg, #8fd3f4 0%, #c2e9fb 52%, #f6e2b3 100%)",
        photoSrc: "assets/images/memory-1.jpg",
        emoji: "🌊☀️",
        tag: "Beach Smile",
        caption: "Always shining like sunshine",
        sub: "May your smile stay as bright and radiant as sunshine forever."
      },
      {
        id: "m2",
        label: "02 Too Cute",
        badge: "💗 MOMENT 02 • TOO CUTE ✨",
        tape: "#f7a8c4",
        bg: "linear-gradient(160deg, #f9d5df 0%, #f3b8c8 100%)",
        photoSrc: "assets/images/memory-5.jpg",
        emoji: "👓😠💗",
        tag: "Cute Grumpy",
        caption: "Even when grumpy, still the cutest",
        sub: "Even when you try to look a little grumpy, you are still the cutest."
      },
      {
        id: "m3",
        label: "03 Call",
        badge: "💜 MOMENT 03 • FAVORITE CALL ✨",
        tape: "#c9a8f5",
        bg: "linear-gradient(160deg, #dfd4ff 0%, #f5d8f0 100%)",
        photoSrc: "assets/images/memory-6.jpg",
        emoji: "📱💬",
        tag: "Video Call",
        caption: "Every call with you is my favorite",
        sub: "Every moment we talk is always my favorite part of the day."
      },
      {
        id: "m4",
        label: "04 Wishes",
        badge: "💖 MOMENT 04 • SWEET WISHES ✨",
        tape: "#f6999c",
        bg: "linear-gradient(160deg, #d7f3df 0%, #ffe2d6 100%)",
        photoSrc: "assets/images/memory-3.jpg",
        emoji: "🕶️🌿✨",
        tag: "Sweet Smile",
        caption: "Wishing you endless joy & love",
        sub: "Wishing you good health, endless joy, and every dream your heart holds."
      }
    ]
  },

  // 4. Feature 01 — Interactive Birthday Cake
  cake: {
    kicker: "FEATURE 01 • THE WISH RITUAL",
    sectionTitle: "Make a Birthday",
    sectionTitleItalic: "Wish.",
    sectionSubtitle:
      "Close your eyes, hold your dearest dream close, and tap each flickering flame — blow into your mic, or sweep them all out at once.",
    buttonText: "Blow Out All Candles",
    micButtonText: "Blow Into Mic",
    relightText: "Relight the Candles",
    wishRevealedTitle: "Your Wish Has Been Sent to the Stars",
    wishRevealedMessage:
      "May this new chapter wrap you in endless warmth, quiet joy, luminous memories, and every bit of happiness you give to everyone lucky enough to know you."
  },

  // 5. Feature 02 — Photo Essay / Captured Moments
  memoriesSection: {
    kicker: "FEATURE 02 • PHOTO ESSAY",
    title: "Captured",
    titleItalic: "Moments.",
    subtitle: "Browse each curated frame below, or tap any photo to view it full screen."
  },
  memories: [
    {
      src: "assets/images/memory-1.jpg",
      caption: "Sunshine by the Ocean",
      date: "Beach Day",
      note: "Always shining as bright and effortlessly as sunlit ocean waves.",
      placeholderIcon: "waves"
    },
    {
      src: "assets/images/memory-2.jpg",
      caption: "Starlight Above the City",
      date: "Skybar Evening",
      note: "Glowing city lights everywhere, yet you still stole the entire night.",
      placeholderIcon: "sparkles"
    },
    {
      src: "assets/images/memory-3.jpg",
      caption: "Golden Afternoon Glow",
      date: "Garden Light",
      note: "Soft afternoon light, palm leaves, and the gentlest smile in the frame.",
      placeholderIcon: "sun"
    },
    {
      src: "assets/images/memory-4.jpg",
      caption: "Playful & Unforgettable",
      date: "Candid Moment",
      note: "That signature playful glance over your glasses that makes every moment fun.",
      placeholderIcon: "camera"
    },
    {
      src: "assets/images/memory-5.jpg",
      caption: "Too Cute (Even Grumpy)",
      date: "Favorite Mood",
      note: "Even when you try your best to look grumpy, you are still the cutest person alive.",
      placeholderIcon: "heart"
    },
    {
      src: "assets/images/memory-6.jpg",
      caption: "Everyday Favorite Smile",
      date: "Sweet Portrait",
      note: "Just being effortlessly yourself — my favorite view on any ordinary day.",
      placeholderIcon: "sun"
    },
    {
      src: "assets/images/memory-7.jpg",
      caption: "The Cutest Little Laugh",
      date: "Pure Joy",
      note: "That adorable nose-scrunch grin that instantly brightens my whole mood.",
      placeholderIcon: "sparkles"
    },
    {
      src: "assets/images/memory-8.jpg",
      caption: "Pure Daylight Radiance",
      date: "Morning Light",
      note: "Crisp white pleats, warm sunlight, and the softest glow that steals the whole frame.",
      placeholderIcon: "sun"
    },
    {
      src: "assets/images/memory-9.jpg",
      caption: "Timeless Elegance",
      date: "Classic Charm",
      note: "White headband, soft waves, and a quiet grace that looks straight out of a magazine.",
      placeholderIcon: "sparkles"
    },
    {
      src: "assets/images/memory-10.jpg",
      caption: "Plushie Date & Cute Pout",
      date: "Sweet Adventure",
      note: "Holding your little green plushie with that adorable pout — impossible not to smile at you.",
      placeholderIcon: "heart"
    },
    {
      src: "assets/images/memory-11.jpg",
      caption: "Effortless Beauty",
      date: "Evening Portrait",
      note: "Soft curls and a gentle gaze that makes every ordinary moment feel unforgettable.",
      placeholderIcon: "sparkles"
    },
    {
      src: "assets/images/memory-12.jpg",
      caption: "Cheeky Wink & Smile",
      date: "Playful Mood",
      note: "That playful wink and scrunched-nose grin that always brightens my whole day.",
      placeholderIcon: "camera"
    },
    {
      src: "assets/images/memory-13.jpg",
      caption: "Playful Night Out",
      date: "Evening Fun",
      note: "Red gingham, hands on hips, and pure cute energy under the evening lights.",
      placeholderIcon: "heart"
    },
    {
      src: "assets/images/memory-14.jpg",
      caption: "Shy Under the City Lights",
      date: "Night Ride",
      note: "Catching city lights in your glasses while playfully hiding from the camera.",
      placeholderIcon: "sparkles"
    },
    {
      src: "assets/images/memory-15.jpg",
      caption: "Midnight Giggles",
      date: "Starlit Night",
      note: "Covering your laugh beneath the glowing evening trees — one of my favorite candids.",
      placeholderIcon: "heart"
    },
    {
      src: "assets/images/memory-16.jpg",
      caption: "Up Close & Adorable",
      date: "Sweet Candid",
      note: "Even an unplanned close-up peek turns into a photo worth keeping forever.",
      placeholderIcon: "camera"
    }
  ],

  // 6. Feature 03 — Notes & Birthday Wishes
  wishesSection: {
    kicker: "FEATURE 03 • FROM THE HEART",
    title: "Notes &",
    titleItalic: "Birthday Wishes.",
    subtitle: "Tap each keepsake card in order to read its message, one note at a time.",
    drawButtonText: "Open Note 01"
  },
  wishes: [
    {
      author: "Your Warmth",
      tag: "NO. 01",
      message:
        "You have a rare way of making every room feel softer, brighter, and more welcoming simply by walking into it."
    },
    {
      author: "Your Laugh",
      tag: "NO. 02",
      message:
        "Hearing you laugh is genuinely one of the best sounds in the world — it turns even ordinary days into favorites."
    },
    {
      author: "Your Kind Heart",
      tag: "NO. 03",
      message:
        "Thank you for always noticing the little things, caring so deeply, and showing up with grace and generosity."
    },
    {
      author: "Little Adventures",
      tag: "NO. 04",
      message:
        "Whether we're exploring somewhere new or doing nothing at all, time spent with you always flies too fast."
    },
    {
      author: "Your Strength",
      tag: "NO. 05",
      message:
        "I admire how resilient, thoughtful, and passionate you are about everything you put your heart into."
    },
    {
      author: "For Your Year Ahead",
      tag: "NO. 06",
      message:
        "May every day ahead surprise you with sweet moments, proud milestones, and reasons to smile from ear to ear."
    }
  ],

  // 7. Feature 04 — The Editor's Letter Finale
  letter: {
    kicker: "FEATURE 04 • CLOSING LETTER",
    sectionTitle: "One Last",
    sectionTitleItalic: "Thing.",
    sectionSubtitle: "Break the burgundy wax seal to unfold your personal birthday letter.",
    envelopeLabel: "Unseal",
    salutation: "Dearest", // Followed automatically by recipientName
    paragraphs: [
      "Happy Birthday! Today is all about celebrating the wonderful person you are and all the light you effortlessly bring into the world.",
      "Looking back on all the memories we've shared, I'm so grateful for every laugh, every late-night conversation, and every quiet moment in between. You make life infinitely sweeter just by being yourself.",
      "As you enter this new year of your life, I hope you always remember how deeply loved, admired, and appreciated you are — not just today, but every single day.",
      "Here's to your brightest, happiest chapter yet. Keep shining just the way you do."
    ],
    closing: "With all my love,",
    postscript: "P.S. Happy Birthday once again, Z'keang — don't forget to make an extra wish tonight."
  },

  // 8. Thank You Finale & Auto-Restart
  thankYou: {
    eyebrow: "WITH ALL MY HEART",
    titlePrefix: "Thank You,",
    message:
      "Thank you for watching every moment, reading every note, and filling my days with warmth and laughter. Wishing you the happiest, brightest birthday, Han Chhengkeang.",
    signoffPrefix: "Always grateful for you —",
    autoRestartSeconds: 8
  },

  // 9. Birthday Song Audio
  // Place your MP3 at assets/audio/song.mp3.
  // If missing or blocked, the site automatically plays a built-in Web Audio API "Happy Birthday" music box melody!
  audio: {
    src: "assets/audio/song.mp3",
    volume: 0.55
  }
};
