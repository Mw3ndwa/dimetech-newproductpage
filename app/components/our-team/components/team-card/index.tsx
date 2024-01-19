"use client";
import { useRef } from "react";
import InstagramIcon from "@/app/utils/icons/InstagramIcon";
import { Box, Image, Stack, Text } from "@chakra-ui/react";
import { motion, useAnimation } from "framer-motion";

const TeamCard = () => {
  const controls = useAnimation();

  function onHover() {
    controls.start({
      opacity: 1,
      scale: 1,
    });
  }

  function onLeave() {
    controls.start({
      opacity: 0,

      scale: 0.3,
    });
  }
  return (
    <Stack
      onMouseOver={onHover}
      onMouseLeave={onLeave}
      cursor="pointer"
      boxShadow="md"
      pos="relative"
      overflow="hidden"
    >
      <motion.div
        className="socials"
        initial={{ opacity: 0, scale: 0.3 }}
        animate={controls}
        style={{
          top: 0,
          right: 0,
          position: "absolute",
        }}
      >
        <Stack
          bg="brand.white"
          cursor="default"
          p={3}
          borderTop="1px solid black"
          borderRight="1px solid black"
        >
          {[1, 2, 3].map((item) => (
            <Box key={item}>
              <InstagramIcon
                cursor="pointer"
                transition="all .3s ease-in-out"
                _hover={{
                  color: "brand.red",
                }}
                boxSize={7}
              />
            </Box>
          ))}
        </Stack>
      </motion.div>

      <Box h="300px" overflow="hidden" bg="blue">
        <Image
          transition="all .3s ease-in-out"
          src="/team/team.png"
          h="100%"
          objectFit="cover"
          alt="team"
        />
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
