"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { IoMdQuote } from "react-icons/io";

const QuoteIcon = (props: ChakraProps) => {
  return <Icon {...props} as={IoMdQuote} />;
};

export default QuoteIcon;
