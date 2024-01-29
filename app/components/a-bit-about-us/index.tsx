import { marginX } from "@/app/utils/constants";
import {
  Box,
  Flex,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { IoMdCheckmark } from "react-icons/io";
import CustomButton from "../common/custom-button";
import { AnimatedCounter } from "../common/animated-counter";

const services = [
  "Social Media Management",
  "Bespoke Software",
  "Mobile Apps",
  "Digital Services",
  "Cloud Services",
];

const AbitAboutUs = ({ order = 0 }: { order?: number }) => {
  return (
    <Box my={{ base: "4rem", sm: "8rem" }}>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10} marginX={marginX}>
        <Stack gap={6} order={order}>
          <Box
            as="h3"
            fontSize="xl"
            fontWeight="bold"
            textTransform="uppercase"
            color="brand.red"
          >
            Dimetech Group
          </Box>
          <Heading fontSize="2.7rem">
          Sustainable custom software solutions
          </Heading>
          <Text>
          We design and build bespoke tools and systems tailored to the specific 
needs of businesses, regardless of their size or industry. 
          </Text>
          <Flex align="center" gap={5}>
            <Stack>
              <Heading fontSize="7rem">
                <AnimatedCounter from={0} to={10} /> +
              </Heading>
              <Text fontWeight="bold" fontSize="xl">
                Years of Experience
              </Text>
            </Stack>
            <Stack>
              {services.map((service, i) => (
                <Flex key={i} align="center" gap={2}>
                  <IoMdCheckmark />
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
    </Box>
  );
};

export default AbitAboutUs;
