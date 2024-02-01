import { servicesData } from "@/app/components/our-services";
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

const ServiceContent = async () => {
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
          {servicesData.map((service, i) => (
            <Stack
              cursor="pointer"
              bg="brand.white"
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
              <Link href={`/services/1`} target="_blank">
                <Stack>
                  <Box>
                    <Image
                      className="service-image"
                      objectFit="cover"
                      transition="all 0.2s ease-in-out"
                      boxSize="150px"
                      src={service.image}
                      alt={service.title}
                    />
                  </Box>
                  <Heading as="h4" fontSize="2xl">
                    {service.title}
                  </Heading>
                  <Text>
                    Our tailored solutions are reshaping the way local
                    organizations operate and succeed in this dynamic
                    environment.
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
