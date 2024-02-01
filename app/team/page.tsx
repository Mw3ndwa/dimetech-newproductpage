import { Heading, SimpleGrid, Stack, Tag } from "@chakra-ui/react";
import CommonHero from "../components/common/common-hero";
import { marginX, teamData } from "../utils/constants";
import TeamCard from "../components/common/team-card";
import ContactForm from "../components/common/contact-form";

const TeamPage = async () => {
  return (
    <>
      <CommonHero title="Our Team" />
      <Stack marginX={marginX} my={{ base: "2rem", sm: "4rem" }}>
        <Stack align="center" gap={3}>
          <Tag
            w="fit-content"
            bg="brand.secondary"
            color="brand.white"
            fontSize="lg"
          >
            Our Team
          </Tag>
          <Heading>Meet our friendly Team</Heading>
        </Stack>

        <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} mt="2rem" spacing={6}>
          {teamData.map((member, i) => (
            <TeamCard key={i} member={member} />
          ))}
        </SimpleGrid>
        <ContactForm />
      </Stack>
    </>
  );
};

export default TeamPage;
