import dynamic from "next/dynamic";
import ABitAboutUs from "./components/a-bit-about-us";
import CaseStudiesSection from "./components/case-studies";
import CTA from "./components/cta";
import LatestNews from "./components/latest-news";
import OurClients from "./components/our-clients";
import OurServices from "./components/our-services";
import OurStats from "./components/stats";
import VideoLoader from "./components/common/VideoLoader";
import ContactForm from "./components/common/contact-form";

const HeroSection = dynamic(() => import("./components/hero"), {
  ssr: false,
  loading: () => <VideoLoader />,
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
      <LatestNews />
      <ContactForm />
      <CTA />
    </>
  );
}
