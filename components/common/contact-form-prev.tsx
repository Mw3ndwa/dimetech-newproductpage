import { marginX } from "@/utils/constants";
import {
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  Image,
  Box,
  StackProps,
} from "@chakra-ui/react";
import CustomButton from "./custom-btn";

interface Props {
  mt?: StackProps["mt"];
}

const ContactForm = ({ mt = "10rem" }: Props) => {
  return (
    <Stack marginX={marginX} mt={mt} gap={8}>
      <Stack alignSelf="center">
        <Heading textAlign="center" fontSize="5xl">
          Get In Touch!
        </Heading>
        <Text textAlign="center" fontSize="lg">
          Contact us with your details & ready to start with us
        </Text>
      </Stack>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={12} alignItems="center">
        <Stack as="form" gap={7}>
          <Flex gap={8} flexDir={{ base: "column", sm: "row" }}>
            <FormControl isRequired>
              <FormLabel>Name</FormLabel>
              <Input borderColor="brand.main" placeholder="EG: Sarah Taylor" />
            </FormControl>
            <FormControl isRequired>
              <FormLabel>Email</FormLabel>
              <Input borderColor="brand.main" placeholder="hello@sarah.com" />
            </FormControl>
          </Flex>
          <Flex gap={8} flexDir={{ base: "column", sm: "row" }}>
            <FormControl isRequired>
              <FormLabel>Subject</FormLabel>
              <Input
                borderColor="brand.main"
                placeholder="Enter your Subject"
              />
            </FormControl>
            <FormControl isRequired>
              <FormLabel>Phone</FormLabel>
              <Input
                borderColor="brand.main"
                placeholder="Enter your Phone Number"
              />
            </FormControl>
          </Flex>

          <FormControl isRequired>
            <FormLabel>Message</FormLabel>
            <Textarea
              borderColor="brand.main"
              placeholder="Enter your message here"
            />
          </FormControl>

          <CustomButton text="Send Message" link="/contact" />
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
