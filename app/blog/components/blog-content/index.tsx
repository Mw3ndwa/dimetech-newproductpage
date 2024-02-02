import BlogCard from "@/app/components/common/blog-card";
import { CMS_URL } from "@/app/config";
import { marginX } from "@/app/utils/constants";
import { Heading, SimpleGrid, Stack, Tag } from "@chakra-ui/react";

interface Blogs {
  data: {
    slug: string;
    date_created: string;
    thumbnail: string;
    title: string;
    content: string;
  }[];
}

const BlogContent = async () => {
  const { data: blogs } = await getBlogs();

  return (
    <Stack my={{ base: "2rem", md: "4rem" }} marginX={marginX} gap={4}>
      <Stack align="center" gap={3}>
        <Tag
          w="fit-content"
          bg="brand.secondary"
          color="brand.white"
          fontSize="lg"
        >
          Latest News
        </Tag>
        <Heading>Musings from the tech and digital space</Heading>
      </Stack>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
        {blogs.map((blog) => (
          <BlogCard
            key={blog.slug}
            image={blog.thumbnail}
            title={blog.title}
            date={blog.date_created}
            slug={blog.slug}
          />
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default BlogContent;

async function getBlogs() {
  let url = `${CMS_URL}items/blogs/?fields=*&sort[date_created]=desc`;
  const res = await fetch(url, {
    cache: "no-cache",
  });

  const data: Blogs = await res.json();

  return data;
}
