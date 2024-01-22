import { marginX } from "@/app/utils/constants";
import { Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import CustomButton from "../common/custom-button";
import TeamCard from "./components/team-card";

const OurTeam = () => {
  return (
    <Stack marginX={marginX} gap={6} my="3rem">
      <Heading fontSize="xl" color="brand.red">
        {" "}
        Our Team
      </Heading>
      <SimpleGrid columns={{ base: 1, sm: 2 }}>
        <Heading>Meet Our friendly team of professionals</Heading>
        <Stack gap={3}>
          <Text fontSize="lg">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorum
            fuga ratione cum maxime ullam id voluptatibus commodi dolorem at,
            aut, odio, amet quod molestias possimus. Sunt repudiandae ipsam,
            consectetur repellendus.
          </Text>
          <CustomButton
            text="Contact Us Now"
            w={{ base: "100%", sm: "fit-content" }}
            link="/contact"
          />
        </Stack>
      </SimpleGrid>
      <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} mt="2rem" spacing={6}>
        {[1, 2, 3, 4].map((team) => (
          <TeamCard key={team} />
        ))}
      </SimpleGrid>
      <Stack align="center" my="1.4rem">
        <CustomButton text="View All" w="fit-content" link="/team" />
      </Stack>
    </Stack>
  );
};

export default OurTeam;
