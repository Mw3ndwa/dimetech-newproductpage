"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { IoMdCheckmark } from "react-icons/io";

const CheckIcon = (props: ChakraProps) => {
  return <Icon {...props} as={IoMdCheckmark} />;
};

export default CheckIcon;
