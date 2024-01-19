"use client";

import { Box, Image, Stack, Text } from "@chakra-ui/react";
import React from "react";
import InstagramIcon from "@/app/utils/icons/InstagramIcon";

const TeamCard = () => {
  const socials = React.useRef<HTMLDivElement>(null);

  function onHover() {
    if (socials.current) {
      socials.current.style.display = "flex";
    }
  }
  function onLeave() {
    if (socials.current) {
      socials.current.style.display = "none";
    }
  }
  return (
    <Stack
      onMouseOver={onHover}
      onMouseLeave={onLeave}
      cursor="pointer"
      bg="brand.white"
      boxShadow="md"
      pos="relative"
    >
      <Stack
        pos="absolute"
        ref={socials}
        top={0}
        display="none"
        right={0}
        bg="brand.white"
        p={3}
        borderTop="1px solid black"
        borderRight="1px solid black"
      >
        {[1, 2, 3].map((item) => (
          <InstagramIcon
            key={item}
            cursor="pointer"
            transition="all .3s ease-in-out"
            _hover={{
              color: "brand.red",
            }}
            boxSize={7}
          />
        ))}
      </Stack>
      <Box h="300px" overflow="hidden">
        <Image src="/team/team.png" objectFit="cover" alt="team" />
      </Box>
      <Stack align="center" pb="1.8rem">
        <Box as="h4" fontWeight="bold" fontSize="2xl">
          John Doe
        </Box>
        <Text>Sales Representative</Text>
      </Stack>
    </Stack>
  );
};

export default TeamCard;
