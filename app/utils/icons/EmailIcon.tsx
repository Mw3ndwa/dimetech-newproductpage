"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { MdEmail } from "react-icons/md";

const EmailIcon = (props: ChakraProps) => {
  return <Icon {...props} as={MdEmail} />;
};

export default EmailIcon;
