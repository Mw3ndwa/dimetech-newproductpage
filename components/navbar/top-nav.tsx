import { CONTACT_EMAIL, PHONE_NUMBER } from "@/config";
import { marginX } from "@/utils/constants";
import EmailIcon from "@/utils/icons/EmailIcon";
import FacebookIcon from "@/utils/icons/FbIcon";
import InstagramIcon from "@/utils/icons/InstagramIcon";
import LinkendInIcon from "@/utils/icons/LinkedinIcon";
import PhoneIcon from "@/utils/icons/PhoneIcon";
import XIcon from "@/utils/icons/XIcon";
import { Box, Flex } from "@chakra-ui/react";
import Link from "next/link";

const socialIcons = [
  {
    icon: FacebookIcon,
    label: "Facebook",
    link: "https://www.facebook.com/dimetechgroup",
  },
  {
    icon: LinkendInIcon,
    label: "Linkedin",
    link: "https://www.linkedin.com/company/dimetechgroup",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    link: "https://www.instagram.com/dimetechgroup",
  },
  {
    icon: XIcon,
    label: "x",
    link: "https://twitter.com/dimetechgroup",
  },
];

const TopNav = () => {
  return (
    <Box bg="brand.main" color="brand.white">
      <Flex
        justify="space-between"
        flexDir={{ base: "column", md: "row" }}
        py=".8rem"
        align="center"
        marginX={marginX}
      >
        <Flex
          gap={2}
          align={{ base: "center", sm: "initial" }}
          flexDir={{ base: "column", sm: "row" }}
        >
          <Flex align="center" gap={1} cursor="pointer">
            <PhoneIcon boxSize={5} />
            <Box
              as="a"
              href={`tel:${PHONE_NUMBER}`}
              _hover={{
                textDecoration: "underline",
              }}
            >
              {PHONE_NUMBER}
            </Box>
          </Flex>
          <Flex align="center" gap={1} cursor="pointer">
            <EmailIcon boxSize={5} />
            <Box
              as="a"
              href={`mailto:${CONTACT_EMAIL}`}
              _hover={{
                textDecoration: "underline",
              }}
            >
              {CONTACT_EMAIL}
            </Box>
          </Flex>
        </Flex>
        <Flex gap={2} align="center">
          {socialIcons.map((item, index) => (
            <Link href={item.link} key={index}>
              <item.icon
                cursor="pointer"
                color="brand.white"
                borderRadius="full"
                p=".2rem"
                boxSize={6}
                _hover={{
                  bg: "brand.mainGradient",
                  color: "brand.white",
                }}
              />
            </Link>
          ))}
        </Flex>
      </Flex>
    </Box>
  );
};

export default TopNav;
