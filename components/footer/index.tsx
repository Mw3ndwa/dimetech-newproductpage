import {
  Box,
  Flex,
  Grid,
  GridItem,
  Image,
  Stack,
  Text,
} from "@chakra-ui/react";

import { marginX, navItems } from "@/utils/constants";
import FacebookIcon from "@/utils/icons/FbIcon";
import InstagramIcon from "@/utils/icons/InstagramIcon";
import LinkendInIcon from "@/utils/icons/LinkedinIcon";
import Link from "next/link";

const icons = [
  {
    icon: FacebookIcon,
    link: "https://www.facebook.com/dimetechgroup",
  },
  {
    icon: InstagramIcon,
    link: "https://www.instagram.com/dimetechgroup/",
  },
  {
    icon: LinkendInIcon,
    link: "https://www.linkedin.com/company/dimetechgroup/",
  },
];

const Footer = () => {
  return (
    <Box bg="brand.main" pt="1rem">
      <Grid
        gridTemplateColumns={{ base: "1fr 1fr", lg: "1fr auto 1fr" }}
        alignItems="center"
        marginX={marginX}
      >
        <GridItem
          position="relative"
          _after={{
            content: '""',
            bg: "brand.white",

            filter: "blur(20px)",
            position: "absolute",
            width: "60%",
            height: "60%",
            top: "55%",
            left: "0%",
            zIndex: 999,
            transform: "translate(0%, -50%)",
          }}
        >
          <Stack>
            <Image zIndex={9999} w="200px" src="/logo.png" alt="logo" />
          </Stack>
        </GridItem>

        <GridItem display={{ base: "none", lg: "flex" }} gap={4}>
          {navItems.map(({ label, link }, i) => (
            <Link href={link} key={i}>
              <Text fontSize="lg" fontWeight="semibold" color="brand.white">
                {label}
              </Text>
            </Link>
          ))}
        </GridItem>

        <GridItem gap={4} display="flex" justifyContent="center">
          {icons.map((item, i) => (
            <Link href={item.link} key={i}>
              <item.icon color="brand.white" boxSize={{ base: 6, sm: 8 }} />
            </Link>
          ))}
        </GridItem>
      </Grid>
      <Flex marginX={marginX} justify="center" alignItems="center" py="2rem">
        <Flex gap={2}>
          <Text color="brand.white">
            © 2016-2023 Dimetech Group. All Rights Reserved
          </Text>
          <Link
            href="/privacy-policy"
            style={{
              color: "white",
              textDecoration: "underline",
            }}
          >
            Privacy Policy
          </Link>
          <Link
            style={{
              color: "white",
              textDecoration: "underline",
            }}
            href="/terms-and-conditions"
          >
            Terms And Conditions
          </Link>
        </Flex>
      </Flex>
    </Box>
  );
};

export default Footer;
