import { Button } from "@chakra-ui/react";
import React from "react";
import { FaAngleRight } from "react-icons/fa6";

const CustomButton = ({ text = "Learn More" }: { text?: string }) => {
  return (
    <Button
      w="fit-content"
      transition="all .3s ease-in-out"
      _hover={{
        bg: "brand.main",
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
