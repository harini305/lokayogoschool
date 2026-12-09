// Online trainings: prices, courses, FAQ and testimonials.
// All text copied verbatim from the live site (docs/source-audit/content/pages/*.md).
// Image paths are relative to docs/source-audit/original-assets/.
// Video/poster values are filenames inside original-assets/videos/.

export const onlineIntro = {
  title: "Online Yoga Teacher Training Courses and Prices",
  lead: "All teacher trainings count as Yoga Alliance continuing education hours (YACEP), so the hours you buy are hours you can log!",
};

export const bundles = [
  {
    key: "breathwork-meditation",
    name: "Breathwork + Meditation",
    price: 549,
    hours: 70,
    perHour: 7.84,
    items: [
      "50hr Breathwork Teacher Training",
      "20hr Meditation Training",
      "Lifetime access to both",
    ],
    worth: "$848",
    save: "35%",
    popular: false,
  },
  {
    key: "breathwork-yin-meditation",
    name: "Breathwork + Yin + Meditation",
    price: 739,
    hours: 120,
    perHour: 6.16,
    items: [
      "50hr Breathwork Teacher Training",
      "50hr Yin Yoga Teacher Training",
      "20hr Meditation Training",
      "Lifetime access to all three",
    ],
    worth: "$1,347",
    save: "45%",
    popular: true,
  },
  {
    key: "complete-experience",
    name: "The Complete Experience",
    price: 1599,
    hours: 375,
    perHour: 4.26,
    items: [
      "All ten online trainings",
      "One certificate per training",
      "Lifetime access to everything",
    ],
    worth: "$4,640",
    save: "65%",
    popular: false,
  },
];

