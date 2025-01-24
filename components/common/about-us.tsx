import CustomButton from "@/components/common/custom-btn";
import { marginX } from "@/utils/constants";
import {
  Box,
  ChakraProps,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import HeaderTag from "../common/header-tag";
import { getAbitAboutUs } from "@/content/queries";
import { getAssetUrl } from "@/utils/functions";

const services = [
  "Social Media Management",
  "Bespoke Software",
  "Mobile Apps",
  "Digital Services",
  "Cloud Services",
];

interface Props {
  order?: number;
  marginY?: ChakraProps["my"];
  showMore?: boolean;
}

const AbitAboutUs = async ({
  order = 0,
  marginY = "4rem",
  showMore = true,
}: Props) => {
  const data = await getAbitAboutUs();
  return (
    <Stack my={marginY} marginX={marginX} gap={3}>
      {showMore && <HeaderTag tag="About Us" heading="About Dimetech group" />}

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
        <Stack order={order}>
          <Heading
            fontSize="2xl"
            color="brand.red"
            textAlign={{ base: "center", sm: "left" }}
          >
            {data.title}
          </Heading>
          <Text fontSize="lg">{data.description}</Text>
          {showMore && (
            <Box mt="1.2rem">
              <CustomButton
                text="Read More About Us"
                w={{ base: "100%", sm: "fit-content" }}
                link="/about"
              />
            </Box>
          )}
        </Stack>
        <Box>
          <Image
            borderRadius="lg"
            w="100%"
            h="100%"
            boxShadow="md"
            objectFit="cover"
            src={getAssetUrl(data.thumbnail)}
            alt="a bit about us image"
          />
        </Box>
      </SimpleGrid>
    </Stack>
  );
};

export default AbitAboutUs;
