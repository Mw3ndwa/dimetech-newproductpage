import { Heading, Stack } from "@chakra-ui/react";
import { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

const ContactCard = ({ title, children }: Props) => {
  return (
    <Stack
      boxShadow="lg"
      align="center"
      p="2rem"
      gap={4}
      transition="all .3s ease-in-out"
      _hover={{
        boxShadow: "xl",
        cursor: "pointer",
        transform: "translateY(-.9rem)",
        ".c-dot": {
          bg: "brand.secondary",
        },
        "#c-dot-icon": {
          color: "red",
        },
      }}
    >
      <Heading fontSize="2xl">{title}:</Heading>
      <Stack align="center">{children}</Stack>
    </Stack>
  );
};

export default ContactCard;
