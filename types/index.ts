export interface CaseStudiesType {
  slug: string;
  company_name: string;
  excerpt: string;
  framework: string;
  category: string;
  live_link: string;
  company_logo: string;
  showcase_image: string;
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
  framework: string;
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

export interface HomePageData {
  data: {
    services: Service[];
    case_studies: CaseStudy[];
    blogs: Blog[];
    clients: Client[];
  };
}
