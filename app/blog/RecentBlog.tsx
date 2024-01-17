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

// Apollo client for data fetching
import { gql } from "@apollo/client";
import createApolloClient from "../lib/apollo-client";
import { notFound } from "next/navigation";

interface Post {
  entries: {
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    image: {
      url: string;
    }[];
    category: {
      title: string;
      slug: string;
    }[];
  }[];
}

const query = gql`
  query blogEntries {
    entries(section: "blog", limit: 4) {
      id
      title
      slug
      ... on blog_default_Entry {
        excerpt
        category {
            title
            slug
      }
        image {
          url @transform(width: 450, height: 350, immediately: true)
        }
        
    }
  }
`;

const RecentBlog = async () => {
  const { data }: { data: Post } = await createApolloClient().query({ query });
  return (
    <div>
      <GridItem>
        <Stack flexDirection={"column"} display={"flex"}>
          <Heading as="h3" fontSize="2xl" fontWeight="semibold">
            Recent Blogs
          </Heading>

          {data.entries.map((item) => (
            <Flex gap={5} key={item.id}>
              <Box
                w="25"
                h="25%"
                bg="brand.gray"
                borderRadius="md"
                boxShadow="md"
              >
                <Image
                  as="img"
                  src={item.image[0].url}
                  objectFit="cover"
                  alt="blog thumbnail"
                />
              </Box>
              <Heading as={"h3"} fontSize="large">
                {item.title}
              </Heading>
              <Flex gap={2} fontSize="lg" align="center">
                <Tag>12-11-2022</Tag>
              </Flex>
            </Flex>
          ))}
        </Stack>
      </GridItem>
    </div>
  );
};

export default RecentBlog;
