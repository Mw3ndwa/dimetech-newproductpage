"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { FaCircleArrowRight } from "react-icons/fa6";

const ArrowRightIcon = (props: ChakraProps) => {
  return <Icon {...props} as={FaCircleArrowRight} />;
};

export default ArrowRightIcon;
