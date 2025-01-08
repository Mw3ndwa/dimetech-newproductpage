import { CMS_ASSETS_URL } from "@/config";
import { getServicesHeroData } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { getAssetUrl } from "@/utils/functions";
import { Grid, GridItem, Heading, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";

const ServicesHero = async () => {
  const data = await getServicesHeroData();
  if (!data) return null;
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
            src={getAssetUrl(data.thumbnail)}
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
            {data.title}
          </Heading>
          <Text fontSize={{ base: "lg", md: "2xl" }}>{data.description}</Text>
        </GridItem>
      </Grid>
    </Stack>
  );
};

export default ServicesHero;
