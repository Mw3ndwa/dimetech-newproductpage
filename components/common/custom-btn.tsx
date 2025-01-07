"use client";
import { Link } from "@/i18n/routing";
import { Button, ChakraProps } from "@chakra-ui/react";
import React from "react";
import { FaAngleRight } from "react-icons/fa6";

interface Props extends ChakraProps {
  text?: string;
  link?: string;
}

const CustomButton = ({
  text = "Learn More",
  link = "/",
  ...styles
}: Props) => {
  return (
    <Link href={link}>
      <Button
        {...styles}
        bg="brand.mainGradient"
        borderRadius="xl"
        color="brand.white"
        transition="all .3s ease-in-out"
        _hover={{
          bg: "linear-gradient(to right, #1b02ff 0%, #f40c33 100%)",
          ".btn-icon": {
            transform: "translateX(2px) scale(1.3) rotate(-45deg)",
          },
        }}
      >
        <FaAngleRight
          className="btn-icon"
          style={{
            marginRight: ".5rem",
            transition: "all .3s ease-in-out",
          }}
        />
        {text}
      </Button>
    </Link>
  );
};

export default CustomButton;
