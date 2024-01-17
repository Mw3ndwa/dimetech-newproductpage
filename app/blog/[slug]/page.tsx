// blog detail page goes in here
// check out chakra ui docs for more info on how to use the components
// https://chakra-ui.com/docs/getting-started
// there is a marginX constant in app/utils/constants.ts use it here

import { marginX } from "@/app/utils/constants";
import {
  Box,
  Flex,
  Grid,
  GridItem,
  Heading,
  Image,
  Stack,
  Tag,
  Text,
} from "@chakra-ui/react";
import Link from "next/link";
import CTA from "../../components/cta";
import "./blog-detail.scss";
import Comment from "./comment";

// Apollo client for data fetching
import { gql } from "@apollo/client";
import createApolloClient from "../../lib/apollo-client";
import { notFound } from "next/navigation";

interface BlogDetail {
  entry: {
    id: string;
    title: string;
    postDate: string;
    excerpt: string;
    richText: string;
    tags: {
      slug: string;
      title: string;
    }[];
    category: {
      title: string;
      slug: string;
    }[];
    image: {
      url: string;
    }[];
  };
}

interface Props {
  params: {
    slug: string;
  };
}

const BlogDetail = async ({ params }: Props) => {
  const query = gql`
    query blogEntries {
      entry(slug: "${params.slug}") {
        id
        title
        postDate
        ... on blog_default_Entry {
          excerpt
          richText
            tags {
            slug
            title
          }
          category {
            title
            slug
          }
          image {
            url @transform(width: 1920, height: 1080, immediately: true)
          }
        }
      }
    }
  `;
  const { data }: { data: BlogDetail } = await createApolloClient().query({
    query,
  });

  if (!data.entry) {
    return notFound();
  }
  const {
    entry: { title, postDate, excerpt, richText, tags, category, image },
  } = data;

  return (
    <>
      <Flex
        h="40vh"
        bg="#D7D3EB"
        justify="center"
        align="center"
        flexDir="column"
      >
        <Heading fontSize="5xl" fontWeight={600}>
          {title}
        </Heading>
        <Flex gap={2} fontSize="lg" align="center">
          <Text
            color="brand.red"
            fontWeight="semibold"
            cursor="pointer"
            transition="all .2s ease-in-out"
            _hover={{
              textDecoration: "underline",
            }}
          >
            <Link href="/">Home</Link>
          </Text>
          &gt;
          <Text>{title}</Text>
        </Flex>
      </Flex>

      <Grid
        templateColumns={{ base: "1fr", md: "60% auto", lg: "75% auto" }}
        gap={10}
        marginX={marginX}
        py="3rem"
      >
        <GridItem>
          <Box>
            {/* Blog Detail Page */}
            {/* sample blog data from cms is located at constants folder in the utils directory */}
            {/* Edit where necessary */}
            {/* To view this page navigate to .eg http://localhost:3000/blog/cool */}
            {/* Blog title */}
            {/* Blog author name */}
            {/* Blog author image */}
            {/* Blog date */}
            {/* Blog thumbnail */}
            {/* Blog detail */}
            <Stack gap={4}>
              <Heading as="h1">{title}</Heading>
              <Flex gap={2} align="center">
                <Stack>
                  <Box as="h4" fontSize="xl" fontWeight="semibold"></Box>
                  <Tag>12-11-2022</Tag>
                </Stack>
                <Stack gap={2}>
                  <Box as="h5" fontSize="xl" fontWeight="semibold"></Box>

                  <Box as="h5" fontSize="xl" fontWeight="semibold"></Box>
                </Stack>
              </Flex>
              <Box mb="3rem" borderRadius="md" boxShadow="md" overflow="hidden">
                <Image
                  as="img"
                  src={image[0].url}
                  objectFit="cover"
                  alt="blog thumbnail"
                />
              </Box>
              <Box
                id="blog-content"
                dangerouslySetInnerHTML={{ __html: richText }}
              />
            </Stack>
          </Box>
        </GridItem>
      </Grid>

      <Comment />
      <CTA />
    </>
  );
};

export default BlogDetail;
