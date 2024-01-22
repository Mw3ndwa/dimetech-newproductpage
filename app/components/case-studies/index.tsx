import { marginX } from "@/app/utils/constants";
import { Heading, Stack, Tag } from "@chakra-ui/react";
import CaseStudiesCard from "./components/case-studies-card";

// Apollo client for data fetching
import { gql } from "@apollo/client";
import createApolloClient from "../../lib/apollo-client";

interface CaseStudy {
  entries: {
  id: number
  slug:string
  technologies: {
    slug: string;
    title: string;
  }[];
  category: {
    title: string;
    slug: string;
  }[];
  industry:string
  liveLink:string
  logo: {
    url: string
  }[]
  title: string
  excerpt: string
  image: {
    url: string
  }[]
  }[]

}

const query = gql`
  query portfolioEntries {
    entries(section: "portfolio") {
      id
      title
      slug
      ... on portfolio_default_Entry {
        technologies {
          slug
          title
        }
        portfolioCategory {
          title
          slug
        }
        industry
        liveLink
        excerpt
        image {
          url @transform (width: 450, height: 350, immediately: true)
        }
        logo {
          url @transform (width: 450, height: 350, immediately: true)
        }
      }
    }
  }
`;

export const caseStudiesData = [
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
];

const single = caseStudiesData[0];

const CaseStudiesSection = async () => {
  const { data }: { data:CaseStudy } = await createApolloClient().query({ query });
  console.log(data.entries);
  return (
    <Stack spacing={14} marginX={marginX} my="6rem">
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
      <CaseStudiesCard
        title={single.portfolioTitle}
        slug={single.slug}
        tech={single.tech}
        link={single.link}
        description={single.portfolioExcerpt}
        logoId={single.companyFav.id}
        industry={single.industry}
        portfolioImage={single.portfolioImage}
      />
    </Stack>
  );
};

export default CaseStudiesSection;
