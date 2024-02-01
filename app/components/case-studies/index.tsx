"use client";
import * as React from "react";
import { marginX } from "@/app/utils/constants";
import { Heading, Stack, Tag } from "@chakra-ui/react";
import CaseStudiesCard from "./components/case-studies-card";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import "swiper/css";
// @ts-ignore
import { Navigation, Autoplay } from "swiper";

import "./cs.scss";
import { CaseStudy } from "@/app/page";

const CaseStudiesSection = ({
  case_studies,
}: {
  case_studies: CaseStudy[];
}) => {
  return (
    <Stack spacing={14} marginX={marginX} my="8rem">
      <Stack align="center" gap={4}>
        <Tag
          w="fit-content"
          bg="brand.secondary"
          color="brand.white"
          fontSize="lg"
        >
          Our Case Studies
        </Tag>
        <Heading>Solved Challenges</Heading>
      </Stack>

      <div className="casestudy-swiper">
        <Swiper
          modules={[Navigation, Autoplay]}
          loop={true}
          pagination={{ clickable: true }}
          centeredSlides={true}
          grabCursor={true}
          navigation={true}
          spaceBetween={50}
          autoplay={{
            delay: 8000,
            stopOnLastSlide: false,
            disableOnInteraction: false,
          }}
        >
          {case_studies.map((item) => (
            <SwiperSlide key={item.slug}>
              <CaseStudiesCard
                title={item.company_name}
                slug={item.slug}
                tech={item.framework}
                link={item.live_link}
                description={item.excerpt}
                logoId={item.company_logo}
                industry={item.category}
                portfolioImage={item.showcase_image}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </Stack>
  );
};

export default CaseStudiesSection;
