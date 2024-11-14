import { CommonHero, ContactForm, Map } from "@/components/common";
import { marginX } from "@/utils/constants";
import ClockIcon from "@/utils/icons/ClockIcon";
import EmailIcon from "@/utils/icons/EmailIcon";
import LocationIcon from "@/utils/icons/LocationIcon";
import PhoneIcon from "@/utils/icons/PhoneIcon";
import { Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Link from "next/link";

const ContactPage = () => {
  return (
    <>
      <CommonHero title="Contact Us" />
      <Map />
      <SimpleGrid
        columns={{ base: 1, sm: 2, lg: 4 }}
        marginX={marginX}
        my="4rem"
        gap={8}
      >
        {contactData.map((item, i) => (
          <Link key={i} href={item.href} target="_blank">
            <Stack
              boxShadow="lg"
              align="center"
              p="2rem"
              gap={5}
              transition="all .3s ease-in-out"
              _hover={{
                boxShadow: "xl",
                cursor: "pointer",
                transform: "translateY(-.9rem)",
                ".c-dot": {
                  bg: "brand.secondary",
                  color: "brand.white",
                },
                "#c-dot-icon": {
                  color: "red",
                },
              }}
            >
              <Heading fontSize="2xl">{item.title}:</Heading>
              <Stack
                bg="brand.gray"
                p="1rem"
                w="fit-content"
                borderRadius="full"
                transition="all .3s ease-in-out"
                className="c-dot"
                color="brand.red"
              >
                <item.icon boxSize="2.5rem" />
              </Stack>

              <Text fontWeight="semibold">{item.content}</Text>
            </Stack>
          </Link>
        ))}
      </SimpleGrid>
      <ContactForm />
    </>
  );
};

export default ContactPage;

const contactData = [
  {
    icon: LocationIcon,
    title: "Address",
    content: "92 Banda Lane, Karen",
    href: "https://maps.app.goo.gl/JB45JNUdUcPCxKAs6",
  },
  {
    icon: ClockIcon,
    title: "Working Hours",
    content: "Monday - Friday: 8am - 5pm",
    href: "https://maps.app.goo.gl/JB45JNUdUcPCxKAs6",
  },
  {
    icon: EmailIcon,
    title: "Our Email",
    content: "info@dimetechgroup.com",
    href: "mailto:info@dimetechgroup.com",
  },
  {
    icon: PhoneIcon,
    title: "Call Us",
    content: "+254 202008807",
    href: "tel:+254202008807",
  },
];
