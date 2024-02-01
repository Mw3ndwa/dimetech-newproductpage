import CommonHero from "@/app/components/common/common-hero";
import React from "react";
import ServiceDetailContent from "./components/service-detail";
import ContactForm from "@/app/components/common/contact-form";

interface Props {
  params: {
    slug: string;
  };
}

const ServiceDetail = ({ params: { slug } }: Props) => {
  return (
    <>
      <CommonHero title="Service Detail" />
      <ServiceDetailContent slug={slug} />
      <ContactForm />
    </>
  );
};

export default ServiceDetail;
