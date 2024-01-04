import { Flex, Heading, Text } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";

const CommonHero = ({ title }: { title: string }) => {
  return (
    <Flex
      h="40vh"
      bg="#D7D3EB"
      justify="center"
      align="center"
      flexDir="column"
    >
      <Heading fontSize="5xl" fontWeight={600}>
        Contact Us
      </Heading>
      <Flex gap={2} fontSize="lg" align="center">
        <Text
          color="brand.red"
          fontWeight="semibold"
          cursor="pointer"
          transition="all .2s ease-in-out"
          _hover={{
            textDecoration: "underline",
          }}
        >
          <Link href="/">Home</Link>
        </Text>
        &gt;
        <Text>Contact Us</Text>
      </Flex>
    </Flex>
  );
};

export default CommonHero;
