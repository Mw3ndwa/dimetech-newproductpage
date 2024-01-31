import { marginX } from "@/app/utils/constants";
import {
  Flex,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Tag,
  Text,
} from "@chakra-ui/react";

const latestNews = [
  {
    id: 1,
    title: "Digital marketing frequently asked questions, Answered!",
    date: "2022-06-06",
    excerpt:
      "Digital marketing is the use of the internet and other digital devices to reach consumers and promote products and services. A digital marketing strategy is a plan that outlines how your business will achieve its marketing goals via online channels like search and social media.",
    image: "/faq.svg",
  },
  {
    id: 2,
    title: "Use these tips for better website speeds",
    date: "2021-10-06",
    excerpt:
      "A slow website is bad for business. Research shows that 40% of people abandon a website that takes more than 3 seconds to load. This means that if your website is slow, you’re losing potential customers and revenue. ",
    image: "/speed.svg",
  },
  {
    id: 3,
    title: "Frequently Asked Web Design Questions",
    date: "2022-07-06",
    excerpt:
      "If you're looking to build a new website, you probably have a lot of questions. We’ve compiled a list of the most frequently asked web design questions and answered them for you. ",
    image: "/design-thinking.webp",
  },
];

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
          <Stack key={id}>
            <Image
              borderRadius="lg"
              h="250px"
              objectFit="contain"
              src={image}
              alt="latest news image"
            />
            <Stack spacing={4} align="center">
              <Flex>
                <Text
                  fontSize="lg"
                  fontWeight="semibold"
                  color="brand.red"
                  mr={2}
                >
                  By Eunice &gt;
                </Text>

                <Text fontSize="lg" fontWeight="semibold">
                  {date}
                </Text>
              </Flex>
              <Heading textAlign="center" fontSize="2xl">
                {title}
              </Heading>
            </Stack>
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default LatestNews;
