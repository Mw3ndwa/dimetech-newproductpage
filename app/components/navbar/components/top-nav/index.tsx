"use client";

import React from "react";
import { Box, Flex, Icon, Stack } from "@chakra-ui/react";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { marginX } from "@/app/utils/constants";
import { TiSocialFacebook } from "react-icons/ti";
import { LiaLinkedinIn } from "react-icons/lia";
import { FaInstagram } from "react-icons/fa";
import Link from "next/link";

const socialIcons = [
  {
    icon: TiSocialFacebook,
    label: "Facebook",
    link: "https://www.facebook.com/dimetechgroup",
  },
  {
    icon: LiaLinkedinIn,
    label: "Linkedin",
    link: "https://www.linkedin.com/company/dimetechgroup",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    link: "https://www.instagram.com/dimetechgroup",
  },
];

const TopNav = () => {
  return (
    <Box bg="brand.main" color="brand.white">
      <Flex justify="space-between" py=".8rem" align="center" marginX={marginX}>
        <Flex gap={2} flexDir={{ base: "column", sm: "row" }}>
          <Flex align="center" gap={1} cursor="pointer">
            <Icon as={FaPhoneAlt} boxSize={5} />
            <Box as="span">+254202008807</Box>
          </Flex>
          <Flex align="center" gap={1} cursor="pointer">
            <Icon as={MdOutlineMailOutline} boxSize={5} />
            <Box as="span">contact@dimetechgroup.com</Box>
          </Flex>
        </Flex>
        <Flex gap={2} align="center" display={{ base: "none", md: "flex" }}>
          {socialIcons.map(({ icon, link }, index) => (
            <Link href={link} key={index}>
              <Icon
                cursor="pointer"
                bg="brand.white"
                borderRadius="full"
                as={icon}
                p=".2rem"
                boxSize={6}
                color="brand.main"
                _hover={{
                  bg: "brand.mainGradient",
                  color: "brand.white",
                }}
              />
            </Link>
          ))}
        </Flex>
      </Flex>
    </Box>
  );
};

export default TopNav;
