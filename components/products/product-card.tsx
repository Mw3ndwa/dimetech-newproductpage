import { CMS_ASSETS_URL } from "@/config";
import { Product } from "@/types";
import { Box, Heading, Image, Stack, Text, Badge, Link } from "@chakra-ui/react";

const ProductCard = ({
  productName,
  category,
  description,
  productImage,
  productLogo,
  externalURL,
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
      {/* Card Image */}
      <Box position="relative" height="220px" overflow="hidden">
        <Image
          src={`${CMS_ASSETS_URL}/${productImage}`}
          alt={productName}
          objectFit="cover"
          width="100%"
          height="100%"
        />
        <Badge
          position="absolute"
          top={3}
          right={3}
          bgGradient="linear(to-r, brand.main, brand.secondary)"
          color="white"
          borderRadius="full"
          px={3}
          py={1}
          fontSize="xs"
          fontWeight="bold"
        >
          {category}
        </Badge>
        {productLogo && (
          <Box
            position="absolute"
            bottom="-20px"
            left={3}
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
      <Stack p={6} pt={8} flex={1} justify="space-between">
        <Stack>
          <Heading as="h3" fontSize="xl" color="brand.main">
            {productName}
          </Heading>
          <Text color="gray.600" fontSize="sm" lineHeight={1.7}>
            {description}
          </Text>
        </Stack>
        <Box textAlign="right" mt={4}>
          <Link
            href={externalURL}
            target="_blank"
            rel="noopener noreferrer"
            color="brand.main"
            fontWeight="semibold"
            fontSize="sm"
            _hover={{ textDecoration: "none", opacity: 0.8 }}
          >
            View More →
          </Link>
        </Box>
      </Stack>
    </Stack>
  );
};

export default ProductCard;