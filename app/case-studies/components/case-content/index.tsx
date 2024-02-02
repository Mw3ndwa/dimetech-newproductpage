import CustomButton from "@/app/components/common/custom-button";
import { CMS_ASSETS_URL, CMS_URL } from "@/app/config";
import { marginX } from "@/app/utils/constants";
import { Box, Heading, SimpleGrid, Stack, Tag, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";

interface CaseStudiesType {
  data: {
    slug: string;
    company_name: string;
    excerpt: string;
    framework: string;
    category: string;
    live_link: string;
    company_logo: string;
    showcase_image: string;
  }[];
}

const CaseStudiesContent = async () => {
  const { data } = await getCaseStudies();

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
                src={`${CMS_ASSETS_URL}${item.showcase_image}`}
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

async function getCaseStudies() {
  let url = `${CMS_URL}items/case_studies`;
  const res = await fetch(url, {
    cache: "no-cache",
  });

  const data: CaseStudiesType = await res.json();

  return data;
}
