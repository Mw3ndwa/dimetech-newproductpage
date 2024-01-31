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

// Apollo client for data fetching
import { gql } from "@apollo/client";
import createApolloClient from "../../lib/apollo-client";
import { useState } from "react";

// interface CaseStudy {
//   entries: {
//   id: number
//   slug:string
//   technologies: {
//     slug: string;
//     title: string;
//   }[];
//   category: {
//     title: string;
//     slug: string;
//   }[];
//   industry:string
//   liveLink:string
//   richText:string
//   logo: {
//     url: string
//   }[]
//   title: string
//   excerpt: string
//   image: {
//     url: string
//   }[]
//   }[]

// }

// const query = gql`
//   query portfolioEntries {
//     entries(section: "portfolio", limit: 3) {
//       id
//       title
//       slug
//       ... on portfolio_default_Entry {
//         technologies {
//           slug
//           title
//         }
//         portfolioCategory {
//           title
//           slug
//         }
//         industry
//         liveLink
//         excerpt
//         image {
//           url
//         }
//         logo {
//           url
//         }
//       }
//     }
//   }
// `;

/* export const caseStudiesData = [
  {
    portfolioExcerpt:
      "The Cafric Rehabilitation Center is an organization that provides drug and alcohol addiction treatment services. They wanted to create a website to increase awareness of their services and make it easy for potential clients to learn more about their program and how to get help.",
    portfolioCase:
      "<p>The Cafric Rehabilitation Center is an organization that provides drug and alcohol addiction treatment services. They wanted to create a website to increase awareness of their services and make it easy for potential clients to learn more about their program and how to get help.</p>",
    portfolioTitle: "Cafric International",
    portfolioImage: "9fe7740d-ef37-4cbb-9c81-95590d3eb70b",
    id: 1,
    slug: "cafric-international",
    tech: "Craft CMS",
    industry: "Healthcare",
    link: "https://cafric.org",
    companyFav: {
      id: "eaa9c254-fc65-4147-b199-6e0dae777f08",
    },
  },
  {
    portfolioExcerpt:
      "Plantskenya is a Kenyan-based company that specializes in the sale of plants and flowers. They wanted to create an e-commerce platform where customers can easily browse and purchase their products online.",
    portfolioCase: "<p>wewewe</p>",
    portfolioTitle: "Plants kenya",
    portfolioImage: "d80b4487-81f6-4bbf-8968-d2aefc5a8dad",
    id: 2,
    slug: "plants-kenya",
    tech: "Prestashop",
    industry: "E-commerce",
    link: "https://plantskenya.com",
    companyFav: {
      id: "cd72de96-41c7-44eb-898e-2a13829d3d1b",
    },
  },
  {
    portfolioExcerpt:
      "Kymba is a German-based company that specializes in the sale of high-quality jewelry. They wanted to create an e-commerce platform where customers can easily browse and purchase their products online.",
    portfolioCase: null,
    portfolioTitle: "Kymba",
    portfolioImage: "446cb06a-4498-4034-973b-5df6d31d7df7",
    id: 3,
    slug: "kymba",
    tech: "Prestashop",
    industry: "E-commerce",
    link: "https://kymba.de",
    companyFav: {
      id: "58f6d5f5-2415-4c62-a22a-30b05dcbf277",
    },
  },
  {
    portfolioExcerpt:
      "Alba Capital is a non-banking, non-deposited financial organization that offers Loan service to individuals and private investment on short and long term with no hidden charges or collateral to enable our customers get fast cash to meet basic and emergency needs. ",
    portfolioCase:
      "<p>Alba capital prides in providing quick turnaround loans with little documentation, efficient processes and top of the range customer service.&nbsp;</p>",
    portfolioTitle: "Alba Capital Website ",
    portfolioImage: "13d5e298-fefe-433d-b56a-fc21d79c52a6",
    id: 4,
    slug: "alba-capital-website",
    tech: "React",
    industry: "Finance",
    link: "https://albacapital.co.ke/",
    companyFav: {
      id: "106d5905-3593-4300-bb31-535230dc9812",
    },
  },
]; */

//const single = caseStudiesData[0];

let data = {
  entries: [
    {
      __typename: "portfolio_default_Entry",
      id: "49",
      title: "Kymba GmbH",
      slug: "kymba",
      technologies: "Prestashop",
      portfolioCategory: "Ecommerce",
      industry: "Ecommerce",
      liveLink: "http://htps://kymba.de",
      excerpt:
        "Kymba is a German-based company that specializes in the sale of high-quality jewelry. They wanted to create an e-commerce platform where customers can easily browse and purchase their products online.",
      image: "https://site.dimetechgroup.com/IMG-20231220-WA0009.jpg",
      logo: "https://site.dimetechgroup.com/kymba-logo-1597392784.png",
    },
    {
      __typename: "portfolio_default_Entry",
      id: "49",
      title: "Cafric International",
      slug: "Cafric",
      technologies: "Prestashop",
      portfolioCategory: "Ecommerce",
      industry: "Ecommerce",
      liveLink: "http://htps://kymba.de",
      excerpt:
        "Kymba is a German-based company that specializes in the sale of high-quality jewelry. They wanted to create an e-commerce platform where customers can easily browse and purchase their products online.",
      image:
        "https://cms.dimetechgroup.com/assets/9fe7740d-ef37-4cbb-9c81-95590d3eb70b",
      logo: "https://cms.dimetechgroup.com/assets/eaa9c254-fc65-4147-b199-6e0dae777f08",
    },
    {
      __typename: "portfolio_default_Entry",
      id: "49",
      title: "Alba Capital",
      slug: "Alba",
      technologies: "Prestashop",
      portfolioCategory: "Ecommerce",
      industry: "Ecommerce",
      liveLink: "http://htps://kymba.de",
      excerpt:
        "Kymba is a German-based company that specializes in the sale of high-quality jewelry. They wanted to create an e-commerce platform where customers can easily browse and purchase their products online.",
      image:
        "https://cms.dimetechgroup.com/assets/13d5e298-fefe-433d-b56a-fc21d79c52a6",
      logo: "https://cms.dimetechgroup.com/assets/106d5905-3593-4300-bb31-535230dc9812",
    },
    {
      __typename: "portfolio_default_Entry",
      id: "49",
      title: "Plants Kenya",
      slug: "Plants",
      technologies: "Prestashop",
      portfolioCategory: "Ecommerce",
      industry: "Ecommerce",
      liveLink: "http://htps://kymba.de",
      excerpt:
        "Kymba is a German-based company that specializes in the sale of high-quality jewelry. They wanted to create an e-commerce platform where customers can easily browse and purchase their products online.",
      image:
        "https://cms.dimetechgroup.com/assets/d80b4487-81f6-4bbf-8968-d2aefc5a8dad",
      logo: "https://cms.dimetechgroup.com/assets/cd72de96-41c7-44eb-898e-2a13829d3d1b",
    },
  ],
};

const CaseStudiesSection = () => {
  // const { data }: { data:CaseStudy } = await createApolloClient().query({ query });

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
          {data.entries.map((item) => {
            return (
              <SwiperSlide key={item.id}>
                <CaseStudiesCard
                  key={item.id}
                  title={item.title}
                  slug={item.slug}
                  tech={item.title}
                  link={item.liveLink}
                  description={item.excerpt}
                  logoId={item.logo}
                  industry={item.industry}
                  portfolioImage={item.image}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </Stack>
  );
};

export default CaseStudiesSection;
