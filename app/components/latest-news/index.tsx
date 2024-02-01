import { latestNews, marginX } from "@/app/utils/constants";
import { Heading, SimpleGrid, Stack, Tag } from "@chakra-ui/react";
import BlogCard from "../common/blog-card";

const LatestNews = () => {
  return (
    <Stack gap={10} marginX={marginX} mt={{ base: "2rem", sm: "8rem" }}>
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
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
        {latestNews.map(({ image, title, date, id }) => (
          <BlogCard
            key={id}
            image={image}
            title={title}
            date={date}
            slug="digital-marketing-frequently-asked-questions-answered"
          />
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default LatestNews;
