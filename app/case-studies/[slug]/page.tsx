import { CommonHero, ContactForm } from "@/components/common";
import { CSDetail } from "@/components/case-study";
import { getSingleCaseStudy } from "@/content/queries";

interface Props {
  params: {
    slug: string;
  };
}

const CaseStudyDetailPage = async ({ params }: Props) => {
  const data = await getSingleCaseStudy(params.slug);

  if (!data) return null;

  return (
    <>
      <CommonHero title={data.company_name} />
      <CSDetail
        slug={data.slug}
        company_name={data.company_name}
        excerpt={data.excerpt}
        framework={data.framework}
        live_link={data.live_link}
        company_logo={data.company_logo}
        showcase_image={data.showcase_image}
        challenge={data.challenge || ""}
        solution={data.solution || ""}
        result={data.result || ""}
        category={data.category}
      />
      <ContactForm />
    </>
  );
};

export default CaseStudyDetailPage;
