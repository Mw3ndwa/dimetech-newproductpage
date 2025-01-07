"use client";
import { Link } from "@/i18n/routing";
import { marginX } from "@/utils/constants";
import { Button, Heading, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import React from "react";

const NotFound = () => {
  return (
    <Stack my="3rem" align="center" justify="center" marginX={marginX}>
      <Stack align="center" gap={3}>
        <Image src="/404.webp" alt="404" width={500} height={500} />
        <Heading>Page Not Found</Heading>
        <Text fontSize="lg" fontWeight="semibold" textAlign="center">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
        </Text>
        <Link href="/">
          <Button colorScheme="secondary">Back to Home</Button>
        </Link>
      </Stack>
    </Stack>
  );
};

export default NotFound;
