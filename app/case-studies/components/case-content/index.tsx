import { marginX } from "@/app/utils/constants";
import { Heading, Stack, Tag } from "@chakra-ui/react";
import React from "react";

const CaseStudiesContent = () => {
  return (
    <Stack spacing={14} marginX={marginX} my="4rem">
      <Stack align="center" gap={4}>
        <Tag
          w="fit-content"
          bg="brand.secondary"
          color="brand.white"
          fontSize="lg"
        >
          Our Case Studies
        </Tag>
        <Heading>Solved Challenges</Heading>
      </Stack>
    </Stack>
  );
};

export default CaseStudiesContent;
