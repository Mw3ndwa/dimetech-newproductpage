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
import React from "react";
import CustomButton from "../common/custom-button";

const ABitAboutUs = () => {
  return (
    <Box marginX={marginX} my={{ base: "4rem", sm: "8rem" }}>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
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
        <Stack
          gap={{ base: 6, sm: 5 }}
          py="2rem"
          align={{ base: "center", sm: "start" }}
          textAlign={{ base: "center", sm: "start" }}
        >
          <Tag
            w="fit-content"
            bg="brand.secondary"
            color="brand.white"
            fontSize="lg"
          >
            A bit about us
          </Tag>
          <Heading fontSize="2xl">
            Dimetechgroup is a{" "}
            <Box as="span" color="brand.red">
              Digital marketing Agency
            </Box>{" "}
            that Builds Bespoke softwares which solve complex problems
          </Heading>
          <Text fontSize="lg" fontWeight="semibold">
            We specialize in tailoring tools and systems to suit business needs,
            offering personalized support and secure, adaptable solutions. With
            over 10 years of experience in Kenya, we prioritize innovation,
            reliability, and value-centricity. Our team collaborates closely
            with clients to deliver powerful, user-friendly platforms.
          </Text>

          <CustomButton
            text="Read More About Us"
            w={{ base: "100%", sm: "fit-content" }}
          />
        </Stack>
      </SimpleGrid>
    </Box>
  );
};

export default ABitAboutUs;
