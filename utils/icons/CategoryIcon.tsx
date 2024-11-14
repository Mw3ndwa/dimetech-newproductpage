"use client";
import { ChakraProps, Icon } from "@chakra-ui/react";
import { MdCategory } from "react-icons/md";

const CategoryIcon = (props: ChakraProps) => {
  return <Icon {...props} as={MdCategory} />;
};

export default CategoryIcon;
