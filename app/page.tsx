import ABitAboutUs from "./components/a-bit-about-us";
import CaseStudiesSection from "./components/case-studies";
import CTA from "./components/cta";
import Footer from "./components/footer";
import HeroSection from "./components/hero";
import LatestNews from "./components/latest-news";
import OurClients from "./components/our-clients";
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
      <OurClients />
      <LatestNews />
      <CTA />
      <Footer />
    </>
  );
}
