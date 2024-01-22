import { CMS_ASSETS_URL } from "@/app/config";
import { marginX } from "@/app/utils/constants";
import CategoryIcon from "@/app/utils/icons/CategoryIcon";
import PreviewIcon from "@/app/utils/icons/PreviewIcon";
import ToolIcon from "@/app/utils/icons/ToolIcon";
import { Box, Flex, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import CSContent from "../cs-content";

interface Props {
  content: {
    portfolioExcerpt: string;
    portfolioCase: string;
    portfolioTitle: string;
    portfolioImage: string;
    id: number;
    slug: string;
    tech: string;
    industry: string;
    link: string;
    companyFav: {
      id: string;
    };
  };
}

const CSDetailContent = ({ content }: Props) => {
  const contentCards = [
    {
      title: "Tool",
      data: content.tech,

      icon: ToolIcon,
    },
    {
      title: "Category",
      data: content.industry,
      icon: CategoryIcon,
    },
    {
      title: "Preview",
      data: content.link,
      icon: PreviewIcon,
      link: content.link,
    },
  ];
  return (
    <Box marginX={marginX} my="4rem">
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
        <Box>
          <Image
            src={`${CMS_ASSETS_URL}${content.portfolioImage}`}
            alt={content.portfolioTitle}
            height={500}
            width={500}
          />
        </Box>
        <Stack>
          <Box>
            <Image
              src={`${CMS_ASSETS_URL}${content.companyFav.id}`}
              alt={content.portfolioTitle}
              height={150}
              width={150}
            />
          </Box>
          <Box fontSize="3xl" as="h4">
            {content.portfolioTitle}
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
      <CSContent />
    </Box>
  );
};

export default CSDetailContent;
