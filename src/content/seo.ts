import { awards, faq } from "./home";
import { articles } from "./blog";
import { industries, industryPath, servicePath, services, type Entry } from "./catalog";
import { projects, projectCanonical, projectPath } from "./projects";

const SITE_URL = "https://www.theklvr.com";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  canonical: string;
  image: string;
  robots: string;
  jsonLd?: object;
}

export const homeSeo: RouteSeo = {
  path: "/",
  title: "KLVR | Creative Agency in Lagos for Brands People Trust",
  description:
    "KLVR is a creative agency in Lagos, Nigeria for branding, web design, content, marketing and software. We help businesses earn trust that's now hard to find.",
  canonical: `${SITE_URL}/`,
  image: DEFAULT_IMAGE,
  robots: "index, follow",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${SITE_URL}/#organization`,
        name: "KLVR",
        alternateName: ["KLVR Agency", "KLVR Creative Agency", "theklvr"],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.svg`,
        image: DEFAULT_IMAGE,
        description:
          "KLVR is a creative and technology agency started in 2020, working from Lagos, Nigeria and Oklahoma City, USA. It believes that AI has made it easy for every business to look good, so looking good doesn't prove anything anymore, and people trust what feels real and human. KLVR helps businesses avoid AI slop, reach people across the world and build the kind of trust that's now hard to find.",
        email: "klvrcorp@gmail.com",
        telephone: "+2349131352366",
        foundingDate: "2020",
        award: awards.map((a) => a.name),
        numberOfEmployees: { "@type": "QuantitativeValue", value: 15 },
        sameAs: ["https://x.com/theKlvr"],
        brand: { "@type": "Brand", name: "TYS (Tell Your Story)", url: "https://tellyourstory.theklvr.com" },
        subOrganization: {
          "@type": "LocalBusiness",
          "@id": "https://tellyourstory.theklvr.com/#organization",
          name: "TYS (Tell Your Story)",
          alternateName: ["TYS", "Tell Your Story", "TYS Drones"],
          url: "https://tellyourstory.theklvr.com",
          description:
            "TYS designs story-led drone light shows, butterfly drones and drone gift boxes for weddings, proposals, birthdays, launches and celebrations across Nigeria, based in Lagos.",
          address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
          areaServed: ["Nigeria", "Africa"],
          sameAs: ["https://instagram.com/tellyourstory.drones"],
        },
        areaServed: ["Nigeria", "Worldwide"],
        address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
        slogan: "People trust what feels real and human.",
        founder: [
          { "@type": "Person", name: "Saviour", jobTitle: "Co-founder & Technical Lead" },
          { "@type": "Person", "@id": "https://james.theklvr.com/#james", name: "James", alternateName: "Ibrahim Faith Temitope", jobTitle: "Co-founder & Creative Director", url: "https://james.theklvr.com/" },
        ],
        knowsAbout: [
          "Branding",
          "Web design",
          "Building customer trust online",
          "Removing AI slop from business content",
          "Google Business Profile",
          "Search engine optimization",
          "Creative technology",
          "Software development",
          "Website development",
          "Custom software development",
          "Business process automation",
          "Brand identity design",
          "Digital product design",
          "Digital marketing",
          "Brand growth strategy",
          "Strategy, growth and advisory",
          "Web3 ecosystem growth",
          "Community development",
          "Strategic partnerships",
          "Business advisory",
          "Drone light shows and drone experiences (TYS)",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "KLVR",
        url: `${SITE_URL}/`,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: "KLVR | Creative Agency in Lagos for Brands People Trust",
        description:
          "KLVR is a creative agency in Lagos, Nigeria for branding, web design, content, marketing and software. We help businesses earn trust that's now hard to find.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\n+/g, " ") },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
        ],
      },
    ],
  },
};

export const blogIndexSeo: RouteSeo = {
  path: "/blog",
  title: "Blog | KLVR",
  description:
    "Honest writing from KLVR about trust, branding, websites and growing a business.",
  canonical: `${SITE_URL}/blog`,
  image: DEFAULT_IMAGE,
  robots: "index, follow",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/blog#webpage`,
    url: `${SITE_URL}/blog`,
    name: "Blog | KLVR",
    description:
      "Honest writing from KLVR about trust, branding, websites and growing a business.",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  },
};

function page(path: string, title: string, description: string, extra: object[] = []): RouteSeo {
  const canonical = `${SITE_URL}${path}`;
  return {
    path,
    title,
    description,
    canonical,
    image: DEFAULT_IMAGE,
    robots: "index, follow",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${canonical}#webpage`,
          url: canonical,
          name: title,
          description,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
        },
        ...extra,
      ],
    },
  };
}

