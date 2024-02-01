import dynamic from "next/dynamic";
import ABitAboutUs from "./components/a-bit-about-us";
import ContactForm from "./components/common/contact-form";
import HeroSection from "./components/hero";
import LatestNews from "./components/latest-news";
import OurClients from "./components/our-clients";
import OurServices from "./components/our-services";
import OurTeam from "./components/our-team";
import OurStats from "./components/stats";

const CaseStudiesSection = dynamic(() => import("./components/case-studies"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <OurServices />

      <ABitAboutUs />
      <OurStats />

      <CaseStudiesSection />
      <OurClients />
      <OurTeam />
      <LatestNews />
      <ContactForm />
    </>
  );
}
