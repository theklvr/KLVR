/* Words and numbers used across the site. */

export const CONTACT_EMAIL = "klvrcorp@gmail.com";

export const PHONE = "+234 913 135 2366";
export const PHONE_HREF = "tel:+2349131352366";
export const WHATSAPP = `https://wa.me/2349131352366?text=${encodeURIComponent("Hi KLVR, I'd like to talk about a project.")}`;
export const locations = ["Lagos, Nigeria", "Oklahoma City, USA"];

/* Numbers from James, 26 December 2026. Add a client rating here once there is a public source for it. */
export const STARTED = 2020;
const years = String(new Date().getFullYear() - STARTED);
export const numbers = [
  { number: "83", text: "projects completed by our team, from logos to full websites" },
  { number: years, text: "years of helping businesses look and work better" },
  { number: "15", text: "people who design, write, build and market" },
];
export const stats = [
  { title: "Clients", number: "55+", text: "They're artists, creatives, startups and growing businesses. We'd rather work with someone for years than finish one job and disappear." },
  { title: "Services", number: "05", text: "Bigger projects need more than one skill, so our designers, writers, developers and marketers work on them together." },
  { title: "Talents", number: "15", text: "We're a small team on purpose. The people you talk to are the same people who do the work." },
];
export const awards = [
  { name: "Top Innovator, Federal University Lokoja (FUL)", kind: "Recognition" },
  { name: "Website of the Day", kind: "Award" },
];

export const strip = [
  "Creative and technology agency started in 2020",
  "83 projects completed by our team",
  "Working from Lagos and Oklahoma City",
  "Named Top Innovator by Federal University Lokoja",
  "Drone shows across Nigeria by TYS",
];

/* What KLVR believes, in James's words. This is the centre of everything the site says. */
export const belief =
  "AI has made it easy for every business to look good, so looking good doesn't prove anything anymore. The bar for quality is now very high, and people trust what feels real and human. Don't lose your customers' trust over AI slop you could have avoided. Join us at KLVR, and let's take your business to people across the world and build the kind of trust that's now hard to find.";
export const beliefShort = "Looking good doesn't prove anything anymore. People trust what feels real and human.";

export const intro = {
  home: "KLVR is a creative and technology agency that started in 2020. We design brands, build websites and software, and create content for businesses, artists and startups. We do all of it for one reason, which is to help people trust the business behind the screen.",
  services: "Some clients come to us for one thing, like a logo or a website. Others hand us the whole job, from the brand to the marketing. Either way, you get one team that knows your business and cares how it turns out.",
  industries: "A musician and a school don't need the same website, and they don't talk to people the same way. We take time to learn how your industry works and what your customers worry about before we design anything.",
  agency: "KLVR started in 2020 and has grown into a team of 15 designers, writers, developers and marketers. We work from Lagos and Oklahoma City with artists, startups and growing businesses that want people to trust them.",
  careers: "We're a small team that takes the work seriously and enjoys doing it together. If you care about details and you're honest about your work, we'd like to know you.",
};

export const process = [
  { title: "Listen", tabs: [
    ["Your story", "We begin with a long conversation. You tell us how the business started, who your customers are and what you want more of, and we write down the way you say it."],
    ["Your customers", "We look at your website, pages and reviews the way a new customer would, and note the moments that would make them stop trusting you."],
    ["One goal", "We agree on one goal for the project, like more bookings or more calls. It helps us decide what matters and what can wait."] ] },
  { title: "Design", tabs: [
    ["First ideas", "We sketch a few directions and explain the thinking behind each one. You pick what feels right, and we build from there."],
    ["Words and pictures", "Writing and design happen together. We use your real words, people and work, so the design has something true to hold."],
    ["Your feedback", "You see the work while it's still easy to change. Tell us plainly what feels wrong and we'll fix it."] ] },
  { title: "Build", tabs: [
    ["Making it work", "We build what we agreed and keep it fast, simple and easy to update. You can follow along from a private link."],
    ["Testing", "We test on small phones, slow networks and different browsers, because that's how many of your customers will see it."],
    ["Launch", "We check every link, form and page before it goes out, then we launch it with you."] ] },
  { title: "Support", tabs: [
    ["Updates", "Your business will keep changing after launch. We're around to update things, answer questions and add what you need next."],
    ["Watching results", "We check whether the work is moving you closer to the goal we agreed on, and we tell you the truth about it."],
    ["Training", "We show your team how to use everything, so you don't need to call us for every small change."] ] },
];
export const path = [
  ["Listen", "Understand", "We ask about your business, your customers and what has or hasn't worked before. We don't open a design tool until we understand the problem."],
  ["Plan", "Agree", "We write down the goal, what we'll make, how long it should take and what it will cost. You'll know all of it before the work begins."],
  ["Design", "Review", "We show you early versions and explain our choices. You tell us what you think, and we keep going until it feels like your business."],
  ["Build", "Test", "We turn the design into the finished thing and try hard to break it before your customers can."],
  ["Launch", "Support", "We put it out together and stay close afterwards, because the first few weeks always teach us something."],
];

export const faq = [
  { q: "What does KLVR do?", a: "KLVR is a creative and technology agency. We do branding, web design, content, marketing and software, and we create drone shows for events through our own brand, TYS.\n\nWhat ties it together is trust. AI has made it easy for every business to look good, so we help you show what's real about yours.", img: "/images/projects/lasemaroni.webp" },
  { q: "What makes KLVR different from other agencies?", a: "We believe looking good doesn't prove anything anymore, and that people trust what feels real and human. So we start with your story, your people and your actual work.\n\nYou'll also deal with the people doing the work, including our founders, Saviour and James.", img: "/images/projects/questify.webp" },
  { q: "Who does KLVR work with?", a: "We work with artists, photographers, designers, models, startups, Web3 teams and small businesses. Our work matters most when customers need to trust you before they pay.", img: "/images/projects/purifix-photography.webp" },
  { q: "How do I start a project with KLVR?", a: "Fill in the form on this page, call us or send an email to klvrcorp@gmail.com. Tell us what your business does and what you want more of.\n\nWe'll talk it through with you, agree on a goal, a plan and a price, and then begin.", img: "/images/projects/cece-the-designer.webp" },
  { q: "Where is KLVR based?", a: "KLVR is a creative agency based in Lagos, Nigeria. We also work from Oklahoma City in the United States, and we take on projects from anywhere in the world.", img: "/images/projects/blocly.webp" },
];

export const interests = ["Branding", "Web Design", "Content", "Marketing", "Software", "Graphic Design", "Video Production", "Drone Shows", "Other"];
export const clients = ["Làse Maroni", "Cece", "Purifix", "Treasure", "Questify", "Rapid Alex"];

export const tags: Record<string, string> = {
  lasemaroni: "Web Design / Music",
  "cece-the-designer": "Web Design / Portfolio",
  "purifix-photography": "Web Design / Photography",
  treasurense: "Web Design / Portfolio",
  questify: "Web Design / Web3",
  birdie: "Software / Education",
  blocly: "Software / Web3",
  "tys-tell-your-story": "Branding / Web Design / Events",
};
export const workTitles: Record<string, string> = {
  lasemaroni: "Làse Maroni Website Design",
  "cece-the-designer": "Cece the Designer",
  "purifix-photography": "Purifix Photography Website",
  treasurense: "Treasure Model Portfolio",
  questify: "Questify Website Design",
  birdie: "Birdie Study App",
  blocly: "Blocly Web3 Platform",
  "tys-tell-your-story": "TYS Drone Show Branding & Website",
};
export const workOrder = Object.keys(tags);
