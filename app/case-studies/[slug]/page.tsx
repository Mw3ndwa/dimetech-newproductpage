import CommonHero from "@/app/components/common/common-hero";
import React from "react";
import CSDetailContent from "./components/cs-detail";
import ContactForm from "@/app/components/common/contact-form";

const singleCaseStudy = {
  portfolioExcerpt:
    "The Cafric Rehabilitation Center is an organization that provides drug and alcohol addiction treatment services. They wanted to create a website to increase awareness of their services and make it easy for potential clients to learn more about their program and how to get help.",
  portfolioCase:
    "<p>The Cafric Rehabilitation Center is an organization that provides drug and alcohol addiction treatment services. They wanted to create a website to increase awareness of their services and make it easy for potential clients to learn more about their program and how to get help.</p>",
  portfolioTitle: "Cafric International",
  portfolioImage: "9fe7740d-ef37-4cbb-9c81-95590d3eb70b",
  id: 1,
  slug: "cafric-international",
  tech: "Craft CMS",
  industry: "Healthcare",
  link: "https://cafric.org",
  companyFav: {
    id: "eaa9c254-fc65-4147-b199-6e0dae777f08",
  },
};

const CaseStudyDetailPage = () => {
  return (
    <>
      <CommonHero title={singleCaseStudy.portfolioTitle} />
      <CSDetailContent content={singleCaseStudy} />
      <ContactForm />
    </>
  );
};

export default CaseStudyDetailPage;
