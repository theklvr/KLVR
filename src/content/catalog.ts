/* Services and industries. Each entry makes its own page and its own menu item. */

export interface Entry {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  chips: string[];
  parts: { title: string; text: string }[];
  work: string[];
  seoTitle: string;
  seoDescription: string;
  link?: { label: string; href: string };
}

export const services: Entry[] = [
  {
    slug: "branding",
    name: "Branding",
    headline: "Branding that people remember",
    summary:
      "Your brand is what people think of when they hear your name. We work out what that should be with you, then design the logo, colours and words that carry it. When we're done, your business looks and sounds the same everywhere a customer meets it.",
    chips: ["Brand strategy", "Naming", "Logo", "Visual identity", "Brand guidelines", "Rebranding"],
    parts: [
      { title: "Brand strategy", text: "We find out who your customers are, what they care about and why they should pick you. Everything we design after that has a reason behind it." },
      { title: "Logo and identity", text: "We draw a logo and choose colours and type that suit your business. We test them small, because most people will first see them on a phone." },
      { title: "Your voice", text: "We decide how your business should talk, from your website to your WhatsApp replies. It should sound like the people who run it." },
      { title: "Brand guidelines", text: "We put the rules in one simple document. Your team, your printer and any designer you hire later will know how to use the brand." },
    ],
    work: ["tys-tell-your-story", "lasemaroni", "cece-the-designer"],
    seoTitle: "Branding and Logo Design in Lagos, Nigeria | KLVR",
    seoDescription: "KLVR designs brands for businesses in Nigeria and beyond, including strategy, naming, logos, visual identity and brand guidelines.",
  },
  {
    slug: "web-design",
    name: "Web Design",
    headline: "Custom websites that help you grow",
    summary:
      "Most customers will check your website before they ever talk to you. We design and build websites that load fast, work well on every phone and make it easy to say yes. No two of them look the same, because no two businesses are the same.",
    chips: ["Business websites", "Portfolios", "Online stores", "Landing pages", "Redesigns", "Website care"],
    parts: [
      { title: "Business websites", text: "A clear home for your company, with what you do, who you've done it for and how to reach you. You can keep adding to it as the business grows." },
      { title: "Portfolios", text: "For people whose work sells itself. We put your best pieces in front, keep the words short and make booking you simple." },
      { title: "Online stores", text: "Shops that are easy to browse and safe to pay on. We think about the whole journey, from the first product to the delivery message." },
      { title: "Landing pages", text: "One page built to do one job, like selling a product, filling an event or launching something new." },
      { title: "Redesigns", text: "When your website no longer looks like your business, we keep the parts that work and rebuild the rest around them." },
      { title: "Website care", text: "We host it, update it and fix things when they break, so your website keeps working long after launch day." },
    ],
    work: ["lasemaroni", "purifix-photography", "treasurense", "cece-the-designer"],
    seoTitle: "Web Design and Development in Lagos, Nigeria | KLVR",
    seoDescription: "KLVR designs and builds business websites, portfolios, online stores and landing pages for clients in Nigeria and around the world.",
  },
  {
    slug: "content",
    name: "Content",
    headline: "Content that sounds like you",
    summary:
      "People can tell when a business is only posting to fill space. We write from real conversations with you and show the real people and work behind your business. That's how customers begin to feel like they know you before they buy.",
    chips: ["Copywriting", "Photography", "Video", "Motion graphics", "Social media", "Graphic design"],
    parts: [
      { title: "Copywriting", text: "We talk with you first and write from what you said. Your website, captions and emails end up sounding like you on a good day." },
      { title: "Photo and video", text: "We plan and create photos and videos of your team, your place and your work, so customers see what they're really paying for." },
      { title: "Social media", text: "We plan what to post, when to post it and why, so your page has a purpose and people have a reason to follow it." },
      { title: "Graphic design", text: "Flyers, presentations, menus, banners and everything else your customers hold, open or walk past." },
    ],
    work: ["purifix-photography", "lasemaroni", "tys-tell-your-story"],
    seoTitle: "Copywriting, Video and Social Media Content | KLVR",
    seoDescription: "KLVR creates copywriting, photo, video, motion and social media content that sounds like your business and shows your real work.",
  },
  {
    slug: "marketing",
    name: "Marketing",
    headline: "Marketing that reaches the right people",
    summary:
      "Being good at your work is only half of it, because people still have to find you. We help the right customers discover you on Google and social media, then give them a good reason to get in touch. We also tell you honestly what isn't worth paying for.",
    chips: ["SEO", "Google Business", "Campaigns", "Email", "Product launches", "Growth advice"],
    parts: [
      { title: "Search", text: "We set up your website and Google Business profile properly, so people looking for what you sell can find you." },
      { title: "Campaigns", text: "We plan campaigns around one clear goal, like more bookings. We watch the results and change what isn't working." },
      { title: "Launches", text: "We help you decide who should hear about your new product first, what they should see and what happens next." },
      { title: "Growth advice", text: "We look at your business together and agree on where your time and money will do the most good." },
    ],
    work: ["questify", "blocly", "tys-tell-your-story"],
    seoTitle: "Digital Marketing and SEO in Lagos, Nigeria | KLVR",
    seoDescription: "KLVR helps businesses get found with SEO, Google Business profiles, marketing campaigns, product launches and honest growth advice.",
  },
  {
    slug: "software",
    name: "Software",
    headline: "Software built around how you work",
    summary:
      "Many teams still run on paper, spreadsheets and memory until something important gets lost. We build web apps and business systems that fit the way you already work. They're simple enough for your team to use without a long training day.",
    chips: ["Web apps", "Business systems", "Dashboards", "Automation", "Integrations", "New products"],
    parts: [
      { title: "Web apps", text: "We take your idea from a sketch to a product people can sign up for, use and tell others about." },
      { title: "Business systems", text: "Systems for schools, stock, staff and customers, with everything in one place and the right people able to see it." },
      { title: "Automation", text: "We take the tasks your team repeats every day and set them up to happen on their own." },
      { title: "Integrations", text: "We connect the tools you already use, so nobody has to type the same thing twice." },
    ],
    work: ["blocly", "questify"],
    seoTitle: "Custom Software and Web App Development in Nigeria | KLVR",
    seoDescription: "KLVR builds web apps, business systems, dashboards and automation for companies, schools and startups in Nigeria and beyond.",
  },
];

