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
import { notFound } from "next/navigation";
import axios from "axios";

const CaseStudiesSection = dynamic(
  () => import("../components/home/case-study"),
  {
    ssr: false,
  }
);

export default async function Home() {
  const data = await getHomepageData();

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

  try {
    const res = await axios.get(url);

    const data: HomePageData = res.data;

    return data.data;
  } catch (error) {
    console.error("Error fetching homepage data", error);
    return notFound();
  }
}
