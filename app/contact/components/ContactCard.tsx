import { Box, Heading, Stack } from "@chakra-ui/react";
import { ReactNode } from "react";
import { FaLocationDot } from "react-icons/fa6";

interface Props {
  icon: string;
  title: string;
  children: ReactNode;
}

const ContactCard = ({ icon, title, children }: Props) => {
  return (
    <Stack
      boxShadow="lg"
      align="center"
      p="2rem"
      gap={4}
      transition="all .3s ease-in-out"
      _hover={{
        boxShadow: "xl",
        transform: "translateY(-.9rem)",
        ".c-dot": {
          bg: "brand.secondary",
        },
        "#c-dot-icon": {
          color: "red",
        },
      }}
    >
      <Box
        bg="brand.gray"
        w="fit-content"
        className="c-dot"
        borderRadius="full"
        padding="1.5rem"
      >
        <FaLocationDot
          id="c-dot-icon"
          style={{
            color: "var(--chakra-colors-brand-secondary)",
            fontSize: "2rem",
          }}
        />
      </Box>

      <Heading fontSize="2xl">{title}:</Heading>
      <Stack>{children}</Stack>
    </Stack>
  );
};

export default ContactCard;
