/**
 * ============================================================================
 *  BIRTHDAY WEBSITE PERSONALIZATION CONFIG (data.js)
 *  Editorial Luxury Magazine ("Special Edition")
 *  Edit the values below to personalize every part of the issue!
 * ============================================================================
 */
window.BIRTHDAY_CONFIG = {
  // 1. Basic Details
  recipientName: "Sophia",             // <-- Replace with [HER_NAME]
  senderName: "Alex",                  // <-- Replace with [YOUR_NAME]
  birthdayDate: "December 17, 2026",   // <-- Replace with [BIRTHDAY_DATE]
  issueLabel: "ISSUE NO. 01 • SPECIAL DAY",
  mastheadTitle: "HER CELEBRATION",
  editionLabel: "BIRTHDAY EDITION",
  khmerGreeting: "រីករាយថ្ងៃកំណើតណា — ថ្ងៃពិសេសបំផុត",

  // 2. Intro Gate (Classic 6-Step Lights-On Sequence -> Luxury Magazine Reveal)
  intro: {
    eyebrow: "ISSUE NO. 01 • SPECIAL DAY",
    masthead: "HER CELEBRATION",
    title: "A Special Birthday Edition",
    subtitle: "Turn your sound on and follow each step to open your personal birthday issue.",
    buttonText: "Open Special Edition"
  },
  introSequence: {
    skipText: "Skip to Magazine →",
    steps: [
      {
        eyebrow: "PROLOGUE • BEFORE WE BEGIN",
        title: "It's a Little Dark in Here…",
        khmer: "ទីនេះរាងងងឹតបន្តិច…",
        subtitle: "Tap the glowing switch below to light up your birthday evening.",
        buttonText: "Turn On Lights 💡"
      },
      {
        eyebrow: "STEP 01 • LET THERE BE LIGHT",
        title: "Now Let's Add Some Music",
        khmer: "បើកភ្លើងហើយ — ដាក់ភ្លេងតិចណា",
        subtitle: "Press play to start your birthday music box melody.",
        buttonText: "Play Birthday Music ♪"
      },
      {
        eyebrow: "STEP 02 • MELODY PLAYING",
        title: "Let's Dress Up the Room",
        khmer: "តោះតុបតែងបន្ទប់ឲ្យស្អាត",
        subtitle: "Drop the special edition birthday banner and golden garlands.",
        buttonText: "Decorate the Room 🎀"
      },
      {
        eyebrow: "STEP 03 • DECORATED",
        title: "Release the Balloons",
        khmer: "បង្ហោះប៉េងប៉ោងឡើងលើ",
        subtitle: "Send blush, rose, and champagne balloons floating into the air.",
        buttonText: "Fly the Balloons 🎈"
      },
      {
        eyebrow: "STEP 04 • UP IN THE AIR",
        title: "Time for the Sweetest Part",
        khmer: "ដល់ពេលនំខេកពិសេសហើយ",
        subtitle: "Bring out your handcrafted patisserie birthday cake.",
        buttonText: "Bring Out the Cake 🎂"
      },
      {
        eyebrow: "STEP 05 • MAKE IT GLOW",
        title: "Light Your Birthday Candles",
        khmer: "អុជទៀនថ្ងៃកំណើតណា",
        subtitle: "Spark the golden flames and get ready for your special edition.",
        buttonText: "Light the Candles ✨"
      },
      {
        eyebrow: "STEP 06 • HAPPY BIRTHDAY",
        title: "Happy Birthday, Sophia!",
        khmer: "រីករាយថ្ងៃកំណើតណា — ថ្ងៃពិសេសបំផុត",
        subtitle: "Your personal Luxury Magazine Birthday Edition is ready inside.",
        buttonText: "Open Step 1: Special Edition →"
      }
    ]
  },

  // 3. Cover Spread & 9:16 Vertical Birthday Film
  hero: {
    kicker: "STEP 01 OF 05 • COVER FEATURE FILM",
    headlineStart: "Happy",
    headlineItalic: "Birthday,",
    headlineSecondLine: "Always Shining.",
    quote:
      "“Wishing you endless joy, quiet warmth, good health, and every single dream your heart holds close.”",
    portraitSrc: "assets/images/hero.jpg",
    portraitAlt: "Birthday cover portrait",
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
        khmer: "រីករាយថ្ងៃកំណើតណា!",
        pill: "💗 To someone so special 💗",
        sub: "រីករាយថ្ងៃកំណើតណា! ថ្ងៃនេះជាថ្ងៃពិសេសបំផុត សម្រាប់មនុស្សពិសេសបំផុត!"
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
        sub: "សូមឲ្យស្នាមញញឹមរបស់អូន ស្រស់ស្អាត និងភ្លឺចែងចាំងដូចថ្ងៃនេះជារៀងរហូត!"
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
        sub: "ទោះពេលខ្លះធ្វើមុខខឹងបន្តិច ក៏នៅតែគួរឱ្យស្រឡាញ់ជាងគេដែរ!"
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
        sub: "រាល់ពេលដែលយើងបាននិយាយគ្នា គឺជាពេលវេលាដែលសប្បាយចិត្តបំផុត!"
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
        sub: "សូមជូនពរឲ្យអូនមានសុខភាពល្អ សំណាងល្អ និងសម្រេចគ្រប់បំណងប្រាថ្នា!"
      }
    ]
  },

  // 4. Feature 01 — Interactive Birthday Cake
  cake: {
    kicker: "STEP 02 OF 05 • THE WISH RITUAL",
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
    kicker: "STEP 03 OF 05 • PHOTO ESSAY",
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
    }
  ],

  // 6. Feature 03 — Notes & Birthday Wishes
  wishesSection: {
    kicker: "STEP 04 OF 05 • FROM THE HEART",
    title: "Notes &",
    titleItalic: "Birthday Wishes.",
    subtitle: "Turn any archival card to read its note, or draw a surprise wish from the edition.",
    drawButtonText: "Draw a Random Note"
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
    kicker: "STEP 05 OF 05 • CLOSING LETTER",
    sectionTitle: "One Last",
    sectionTitleItalic: "Thing.",
    sectionSubtitle: "Break the burgundy wax seal to unfold your personal birthday letter.",
    envelopeLabel: "Unseal",
    salutation: "Dearest", // Followed automatically by recipientName
    paragraphs: [
      "Happy Birthday! Today is all about celebrating the wonderful person you are and all the light you effortlessly bring into the world.",
      "Looking back on all the memories we've shared, I'm so grateful for every laugh, every late-night conversation, and every quiet moment in between. You make life infinitely sweeter just by being yourself.",
      "As you step into this new year of your life, I hope you always remember how deeply loved, admired, and appreciated you are — not just today, but every single day.",
      "Here's to your brightest, happiest chapter yet. Keep shining just the way you do."
    ],
    closing: "With all my love,",
    postscript: "P.S. រីករាយថ្ងៃកំណើតម្តងទៀតណា — don't forget to make an extra wish tonight."
  },

  // 8. Birthday Song Audio
  // Place your MP3 at assets/audio/song.mp3.
  // If missing or blocked, the site automatically plays a built-in Web Audio API "Happy Birthday" music box melody!
  audio: {
    src: "assets/audio/song.mp3",
    volume: 0.55
  }
};
