import CommonHero from "@/app/components/common/common-hero";
import React from "react";
import CSDetailContent from "./components/cs-detail";
import ContactForm from "@/app/components/common/contact-form";
import { CMS_URL } from "@/app/config";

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

interface Props {
  params: {
    slug: string;
  };
}

interface CaseStudyType {
  data: {
    slug: string;
    company_name: string;
    excerpt: string;
    framework: string;
    category: string;
    live_link: string;
    company_logo: string;
    showcase_image: string;
    challenge: string;
    solution: string;
    result: string;
  };
}

const CaseStudyDetailPage = async ({ params }: Props) => {
  const { data } = await getSingleCaseStudy(params.slug);

  return (
    <>
      <CommonHero title={data.company_name} />
      <CSDetailContent
        slug={data.slug}
        company_name={data.company_name}
        excerpt={data.excerpt}
        framework={data.framework}
        live_link={data.live_link}
        company_logo={data.company_logo}
        showcase_image={data.showcase_image}
        challenge={data.challenge}
        solution={data.solution}
        result={data.result}
        category={data.category}
      />
      <ContactForm />
    </>
  );
};

export default CaseStudyDetailPage;

async function getSingleCaseStudy(slug: string): Promise<CaseStudyType> {
  let url = `${CMS_URL}items/case_studies/${slug}`;

  const res = await fetch(url, {
    cache: "no-cache",
  });

  const data: CaseStudyType = await res.json();
  return data;
}
