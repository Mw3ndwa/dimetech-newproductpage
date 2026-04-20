"use client";
import { CMS_ASSETS_URL } from "@/config";
import { Product } from "@/types";
import { Box, Heading, Image, Stack, Text, Badge, Link } from "@chakra-ui/react";

const PartnerCard = ({
  productName,
  category,
  description,
  productImage,
  productLogo,
  externalURL,
  patnerWebsite,
}: Product) => {
  return (
    <Stack
      bg="brand.white"
      boxShadow="2xl"
      borderRadius="lg"
      overflow="hidden"
      transition="all 0.2s ease-in-out"
      _hover={{ transform: "translateY(-8px)" }}
      height="100%"
    >
      {/* Card Image with overlay */}
      <Box position="relative" height="220px" overflow="hidden">
        <Image
          src={`${CMS_ASSETS_URL}/${productImage}`}
          alt={productName}
          objectFit="cover"
          width="100%"
          height="100%"
        />
        <Box
          position="absolute"
          inset={0}
          bgGradient="linear(to-t, blackAlpha.700, transparent)"
        />
        <Stack position="absolute" bottom={4} left={5} spacing={0}>
          <Heading as="h3" fontSize="2xl" color="white">
            {productName}
          </Heading>
          <Text fontSize="xs" color="whiteAlpha.800">
            {patnerWebsite}
          </Text>
        </Stack>
        {productLogo && (
          <Box
            position="absolute"
            top={3}
            right={3}
            bg="white"
            borderRadius="lg"
            p={2}
            boxShadow="lg"
            width="100px"
            height="48px"
            display="flex"
            alignItems="center"
          >
            <Image
              src={`${CMS_ASSETS_URL}/${productLogo}`}
              alt={`${productName} logo`}
              objectFit="contain"
              width="100%"
              height="32px"
            />
          </Box>
        )}
      </Box>

      {/* Card Body */}
      <Stack p={6} flex={1} justify="space-between">
        <Text color="gray.600" fontSize="sm" lineHeight={1.7}>
          {description}
        </Text>
        <Stack
          direction="row"
          justify="space-between"
          align="center"
          mt={4}
        >
          <Badge
            bg="brand.main"
            color="white"
            borderRadius="full"
            px={3}
            py={1}
            fontSize="xs"
          >
            {category}
          </Badge>
          <Link
            href={externalURL}
            target="_blank"
            rel="noopener noreferrer"
            color="brand.main"
            fontWeight="semibold"
            fontSize="sm"
            _hover={{ textDecoration: "none", opacity: 0.8 }}
          >
            Visit Website →
          </Link>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PartnerCard;