"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { AiFillClockCircle } from "react-icons/ai";

const ClockIcon = (props: ChakraProps) => {
  return <Icon {...props} as={AiFillClockCircle} />;
};

export default ClockIcon;
