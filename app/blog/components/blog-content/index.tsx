import BlogCard from "@/app/components/common/blog-card";
import { latestNews, marginX } from "@/app/utils/constants";
import { Heading, SimpleGrid, Stack, Tag } from "@chakra-ui/react";

const BlogContent = () => {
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
        {latestNews.map((blog) => (
          <BlogCard
            key={blog.id}
            image={blog.image}
            title={blog.title}
            date={blog.date}
            slug="digital-marketing-frequently-asked-questions-answered"
          />
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default BlogContent;
