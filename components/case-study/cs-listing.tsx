import { CMS_ASSETS_URL, CMS_URL } from "@/config";
import { marginX } from "@/utils/constants";
import { Box, Heading, SimpleGrid, Stack, Tag, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { CustomButton } from "../common";
import { getAssetUrl } from "@/utils/functions";
import { getCaseStudies } from "@/content/queries";

const CaseStudiesContent = async () => {
  const data = await getCaseStudies();

  if (!data) {
    return null;
  }
  return (
    <Stack spacing={14} marginX={marginX} my="4rem">
      <Stack align="center" gap={4}>
        <Tag
          w="fit-content"
          bg="brand.secondary"
          color="brand.white"
          fontSize="lg"
        >
          Our Case Studies
        </Tag>
        <Heading>Solved Challenges</Heading>
      </Stack>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
        {data.map((item) => (
          <Stack
            key={item.slug}
            gap={6}
            bg="brand.gray"
            padding={6}
            borderRadius="lg"
          >
            <Box>
              <Image
                src={getAssetUrl(item.showcase_image)}
                alt={item.excerpt}
                width={500}
                height={350}
                style={{ width: "100%", position: "relative" }}
              />
            </Box>
            <Link href={`/case-studies/${item.slug}`}>
              <Heading as="h3" fontSize="3xl">
                {item.company_name}
              </Heading>
            </Link>

            <Text fontSize="lg">{item.excerpt}</Text>
            <Box mt="auto">
              <CustomButton
                text="View Case Study"
                link={`/case-studies/${item.slug}`}
              />
            </Box>
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default CaseStudiesContent;
