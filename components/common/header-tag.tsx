import { Heading, Stack, Tag } from "@chakra-ui/react";
import React from "react";

interface Props {
  tag: string;
  heading: string;
}

const HeaderTag = ({ tag, heading }: Props) => {
  return (
    <Stack align="center" mb="1rem" textAlign="center">
      <Tag
        w="fit-content"
        bg="brand.secondary"
        color="brand.white"
        fontSize="lg"
      >
        {tag}
      </Tag>
      <Heading fontSize={{ base: "2xl", sm: "3xl", md: "4xl" }}>
        {heading}
      </Heading>
    </Stack>
  );
};

export default HeaderTag;
