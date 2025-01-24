import { CMS_ASSETS_URL } from "@/config";
import {
  Box,
  Flex,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import { CustomButton } from "../common";
import { getAssetUrl } from "@/utils/functions";

interface Props {
  title: string;
  slug: string;
  tech: string;
  link: string;
  industry: string;
  description: string;
  logoId: string;
  portfolioImage: string;
}

const CaseStudiesCard = ({
  title,
  slug,
  tech,
  link,
  description,
  logoId,
  industry,
  portfolioImage,
}: Props) => {
  return (
    <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={10}>
      <Stack spacing={6}>
        <Box w="170px">
          <Image
            src={getAssetUrl(logoId)}
            objectFit="cover"
            alt="case study image"
          />
        </Box>
        <Heading>{title}</Heading>
        <Text>{description.substring(0, 200)}...</Text>
        <Stack p="1.4rem 2rem" bg="brand.gray" gap={4} borderRadius="lg">
          <Flex gap={6} flexWrap="wrap">
            <Stack>
              <Heading textTransform="uppercase" fontSize="xl">
                Framework
              </Heading>
              <Text fontWeight="semibold" fontSize="lg" color="brand.red">
                {tech || "N/A"}
              </Text>
            </Stack>
            <Stack>
              <Heading textTransform="uppercase" fontSize="xl">
                Industry
              </Heading>
              <Text fontWeight="semibold" fontSize="lg" color="brand.red">
                {industry}
              </Text>
            </Stack>
          </Flex>
          <Stack>
            <Heading textTransform="uppercase" fontSize="xl">
              Web Link
            </Heading>
            <Link href={link} target="_blank">
              <Text fontWeight="semibold" fontSize="lg" color="brand.red">
                {link}
              </Text>
            </Link>
          </Stack>
        </Stack>
        <CustomButton text="Read More" link={`/case-studies/${slug}`} />
      </Stack>
      <Stack
        pos="relative"
        _before={{
          content: '""',
          pos: "absolute",
          top: 0,
          left: 0,
          w: "100%",
          h: "100%",
          zIndex: 1,
          bgImage: "url('/bg-blob.png')",
          bgRepeat: "no-repeat",
          bgSize: "cover",
          opacity: 0.8,
        }}
      >
        <Box zIndex={2}>
          <Image
            h="100%"
            objectFit="contain"
            w="100%"
            src={getAssetUrl(portfolioImage)}
            alt="case study showcase"
          />
        </Box>
      </Stack>
    </SimpleGrid>
  );
};

export default CaseStudiesCard;
