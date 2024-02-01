import AbitAboutUs from "../components/a-bit-about-us";
import CommonHero from "../components/common/common-hero";
import LatestNews from "../components/latest-news";
import WhyChooseUs from "./components/why-choose-us";

const page = () => {
  return (
    <>
      <CommonHero title="About Us" />
      <AbitAboutUs order={1} marginY={{ base: "3rem", sm: "5rem" }} />
      <WhyChooseUs />
      <LatestNews />
    </>
  );
};

export default page;
