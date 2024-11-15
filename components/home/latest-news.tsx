import { marginX } from "@/utils/constants";
import { Heading, SimpleGrid, Stack, Tag } from "@chakra-ui/react";
import { BlogCard, CustomButton } from "@components/common";
import { Blog } from "@/types";

interface Props {
  blogs: Blog[];
}

const LatestNews = ({ blogs }: Props) => {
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
        {blogs.map(({ slug, date_created, thumbnail, title }) => (
          <BlogCard
            key={slug}
            image={thumbnail}
            title={title}
            date={date_created}
            slug={slug}
          />
        ))}
      </SimpleGrid>
      <Stack align="center" my="1.4rem">
        <CustomButton text="View All Blogs" w="fit-content" link="/blogs" />
      </Stack>
    </Stack>
  );
};

export default LatestNews;
