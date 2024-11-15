import { CommonHero, ContactForm } from "@/components/common";
import { ServicesDetail } from "@/components/services";
import React from "react";

interface Props {
  params: {
    slug: string;
  };
}

const ServiceDetailPage = ({ params: { slug } }: Props) => {
  return (
    <>
      <CommonHero title="Service Detail" />
      <ServicesDetail slug={slug} />
      <ContactForm />
    </>
  );
};

export default ServiceDetailPage;
