import { CMS_ASSETS_URL } from "@/app/config";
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

const clientLogos = [
  {
    id: "1",
    Logo: {
      id: "21b914e2-5b11-469a-87d3-0ffcf10d3cbc",
      title: "Oip",
    },
  },
  {
    id: "4",
    Logo: {
      id: "bae0e4a2-66d1-404a-bd0a-7610f0bc6f79",
      title: "Xado",
    },
  },
  {
    id: "7",
    Logo: {
      id: "ee703991-fee5-4653-b206-79537d153696",
      title: "R",
    },
  },
  {
    id: "10",
    Logo: {
      id: "14bbb259-f10c-4e55-b758-a65a87628d65",
      title: "Nova",
    },
  },
  {
    id: "14",
    Logo: {
      id: "5884b0ab-5bbf-44a6-96a2-1f1c410cfd28",
      title: "Logo Jupiter New",
    },
  },
  {
    id: "15",
    Logo: {
      id: "77ff733f-ed23-4db8-9958-b0f5b5329c46",
      title: "Download (1)",
    },
  },
  {
    id: "16",
    Logo: {
      id: "2700c307-b9cb-43ba-8be0-95909a3e5685",
      title: "Logo",
    },
  },
  {
    id: "17",
    Logo: {
      id: "62ef0a5e-9075-4f57-90ab-de483526fc00",
      title: "Images",
    },
  },
  {
    id: "18",
    Logo: {
      id: "9f962c5c-1862-4e45-bd9b-87391cd8435a",
      title: "Olerai",
    },
  },
  {
    id: "19",
    Logo: {
      id: "6abec9fb-deee-4783-af96-58dc3ccae1d5",
      title: "Gvrc2",
    },
  },
  {
    id: "20",
    Logo: {
      id: "af74a2a9-6be1-4b26-b16e-1049da7b02a5",
      title: "Smep",
    },
  },
  {
    id: "21",
    Logo: {
      id: "4e2e1c19-6a36-4abc-8a73-39b2507a8987",
      title: "Alba Capital Logo White Bg (1) Page 0001",
    },
  },
  {
    id: "22",
    Logo: {
      id: "35e36821-590b-450a-bf72-bad392abcf26",
      title: "Core Beyond Logo",
    },
  },
  {
    id: "23",
    Logo: {
      id: "90533344-5ce5-4954-b7cc-17c4c8c07cf4",
      title: "Davita",
    },
  },
  {
    id: "24",
    Logo: {
      id: "5e62789c-5bbb-43eb-a065-23c049cf86f6",
      title: "Xfarm",
    },
  },
  {
    id: "25",
    Logo: {
      id: "d7c556f4-77e6-418b-814b-ace3176ac91e",
      title: "Download (12)",
    },
  },
];

const OurClients = () => {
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
        {clientLogos.map(({ id, Logo: { id: logoId } }) => (
          <Stack
            key={id}
            justify="center"
            border="1px solid #9994"
            padding=".8rem"
            borderRadius="xl"
          >
            <Image
              objectFit="contain"
              src={`${CMS_ASSETS_URL}${logoId}`}
              alt="Client Logo"
            />
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default OurClients;
