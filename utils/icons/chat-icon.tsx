"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { BsChat } from "react-icons/bs";

const ChatIcon = (props: ChakraProps) => {
  return <Icon {...props} as={BsChat} />;
};

export default ChatIcon;
