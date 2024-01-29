"use client";
import InstagramIcon from "@/app/utils/icons/InstagramIcon";
import LinkendInIcon from "@/app/utils/icons/LinkedinIcon";
import XIcon from "@/app/utils/icons/XIcon";
import { Box, Image, Stack, Text } from "@chakra-ui/react";
import { motion, useAnimation } from "framer-motion";
import Link from "next/link";
import { Member } from "../..";

interface Team{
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
}

const TeamCard = ({member}:{member:Team}) => {

  const iconsData = [
    {
      icon: InstagramIcon,
      link: member.instagram,
    },
    {
      icon: XIcon,
      link: member.x,
    },
    {
      icon: LinkendInIcon,
      link: member.linkedin,
    },
  ];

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
          {iconsData.map((item, i) => (
            <Box key={i}>
              <Link href={item.link} target="_blank">
                <item.icon
                  cursor="pointer"
                  transition="all .3s ease-in-out"
                  _hover={{
                    color: "brand.red",
                  }}
                  boxSize={6}
                />
              </Link>
            </Box>
          ))}
        </Stack>
      </motion.div>

      <Box h="300px" overflow="hidden" bg="blue">
        <Image
          transition="all .3s ease-in-out"
          src={member.mugshot[0].url}
          h="100%"
          objectFit="cover"
          alt="team"
        />
      </Box>
      <Stack align="center" pb="1.8rem">
        <Box as="h4" fontWeight="bold" fontSize="2xl">
          {member.title}
        </Box>
        <Text>{member.role}</Text>
      </Stack>
    </Stack>
  );
};

export default TeamCard;
