import { servicesData } from "@/app/components/our-services";
import { marginX } from "@/app/utils/constants";
import {
  Box,
  Grid,
  GridItem,
  Heading,
  Image,
  Link,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import React from "react";

// Apollo client for data fetching
import { gql } from "@apollo/client";
import createApolloClient from "../../../lib/apollo-client";

interface Service {
  entries: {
  id: number
  slug:string
  title: string
  excerpt: string
  image: {
    url: string
  }[]
  }[]

}

const query = gql`
  query servicesEntries {
    entries(section: "services", level: 1) {
      id
      title
      slug
      ... on services_default_Entry {        
        excerpt
        image {
          url
        }
      }
    }
  }
`;

const ServiceContent = async () => {
  const { data }: { data:Service } = await createApolloClient().query({ query });
  return (
    <Grid
      gridTemplateColumns={{ base: "repeat(1fr)", md: "repeat(5,1fr)" }}
      gap={8}
      marginX={marginX}
      my="4rem"
    >
      <GridItem colSpan={{ base: 1, md: 2 }}>
        <Stack>
          <Heading as="h4" size="md">
            Services
          </Heading>
          <Heading>Our top-quality services</Heading>
          <Text>
            if you&apos;re looking for top-quality content that engages,
            informs, and converts your audience, you&apos;ve come to the right
            place. Our experienced team works closely with you to understand
            your brand and your target audience, and we create content that
            speaks directly to them.
          </Text>
        </Stack>
      </GridItem>
      <GridItem colSpan={{ base: 1, md: 3 }}>
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={10}>
          {data.entries.map((service) => (
            <Stack
              cursor="pointer"
              bg="brand.white"
              key={service.id}
              boxShadow="2xl"
              p={4}
              gap={4}
              transition="all 0.2s ease-in-out"
              _hover={{
                transform: "translateY(-10px)",
                ".service-image": {
                  transform: "scaleX(-1) scaleX(-1)",
                },
              }}
            >
              <Link href={`/services/${service.slug}`} target="_blank">
                <Box>
                  <Image
                    className="service-image"
                    objectFit="cover"
                    transition="all 0.2s ease-in-out"
                    boxSize="150px"
                    src={service.image[0].url}
                    alt={service.title}
                  />
                </Box>
                <Heading as="h4" fontSize="2xl">
                  {service.title}
                </Heading>
                <Text>
                  {service.excerpt}
                </Text>
                </Link>
            </Stack>
          ))}
        </SimpleGrid>
      </GridItem>
    </Grid>
  );
};

export default ServiceContent;
