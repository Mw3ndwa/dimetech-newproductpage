import { marginX } from "@/utils/constants";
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
import CustomButton from "@/components/common/custom-btn";
import HeaderTag from "../common/header-tag";
import { CheckIcon } from "@/utils/icons";
import { AnimatedCounter } from "../common";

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
  showMore?: boolean;
}

const AbitAboutUs = ({
  order = 0,
  marginY = "4rem",
  showMore = true,
}: Props) => {
  return (
    <Stack my={marginY} marginX={marginX} gap={3}>
      {showMore && <HeaderTag tag="About Us" heading="About Dimetech group" />}

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
        <Stack order={order}>
          <Heading
            fontSize="2xl"
            color="brand.red"
            textAlign={{ base: "center", sm: "left" }}
          >
            Building bespoke software products that solve complex technical
            problems.
          </Heading>
          <Text fontSize="lg">
            We design and build tools and systems tailored to the specific needs
            of businesses, regardless of their size. Our support is highly
            personalized, ensuring that it aligns perfectly with the uniqueness
            of each product. Our systems are designed to be secure, thoughtful,
            adaptable, and visually captivating, delivering exceptional results
            that stand out and cannot be easily matched or surpassed. With over
            10 years of experience, we are your trusted partner in Kenya
            grounded by values such as innovation, reliability, and
            value-centricity. Our expert team works closely with you to ensure
            that your project needs are met; and to deliver platforms that are
            powerful and easy to use for people.
          </Text>
          {/* <Flex align="center" gap={5} alignItems="center">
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
          </Flex> */}
          {showMore && (
            <Box mt="1.2rem">
              <CustomButton
                text="Read More About Us"
                w={{ base: "100%", sm: "fit-content" }}
                link="/about"
              />
            </Box>
          )}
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
