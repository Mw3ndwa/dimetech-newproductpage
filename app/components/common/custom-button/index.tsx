import { Button } from "@chakra-ui/react";
import React from "react";
import { FaAngleRight } from "react-icons/fa6";

const CustomButton = ({
  text = "Learn More",
  hoverBg = "brand.main",
  w = "fit-content",
}: {
  text?: string;
  hoverBg?: string;
  w?: string;
}) => {
  return (
    <Button
      w={w}
      transition="all .3s ease-in-out"
      _hover={{
        bg: hoverBg,
        color: "brand.white",
      }}
    >
      <FaAngleRight
        style={{
          marginRight: ".2rem",
        }}
      />
      {text}
    </Button>
  );
};

export default CustomButton;
