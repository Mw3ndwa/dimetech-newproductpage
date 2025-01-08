import { CMS_ASSETS_URL } from "@/config";
import { Client } from "@/types";
import { marginX } from "@/utils/constants";
import { getAssetUrl } from "@/utils/functions";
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

const OurClients = ({ clients }: { clients: Client[] }) => {
  return (
    <Stack gap={10} marginX={marginX} my="6rem">
      <Stack align="center" gap={3}>
        <Tag
          w="fit-content"
          bg="brand.secondary"
          color="brand.white"
          fontSize="lg"
        >
          Our Clients
        </Tag>
        <Heading>They trusted us and We delivered</Heading>
      </Stack>
      <SimpleGrid columns={{ base: 4, sm: 6, md: 8 }} spacing={4}>
        {clients.map(({ id, logo }) => (
          <Stack
            key={id}
            justify="center"
            border="1px solid #9994"
            padding=".8rem"
            borderRadius="xl"
          >
            <Image
              objectFit="contain"
              src={getAssetUrl(logo)}
              alt="Client Logo"
            />
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default OurClients;
