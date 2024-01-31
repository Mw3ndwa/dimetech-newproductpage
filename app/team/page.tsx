import React from "react";
import { marginX } from "@/app/utils/constants";
import { Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import CustomButton from "../components/common/custom-button";

// Apollo client for data fetching
import { gql } from "@apollo/client";
import createApolloClient from "../lib/apollo-client";
import TeamCard from "../components/our-team/components/team-card";

export interface Member {
  entries: {
    id: number
    slug:string
    title:string
    role:string
    mugshot: {
      url: string
    }[]
    bio: string
    x: string
    facebook: string
    instagram: string
    linkedin: string
  }[]

}

const query = gql`
  query teamEntries {
    entries(section: "team") {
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


const TeamPage = async () => {

  const { data }: { data:Member } = await createApolloClient().query({ query });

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
          We love what we do and are driven by a 
          passion to make technology and digital 
          experiences better. Way better.
          </Text>
          <CustomButton
            text="Contact Us Now"
            w={{ base: "100%", sm: "fit-content" }}
            link="/contact"
          />
        </Stack>
      </SimpleGrid>
      <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} mt="2rem" spacing={6}>
        {data.entries.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default TeamPage;
