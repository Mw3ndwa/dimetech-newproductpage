import { marginX } from "@/app/utils/constants";
import { Heading, SimpleGrid, Stack, Tag, Text } from "@chakra-ui/react";
import CustomButton from "../common/custom-button";
import TeamCard from "./components/team-card";

// Apollo client for data fetching
import { gql } from "@apollo/client";
import createApolloClient from "../../lib/apollo-client";

export interface Member {
  entries: {
    id: number;
    slug: string;
    title: string;
    role: string;
    mugshot: {
      url: string;
    }[];
    bio: string;
    x: string;
    facebook: string;
    instagram: string;
    linkedin: string;
  }[];
}

const query = gql`
  query teamEntries {
    entries(section: "team", limit: 4) {
      id
      title
      slug
      ... on team_default_Entry {
        role
        bio
        x
        facebook
        instagram
        linkedin
        mugshot {
          url
        }
      }
    }
  }
`;

const OurTeam = async () => {
  const { data }: { data: Member } = await createApolloClient().query({
    query,
  });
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

      <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} mt="2rem" spacing={6}>
        {data.entries.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </SimpleGrid>
      <Stack align="center" my="1.4rem">
        <CustomButton text="View All" w="fit-content" link="/team" />
      </Stack>
    </Stack>
  );
};

export default OurTeam;
