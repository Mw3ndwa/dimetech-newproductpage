"use client";
import { marginX, navItems } from "@/utils/constants";
import { Box, Button, Flex, Image } from "@chakra-ui/react";
import Link from "next/link";
import { RiEdit2Fill } from "react-icons/ri";
import ActiveLink from "./ActiveLink";
import MobileNav from "./mobile-nav";

const BottomNav = () => {
  return (
    <Flex justify="space-between" marginX={marginX} align="center">
      <Link
        href="/"
        style={{
          padding: ".8rem 0",
        }}
      >
        <Image h={{ base: "4rem", sm: "4rem" }} src="/logo.png" alt="logo" />
      </Link>

      <Flex gap={8} display={{ base: "none", lg: "flex" }}>
        {navItems.map(({ label, link }, index) => (
          <Link href={link} key={index}>
            <ActiveLink label={label} link={link} />
          </Link>
        ))}
      </Flex>
      <Link
        href="https://crm.dimetechgroup.com/index.php/request_estimate/form/1"
        target="_blank"
      >
        <Button
          id="get-quote-btn"
          color="brand.white"
          py={{ base: "1rem", sm: "1.4rem" }}
          transition="all .2s ease-in-out"
          leftIcon={<RiEdit2Fill />}
        >
          Get Quote
        </Button>
      </Link>
      <Box hideFrom="sm">
        <MobileNav />
      </Box>
    </Flex>
  );
};

export default BottomNav;
