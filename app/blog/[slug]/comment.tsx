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
} from "@chakra-ui/react";
import CustomButton from "../../components/common/custom-button";
import { marginX } from "@/app/utils/constants";

const comment = () => {
  return (
  
     <Stack marginX={marginX} my="8rem" gap={8} boxShadow='2xl'pb={"5"}>
      <Stack alignSelf="center">
        <Heading textAlign="center" fontSize="5xl">
          Get In Touch!
        </Heading>
        <Text textAlign="center" fontSize="lg">
          Leave a comment with your details
        </Text>
      </Stack>

     <Stack align="center">
        <Stack as="form" gap={7} width="90%">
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
            <FormLabel>Comment</FormLabel>
            <Textarea
              borderColor="brand.main"
              placeholder="Enter your comment here"
            />
          </FormControl>

          <CustomButton text="Post Comment" />
        </Stack>
        </Stack>
     
    </Stack>
   
  )
}

export default comment