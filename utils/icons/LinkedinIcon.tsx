"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { FaLinkedin } from "react-icons/fa";

const LinkendInIcon = (props: ChakraProps) => {
  return <Icon {...props} as={FaLinkedin} />;
};

export default LinkendInIcon;
