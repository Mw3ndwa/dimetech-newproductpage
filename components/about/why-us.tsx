import { getWhyUs } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { CheckIcon } from "@/utils/icons";

import {
  Box,
  Heading,
  Image,
  List,
  ListItem,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { RenderContent } from "../common";
import { getAssetUrl } from "@/utils/functions";

const whyUs = [
  "We examine and assess your business to identify what the next phase of your evolution could look like.",
  "We help make you and your business visible",
  "We share our knowledge with our customers without overburdening them",
  "We establish and set tangible goals right from the start with all the relevant stakeholders involved. ",
];

const WhyChooseUs = async () => {
  const data = await getWhyUs();
  return (
    <SimpleGrid
      mt="3rem"
      columns={{ base: 1, md: 2 }}
      spacing={10}
      marginX={marginX}
    >
      <Stack>
        <Box
          as="h3"
          fontSize="xl"
          fontWeight="semibold"
          textTransform="uppercase"
          color="brand.red"
        >
          {data.title}
        </Box>
        <Heading fontSize="1.8rem">{data.sub_title}</Heading>
        <RenderContent content={data.description} />
      </Stack>
      <Stack borderRadius="xl" boxShadow="md" overflow="hidden">
        <Image
          src={getAssetUrl(data.thumbnail)}
          alt="Why we are different"
          w="100%"
          h="100%"
          objectFit="cover"
        />
      </Stack>
    </SimpleGrid>
  );
};

export default WhyChooseUs;
