"use client";
import { navItems } from "@/utils/constants";
import {
  Box,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Icon,
  IconButton,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { GiHamburgerMenu } from "react-icons/gi";

const MobileNav = () => {
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleClick = (link: string) => {
    onClose();
    router.push(link);
  };
  return (
    <Box>
      <IconButton
        aria-label="Open Menu"
        icon={<Icon as={GiHamburgerMenu} boxSize={6} />}
        onClick={onOpen}
        bg="none"
        _hover={{ background: "none" }}
      />
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent bg="secondary">
          <DrawerCloseButton
            color="white"
            w="48px"
            h="48px"
            _focus={{
              color: "brand.white",
              boxShadow: "none",
              border: "none",
              outline: "none",
            }}
          />
          <DrawerHeader></DrawerHeader>
          <DrawerBody mt={5}>
            <Stack color="white" gap={4}>
              {navItems.map(({ label, link }, i) => (
                <Text
                  key={i}
                  fontSize="xl"
                  borderBottom="1px solid"
                  onClick={() => handleClick(link)}
                >
                  {label}
                </Text>
              ))}
            </Stack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
};

export default MobileNav;
