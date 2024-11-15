import { marginX } from "@/utils/constants";
import { Box, Flex, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import HeaderTag from "../common/header-tag";
import { QuoteIcon } from "@/utils/icons";

const Testimonials = () => {
  return (
    <Box mt="6rem">
      <HeaderTag tag="Our Client's Feedback" heading="What our clients Say" />
      <SimpleGrid mx={marginX} columns={{ base: 1, md: 3 }} gap={8}>
        {testimonialsData.map((item, i) => (
          <Stack key={i} gap={4}>
            <Text>{item.description}</Text>
            <Flex align="center" gap={2}>
              <Stack>
                <Image
                  src={"/testimonials/" + item.icon}
                  alt={item.name}
                  width={80}
                  height={80}
                />
              </Stack>
              <Stack>
                <Text fontSize="lg" fontWeight="semibold">
                  {item.name}
                </Text>
                <Text>{item.position}</Text>
              </Stack>
              <QuoteIcon boxSize={16} color="gray" />
            </Flex>
          </Stack>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default Testimonials;

const testimonialsData = [
  {
    name: "Irene Njoroge",
    icon: "cafric.png",
    position: "CEO, Cafric International",
    description: `
    Your customer support is excellent. You have been so
    supportive. Your team has been the best so far. I enjoy
    doing business with you.
    `,
  },
  {
    name: "Kymba GmbH",
    icon: "kymba.jpeg",
    position: "CEO, Kymba",
    description: `
        Dimetech's research-driven approach and ability to
        creatively and constructively challenge helped us to
        identify assumptions and to maintain our focus on
        building a special user experience.
    `,
  },
  {
    name: "Beatrice Njoki",
    icon: "eco-ethics.png",
    position: "CEO, Eco Ethics",
    description: `
        We appreciate the work you do. Your services
        are top-notch. Special recognition to Technical Team.
    `,
  },
];
