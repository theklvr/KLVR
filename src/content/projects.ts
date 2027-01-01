export type ProjectRelationship =
  | "owned-product"
  | "client-project"
  | "collaboration";

export type Project = {
  id: string;
  slug: string;
  name: string;
  liveUrl: string;
  appUrl?: string;
  previewImage: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  overview: string[];
  services: string[];
  technologies?: string[];
  year?: number;
  industry?: string;
  relationshipToKLVR?: ProjectRelationship;
  seoTitle: string;
  seoDescription: string;
};

const SITE_URL = "https://www.theklvr.com";

export const projects: Project[] = [
  {
    id: "project-tys",
    slug: "tys-tell-your-story",
    name: "TYS: Tell Your Story",
    liveUrl: "https://tellyourstory.theklvr.com",
    previewImage: "/images/projects/tys.webp",
    category: "Drone experiences website",
    shortDescription:
      "TYS is KLVR's drone experiences service for events: light shows, butterfly drones and drone gift boxes, presented through a luxury, video-led website.",
    fullDescription:
      "TYS (Tell Your Story) is a KLVR service that creates drone experiences for weddings, birthdays, proposals, brand launches and public celebrations across Nigeria. KLVR built the brand and the multi-page website, from the dotted constellation logo to the booking flow.",
    overview: [
      "TYS was created around one idea: the best celebrations are remembered for a single moment, so the business sells the moment, not the technology. The brand uses a dotted constellation logo in which every dot is a drone, with one amber lead drone where the arms of the Y meet.",
      "The website is designed to feel like a luxury events brand rather than a tech company: serif headings with a script accent, full-bleed video on every page, an imagine-it-at-your-event section for each experience, an opt-in soundtrack and an enquiry form that saves bookings securely. It covers three experiences: drone light shows (flown with a licensed operating partner), butterfly drones and drone gift boxes.",
    ],
    services: [
      "Brand identity and logo",
      "Website design and development",
      "Copywriting and content",
      "Video editing and media optimisation",
      "Booking and enquiry system",
    ],
    technologies: ["Next.js", "Tailwind CSS", "Supabase", "Vercel"],
    year: 2026,
    industry: "Events and experiences",
    relationshipToKLVR: "owned-product",
    seoTitle: "TYS: Tell Your Story | Projects & Work | KLVR",
    seoDescription:
      "TYS is a KLVR service creating drone light shows, butterfly drones and drone gift boxes for events in Nigeria. See the brand, the website and the live site.",
  },
  {
    id: "project-birdie",
    slug: "birdie",
    name: "Birdie",
    liveUrl: "https://birdie.theklvr.com",
    appUrl: "https://birdie.theklvr.com/downloads/birdie.apk",
    previewImage: "/images/projects/birdie.webp",
    category: "Study app",
    shortDescription:
      "Birdie is KLVR's own study app. Students add their notes, slides and lecture recordings, and Birdie teaches them from that material one goal at a time.",
    fullDescription:
      "Birdie is KLVR's own study app. Students add their notes, slides and lecture recordings, and Birdie teaches them from that material one goal at a time.",
    overview: [
      "Birdie started as a small app that James made to help his siblings study. Their friends began using it too, so we kept building it and it's now one of our own products.",
      "It turns a course into a study path, asks questions as you go and only moves on when you've understood. It also solves problems step by step and keeps your course chats and timetable in one place.",
      "We gave it a new look at the end of 2026. Every course is now an object you can recognise, like a pile of books or a pair of dice, and there are very few words on each screen. A weaver bird sits in the middle, and you tap it whenever you need help.",
    ],
    services: ["Product strategy", "Interface design", "Web application development"],
    technologies: ["Next.js", "Supabase", "Vercel"],
    industry: "Education technology",
    relationshipToKLVR: "owned-product",
    seoTitle: "Birdie Study App | Projects & Work | KLVR",
    seoDescription:
      "Birdie is KLVR's own study app. Students add their notes, slides and lecture recordings, and Birdie teaches them from that material one goal at a time.",
  },
  {
    id: "project-blocly",
    slug: "blocly",
    name: "Blocly",
    liveUrl: "https://blocly.click",
    previewImage: "/images/projects/blocly.webp",
    category: "Web3 learning platform",
    shortDescription:
      "Blocly is our own product. It teaches people Web3 through structured courses, interactive lessons and a certificate.",
    fullDescription:
      "Blocly is our own product. It teaches people Web3 through structured courses, interactive lessons and a certificate.",
    overview: [
      "Learning Web3 can be confusing because most of the information is scattered and written for people who already understand it. Blocly puts it into courses you can follow from the beginning.",
      "We came up with the product, designed it and built it ourselves.",
    ],
    services: ["Product strategy", "Interface design", "Web application development"],
    technologies: ["Web application"],
    industry: "Education technology",
    relationshipToKLVR: "owned-product",
    seoTitle: "Blocly | Projects & Work | KLVR",
    seoDescription:
      "Blocly is our own product. It teaches people Web3 through structured courses, interactive lessons and a certificate.",
  },
  {
    id: "project-questify",
    slug: "questify",
    name: "Questify",
    liveUrl: "https://questifyio.com",
    previewImage: "/images/projects/questify.webp",
    category: "Paid tasks platform",
    shortDescription:
      "Questify is a platform where brands post paid tasks and creators complete them to earn and build a portfolio.",
    fullDescription:
      "Questify is a platform where brands post paid tasks and creators complete them to earn and build a portfolio.",
    overview: [
      "Brands and project teams write a task, set the reward and the deadline, and pick from the entries they get. Creators can do writing, design, video or social media tasks and keep the work as proof of what they can do.",
    ],
    services: ["Digital product support", "Website experience", "Project presentation"],
    industry: "Creator economy",
    relationshipToKLVR: "client-project",
    seoTitle: "Questify | Projects & Work | KLVR",
    seoDescription:
      "Questify is a platform where brands post paid tasks and creators complete them to earn and build a portfolio.",
  },
  {
    id: "project-lasemaroni",
    slug: "lasemaroni",
    name: "Làse Maroni",
    liveUrl: "https://lasemaroni.vercel.app/",
    previewImage: "/images/projects/lasemaroni.webp",
    category: "Artist website",
    shortDescription:
      "Làse Maroni is a rapper, singer and sound engineer. We built the website that brings his music, videos and story together.",
    fullDescription:
      "Làse Maroni is a rapper, singer and sound engineer. We built the website that brings his music, videos and story together.",
    overview: [
      "The design is loud on purpose. His name fills the screen, his photo stands right in the middle of it, and handwritten notes keep it personal, because a musician's website should feel like the person making the music.",
    ],
    services: ["Website design", "Frontend development", "Digital presentation"],
    industry: "Music",
    relationshipToKLVR: "client-project",
    seoTitle: "Làse Maroni | Projects & Work | KLVR",
    seoDescription:
      "Làse Maroni is a rapper, singer and sound engineer. We built the website that brings his music, videos and story together.",
  },
  {
    id: "project-purifix-photography",
    slug: "purifix-photography",
    name: "Purifix Photography",
    liveUrl: "https://purifix-photography.vercel.app/",
    previewImage: "/images/projects/purifix-photography.webp",
    category: "Photography portfolio",
    shortDescription:
      "Purifix is a photography studio. We built a portfolio that lets the photos do most of the talking.",
    fullDescription:
      "Purifix is a photography studio. We built a portfolio that lets the photos do most of the talking.",
    overview: [
      "When you hire a photographer, the pictures are the proof. So the website opens on a full-screen portrait, keeps the words short, and gives visitors a clear way to book.",
    ],
    services: ["Portfolio website", "Visual presentation", "Frontend development"],
    industry: "Photography",
    relationshipToKLVR: "client-project",
    seoTitle: "Purifix Photography | Projects & Work | KLVR",
    seoDescription:
      "Purifix is a photography studio. We built a portfolio that lets the photos do most of the talking.",
  },
  {
    id: "project-treasurense",
    slug: "treasurense",
    name: "Treasurense",
    liveUrl: "https://treasurense.vercel.app/",
    previewImage: "/images/projects/treasurense.webp",
    category: "Model portfolio",
    shortDescription:
      "Treasure is a model. We built her portfolio to feel like opening the first issue of a magazine.",
    fullDescription:
      "Treasure is a model. We built her portfolio to feel like opening the first issue of a magazine.",
    overview: [
      "It opens on a black and white cover with her name across it, marked as Issue No. 01. The rest of the website follows the same idea, so a casting team gets a feel for her before they read anything.",
    ],
    services: ["Personal website", "Creative direction support", "Frontend development"],
    industry: "Modelling",
    relationshipToKLVR: "client-project",
    seoTitle: "Treasurense | Projects & Work | KLVR",
    seoDescription:
      "Treasure is a model. We built her portfolio to feel like opening the first issue of a magazine.",
  },
  {
    id: "project-cece-the-designer",
    slug: "cece-the-designer",
    name: "Cece the Designer",
    liveUrl: "https://cece-the-desinger.vercel.app/",
    previewImage: "/images/projects/cece-the-designer.webp",
    category: "Designer portfolio",
    shortDescription:
      "Cece is a graphic and brand designer. We built her a portfolio that is as bold as her work.",
    fullDescription:
      "Cece is a graphic and brand designer. We built her a portfolio that is as bold as her work.",
    overview: [
      "Designers are hard to build for because they notice everything. We went with big type, a dark background and one bright green, and kept the focus on her identity, packaging and digital work.",
    ],
    services: ["Designer portfolio", "Website experience", "Frontend development"],
    industry: "Design",
    relationshipToKLVR: "client-project",
    seoTitle: "Cece the Designer | Projects & Work | KLVR",
    seoDescription:
      "Cece is a graphic and brand designer. We built her a portfolio that is as bold as her work.",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug) ?? null;
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}

export function projectPath(project: Project) {
  return `/projects/${project.slug}`;
}

export function projectCanonical(project: Project) {
  return `${SITE_URL}${projectPath(project)}`;
}

export function relationshipLabel(relationship?: ProjectRelationship) {
  if (relationship === "owned-product") return "KLVR owned product";
  if (relationship === "client-project") return "Client project";
  if (relationship === "collaboration") return "Collaboration";
  return undefined;
}
