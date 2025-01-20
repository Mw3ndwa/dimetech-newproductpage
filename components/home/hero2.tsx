"use client";
import { AspectRatio, Box } from "@chakra-ui/react";

const Hero = () => {
  return (
    <Box>
      <AspectRatio ratio={16 / 9}>
        <video playsInline autoPlay loop muted controls={false}>
          <source
            src="https://dimetechgroup.com/dimetechgroup-hero-video.mp4"
            type="video/mp4"
          />
        </video>
      </AspectRatio>
    </Box>
  );
};

export default Hero;
