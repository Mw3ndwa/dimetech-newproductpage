import { getBlogs } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { Heading, SimpleGrid, Stack, Tag } from "@chakra-ui/react";
import { BlogCard } from "../common";

const BlogContent = async () => {
  const blogs = await getBlogs();

  if (!blogs) return null;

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
