import {
  Box,
  Image,
  Flex,
  GridItem,
  Heading,
  Stack,
  Tag,
} from "@chakra-ui/react";
import Link from "next/link";
import { CMS_ASSETS_URL, CMS_URL } from "../../../config";
import { formatDate } from "../../../utils";

interface RecentBlogType {
  data: {
    slug: string;
    title: string;
    thumbnail: string;
    date_created: string;
  }[];
}

const RecentBlog = async ({ slug }: { slug: string }) => {
  const { data } = await getRecentBlogs(slug);
  console.log(data.length);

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
              {" "}
              <Box flex={1} h="150px">
                <Image
                  src={`${CMS_ASSETS_URL}${item.thumbnail}`}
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

async function getRecentBlogs(slug: string) {
  let url = `${CMS_URL}items/blogs/?filter[slug][_neq]=${slug}&limit=3&sort[date_created]=desc`;
  const res = await fetch(url, {
    cache: "no-cache",
  });

  const data: RecentBlogType = await res.json();

  return data;
}
