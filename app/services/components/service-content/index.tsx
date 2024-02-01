import { CMS_ASSETS_URL, CMS_URL } from "@/app/config";
import { Service } from "@/app/page";
import { marginX } from "@/app/utils/constants";
import {
  Box,
  Grid,
  GridItem,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import Link from "next/link";

interface ServicePage {
  data: {
    id: number;
    heading: string;
    description: string;
    services: Service[];
  };
}

const ServiceContent = async () => {
  const { data } = await getServices();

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
          <Heading>{data.heading}</Heading>
          <Text>{data.description}</Text>
        </Stack>
      </GridItem>
      <GridItem colSpan={{ base: 1, md: 3 }}>
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={10}>
          {data.services.map((service, i) => (
            <Stack
              cursor="pointer"
              bg={i === 1 ? "brand.main" : "brand.white"}
              key={i}
              boxShadow="2xl"
              p={4}
              transition="all 0.2s ease-in-out"
              _hover={{
                transform: "translateY(-10px)",
                ".service-image": {
                  transform: "scaleX(-1) scaleX(-1)",
                },
              }}
            >
              <Link href={`/services/${service.slug}`}>
                <Stack>
                  <Box>
                    <Image
                      className="service-image"
                      objectFit="cover"
                      transition="all 0.2s ease-in-out"
                      boxSize="150px"
                      src={`${CMS_ASSETS_URL}${service.display_image_in_cards}`}
                      alt={service.title}
                    />
                  </Box>
                  <Heading
                    as="h4"
                    fontSize="2xl"
                    color={i === 1 ? "brand.white" : "brand.main"}
                  >
                    {service.title}
                  </Heading>
                  <Text color={i === 1 ? "brand.white" : "inherit"}>
                    {service.excerpt}
                  </Text>
                </Stack>
              </Link>
            </Stack>
          ))}
        </SimpleGrid>
      </GridItem>
    </Grid>
  );
};

export default ServiceContent;

async function getServices() {
  let url = `${CMS_URL}items/services_page/?fields=*,services.*`;

  const res = await fetch(url, {
    cache: "no-cache",
  });

  const data: ServicePage = await res.json();

  return data;
}