function entryPage(entry: Entry, path: string, parent: string, parentPath: string): RouteSeo {
  const canonical = `${SITE_URL}${path}`;
  return page(path, entry.seoTitle, entry.seoDescription, [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: parent, item: `${SITE_URL}${parentPath}` },
        { "@type": "ListItem", position: 3, name: entry.name, item: canonical },
      ],
    },
    {
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: entry.name,
      description: entry.seoDescription,
      serviceType: entry.name,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: ["Nigeria", "Worldwide"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: entry.name,
        itemListElement: entry.parts.map((part) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: part.title, description: part.text },
        })),
      },
    },
  ]);
}

export const structureSeo: RouteSeo[] = [
  page("/services", "Services: Branding, Web Design, Content and More | KLVR", "See what KLVR does: branding, web design, content, marketing and software for businesses in Nigeria and around the world."),
  ...services.map((e) => entryPage(e, servicePath(e), "Services", "/services")),
  page("/industries", "Industries We Work With | KLVR", "KLVR works with events, musicians, creatives, startups, Web3 teams and small businesses in Nigeria and around the world."),
  ...industries.map((e) => entryPage(e, industryPath(e), "Industries", "/industries")),
  page("/agency", "About KLVR, a Creative Agency in Lagos | KLVR", "KLVR is a creative and technology agency in Lagos, Nigeria, run by its founders Saviour and James. See what we believe and how we work."),
  page("/careers", "Careers | KLVR", "Work with KLVR, a creative and technology agency in Lagos, Nigeria."),
  page("/contact", "Contact KLVR | Start a Project", "Tell KLVR about your business and what you want more of. We are a creative and technology agency based in Lagos, Nigeria."),
];

export const projectsIndexSeo: RouteSeo = {
  path: "/products",
  title: "Projects & Work | KLVR",
  description:
    "Explore selected KLVR products, client projects and digital work through live website previews and project case studies.",
  canonical: `${SITE_URL}/products`,
  image: DEFAULT_IMAGE,
  robots: "index, follow",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/products#webpage`,
        url: `${SITE_URL}/products`,
        name: "Projects & Work | KLVR",
        description:
          "Selected KLVR products, client projects and digital work with internal project case studies.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/products#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects & Work",
            item: `${SITE_URL}/products`,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/products#projects`,
        name: "KLVR Projects & Work",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}${projectPath(project)}`,
          name: project.name,
        })),
      },
    ],
  },
};

export const projectDetailSeo: RouteSeo[] = projects.map((project) => {
  const canonical = projectCanonical(project);
  const structuredWorkType =
    project.relationshipToKLVR === "owned-product"
      ? "SoftwareApplication"
      : "CreativeWork";

  return {
    path: projectPath(project),
    title: project.seoTitle,
    description: project.seoDescription,
    canonical,
    image: `${SITE_URL}${project.previewImage}`,
    robots: "index, follow",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${canonical}#webpage`,
          url: canonical,
          name: project.seoTitle,
          description: project.seoDescription,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          primaryImageOfPage: `${SITE_URL}${project.previewImage}`,
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumbs`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Projects & Work",
              item: `${SITE_URL}/products`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: project.name,
              item: canonical,
            },
          ],
        },
        {
          "@type": structuredWorkType,
          "@id": `${canonical}#project`,
          name: project.name,
          url: project.liveUrl,
          image: `${SITE_URL}${project.previewImage}`,
          description: project.fullDescription,
          creator:
            project.relationshipToKLVR === "owned-product"
              ? { "@id": `${SITE_URL}/#organization` }
              : undefined,
          provider: { "@id": `${SITE_URL}/#organization` },
          applicationCategory:
            structuredWorkType === "SoftwareApplication"
              ? project.category
              : undefined,
        },
      ],
    },
  };
});

export const blogPostSeo: RouteSeo[] = articles.map((post) => ({
  path: `/blog/${post.slug}`,
  /* Google cuts long titles, so the name only goes on when there is room for it. */
  title: post.title.length > 58 ? post.title : `${post.title} | KLVR`,
  description: post.description,
  canonical: `${SITE_URL}/blog/${post.slug}`,
  image: DEFAULT_IMAGE,
  robots: "index, follow",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: DEFAULT_IMAGE,
    datePublished: post.date,
    author: { "@type": "Organization", name: "KLVR", url: `${SITE_URL}/` },
    publisher: { "@type": "Organization", name: "KLVR", url: `${SITE_URL}/` },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  },
}));

export const notFoundSeo: RouteSeo = {
  path: "/404",
  title: "Page Not Found | KLVR",
  description: "The page you requested could not be found on the KLVR website.",
  canonical: `${SITE_URL}/404`,
  image: DEFAULT_IMAGE,
  robots: "noindex, follow",
};

export const publicRoutes: RouteSeo[] = [
  homeSeo,
  ...structureSeo,
  projectsIndexSeo,
  ...projectDetailSeo,
  blogIndexSeo,
  ...blogPostSeo,
];

export function getRouteSeo(path: string): RouteSeo {
  return (
    publicRoutes.find((route) => route.path === path) ??
    (path === "/404" ? notFoundSeo : { ...notFoundSeo, path })
  );
}
