"use client";
import {
  Box,
  Flex,
  Grid,
  GridItem,
  Icon,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";

import React from "react";
import { FaFacebook } from "react-icons/fa";
import { PiInstagramLogoFill } from "react-icons/pi";
import { IoLogoLinkedin } from "react-icons/io5";
import { marginX, navItems } from "@/app/utils/constants";
import Link from "next/link";

const icons = [
  {
    icon: FaFacebook,
    link: "https://www.facebook.com/dimetechgroup",
  },
  {
    icon: PiInstagramLogoFill,
    link: "https://www.instagram.com/dimetechgroup/",
  },
  {
    icon: IoLogoLinkedin,
    link: "https://www.linkedin.com/company/dimetechgroup/",
  },
];

const Footer = () => {
  return (
    <Box bg="brand.main" pt="1rem">
      <Grid
        gridTemplateColumns={{ base: "1fr 1fr", lg: "1fr auto 1fr" }}
        alignItems="center"
        marginX={marginX}
      >
        <GridItem
          position="relative"
          _after={{
            content: '""',
            bg: "brand.white",

            filter: "blur(20px)",
            position: "absolute",
            width: "60%",
            height: "60%",
            top: "55%",
            left: "0%",
            zIndex: 999,
            transform: "translate(0%, -50%)",
          }}
        >
          <Stack>
            <Image zIndex={9999} w="200px" src="/logo.png" alt="logo" />
          </Stack>
        </GridItem>

        <GridItem display={{ base: "none", lg: "flex" }} gap={4}>
          {navItems.map(({ label, link }, i) => (
            <Link href={link} key={i}>
              <Text fontSize="lg" fontWeight="semibold" color="brand.white">
                {label}
              </Text>
            </Link>
          ))}
        </GridItem>

        <GridItem gap={4} display="flex" justifyContent="center">
          {icons.map(({ icon, link }, i) => (
            <Link href={link} key={i}>
              <Icon
                color="brand.white"
                as={icon}
                boxSize={{ base: 6, sm: 8 }}
              />
            </Link>
          ))}
        </GridItem>
      </Grid>
      <Flex marginX={marginX} justify="center" alignItems="center" py="2rem">
        <Text color="brand.white">
          © 2016-2023 Dimetech Group. All Rights Reserved
        </Text>
      </Flex>
    </Box>
  );
};

export default Footer;
