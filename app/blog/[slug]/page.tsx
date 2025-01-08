import { marginX } from "@/utils/constants";
import {
  Avatar,
  Box,
  Flex,
  Grid,
  GridItem,
  Heading,
  Stack,
  Tag,
} from "@chakra-ui/react";
import { CMS_URL } from "@/config";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/utils";
import { notFound } from "next/navigation";
import { CommonHero, RenderContent } from "@/components/common";
import { RecentBlog } from "@/components/blog";
import { getAssetUrl } from "@/utils/functions";

interface BlogType {
  data: {
    slug: string;
    date_created: string;
    thumbnail: string;
    title: string;
    content: string;
  };
}

interface Props {
  params: {
    slug: string;
  };
}

const BlogDetail = async ({ params: { slug } }: Props) => {
  const { data } = await getBlogDetail(slug);

  if (!data) {
    return notFound();
  }

  const { date_created, thumbnail, title, content } = data;

  return (
    <Box className="blog-detail">
      <CommonHero title="Blog Detail" />
      <Box marginX={marginX}>
        <Grid
          templateColumns={{ base: "1fr", md: "60% auto", lg: "75% auto" }}
          gap={10}
          py="3rem"
        >
          <GridItem>
            <Box>
              <Stack gap={4}>
                <Heading as="h1">{title}</Heading>

                <Stack w="fit-content">
                  <Link href="https://eunicepohlmann.com/" target="_blank">
                    <Flex
                      gap={2}
                      align="center"
                      _hover={{
                        cursor: "pointer",
                      }}
                    >
                      <Avatar
                        size="sm"
                        src="/team/eunice.avif"
                        name="Eunice Pohlmann"
                      />
                      <Box
                        as="h4"
                        fontSize="xl"
                        fontWeight="semibold"
                        color="brand.red"
                      >
                        Eunice Pohlmann
                      </Box>
                    </Flex>
                  </Link>

                  <Tag w="fit-content">{formatDate(date_created)}</Tag>
                </Stack>

                <Box
                  borderRadius="md"
                  boxShadow="md"
                  overflow="hidden"
                  height="30rem"
                >
                  <Image
                    src={getAssetUrl(thumbnail)}
                    width={720}
                    className="thumbnail"
                    height={440}
                    alt="blog thumbnail"
                    style={{
                      objectFit: "cover",
                      width: "100%",
                      height: "100%",
                    }}
                  />
                </Box>

                <RenderContent content={content} />
              </Stack>
            </Box>
          </GridItem>
          <RecentBlog slug={slug} />
        </Grid>
      </Box>
    </Box>
  );
};

export default BlogDetail;

async function getBlogDetail(slug: string): Promise<BlogType> {
  let url = `${CMS_URL}items/blogs/${slug}`;
  const res = await fetch(url, {
    cache: "no-cache",
  });

  const data: BlogType = await res.json();

  return data;
}
