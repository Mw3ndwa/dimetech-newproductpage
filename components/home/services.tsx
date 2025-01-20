import { Service } from "@/types";
import { marginX } from "@/utils/constants";
import { getAssetUrl } from "@/utils/functions";
import { Box, Heading, Image, SimpleGrid, Stack, Tag } from "@chakra-ui/react";
import { CustomButton } from "../common";

const OurServices = ({ services }: { services: Service[] }) => {
  return (
    <Stack
      marginX={marginX}
      gap={{ base: 6, md: 14 }}
      my={{ base: "2rem", sm: "4rem" }}
    >
      <Stack align="center" gap={3}>
        <Tag
          w="fit-content"
          bg="brand.secondary"
          color="brand.white"
          fontSize="lg"
        >
          Our Services
        </Tag>

        <Heading
          textAlign="center"
          fontSize={{ base: "2xl", sm: "3xl", lg: "4xl" }}
        >
          We are good at what we do!
        </Heading>
      </Stack>

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} alignItems="center">
        {services.map((service, i) => (
          <Stack
            key={i}
            align="center"
            gap={4}
            border="1px solid var(--chakra-colors-brand-main)"
            p={{
              base: "1.6rem 1rem",
              md: i === 1 ? "4rem 1rem" : "1.6rem 1rem",
            }}
            borderRadius="xl"
            bg={i === 1 ? "brand.main" : "brand.white"}
            // h={i === 1 ? "120%" : "100%"}
            _hover={{
              ".service-image": {
                transform: "scaleX(-1) scaleX(-1)",
              },
            }}
          >
            <Heading
              color={i === 1 ? "brand.white" : "brand.main"}
              fontSize="2xl"
            >
              {service.title}
            </Heading>
            <Box>
              <Image
                className="service-image"
                transition="all 0.2s ease"
                objectFit="cover"
                boxSize="180px"
                src={getAssetUrl(service.display_image_in_cards)}
                alt={service.title}
              />
            </Box>

            <CustomButton link={`/services/${service.slug}`} />
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default OurServices;
