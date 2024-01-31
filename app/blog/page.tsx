// steves's blog page goes in here

export default BlogPage;
import React from "react";
import CommonHero from "../components/common/common-hero";
import { marginX } from "@/app/utils/constants";
import {
  Card,
  Image,
  Stack,
  CardBody,
  Heading,
  Text,
  CardFooter,
  Button,
  Box,
  Divider,
  ButtonGroup,
  SimpleGrid,
} from "@chakra-ui/react";

import Link from "next/link";

// Apollo client for data fetching
import { gql } from "@apollo/client";
import createApolloClient from "../lib/apollo-client";

interface Post {
  entries: {
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    image: {
      url: string;
    }[];
  }[];
}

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

const Blog = async () => {
  const { data }: { data: Post } = await createApolloClient().query({ query });
  return (
    <>
      <CommonHero title="Tech Blog"></CommonHero>

      <Box marginX={marginX} my="6rem">
        <Card
          mx="auto"
          maxW="2xl"
          direction={{ base: "column", sm: "row" }}
          overflow="hidden"
          variant="outline"
        >
          <Image
            objectFit="cover"
            maxW={{ base: "100%", sm: "200px" }}
            src="https://images.unsplash.com/photo-1667489022797-ab608913feeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw5fHx8ZW58MHx8fHw%3D&auto=format&fit=crop&w=800&q=60"
            alt="Caffe Latte"
          />

          <Stack>
            <CardBody>
              <Heading size="md">The perfect latte</Heading>

              <Text py="2">
                Caffè latte is a coffee beverage of Italian origin made with
                espresso and steamed milk.
              </Text>
            </CardBody>

            <CardFooter>
              <Button variant="solid" colorScheme="blue">
                Buy Latte
              </Button>
            </CardFooter>
          </Stack>
        </Card>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10} my={10}>
          {data.entries.map((item) => (
            <Card key={item.id} maxW="sm">
              <CardBody>
                <Image
                  src={item.image[0].url}
                  alt="Green double couch with wooden legs"
                  borderRadius="lg"
                />
                <Stack mt="6" spacing="3">
                  <Link href={`/blog/${item.slug}`}>
                    <Heading size="md">{item.title}</Heading>
                  </Link>
                  <Text>{item.excerpt}</Text>
                </Stack>
              </CardBody>
              <Divider />
              <CardFooter>
                <ButtonGroup spacing="2">
                  <Button variant="solid" colorScheme="blue">
                    Continue reading
                  </Button>
                </ButtonGroup>
              </CardFooter>
            </Card>
          ))}
        </SimpleGrid>
      </Box>
    </>
  );
};

export default Blog;
