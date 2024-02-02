import { marginX } from "@/app/utils/constants";
import AngleRightIcon from "@/app/utils/icons/AngleRightIcon";
import {
  Box,
  Button,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import Link from "next/link";

const ContactForm = () => {
  return (
    <Stack marginX={marginX} mt={{ base: "4rem", sm: "8rem" }} gap={8}>
      <Stack alignSelf="center">
        <Heading
          textAlign="center"
          fontSize={{ base: "1.7rem", sm: "2rem", md: "2.3rem" }}
        >
          Get In Touch!
        </Heading>
        <Text textAlign="center" fontSize="lg">
          Contact us with your details & ready to start with us
        </Text>
      </Stack>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={12} alignItems="center">
        <Stack align="center">
          <Box>
            <Link
              href="https://crm.dimetechgroup.com/index.php/request_estimate/form/1"
              target="_blank"
            >
              <Button
                bg="brand.mainGradient"
                className="contact-form-btn"
                borderRadius="full"
                p={{ base: 6, md: 8 }}
                color="brand.white"
                fontSize="lg"
                transition="all .3s ease-in-out"
                _hover={{
                  bg: "linear-gradient(to right, #1b02ff 0%, #f40c33 100%)",
                  ".btn-icon": {
                    transform: "translateX(2px) scale(1.3) rotate(-45deg)",
                  },
                }}
              >
                <Box className="btn-icon" transition="all .3s ease-in-out">
                  <AngleRightIcon
                    fontSize={{ base: "1.7rem", sm: "2.5rem" }}
                    marginRight=".5rem"
                  />
                </Box>
                Click to contact Us
              </Button>
            </Link>
          </Box>
        </Stack>
        <Box>
          <Image
            height="450px"
            src="/contact-illustration.svg"
            alt="contact illustration"
          />
        </Box>
      </SimpleGrid>
    </Stack>
  );
};

export default ContactForm;
