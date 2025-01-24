import { Testimonials, TheProcess, WhyUs } from "@/components/about";
import { AbitAboutUs, CommonHero } from "@/components/common";

const AboutUsPage = () => {
  return (
    <>
      <CommonHero title="About Us" />
      <AbitAboutUs
        order={1}
        marginY={{ base: "3rem", sm: "5rem" }}
        showMore={false}
      />
      <TheProcess />
      <WhyUs />
      <Testimonials />
    </>
  );
};

export default AboutUsPage;
