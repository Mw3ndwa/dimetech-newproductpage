import { marginX } from "@/utils/constants";
import { PhoneIcon } from "@/utils/icons";
import {
  Box,
  Button,
  Flex,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import Image from "next/image";
import { servicesData } from "./services-hero";
import Link from "next/link";

const NewListing = () => {
  return (
    <Box bg="gray.100" pos="relative" mb={{ base: "8rem", md: "2rem" }}>
      <Stack mx={marginX} mt="2rem" pt="6rem" pb="12rem" gap="4rem">
        {servicesData.map((s, i) => (
          <SimpleGrid
            key={i}
            alignItems="center"
            columns={{ base: 1, md: 2 }}
            gap={8}
          >
            <Box
              order={{ base: 1, md: i % 2 === 0 ? 1 : 2 }}
              h={{ base: "20rem", md: "25rem" }}
              pos="relative"
              borderRadius="xl"
              boxShadow="md"
              overflow="hidden"
            >
              <Image src={`/services/${s.thumbnail}`} alt={s.name} fill />
            </Box>
            <Stack order={{ base: 2, md: i % 2 === 0 ? 2 : 1 }} gap={3}>
              <Heading>{s.name}</Heading>
              <Text fontSize="lg">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia
                iusto nemo sint blanditiis adipisci ut, mollitia eius, atque
                obcaecati rerum dolorum? Fugit quibusdam sed harum, voluptatem
                ipsam adipisci rerum excepturi dolorem voluptate? Tenetur animi
                aspernatur magni, adipisci sit voluptatibus voluptas? Quo, vero
                ex repellendus id esse impedit incidunt nihil accusantium?
              </Text>
              <Button w="fit-content" colorScheme="primary">
                Request
              </Button>
            </Stack>
          </SimpleGrid>
        ))}
      </Stack>

      <Stack
        p={6}
        mx={{ base: "auto" }}
        w={{ base: "90%", md: "2xl" }}
        pos="absolute"
        bg="white"
        borderRadius="2xl"
        boxShadow="2xl"
        left="50%"
        bottom="0"
        transform="translate(-50%,50%)"
      >
        <Flex gap={4} flexDir={{ base: "column", md: "row" }} align="center">
          <PhoneIcon boxSize={16} color="secondary" />
          <Stack>
            <Heading color="secondary">Contact us today ...</Heading>
            <Text fontSize="lg">
              ... and start digitizing your processes and products with a free
              initial consult.
            </Text>
          </Stack>
        </Flex>
        <Link
          href="/contact"
          style={{
            alignSelf: "center",
          }}
        >
          <Button colorScheme="secondary">Contact Us</Button>
        </Link>
      </Stack>
    </Box>
  );
};

export default NewListing;
