import { marginX } from "@/utils/constants";
import {
  Box,
  Flex,
  Grid,
  GridItem,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import Image from "next/image";
import React from "react";

const ServicesHero = () => {
  return (
    <Stack mx={marginX} gap={4}>
      <Grid
        alignItems="center"
        py="4rem"
        gridTemplateColumns={{ base: "1fr", md: "repeat(5,1fr)" }}
        gap={8}
      >
        <GridItem colSpan={{ base: 1, md: 2 }}>
          <Image
            src="/services/hero-image.webp"
            alt="services hero image"
            width={500}
            height={500}
          />
        </GridItem>
        <GridItem
          colSpan={{ base: 1, md: 3 }}
          display="flex"
          flexDir="column"
          gap={2}
        >
          <Heading
            as="h1"
            fontSize={{ base: "2rem", md: "3rem" }}
            fontWeight="bold"
          >
            From the idea to the solution Our services
          </Heading>
          <Text fontSize={{ base: "lg", md: "2xl" }}>
            Would you like to have software developed? We are your specialist
            for the customised development of high-performance individual
            software.
          </Text>
        </GridItem>
      </Grid>
      <SimpleGrid
        alignItems="center"
        py="2rem"
        bg="primary.100"
        columns={{ base: 2, md: 5 }}
        gap={8}
        borderRadius="md"
        boxShadow="xl"
      >
        {servicesData.map((s, i) => (
          <Stack key={i} align="center" textAlign="center">
            <Image
              src={`/services/${s.icon}`}
              alt={s.name}
              width={100}
              height={100}
            />
            <Text fontSize="xl" fontWeight="semibold">
              {s.name}
            </Text>
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default ServicesHero;

export const servicesData = [
  {
    name: "Web Applications",
    icon: "web-applications.svg",
    thumbnail: "web-thumb.jpg",
  },
  {
    name: "Mobile Apps",
    icon: "mobile-apps.svg",
    thumbnail: "mobile-apps.jpg",
  },
  {
    name: "Desktop Software",
    icon: "desktop-softwares.svg",
    thumbnail: "desktop-software-thumb.jpg",
  },
  {
    name: "Modernisation",
    icon: "modernisation.svg",
    thumbnail: "modernisation-thumb.jpg",
  },
  {
    name: "ERP Systems",
    icon: "access.svg",
    thumbnail: "erp-thumb.jpg",
  },
];
