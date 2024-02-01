import { CMS_ASSETS_URL } from "@/app/config";
import { Flex, Heading, Image, Stack, Text } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";

interface Props {
  image: string;
  title: string;
  date: string;
  slug: string;
}

const BlogCard = ({ image, title, date, slug }: Props) => {
  let formattedDate = new Date(date);
  return (
    <Link href={`/blog/${slug}`}>
      <Stack gap={4}>
        <Image
          borderRadius="lg"
          h="250px"
          objectFit="contain"
          src={`${CMS_ASSETS_URL}${image}`}
          alt="latest news image"
        />
        <Stack spacing={4} align="center">
          <Flex>
            <Text fontSize="lg" fontWeight="semibold" color="brand.red" mr={2}>
              By Eunice &gt;
            </Text>

            <Text fontSize="lg" fontWeight="semibold">
              {formattedDate.toLocaleDateString()}
            </Text>
          </Flex>
          <Heading textAlign="center" fontSize="2xl">
            {title}
          </Heading>
        </Stack>
      </Stack>
    </Link>
  );
};

export default BlogCard;
