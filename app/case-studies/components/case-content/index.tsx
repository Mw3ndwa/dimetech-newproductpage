import CustomButton from "@/app/components/common/custom-button";
import { CMS_ASSETS_URL } from "@/app/config";
import { marginX } from "@/app/utils/constants";
import { Box, Heading, SimpleGrid, Stack, Tag, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";

// Apollo client for data fetching
import { gql } from "@apollo/client";
import createApolloClient from "../../../lib/apollo-client";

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
    richText:string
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
          url
        }
        logo {
          url
        }
      }
    }
  }
`;

const CaseStudiesContent = async () => {
  const { data }: { data:CaseStudy } = await createApolloClient().query({ query });
  return (
    <Stack spacing={14} marginX={marginX} my="4rem">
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
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
        {data.entries.map((item) => (
          <Stack key={item.id} gap={6} bg="brand.gray" padding={6} borderRadius="lg">
            <Box>
              <Image
                src={item.image[0].url}
                alt={item.title}
                width={500}
                height={350}
                objectFit='contain'
                style={{width: '100%', position: 'relative'}}
              />
            </Box>
            <Link href={`/case-studies/${item.slug}`}>
              <Heading as="h3" fontSize="3xl">
                {item.title}
              </Heading>
            </Link>

            <Text fontSize="lg">{item.excerpt}</Text>
            <Box mt="auto">
              <CustomButton
                text="View Case Study"
                link={`/case-studies/${item.slug}`}
              />
            </Box>
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default CaseStudiesContent;
