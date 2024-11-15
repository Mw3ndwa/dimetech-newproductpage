"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { BsTools } from "react-icons/bs";

const ToolIcon = (props: ChakraProps) => {
  return <Icon {...props} as={BsTools} />;
};

export default ToolIcon;
