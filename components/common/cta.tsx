import { Box, Flex, Heading } from "@chakra-ui/react";
import React from "react";
import { marginX } from "@/utils/constants";
import CustomButton from "./custom-btn";

const CTA = () => {
  return (
    <Box
      bg="brand.main"
      mt={{ base: "6rem", md: "11rem" }}
      pb="2rem"
      pos="relative"
    >
      <Box>
        {/* Right Box in CTA */}
        <Box
          pos="absolute"
          borderBottom="6vw solid var(--chakra-colors-brand-main)"
          borderRight="100vw solid transparent"
          top={0}
          right={0}
          mt="-6vw"
          zIndex={999}
        ></Box>

        {/* Left Box in CTA */}
        <Box
          pos="absolute"
          borderBottom="6vw solid var(--chakra-colors-brand-secondary)"
          borderLeft="100vw solid transparent"
          top={0}
          right={0}
          mt="-6vw"
          zIndex={998}
        ></Box>
      </Box>

      <Flex
        marginX={marginX}
        gap={6}
        py="3rem"
        flexDir={{ base: "column", sm: "row" }}
        justify="space-between"
        align="center"
      >
        <Heading
          color="brand.white"
          maxW={{ base: "100%", sm: "60%" }}
          fontSize="3xl"
          fontWeight="semibold"
          textAlign={{ base: "center", sm: "start" }}
        >
          Talk to us today to boost your business with our forward-thinking
          solutions. We make the impossible possible
        </Heading>
        <CustomButton
          link="/contact"
          text="Contact Us Now"
          w={{ base: "100%", sm: "fit-content" }}
        />
      </Flex>
      <hr />
    </Box>
  );
};

export default CTA;
