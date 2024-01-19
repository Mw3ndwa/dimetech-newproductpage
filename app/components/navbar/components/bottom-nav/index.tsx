import { marginX, navItems } from "@/app/utils/constants";
import { Button, Flex, Image, Text } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import { RiEdit2Fill } from "react-icons/ri";

const BottomNav = () => {
  return (
    <Flex justify="space-between" marginX={marginX} align="center">
      <Link href="/">
        <Image h={{ base: "4rem", sm: "6rem" }} src="/logo.png" alt="logo" />
      </Link>

      <Flex gap={3} display={{ base: "none", lg: "flex" }}>
        {navItems.map(({ label, link }, index) => (
          <Link href={link} key={index}>
            <Text fontSize="lg">{label}</Text>
          </Link>
        ))}
      </Flex>
      <Button
        bg="brand.secondaryGradient"
        color="brand.white"
        py={{ base: "1rem", sm: "1.4rem" }}
        transition="all .2s ease-in-out"
        _hover={{
          bg: "brand.mainGradient",
          ".get-quote-icon": {
            transform: "scale(1.3)",
          },
        }}
        leftIcon={<RiEdit2Fill className="get-quote-icon" />}
      >
        Get A Free Quote
      </Button>
    </Flex>
  );
};

export default BottomNav;
