import { marginX } from "@/app/utils/constants";
import { Box, Heading, Image, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import React from "react";

const WhyChooseUs = () => {
  return (
    <SimpleGrid
      my="10rem"
      columns={{ base: 1, md: 2 }}
      spacing={10}
      marginX={marginX}
      alignItems="center"
    >
      <Stack gap={4}>
        <Box
          as="h3"
          fontSize="xl"
          fontWeight="semibold"
          textTransform="uppercase"
          color="brand.red"
        >
          Why Choose Us
        </Box>
        <Heading fontSize="2.7rem">
          Right Reasons for Choosing our Digital Marketing Agency
        </Heading>
        <Text fontSize="lg" fontWeight="semibold">
          We are 100+ professional software engineers with more than 10 years of
          experience in delivering superior products Believe because you&apos;ve
          seen it. Here are real numbers
        </Text>
        <Stack>
          {[1, 2, 3].map((item) => (
            <Box
              key={item}
              fontSize="1.7rem"
              color="brand.main"
              as="h3"
              fontWeight="bold"
            >
              &gt; User Experience
            </Box>
          ))}
        </Stack>
      </Stack>
      <Stack>
        <Image src="/about-page-img.webp" alt="about page image" />
      </Stack>
    </SimpleGrid>
  );
};

export default WhyChooseUs;
