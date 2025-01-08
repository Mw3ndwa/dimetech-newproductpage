import { marginX } from "@/utils/constants";
import { Box, Flex, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import HeaderTag from "../common/header-tag";
import { QuoteIcon } from "@/utils/icons";
import { getTestimonials } from "@/content/queries";
import { getAssetUrl } from "@/utils/functions";

const Testimonials = async () => {
  const data = await getTestimonials();

  if (!data) return null;
  return (
    <Box mt="6rem">
      <HeaderTag tag="Our Client's Feedback" heading="What our clients Say" />
      <SimpleGrid mx={marginX} columns={{ base: 1, md: 3 }} gap={8}>
        {data.map((item, i) => (
          <Stack key={i} gap={4}>
            <Text>{item.description}</Text>
            <Flex align="center" gap={2}>
              <Stack>
                <Image
                  src={getAssetUrl(item.profile_pic)}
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
