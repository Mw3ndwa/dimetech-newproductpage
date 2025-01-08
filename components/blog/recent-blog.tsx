import { getRecentBlogs } from "@/content/queries";
import { formatDate } from "@/utils";
import { getAssetUrl } from "@/utils/functions";
import { Box, GridItem, Heading, Image, Stack, Tag } from "@chakra-ui/react";
import Link from "next/link";

const RecentBlog = async ({ slug }: { slug: string }) => {
  const data = await getRecentBlogs(slug);

  if (!data) return null;

  return (
    <Box bg="brand.gray" p={3} borderRadius="md" h="fit-content">
      <GridItem>
        <Stack gap={8}>
          <Heading
            as="h3"
            color="brand.red"
            fontSize="2xl"
            fontWeight="semibold"
          >
            Recent Blogs
          </Heading>

          {data.map((item) => (
            <Stack
              key={item.slug}
              bg="brand.white"
              px={3}
              pb={3}
              borderRadius="xl"
              gap={3}
              pos="relative"
            >
              <Box flex={1} h="120px">
                <Image
                  src={getAssetUrl(item.thumbnail)}
                  alt={item.title}
                  w="100%"
                  h="100%"
                  objectFit="contain"
                />
              </Box>
              <Box flex={1}>
                <Link href={`/blog/${item.slug}`}>
                  <Heading fontSize="md" fontWeight="semibold">
                    {item.title}
                  </Heading>
                </Link>
              </Box>
              <Box pos="absolute" top={0} right={0}>
                <Tag w="fit-content" bg="brand.red" color="brand.white">
                  {formatDate(item.date_created)}
                </Tag>
              </Box>
            </Stack>
          ))}
        </Stack>
      </GridItem>
    </Box>
  );
};

export default RecentBlog;
