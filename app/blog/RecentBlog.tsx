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

const query = gql`
  query blogEntries {
    entries(section: "blog") {
      id
      title
      slug
      ... on blog_default_Entry {
        excerpt
        image {
          url @transform(width: 450, height: 350, immediately: true)
        }
      }
    }
  }
`;


const RecentBlog = () => {
  return (
    <div>
      <Grid>
        <GridItem>
          <Stack>
            <Heading as="h3" fontSize="2xl" fontWeight="semibold">
              More from this category
            </Heading>
            <Stack direction="column" spacing="4">
              <Box
                w="100%"
                h="100px"
                bg="brand.gray"
                borderRadius="md"
                boxShadow="md"
              ></Box>
              <Box
                w="100%"
                h="100px"
                bg="brand.gray"
                borderRadius="md"
                boxShadow="md"
              ></Box>
              <Box
                w="100%"
                h="100px"
                bg="brand.gray"
                borderRadius="md"
                boxShadow="md"
              ></Box>
            </Stack>
          </Stack>
        </GridItem>
      </Grid>
    </div>
  );
};

export default RecentBlog;
