import { Button, ChakraProps } from "@chakra-ui/react";
import React from "react";
import { FaAngleRight } from "react-icons/fa6";

const CustomButton = ({
  text = "Learn More",
  hoverBg = "linear-gradient(to right, #1b02ff 0%, #f40c33 100%)",
  w = "fit-content",
  bg = "brand.mainGradient",
}: {
  text?: string;

  hoverBg?: string;
  w?: ChakraProps["w"];
  bg?: ChakraProps["bg"];
}) => {
  return (
    <Button
      bg={bg}
      borderRadius="xl"
      color="brand.white"
      w={w}
      transition="all .3s ease-in-out"
      _hover={{
        bg: hoverBg,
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
  );
};

export default CustomButton;
