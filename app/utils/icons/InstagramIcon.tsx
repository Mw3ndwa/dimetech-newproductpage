"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { AiFillInstagram } from "react-icons/ai";

const InstagramIcon = (props: ChakraProps) => {
  return <Icon {...props} as={AiFillInstagram} />;
};

export default InstagramIcon;
