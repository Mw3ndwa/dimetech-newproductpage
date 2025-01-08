"use client";
import { marginX } from "@/utils/constants";
import { Button, Flex, Image } from "@chakra-ui/react";
import Link from "next/link";
import { RiEdit2Fill } from "react-icons/ri";
import ActiveLink from "./ActiveLink";

const BottomNav = () => {
  const navItems = [
    {
      label: "Home",
      link: "/",
    },
    {
      label: "About",
      link: "/about",
    },
    {
      label: "Services",
      link: "/services",
    },
    {
      label: "Our Solutions",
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
  return (
    <Flex justify="space-between" marginX={marginX} align="center">
      <Link href="/">
        <Image h={{ base: "4rem", sm: "6rem" }} src="/logo.png" alt="logo" />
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
    </Flex>
  );
};

export default BottomNav;
