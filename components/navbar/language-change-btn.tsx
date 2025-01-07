"use client";
import { usePathname, useRouter } from "@/i18n/routing";
import {
  Button,
  Flex,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import Image from "next/image";
import React from "react";
import { IoIosArrowDown } from "react-icons/io";

const LanguageSwitcherBtn = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const router = useRouter();
  const pathname = usePathname();

  const handleClose = (locale: "de" | "en") => {
    router.push(pathname, {
      locale,
    });
    onClose();
  };
  return (
    <Menu
      closeOnSelect={false}
      isOpen={isOpen}
      onOpen={onOpen}
      onClose={onClose}
    >
      <MenuButton gap={2} as={Button} size="xs" rightIcon={<IoIosArrowDown />}>
        <Flex gap={1}>
          <Image
            src="/lang/de-deutche.jpg"
            width={20}
            height={10}
            alt="deutche"
          />
          <Text>Deutche</Text>
        </Flex>
      </MenuButton>
      <MenuList bg="secondary" border="none" w="fit-content">
        {languages.map((lan) => (
          <MenuItem
            bg="secondary"
            _hover={{ bg: "secondary.300" }}
            key={lan.locale}
            onClick={() => handleClose(lan.locale)}
          >
            <Image src={lan.image} width={20} height={10} alt={lan.alt} />
            <Text ml=".2rem">{lan.name}</Text>
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default LanguageSwitcherBtn;

const languages: {
  locale: "de" | "en";
  name: string;
  image: string;
  alt: string;
}[] = [
  {
    locale: "de",
    name: "Deutche",
    image: "/lang/de-deutche.jpg",
    alt: "Deutch Language Changer",
  },
  {
    locale: "en",
    name: "English",
    image: "/lang/british-english.jpg",
    alt: "English Language Changer",
  },
];
