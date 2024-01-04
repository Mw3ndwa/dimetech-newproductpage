import React from "react";
import ContactHero from "./components/ContactHero";
import { Box, SimpleGrid, Text } from "@chakra-ui/react";
import ContactCard from "./components/ContactCard";
import { marginX } from "../utils/constants";
import ContactForm from "../components/common/contact-form";
import Map from "../components/common/map";

const ContactPage = () => {
  return (
    <>
      <ContactHero />
      <SimpleGrid
        columns={{ base: 1, sm: 2, lg: 4 }}
        marginX={marginX}
        my="4rem"
        gap={8}
      >
        {[1, 2, 3, 4].map((item) => (
          <ContactCard key={item} icon="CiLocationOn" title="Address">
            <Text>92 Banda Lane, Karen</Text>
          </ContactCard>
        ))}
      </SimpleGrid>
      <ContactForm />
      <Box h="50vh">
        <Map />
      </Box>
    </>
  );
};

export default ContactPage;
