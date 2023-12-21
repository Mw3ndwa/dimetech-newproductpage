import { marginX } from "@/app/utils/constants";
import { Button, Flex, Image, Text } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import { RiEdit2Fill } from "react-icons/ri";

const navItems = [
  {
    label: "Home",
    link: "/",
  },
  {
    label: "About Us",
    link: "/about",
  },
  {
    label: "Services",
    link: "/services",
  },
  {
    label: "Case Studies",
    link: "/case-studies",
  },
  {
    label: "Blog",
    link: "/blog",
  },
  {
    label: "Contact",
    link: "/contact",
  },
];

const BottomNav = () => {
  return (
    <Flex justify="space-between" marginX={marginX} align="center">
      <Image h="6rem" src="/logo.png" alt="logo" />
      <Flex gap={3}>
        {navItems.map(({ label, link }, index) => (
          <Link href={label} key={index}>
            <Text fontSize="lg">{label}</Text>
          </Link>
        ))}
      </Flex>
      <Button
        bg="brand.secondary"
        color="brand.white"
        py="1.4rem"
        transition=".3s ease-in-out"
        _hover={{
          bg: "brand.red",
        }}
        leftIcon={<RiEdit2Fill />}
      >
        Get A Free Quote
      </Button>
    </Flex>
  );
};

export default BottomNav;
