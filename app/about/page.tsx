import { WhyUs } from "@/components/about";
import { CommonHero } from "@/components/common";
import { AboutUs } from "@/components/home";

const page = () => {
  return (
    <>
      <CommonHero title="About Us" />
      <AboutUs order={1} marginY={{ base: "3rem", sm: "5rem" }} />
      <WhyUs />
    </>
  );
};

export default page;
