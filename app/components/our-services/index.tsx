import { marginX } from "@/app/utils/constants";
import {
  Box,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Tag,
  Text,
} from "@chakra-ui/react";
import CustomButton from "../common/custom-button";

export const servicesData = [
  {
    title: "Bespoke Software",
    image: "/services/bespoke.svg",
  },
  {
    title: "Digital Campaigns",
    image: "/services/campaigns.png",
  },
  {
    title: "Cloud Services",
    image: "/services/cloud.png",
  },
];

const OurServices = () => {
  return (
    <Stack marginX={marginX} gap={14} my={{ base: "4rem", sm: "8rem" }}>
      <Stack align="center" gap={3}>
        <Tag
          w="fit-content"
          bg="brand.secondary"
          color="brand.white"
          fontSize="lg"
        >
          Our Services
        </Tag>

        <Heading>We are good at what we do!</Heading>
      </Stack>

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} alignItems="center">
        {servicesData.map((service, i) => (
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
                boxSize="150px"
                src={service.image}
                alt={service.title}
              />
            </Box>

            <CustomButton />
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default OurServices;
