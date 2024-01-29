import { Heading, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import React from "react";
import CustomButton from "./components/common/custom-button";
import { marginX } from "./utils/constants";

const NotFound = () => {
  return (
    <Stack my="3rem" align="center" justify="center" marginX={marginX}>
      <Stack align="center" gap={3}>
        <Image src="/404.webp" alt="404" width={500} height={500} />
        <Heading>Page Not Found</Heading>
        <Text fontSize="lg" fontWeight="semibold" textAlign="center">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
        </Text>
        <CustomButton text="Back to Homepage" link="/" />
      </Stack>
    </Stack>
  );
};

export default NotFound;