export const industries: Entry[] = [
  {
    slug: "events-and-drone-shows",
    name: "Events & Drone Shows",
    headline: "Drone shows people won't forget",
    summary:
      "TYS, short for Tell Your Story, is KLVR's own drone brand. We put names, logos and stories in the sky for weddings, launches and big celebrations across Nigeria. We design the show around your event, and a licensed partner flies it.",
    chips: ["Drone light shows", "Butterfly drones", "Drone gift boxes", "Weddings", "Brand launches", "Festivals"],
    parts: [
      { title: "Drone light shows", text: "Hundreds of lights come together in the night sky to form a name, a logo or a face that everyone at the event can see." },
      { title: "Butterfly drones", text: "Glowing butterflies fly around the room during an entrance, a first dance or a big moment on stage." },
      { title: "Drone gift boxes", text: "A ring, a key or a gift arrives from the air at just the right time." },
      { title: "Planning it with you", text: "We start with your story, turn it into a show and work with your planner and venue until the night itself." },
    ],
    work: ["tys-tell-your-story"],
    seoTitle: "Drone Light Shows for Events in Nigeria | TYS by KLVR",
    seoDescription: "Drone light shows, butterfly drones and drone gift boxes for weddings, launches and celebrations across Nigeria, from TYS by KLVR.",
    link: { label: "Visit TYS", href: "https://tellyourstory.theklvr.com" },
  },
  {
    slug: "music-and-entertainment",
    name: "Music & Entertainment",
    headline: "Websites and brands for artists",
    summary:
      "Fans want to feel close to the person behind the music. We design websites and visuals that feel like the artist and bring the songs, videos and links into one place. It gives people somewhere to go after the song ends.",
    chips: ["Artist websites", "Visual identity", "Release campaigns", "Cover art", "Press pages"],
    parts: [
      { title: "Artist websites", text: "One home for your music, videos, pictures and links, designed to feel like you and nobody else." },
      { title: "Release campaigns", text: "We help you plan what people see before, during and after a release, so the song doesn't come and go in a day." },
      { title: "Visual identity", text: "A look people can recognise on a cover, a poster or a stage screen." },
    ],
    work: ["lasemaroni"],
    seoTitle: "Artist Websites and Branding for Musicians | KLVR",
    seoDescription: "KLVR designs websites, visual identities and release campaigns for musicians and entertainers in Nigeria and beyond.",
  },
  {
    slug: "creatives",
    name: "Creatives & Portfolios",
    headline: "Portfolios for people who create",
    summary:
      "Photographers, designers and models get hired for what people can see. We build portfolios that let the work lead and make it easy for the right client to get in touch. The website should never be louder than the work.",
    chips: ["Photographers", "Designers", "Models", "Personal brands", "Portfolios"],
    parts: [
      { title: "Portfolios", text: "We help you choose your strongest work and arrange it so visitors understand what you do within seconds." },
      { title: "Personal brands", text: "We help you look and sound like yourself in every place people might find you." },
      { title: "Getting booked", text: "We make sure anyone who likes your work knows exactly how to reach you and what happens next." },
    ],
    work: ["cece-the-designer", "purifix-photography", "treasurense"],
    seoTitle: "Portfolio Websites for Photographers, Designers and Models | KLVR",
    seoDescription: "KLVR builds portfolio websites and personal brands for photographers, designers, models and other creative professionals.",
  },
  {
    slug: "web3-and-startups",
    name: "Web3 & Startups",
    headline: "Helping new products earn trust",
    summary:
      "New products are hard to explain, and it's even harder to get people to trust them. We help startups and Web3 teams design the product, build it and explain it in words anyone can follow. We've done it for our own product too, which is called Blocly.",
    chips: ["Product design", "Web apps", "Launch websites", "Community", "Partnerships"],
    parts: [
      { title: "Product design", text: "We turn your idea into screens and steps that a first-time user can follow without help." },
      { title: "Build and launch", text: "We build a strong first version, put it in front of people and improve it from what they do." },
      { title: "Community and growth", text: "We help you find the right community, partners and creators, and give them something worth talking about." },
    ],
    work: ["questify", "blocly"],
    seoTitle: "Web3 and Startup Product Design and Growth | KLVR",
    seoDescription: "KLVR helps startups and Web3 projects design, build, launch and grow products, with community and partnership support.",
  },
  {
    slug: "small-businesses",
    name: "Small Businesses",
    headline: "Helping small businesses get noticed",
    summary:
      "You may be the best at what you do in your area, but people online don't know that yet. We help you show it, get found and turn visitors into customers. You don't need to be a big company to look like one people can trust.",
    chips: ["Shops", "Restaurants", "Schools", "Clinics", "Event vendors", "Professional services"],
    parts: [
      { title: "Get found", text: "We put your business on Google with the right address, hours, pictures and services, so people nearby can find you." },
      { title: "Look real", text: "We use pictures of your actual shop, staff and work, because people want to know who they're paying." },
      { title: "Show your reviews", text: "We help you ask real customers for reviews and place them where new customers will see them." },
      { title: "Make it easy to buy", text: "We make it easy to call you, message you or place an order without having to search for how." },
    ],
    work: ["purifix-photography", "tys-tell-your-story"],
    seoTitle: "Branding and Websites for Small Businesses in Nigeria | KLVR",
    seoDescription: "KLVR helps small businesses in Nigeria get found on Google, look trustworthy online and turn visitors into customers.",
  },
];

export const servicePath = (e: Entry) => `/services/${e.slug}`;
export const industryPath = (e: Entry) => `/industries/${e.slug}`;
