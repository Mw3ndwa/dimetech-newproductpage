import ABitAboutUs from "./components/a-bit-about-us";
import CaseStudiesSection from "./components/case-studies";
import HeroSection from "./components/hero";
import OurServices from "./components/our-services";
import OurStats from "./components/stats";

export default function Home() {
  return (
    <>
      <HeroSection />
      <OurServices />
      <ABitAboutUs />
      <OurStats />
      <CaseStudiesSection />
    </>
  );
}
