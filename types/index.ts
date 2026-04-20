export type Globals = {
  title: string;
  description: string;
  keywords: string;
};

export type AbitAboutUs = {
  thumbnail: string;
  title: string;
  description: string;
};

export type WhyUs = {
  thumbnail: string;
  title: string;
  sub_title: string;
  description: string;
};

export type Terms = {
  content: string;
};
export type PrivacyPolicy = {
  content: string;
};

export interface Testimonial {
  profile_pic: string;
  name: string;
  position: string;
  description: string;
}

export interface OurProcess {
  icon: string;
  title: string;
  description: string;
}

export interface Blog {
  slug: string;
  date_created: string;
  thumbnail: string;
  title: string;
  content?: string;
}

export interface CaseStudiesType {
  slug: string;
  company_name: string;
  excerpt: string;
  framework: string;
  category: string;
  live_link: string;
  company_logo: string;
  showcase_image: string;
  challenge?: string;
  solution?: string;
  result?: string;
}

export interface ServiceHero {
  thumbnail: string;
  title: string;
  description: string;
}

export interface ServiceTab {
  id: number;
  title: string;
  icon: string;
  thumbnail: string;
  description: string;
  video: string;
}

export interface Service {
  slug: string;
  title: string;
  display_image_in_cards: string;
  date_created: string;
  excerpt: string;
}

export interface CaseStudy {
  slug: string;
  company_name: string;
  excerpt: string;
  framework: string | null;
  category: string;
  live_link: string;
  company_logo: string;
  showcase_image: string;
}

export interface Blog {
  slug: string;
  date_created: string;
  thumbnail: string;
  title: string;
}
export interface Client {
  id: number;
  logo: string;
}

export interface HomePageType {
  services: Service[];
  case_studies: CaseStudy[];
  blogs: Blog[];
  clients: Client[];
}
export interface Product {
  id: number;
  productName: string;
  category: string;
  description: string;
  productImage: string;
  productLogo: string;
  externalURL: string;
  type: string;
  patnerWebsite: string;
}