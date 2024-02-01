import { marginX } from "@/app/utils/constants";
import CheckIcon from "@/app/utils/icons/CheckIcon";
import {
  Box,
  ChakraProps,
  Flex,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { AnimatedCounter } from "../common/animated-counter";
import CustomButton from "../common/custom-button";
import HeaderTag from "../common/header-tag";

const services = [
  "Social Media Management",
  "Bespoke Software",
  "Mobile Apps",
  "Digital Services",
  "Cloud Services",
];

interface Props {
  order?: number;
  marginY?: ChakraProps["my"];
}

const AbitAboutUs = ({
  order = 0,
  marginY = { base: "4rem", sm: "10rem" },
}: Props) => {
  return (
    <Stack my={marginY} marginX={marginX} gap={3}>
      <HeaderTag tag="About Us" heading="About Dimetech group" />

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
        <Stack gap={6} order={order}>
          <Heading
            fontSize={{ base: "1.7rem", sm: "2rem", md: "2.3rem" }}
            color="brand.red"
            textAlign={{ base: "center", sm: "left" }}
          >
            Sustainable custom software solutions
          </Heading>
          <Text fontSize="lg">
            We design and build bespoke tools and systems tailored to the
            specific needs of businesses, regardless of their size or industry.
          </Text>
          <Flex align="center" gap={5}>
            <Stack>
              <Heading fontSize={{ base: "4rem", md: "7rem" }}>
                <AnimatedCounter from={0} to={10} /> +
              </Heading>
              <Text fontWeight="bold" fontSize="xl">
                Years of Experience
              </Text>
            </Stack>
            <Stack>
              {services.map((service, i) => (
                <Flex key={i} align="center" gap={2}>
                  <CheckIcon boxSize={5} />

                  <Text fontSize="lg" fontWeight="semibold">
                    {service}
                  </Text>
                </Flex>
              ))}
            </Stack>
          </Flex>
          <Box mt="1.2rem">
            <CustomButton
              text="Read More About Us"
              w={{ base: "100%", sm: "fit-content" }}
              link="/about"
            />
          </Box>
        </Stack>
        <Box>
          <Image
            borderRadius="lg"
            w="100%"
            h="100%"
            boxShadow="md"
            objectFit="cover"
            src="/abit-about-us.jpg"
            alt="a bit about us image"
          />
        </Box>
      </SimpleGrid>
    </Stack>
  );
};

export default AbitAboutUs;
