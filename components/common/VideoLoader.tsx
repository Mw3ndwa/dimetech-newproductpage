import { Box } from "@chakra-ui/react";
import React from "react";

const VideoLoader = () => {
  return (
    <Box
      h={{ base: "30vh", sm: "40vh", md: "90vh" }}
      bgImage="/website-video-poster.jpg"
      bgSize="cover"
      bgRepeat="no-repeat"
    ></Box>
  );
};

export default VideoLoader;
