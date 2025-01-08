import { getServicesHeroData } from "@/content/queries";
import { marginX } from "@/utils/constants";
import {
  Grid,
  GridItem,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import Image from "next/image";
import React from "react";

const ServicesHero = async () => {
  const data = await getServicesHeroData();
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
    </Stack>
  );
};

export default ServicesHero;
