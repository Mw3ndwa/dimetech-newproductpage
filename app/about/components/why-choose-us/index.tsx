import { marginX } from "@/app/utils/constants";
import CheckIcon from "@/app/utils/icons/CheckIcon";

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

const whyUs = [
  "We examine and assess your business to identify what the next phase of your evolution could look like.",
  "We help make you and your business visible",
  "We share our knowledge with our customers without overburdening them",
  "We establish and set tangible goals right from the start with all the relevant stakeholders involved. ",
];

const WhyChooseUs = () => {
  return (
    <SimpleGrid
      mt="10rem"
      columns={{ base: 1, md: 2 }}
      spacing={10}
      marginX={marginX}
      alignItems="center"
    >
      <Stack gap={4}>
        <Box
          as="h3"
          fontSize="xl"
          fontWeight="semibold"
          textTransform="uppercase"
          color="brand.red"
        >
          WHAT MAKES US DIFFERENT?
        </Box>
        <Heading fontSize="1.8rem">
          We are moving forward thinking in terms of software and digital
          campaigns
        </Heading>
        <Text fontSize="lg" fontWeight="semibold">
          In a world where technology is reshaping how we do business, we’ve
          been crafting idea-led, strategic solutions for the past decade. It
          isn’t just software, it’s the practical application of ideas,
          strategy, execution, and measurement.
        </Text>
        <Stack>
          <List spacing={5}>
            {" "}
            {whyUs.map((item) => (
              <ListItem key={item} display="flex" alignItems="center" gap={2}>
                <CheckIcon boxSize={6} />
                {item}
              </ListItem>
            ))}
          </List>
        </Stack>
      </Stack>
      <Stack>
        <Image src="/about-page-img.webp" alt="about page image" />
      </Stack>
    </SimpleGrid>
  );
};

export default WhyChooseUs;
