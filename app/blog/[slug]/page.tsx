import { marginX } from "@/app/utils/constants";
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
import "./blog-detail.scss";

import CommonHero from "@/app/components/common/common-hero";
import { CMS_ASSETS_URL, CMS_URL } from "@/app/config";
import RecentBlog from "./components/RecentBlog";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/app/utils";
import { notFound } from "next/navigation";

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
                  mb="3rem"
                  borderRadius="md"
                  boxShadow="md"
                  overflow="hidden"
                >
                  <Image
                    src={`${CMS_ASSETS_URL}${thumbnail}`}
                    width={720}
                    className="thumbnail"
                    height={440}
                    alt="blog thumbnail"
                  />
                </Box>

                <Box
                  id="blog-content"
                  dangerouslySetInnerHTML={{ __html: content }}
                />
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
