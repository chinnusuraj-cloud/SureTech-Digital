export interface ServiceDetail {
  id: string;
  title: string;
  category: 'digital-marketing' | 'social-growth' | 'web-solutions';
  categoryLabel: string;
  shortDesc: string;
  overview: string;
  benefits: string[];
  workProcess: {
    step: number;
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  stats: {
    label: string;
    value: string;
  }[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Website Development' | 'Marketing Campaign' | 'Growth Case Study' | 'Client Success';
  client: string;
  description: string;
  image: string;
  metrics: string;
  tags: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  linkedin?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  image: string;
  excerpt: string;
  content: string;
  readTime: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  image: string;
  rating: number;
  quote: string;
}
