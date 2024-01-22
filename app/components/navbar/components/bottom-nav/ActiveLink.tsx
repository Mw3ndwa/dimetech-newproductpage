"use client";

import { Text } from "@chakra-ui/react";
import { usePathname } from "next/navigation";
const ActiveLink = ({ label, link }: { label: string; link: string }) => {
  const pathname = usePathname();

  const isActive = () => {
    if (pathname === "/" && link === "/") {
      return;
    } else if (pathname !== "/" && link !== "/") {
      return pathname.includes(link.toLowerCase());
    }   

  };
  return (
    <Text
      fontSize="lg"
      color={isActive() ? "brand.red" : "brand.black"}
      fontWeight={isActive() ? "600" : "400"}
    >
      {label}
    </Text>
  );
};

export default ActiveLink;
