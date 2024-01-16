// blog detail page goes in here
// check out chakra ui docs for more info on how to use the components
// https://chakra-ui.com/docs/getting-started
// there is a marginX constant in app/utils/constants.ts use it here

import { blogSampleFromCMS, marginX } from "@/app/utils/constants";
import "./blog-detail.scss";
import { Text, Grid,  GridItem } from "@chakra-ui/react";
import CTA from "../../components/cta";
import Link from "next/link";
import {
  Avatar,
  Box,
  Flex,
  Heading,
  Image,
  Stack,
  Tag,
} from "@chakra-ui/react";
import Comment from "./comment";

const BlogDetailPage = () => {
  const {
    author_name,
    author_pic,
    blog_detail,
    blog_title,
    date_created,
    tags,
    category,
   

    thumbnail,
  } = blogSampleFromCMS.data;
<></>
  return (
   <>
    <Flex
      h="40vh"
      bg="#D7D3EB"
      justify="center"
      align="center"
      flexDir="column"
    >
      <Heading fontSize="5xl" fontWeight={600}>
        Blog Detail
      </Heading>
      <Flex gap={2} fontSize="lg" align="center">
        <Text
          color="brand.red"
          fontWeight="semibold"
          cursor="pointer"
          transition="all .2s ease-in-out"
          _hover={{
            textDecoration: "underline",
          }}
        >
          <Link href="/">Home</Link>
        </Text>
        &gt;
        <Text>{blog_title}</Text>
      </Flex>
    </Flex>
    <Grid templateColumns={{base:'1fr', md:'60% auto', lg:'75% auto'}} gap="5">
  <GridItem> 
  <Box marginX={marginX} py="3rem">
      {/* Blog Detail Page */}
      {/* sample blog data from cms is located at constants folder in the utils directory */}
      {/* Edit where necessary */}
      {/* To view this page navigate to .eg http://localhost:3000/blog/cool */}
      {/* Blog title */}
      {/* Blog author name */}
      {/* Blog author image */}
      {/* Blog date */}
      {/* Blog thumbnail */}
      {/* Blog detail */}
      <Stack gap={4}>
            
        <Heading as="h1">{blog_title}</Heading>
        <Flex gap={2} align="center">
          <Avatar
            name={author_name}
            src={`https://corecms.clouderp.ke/assets/${author_pic}`}
          />
          <Stack>
            <Box as="h4" fontSize="xl" fontWeight="semibold">
              {author_name}
            </Box>
            <Tag>12-11-2022</Tag>           
          </Stack>
          <Stack gap={2} >
            <Box as="h5" fontSize="xl" fontWeight="semibold">
              {category}
              </Box>

              <Box as="h5" fontSize="xl" fontWeight="semibold">
              {tags}
              </Box>
          </Stack>
          
        </Flex>
        <Box
          h="40rem"
          mb="3rem"
          borderRadius="md"
          boxShadow="md"
          overflow="hidden"
        >
          <Image
            as="img"
            objectFit="cover"
            src={`https://corecms.clouderp.ke/assets/${thumbnail}`}
            alt="blog thumbnail"
          />
        </Box>      
        <Box
          id="blog-content"
          dangerouslySetInnerHTML={{ __html: blog_detail }}
        />
      </Stack>
         
    </Box>
  </GridItem>
  <GridItem>
    <Box>
      
    </Box>
    
  </GridItem>
</Grid>
 
  <Comment />
  <CTA />
  </>
  );
};

export default BlogDetailPage;
