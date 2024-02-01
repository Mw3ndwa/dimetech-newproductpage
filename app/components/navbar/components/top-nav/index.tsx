import { marginX } from "@/app/utils/constants";
import EmailIcon from "@/app/utils/icons/EmailIcon";
import FacebookIcon from "@/app/utils/icons/FbIcon";
import InstagramIcon from "@/app/utils/icons/InstagramIcon";
import LinkendInIcon from "@/app/utils/icons/LinkedinIcon";
import PhoneIcon from "@/app/utils/icons/PhoneIcon";
import XIcon from "@/app/utils/icons/XIcon";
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
      <Flex justify="space-between" py=".8rem" align="center" marginX={marginX}>
        <Flex gap={2} flexDir={{ base: "column", sm: "row" }}>
          <Flex align="center" gap={1} cursor="pointer">
            <PhoneIcon boxSize={5} />
            <Box
              as="span"
              _hover={{
                textDecoration: "underline",
              }}
            >
              +254202008807
            </Box>
          </Flex>
          <Flex align="center" gap={1} cursor="pointer">
            <EmailIcon boxSize={5} />
            <Box
              as="span"
              _hover={{
                textDecoration: "underline",
              }}
            >
              contact@dimetechgroup.com
            </Box>
          </Flex>
        </Flex>
        <Flex gap={2} align="center" display={{ base: "none", md: "flex" }}>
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
