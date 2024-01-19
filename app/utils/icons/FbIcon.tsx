"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { FaFacebook } from "react-icons/fa";

const FacebookIcon = (props: ChakraProps) => {
  return <Icon {...props} as={FaFacebook} />;
};

export default FacebookIcon;
