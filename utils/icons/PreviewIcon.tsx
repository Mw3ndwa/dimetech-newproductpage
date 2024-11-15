"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { MdOutlinePreview } from "react-icons/md";

const PreviewIcon = (props: ChakraProps) => {
  return <Icon {...props} as={MdOutlinePreview} />;
};

export default PreviewIcon;
