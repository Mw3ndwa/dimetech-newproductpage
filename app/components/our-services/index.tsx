import { marginX } from "@/app/utils/constants";
import {
  Button,
  Heading,
  Image,
  SimpleGrid,
  Stack,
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
    <Stack marginX={marginX} gap={12} my={{ base: "4rem", sm: "8rem" }}>
      <Stack align="center">
        <Heading>Our Services</Heading>
        <Text>We are good at what we love!</Text>
      </Stack>

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
        {servicesData.map((service, i) => (
          <Stack
            key={i}
            align="center"
            gap={4}
            border="1px solid var(--chakra-colors-brand-main)"
            p="1.6rem 1rem"
            borderRadius="xl"
            bg={i === 1 ? "brand.main" : "brand.white"}
          >
            <Heading
              color={i === 1 ? "brand.white" : "brand.main"}
              fontSize="2xl"
            >
              {service.title}
            </Heading>
            <Image
              objectFit="cover"
              boxSize="150px"
              src={service.image}
              alt={service.title}
            />
            <CustomButton />
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default OurServices;