export const courses = [
  {
    key: "Y",
    slug: "yin",
    name: "Yin Yoga Teacher Training",
    hours: 50,
    price90: 499,
    priceLifetime: 588,
    tagline: "Receive a certificate as an internationally qualified Yin Yoga Teacher!",
    summary:
      "This training is ideal for all yoga teachers who wish to learn how to teach Yin Yoga, as well as those who want to understand the basics, science and healing properties of this particular form of yoga for their own and others’ benefit.",
    highlights: [
      "Internationally certified with Yoga Alliance",
      "Manual of 64 Yin poses",
      "Full length Yin Yoga classes",
      "Class sequences prepared for YOU to teach",
      "Yin Yoga support group & community of over 2500 people!",
    ],
    teachers: ["Taryn", "Yann"],
    image: "images/cfimg-1f81ad39.jpg",
    video: "videos/online-yin-yoga-teacher-training__stream-120c7942.mp4",
    poster: "videos/online-yin-yoga-teacher-training__stream-120c7942__poster.jpg",
  },
  {
    key: "B",
    slug: "breathwork",
    name: "Breathwork Teacher Training",
    hours: 50,
    price90: 499,
    priceLifetime: 588,
    tagline: "Online Breathwork Teacher Training & Certification",
    summary:
      "It is a complete breathwork practitioner program: 28 techniques, the anatomy and physiology behind them, trauma-informed facilitation, and 50 YACEP hours you can log.",
    highlights: [
      "50-Hour Breathwork Certification Training",
      "28 Transformational Breathwork Techniques",
      "Professional-Level Anatomy & Physiology Education",
      "Full-Length Guided Breathwork Sessions",
      "Self-Paced Online Access",
    ],
    teachers: ["Taryn", "Yann"],
    image: "images/YC_08801.jpg",
    video: "videos/online-breathwork-training__stream-50293099.mp4",
    poster: "videos/online-breathwork-training__stream-50293099__poster.jpg",
  },
  {
    key: "M",
    slug: "meditation",
    name: "Meditation Teacher Training",
    hours: 20,
    price90: 349,
    priceLifetime: 438,
    tagline: "Become an Internationally Certified Meditation Teacher & Coach",
    summary:
      "This course will teach you over 28 distinct meditation techniques, including famous and lesser-known approaches. Understanding which meditation styles work best for you requires practice and the opportunity to experiment with different techniques.",
    highlights: [
      "20-hour Meditation Certification Training",
      "28 Transformational Meditation Techniques",
      "Full-Length Guided Meditation Sessions",
      "Breaking bad habits with Meditation",
      "Self-Paced Online Access",
    ],
    teachers: ["Taryn"],
    image: "images/women.jpg",
    video: "videos/online-meditation-training__stream-50b1f6cd.mp4",
    poster: "videos/online-meditation-training__stream-50b1f6cd__poster.jpg",
  },
  {
    key: "P",
    slug: "philosophy",
    name: "100-Hour Yoga Philosophy Training",
    hours: 100,
    price90: 599,
    priceLifetime: 688,
    tagline: "Take a journey beyond your mind, Beyond your body, Beyond your emotions",
    summary:
      "Far beyond the basics covered in a standard yoga teacher training, this 100-hour advanced certification offers the most comprehensive, accessible, and in-depth exploration of Yoga Philosophy available online.",
    highlights: [
      "100-hour Comprehensive Curriculum",
      "Internationally certified and accredited with Yoga Alliance (YACEP)",
      "100% Online & Self-paced",
      "Embrace the true teachings and Essence of Yoga",
      "No Dogma, just Deep, Accessible Wisdom",
    ],
    teachers: ["Taryn"],
    image: "images/Ganesha-1.png",
    video: "videos/online-yoga-philosophy-course__stream-95afa88b.mp4",
    poster: "videos/online-yoga-philosophy-course__stream-95afa88b__poster.jpg",
  },
  {
    key: "X",
    slug: "mechanics",
    name: "Yoga Mechanics",
    hours: 20,
    price90: 349,
    priceLifetime: 438,
    tagline: "Learn the science behind this spiritual practice. Feel AND Heal.",
    summary:
      "This training is perfect for all yoga teachers who want to learn more about the physical benefits of yoga and take their teachings to another level, or for those wanting to learn the fundamentals and healing qualities of yoga to benefit themselves and others.",
    highlights: [
      "Understand the science, biomechanics and physiology of stretching",
      "Busting common myths of yoga",
      "Learn how to teach ALL bodies",
      "Stretching redefined",
      "Workshops, presentations and full length classes",
    ],
    teachers: ["Stella", "Taryn"],
    image: "images/Img-Feature-Main-20-1.jpg",
    video: "videos/online-yoga-mechanics__stream-fa693e0e.mp4",
    poster: "videos/online-yoga-mechanics__stream-fa693e0e__poster.jpg",
  },
  {
    key: "F",
    slug: "feminine-arts",
    name: "Embodied Feminine Arts",
    hours: 20,
    price90: 899,
    priceLifetime: 988,
    tagline: "A self-paced 9 month Womb Priestess Initiation into Sacred Sensuality & Embodiment",
    summary:
      "Blending ancient ritual with modern feminine energy practices. Whether you’re here to deepen your personal practice or confidently guide others, you will be taken on a journey to move beyond surface-level spirituality and anchor yourself into the deep, grounded power of your feminine core.",
    highlights: [
      "9-months of guided feminine embodiment practices with monthly themed modules",
      "Video and Audio practices and guided rituals",
      "Womb Yoga",
      "Sacred Sensual Dance",
      "Vocal Alchemy",
    ],
    teachers: ["Deva"],
    image: "images/DSC_4988-HDR.jpg",
    video: null,
    poster: null,
  },
  {
    key: "D",
    slug: "emotional-detox",
    name: "The Emotional Detox Cleanse",
    hours: 20,
    price90: 349,
    priceLifetime: 438,
    tagline: "7 Steps to Release Toxicity and Energize Ease",
    summary:
      "An Emotional Detox is not about getting rid of emotions – it is about getting to them. Detox your resistance and turn your feelings into fuel.",
    highlights: [
      "Specific techniques to tone the vagus nerve and reduce anxiety",
      "How to integrate Cleanse into Vinyasa, Hatha, Yin and Restorative classes",
      "Sample practices: 60-min Flow, 30-min Restorative and Seated Cleanse",
      "Using mantras for emotional transformation",
      "Official Certificate of Completion in Cleanse Yoga®",
    ],
    teachers: ["Sherianna"],
    image: "images/Image-42.jpg",
    video: null,
    poster: null,
  },
  {
    key: "K",
    slug: "kids",
    name: "Children & Teens Yoga Teacher Training",
    hours: 80,
    price90: 599,
    priceLifetime: 688,
    tagline: "Learn the Secrets to Becoming an Amazing Kids Yoga Teacher!",
    summary:
      "Our children’s and teens’ yoga and mindfulness teacher training provides a holistic and sustainable course that will grow the whole child, with creativity woven into all aspects of learning.",
    highlights: [
      "80 hour Children & Teens Yoga and Mindfulness teacher training",
      "Internationally certified and accredited with Yoga Alliance",
      "Self-paced",
      "Focus on emotional intelligence, self-confidence, resilience, community awareness and values",
      "Professionally recorded videos, lectures, presentations and reading material",
    ],
    teachers: ["Jeanne"],
    image: "images/IMG_2568.jpg",
    video: "videos/kids-yoga-teacher-training__stream-c25d7f93.mp4",
    poster: "videos/kids-yoga-teacher-training__stream-c25d7f93__poster.jpg",
  },
  {
    key: "V",
    slug: "vagus-nerve",
    name: "Understanding the Vagus Nerve & Polyvagal Theory",
    hours: 5,
    price90: 99,
    priceLifetime: 188,
    tagline: "A Scientific Deep Dive into Understanding the Vagus Nerve & Polyvagal Theory",
    summary:
      "This isn’t a teacher training to learn techniques. This is a professional deep dive to master the science behind the techniques you already use when teaching or practicing yoga, breathwork or meditation.",
    highlights: [
      "The Foundations: Our Body’s Command and Control",
      "The Cranial Nerves & The Great Wanderer",
      "Anatomy and Physiology of the Vagus Nerve",
      "The Polyvagal Theory: A Modern Framework",
      "Critical Analysis and Responsible Application",
    ],
    teachers: ["Taryn", "Yann"],
    image: "images/bioshot17-brighter.jpg",
    video: null,
    poster: null,
  },
  {
    key: "A",
    slug: "voice",
    name: "Voice Training for Yoga Teachers",
    hours: 10,
    price90: null,
    priceLifetime: 399,
    tagline: "Be heard. Be felt. Be unmistakably you.",
    summary:
      "This self-paced online training, led by professional actor, singer, broadcaster and voice training coach Amy Alexander, shows you how your voice actually works, how to project without strain, how to protect it through a full day of teaching, and how to sound unmistakably like yourself!",
    highlights: [
      "Projection without strain, so every student hears you",
      "Whole-body support so you can teach all day without losing your voice",
      "A complete vocal warm-up and two-minute reset",
      "Your natural register and your own authentic cueing language",
      "Confidence tools for the nervous system: reframing, ritual, power poses, visualisation",
    ],
    teachers: ["Amy"],
    image: "images/IMG_1284.jpg",
    video: "videos/online-voice-training-for-yoga-teachers__stream-2cc13954.mp4",
    poster: "videos/online-voice-training-for-yoga-teachers__stream-2cc13954__poster.jpg",
  },
];

