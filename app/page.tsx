import ABitAboutUs from "./components/a-bit-about-us";
import CaseStudiesSection from "./components/case-studies";
import ContactForm from "./components/common/contact-form";

import HeroSection from "./components/hero";
import LatestNews from "./components/latest-news";
import OurClients from "./components/our-clients";
import OurServices from "./components/our-services";
import OurTeam from "./components/our-team";
import OurStats from "./components/stats";

// const HeroSection = dynamic(() => import("./components/hero"), {
//   ssr: false,
//   loading: () => <VideoLoader />,
// });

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
