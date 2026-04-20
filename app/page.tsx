import { AbitAboutUs, ContactForm } from "@/components/common";
import {
  Clients,
  Hero,
  LatestNews,
  OurServices,
  OurStats,
} from "@/components/home";
import { getHomepage } from "@/content/queries";
import CaseStudiesClient from "@/components/home/case-studies-client";

export default async function Home() {
  const data = await getHomepage();
  return (
    <>
      <Hero />
      <OurServices services={data.services} />
      <AbitAboutUs />
      <OurStats />
      <CaseStudiesClient case_studies={data.case_studies} />
      <Clients clients={data.clients} />
      <LatestNews blogs={data.blogs} />
      <ContactForm mt="6rem" />
    </>
  );
}