import { ContactForm } from "@/components/common";
import {
  AboutUs,
  Clients,
  Hero,
  LatestNews,
  OurServices,
  OurStats,
} from "@/components/home";
import { CMS_URL } from "@/config";
import { HomePageData } from "@/types";
import dynamic from "next/dynamic";

const CaseStudiesSection = dynamic(
  () => import("../components/home/case-study"),
  {
    ssr: false,
  }
);

export default async function Home() {
  const { data } = await getHomepageData();

  return (
    <>
      <Hero />
      <OurServices services={data.services} />
      <AboutUs />
      <OurStats />
      <CaseStudiesSection case_studies={data.case_studies} />
      <Clients clients={data.clients} />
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
