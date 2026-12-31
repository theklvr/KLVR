import type {
  FaqEntry,
  TeamMember,
  Testimonial,
} from "./types";

export const testimonials: Testimonial[] = [
  {
    _id: "testimonial-rapid-alex",
    quote:
      "Bro, they turned my site into something that actually feels like my sound. I didn't expect to love a website this much.",
    author: "Rapid Alex",
    role: "Musician",
  },
  {
    _id: "testimonial-treasure",
    quote:
      "My site finally looks like what's actually in my head. People stop and ask who built it, every time.",
    author: "Treasure",
    role: "Model",
  },
  {
    _id: "testimonial-cece",
    quote:
      "I'm a designer myself, so I notice everything. KLVR nailed the details I usually have to fight other devs for.",
    author: "Cece",
    role: "Designer",
  },
];

export const faqItems: FaqEntry[] = [
  {
    _id: "faq-what",
    question: "What does KLVR do?",
    answer:
      "KLVR helps businesses earn trust online. We write your story the way you really talk, use real photos and honest reviews, set you up so people can find you on Google, and design the brand and website that carry it all. We also build software, run marketing and create drone shows for events through TYS.",
  },
  {
    _id: "faq-trust",
    question: "How can I make my business look trustworthy online?",
    answer:
      "Start by showing what's real. Use photos of your own team and work, say clearly what you do and where you do it, put up reviews from actual customers, and make it easy to reach a person. If a sentence on your website could also sit on your competitor's website, change it.",
  },
  {
    _id: "faq-who",
    question: "Who do you work with?",
    answer:
      "We work with small businesses, startups, creatives and organizations. It makes the most difference for businesses where people have to trust you before they pay, like event vendors, schools, clinics and professional services.",
  },
  {
    _id: "faq-google",
    question: "Can you put my business first on Google?",
    answer:
      "Nobody can honestly promise you that, and you should be careful with anyone who does. What we can do is make your business easy for Google and AI assistants to understand, and give them real, useful information to show people.",
  },
  {
    _id: "faq-where",
    question: "Where is KLVR based?",
    answer:
      "KLVR is based in Lagos, Nigeria. We work with businesses across Nigeria and in other countries.",
  },
  {
    _id: "faq-start",
    question: "How do we start?",
    answer:
      "Send us an email and tell us what your business does and what you want more of. We'll talk about it with you, agree on one goal and a price, and only then start working.",
  },
];

export const teamMembers: TeamMember[] = [
  {
    _id: "team-saviour",
    name: "Saviour",
    role: "Co-founder & Technical Lead",
  },
  {
    _id: "team-james",
    name: "James",
    role: "Co-founder & Creative Director",
    url: "https://james.theklvr.com",
  },
];

export const products = [
  {
    name: "TYS: Tell Your Story",
    href: "https://tellyourstory.theklvr.com",
    description:
      "TYS is KLVR's drone experiences service for events: drone light shows, butterfly drones and drone gift boxes across Nigeria.",
  },
  {
    name: "Birdie",
    href: "https://birdie.theklvr.com",
    description:
      "Birdie is KLVR's study app. It teaches students from their own notes, slides and lecture recordings, and it keeps their class chats and timetable in the same place.",
  },
  {
    name: "Blocly",
    href: "https://blocly.click",
    description:
      "Blocly is a KLVR product that teaches people Web3 through structured courses and lessons.",
  },
];
