// Home page content, verbatim from docs/source-audit/content/pages/home.md
// (and the matching course page leads for the programme tabs).
// Image paths are relative to docs/source-audit/original-assets/.

export const heroLead =
  "At Loka Yoga School, we offer an enriching yoga teacher training in Bali. This is an experience that combines ancient yogic wisdom with modern teaching methodologies, truly embracing our motto “Where Science Meets Spirituality”.";

export const lokaMeaning =
  "Loka: 'World', 'Universe', 'Plane', 'Realm'. Loka can also mean 'a state of light', 'heaven' or 'the ascension of the soul'.";

export const programmes = [
  {
    key: "200hr",
    tab: "200hr Bali",
    // 200-hour-yoga-teacher-training.md H1 (part before " - ") and lead paragraph
    title: "200-hour Yoga Teacher Training in Bali",
    text: "Loka Yoga School offers the most immersive 200-hour yoga teacher training in Bali. A 28-day residential certification in Kedungu, set among emerald rice fields and steps from the ocean.",
    href: "/teacher-training-bali",
    image: "images/DSC_3428.jpg",
  },
  {
    key: "100hr",
    tab: "100hr Advanced",
    // 100-hour-yoga-teacher-training.md H1 and lead paragraph (first sentence)
    title: "100-Hour Advanced Yoga Teacher Training in Bali",
    text: "Join the entire team of experts at Loka Yoga School for 10 incredible days immersing yourself in the yogic lifestyle, helping build your confidence as a teacher, dive deeper in your knowledge, awareness and understanding of all aspects of this ancient tradition and develop your success in the business of teaching.",
    href: "/teacher-training-bali?programme=100",
    image: "images/YC_3280-1.jpg",
  },
  {
    key: "hybrid",
    tab: "Hybrid",
    // hybrid-200hr-ytt.md H1 and lead lines
    title: "Hybrid 200hr YTT Yoga Teacher Training",
    text: "This is our complete 200-hour curriculum, the same Yoga Alliance certificate. Now delivered in a way to help busy people like YOU... 180 hours online at your own pace, then 5 days with us in Bali (or other places around the world)!",
    href: "/hybrid-teacher-training",
    image: "images/DSC_3342.jpg",
  },
  {
    key: "online",
    tab: "Online",
    // home.md S1 card "Online Trainings"
    title: "Online Trainings",
    text: "Internationally certified courses, led by experts, taking you on a journey of transformation and setting you up for success, no matter where in the world you are!",
    href: "/online-courses",
    image: "images/YC_08699.jpg",
  },
  {
    key: "retreats",
    tab: "Retreats",
    // home.md S1 card "Retreats"
    title: "Retreats",
    text: "Join us in amazing locations around the world to travel in a safe, supportive group and practice, breathe, connect, explore and invest in yourself. It’s time to reTREAT yourself!!",
    href: "/retreats",
    image: "images/YC_1155.jpg",
  },
];

export const founders = {
  title: "Meet our founders",
  text: "Our team comprises practitioners committed to our fields of expertise. By dedicating our lives to our self-practice and development, we have gained the ability to aid others in taking the next step on their journey. Every training is designed to have a completely interactive experience, allowing our students to study the ‘map’ of yogic, meditation or breathwork teachings and explore the ‘territory’ internally through deep practices that will be closely facilitated. Our courses ensure the graduates will teach from a place of true experiential wisdom rather than borrowed knowledge from books.",
  people: [
    {
      name: "Taryn",
      text: "Taryn is an E-RYT 500 lead trainer with over 18,000 hours of international teaching experience, specialising in Yoga Philosophy and offering creative, progressive sequencing that bridges the gap between physical mastery and deep spiritual philosophy.",
    },
    {
      name: "Yann",
      text: "Yann is an anatomy and physiology expert with an elite medical background in cardiac surgery and emergency paramedicine. A dedicated yogi passionate in empowering yoga teachers with a scientific, life-saving understanding of the human body (delivered with a fun sense of humour!).",
    },
  ],
  image: "images/YC_08801.jpg",
};

export const shala = {
  title: "Our Space: Bali Yoga Shala",
  paragraphs: [
    "This stunning yoga shala is nestled amidst lush rice fields, offering breathtaking ocean views.",
    "With large floor-to-ceiling windows, ample ceiling fans, open windows, air-conditioning and the best sound and lighting you could ever hope for, our new yoga shala ensures maximum comfort.",
  ],
  images: [
    "images/DSC_0444_1.jpg",
    "images/DSC_0438_1-1.jpg",
    "images/DSC_0409_1-1.jpg",
  ],
};

// home.md S3 "Written Graduate Testimonials"; topic = group heading they sit under.
export const testimonials = [
  {
    quote: "What a WONDERFUL Course! Clearly explained, step-by-step units of content, which build to become a thoroughly comprehensive, Breathwork Teacher Training Course…",
    name: "Robert Michael Horton",
    place: "Australia",
    topic: "ABOUT THE COURSE STRUCTURE",
  },
  {
    quote: "Loka Yoga’s Meditation Teacher training exceeded my expectations. It offered a beautiful balance between traditional meditation wisdom and modern, relatable guidance…",
    name: "Kelly Crawford",
    place: "USA",
    topic: "ABOUT THE COURSE STRUCTURE",
  },
  {
    quote: "Everything I was looking for in a 200hr YTT was fulfilled at Loka Yoga School. The teachers at Loka Yoga school have an extensive knowledge and truly practice and live what they teach…",
    name: "Olga Hammel",
    place: "Germany",
    topic: "ABOUT TARYN & YANN",
  },
  {
    quote: "My heart goes out to the teachers Taryn and Yann, who make a dream team, and I am beyond grateful to have come all the way from Costa Rica to Bali for their teachings. Thank you for teaching me so much and supporting me in my personal growth…",
    name: "Anne S",
    place: "Denmark",
    topic: "ABOUT TARYN & YANN",
  },
  {
    quote: "I really appreciated Yann’s teachings in the anatomy section being simple, yet thorough, detailed and informative. It wasn’t too overwhelming but very useful…",
    name: "Justice Zweygardt",
    place: "USA",
    topic: "ABOUT ANATOMY",
  },
  {
    quote: "The online Breathwork Teacher Training was really in-depth and practical. I really loved the clear explanation of how the respiratory system works, plus the focus on benefits and contraindications for each technique…",
    name: "Katarzyna Zapisek",
    place: "Poland",
    topic: "ABOUT ANATOMY",
  },
];

export const featuredQuote = {
  quote: "My time at Loka Yoga school will be forever etched in my soul as one of the best experiences I’ve had.",
  name: "Sophie Stephens",
  place: "Australia",
};

// "AS SEEN ON" logos; names from the manifest alt_text column.
export const press = [
  { name: "Honeycombers", image: "logos/press-accreditation/el-image_Logo-Yoga-Alliance.jpg" },
  { name: "Yoga Alliance", image: "logos/press-accreditation/el-image_Logo-Yoga-Alliance-1.jpg" },
  { name: "Just One Way Ticket", image: "logos/press-accreditation/el-image_Logo-Yoga-Alliance-2.jpg" },
  { name: "Jetset Christina", image: "logos/press-accreditation/el-image_Logo-Yoga-Alliance-3.jpg" },
];
