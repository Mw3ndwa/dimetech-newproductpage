import { caseStudiesData } from "@/app/components/case-studies";
import CustomButton from "@/app/components/common/custom-button";
import { CMS_ASSETS_URL } from "@/app/config";
import { marginX } from "@/app/utils/constants";
import { Box, Heading, SimpleGrid, Stack, Tag, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const CaseStudiesContent = () => {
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
        {caseStudiesData.map((cs, i) => (
          <Stack key={i} gap={6} bg="brand.gray" padding={6} borderRadius="lg">
            <Box>
              <Image
                src={`${CMS_ASSETS_URL}${cs.portfolioImage}`}
                alt={cs.portfolioTitle}
                height={500}
                width={500}
              />
            </Box>
            <Link href={`/case-studies/${cs.slug}`}>
              <Heading as="h3" fontSize="3xl">
                {cs.portfolioTitle}
              </Heading>
            </Link>

            <Text fontSize="lg">{cs.portfolioExcerpt}</Text>
            <Box mt="auto">
              <CustomButton
                text="View Case Study"
                link={`/case-studies/${cs.slug}`}
              />
            </Box>
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default CaseStudiesContent;
