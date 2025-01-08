"use client";
import { marginX } from "@/utils/constants";
import { Button, Flex, Image } from "@chakra-ui/react";
import Link from "next/link";
import { RiEdit2Fill } from "react-icons/ri";
import ActiveLink from "./ActiveLink";

const BottomNav = () => {
  const navItems = [
    {
      label: "home",
      link: "/",
    },
    {
      label: "about",
      link: "/about",
    },
    {
      label: "services",
      link: "/services",
    },
    {
      label: "caseStudies",
      link: "/case-studies",
    },
    {
      label: "blog",
      link: "/blog",
    },
    {
      label: "contact",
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
          getQuote
        </Button>
      </Link>
    </Flex>
  );
};

export default BottomNav;