export const englishCourse = {
  name: "English for Yoga Teachers",
  hours: 10,
  price: 19,
  summary:
    "Teach with confidence in English as a second language. Around ten hours of self-paced video lessons and practice, with a certificate on completion. Sold on its own, not part of any bundle.",
};

export const priceIncludes = [
  {
    title: "Yoga Alliance CE hours (YACEP)",
    text: "Every hour is loggable as continued education.",
  },
  {
    title: "Lifetime access on every package",
    text: "Pay once and the trainings you bought are yours for life.",
  },
  {
    title: "An international certificate for each training",
    text: "Issued on completion, one per training in your package.",
  },
  {
    title: "Self-paced, no cohort dates",
    text: "Start the day you enrol. Nothing to wait for and no timetable to keep.",
  },
];

export const refund = {
  title: "7-day full refund guarantee",
  text: "If it's not right for you, email us within 7 days of purchase and before you've completed 25% of the training, and we'll refund you in full.",
};

export const onlineFaq = [
  {
    q: "How much does an online yoga teacher training cost?",
    a: "Our single courses run from $99 to $599 depending on the hours, and bundles run from $549 up to $1,599 for The Complete Experience with all ten trainings. The more hours you take at once, the less each hour costs.",
  },
  {
    q: "Is this a one-off payment or a subscription?",
    a: "Every package is one payment with lifetime access. Single courses give you a choice: pay once for lifetime access, or pay less up front for 90 days and then $4.99 a month, cancellable anytime.",
  },
  {
    q: "How long do I have access?",
    a: "Forever on any package and any lifetime single. On the 90-day option you keep access as long as the $4.99 monthly fee is running, and you can upgrade to lifetime later.",
  },
  {
    q: "Do these hours count with Yoga Alliance?",
    a: "Yes. Loka Yoga School is a Yoga Alliance Continuing Education Provider (YACEP), so every online training counts as continuing education you can log with Yoga Alliance.",
  },
  {
    q: "Can I add another course later at the package price?",
    a: "Yes. Write to us and we credit what you have already paid against the package you want.",
  },
  {
    q: "Is there a refund guarantee?",
    a: "Yes... every online training comes with a 7-day full refund guarantee. If it's not right for you, email us within 7 days of purchase and before you've completed 25% of the training, and we'll refund you in full (once per customer). The Hybrid 200-Hour training and the $11 Vagus Nerve offer are not included.",
  },
];

