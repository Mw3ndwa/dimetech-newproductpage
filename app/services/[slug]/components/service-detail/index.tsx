import { marginX } from "@/app/utils/constants";
import { Box, Grid, GridItem, Heading, Image, Stack } from "@chakra-ui/react";

import ServiceSideBar from "./ServiceSidebar";
import { CMS_ASSETS_URL, CMS_URL } from "@/app/config";

interface SingleService {
  data: {
    slug: string;
    title: string;
    thumbnail: string;
    date_created: string;
    content: string;
  };
}

const ServiceDetailContent = async ({ slug }: { slug: string }) => {
  const { data } = await getSingleService(slug);

  return (
    <Stack marginX={marginX} my={{ base: "2rem", md: "4rem" }}>
      <Grid
        gridTemplateColumns={{
          base: "1fr",
          md: "auto 250px",
          lg: "auto 350px",
        }}
        gap={{ base: 8, md: 12 }}
      >
        <GridItem display="flex" flexDir="column" gap={3}>
          <Box>
            <Image
              boxShadow="md"
              w="100%"
              borderRadius="20px"
              maxH="430px"
              src={`${CMS_ASSETS_URL}${data.thumbnail}`}
              alt="cool"
            />
          </Box>
          <Heading my=".6rem">{data.title}</Heading>
          <Box dangerouslySetInnerHTML={{ __html: data.content }} />
        </GridItem>
        <GridItem
          height="fit-content"
          display="flex"
          flexDir="column"
          gap={6}
          p={6}
          bg="brand.gray"
          borderRadius="lg"
          boxShadow="md"
        >
          <ServiceSideBar slug={slug} />
        </GridItem>
      </Grid>
    </Stack>
  );
};

export default ServiceDetailContent;

async function getSingleService(slug: string) {
  let url = `${CMS_URL}items/services/${slug}`;
  const res = await fetch(url, {
    cache: "no-cache",
  });
  const data: SingleService = await res.json();
  return data;
}
