export interface Testimonial {
  _id: string;
  quote: string;
  author: string;
  role: string;
}

export interface FaqEntry {
  _id: string;
  question: string;
  answer: string;
}

export interface TeamMember {
  _id: string;
  name: string;
  role: string;
  image?: string;
  url?: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

/* What every page knows about an article. */
export interface ArticleSummary {
  slug: string;
  title: string;
  category: string;
  description: string;
  date: string;
  readTime: string;
}

export interface Article extends ArticleSummary {
  intro: string;
  sections: BlogSection[];
  sources?: { title: string; url: string }[];
}
