import { CMS_ASSETS_URL } from "@/config";
import { marginX } from "@/utils/constants";
import CategoryIcon from "@/utils/icons/CategoryIcon";
import PreviewIcon from "@/utils/icons/PreviewIcon";
import ToolIcon from "@/utils/icons/ToolIcon";
import { Box, Flex, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import CSDetailContent from "./cs-detail-content";
import { getAssetUrl } from "@/utils/functions";

interface Props {
  slug: string;
  company_name: string;
  excerpt: string;
  framework: string;
  category: string;
  live_link: string;
  company_logo: string;
  showcase_image: string;
  challenge: string;
  solution: string;
  result: string;
}

const CSDetail = ({
  slug,
  company_name,
  excerpt,
  framework,
  category,
  live_link,
  company_logo,
  showcase_image,
  challenge,
  solution,
  result,
}: Props) => {
  const contentCards = [
    {
      title: "Tool",
      data: framework,

      icon: ToolIcon,
    },
    {
      title: "Category",
      data: category,
      icon: CategoryIcon,
    },
    {
      title: "Preview",
      data: live_link,
      icon: PreviewIcon,
      link: live_link,
    },
  ];
  return (
    <Box marginX={marginX} my="4rem">
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
        <Box>
          <Image
            src={getAssetUrl(showcase_image)}
            alt={excerpt}
            height={500}
            width={500}
          />
        </Box>
        <Stack>
          <Box>
            <Image
              src={getAssetUrl(company_logo)}
              alt={excerpt}
              height={150}
              width={150}
            />
          </Box>
          <Box fontSize="3xl" as="h4">
            {company_name}
          </Box>

          <SimpleGrid
            columns={2}
            spacing={4}
            bg="brand.white"
            boxShadow="lg"
            p={4}
          >
            {contentCards.map((card, i) => (
              <Flex key={i} align="center" gap={3}>
                <card.icon boxSize={6} />
                <Stack gap={1}>
                  <Heading as="h6" fontSize="xl">
                    {card.title}
                  </Heading>
                  {card.link ? (
                    <Link href={card.data}>
                      <Text>{card.data}</Text>
                    </Link>
                  ) : (
                    <Text>{card.data}</Text>
                  )}
                </Stack>
              </Flex>
            ))}
          </SimpleGrid>
        </Stack>
      </SimpleGrid>
      <CSDetailContent
        challenge={challenge}
        solution={solution}
        result={result}
      />
    </Box>
  );
};

export default CSDetail;
