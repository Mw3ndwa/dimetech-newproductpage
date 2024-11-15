import { marginX, teamData } from "@/app/utils/constants";
import { Heading, SimpleGrid, Stack, Tag, Text } from "@chakra-ui/react";
import CustomButton from "../../common/custom-button";
import TeamCard from "../../common/team-card";

const OurTeam = async () => {
  return (
    <Stack marginX={marginX} gap={6} my="4rem">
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

      <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} mt="2rem" spacing={6}>
        {teamData.slice(0, 3).map((member, i) => (
          <TeamCard key={i} member={member} />
        ))}
      </SimpleGrid>
      <Stack align="center" my="1.4rem">
        <CustomButton text="View All" w="fit-content" link="/team" />
      </Stack>
    </Stack>
  );
};

export default OurTeam;
