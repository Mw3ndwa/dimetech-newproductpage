import dynamic from "next/dynamic";
import ABitAboutUs from "./components/a-bit-about-us";
import ContactForm from "./components/common/contact-form";
import HeroSection from "./components/hero";
import LatestNews from "./components/latest-news";
import OurClients from "./components/our-clients";
import OurServices from "./components/our-services";
import OurTeam from "./components/our-team";
import OurStats from "./components/stats";
import { CMS_URL } from "./config";

const CaseStudiesSection = dynamic(() => import("./components/case-studies"), {
  ssr: false,
});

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

interface HomePageData {
  data: {
    services: Service[];
    case_studies: CaseStudy[];
    blogs: Blog[];
    clients: Client[];
  };
}

export default async function Home() {
  const { data } = await getHomepageData();

  return (
    <>
      <HeroSection />
      <OurServices services={data.services} />
      <ABitAboutUs />
      <OurStats />
      <CaseStudiesSection case_studies={data.case_studies} />
      <OurClients clients={data.clients} />
      {/*<OurTeam /> */}
      <LatestNews blogs={data.blogs} />
      <ContactForm />
    </>
  );
}

async function getHomepageData() {
  let url = `${CMS_URL}items/homepage/?fields=*,services.*,case_studies.*,blogs.*,clients.*`;
  const res = await fetch(url, {
    cache: "no-cache",
  });
  const data: HomePageData = await res.json();
  return data;
}
