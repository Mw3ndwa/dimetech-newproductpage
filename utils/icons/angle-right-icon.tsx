"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { FaAngleRight } from "react-icons/fa";

const AngleRightIcon = (props: ChakraProps) => {
  return <Icon {...props} as={FaAngleRight} />;
};

export default AngleRightIcon;