export const breatheToLead = {
  title: "Breathe to Lead",
  subtitle: "A FREE 3-Day Intro Series for Future Breathwork Facilitators",
  points: [
    "Understand what actually makes a great breathwork teacher (no guru vibes needed)",
    "Learn how the same breath technique can create different results depending on how you guide it",
    "Map out the certification journey with clarity so you know exactly how to go from breathwork lover to confident facilitator",
    "You’ll walk away with insight, structure, and momentum all before spending a cent.",
  ],
  image: "images/1-1.png",
};

export const onlineTestimonials = [
  {
    quote:
      "Having done multiple online courses, this one stood out for its depth and practicality. The teaching section was phenomenal…",
    name: "Macarena Williamson",
    place: "New Zealand",
    course: "Breathwork Teacher Training",
  },
  {
    quote:
      "In addition to my previous yoga trainings, this Yin Yoga teacher training gave me the knowledge to confidently start a Yin class at my studio. I approached this program with little knowledge of Yin and after this program I felt totally prepared to offer Yin Yoga to my clients…",
    name: "Melissa Ryzek",
    place: "Germany",
    course: "Yin Yoga Teacher Training",
  },
  {
    quote: "This course exceeded my expectations. The content and detail really is brilliant…",
    name: "V. Irvine",
    place: "Scotland",
    course: "Meditation Teacher Training",
  },
  {
    quote:
      "This Yoga Mechanics training is full of useful and practical information on yoga and the body! I enjoyed every module, and will be coming back to reference them quite often in the future…",
    name: "Lottie Medvit",
    place: "USA",
    course: "Yoga Mechanics",
  },
  {
    quote:
      "I absolutely loved this course. I learned so much about the benefits of yoga on the mind and body of children and teens…",
    name: "Ellen Freel",
    place: "UK",
    course: "Children & Teens Yoga Teacher Training",
  },
  {
    quote:
      "Interesting and thorough walkthrough of the vagus nerve and how it works in the body. Very informative and applicable to my yoga classes",
    name: "Lærke Bennekow",
    place: "Denmark",
    course: "Understanding the Vagus Nerve & Polyvagal Theory",
  },
];
