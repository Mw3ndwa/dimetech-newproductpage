"use client";
import { Box, Button, Heading, HStack, Stack, Text } from "@chakra-ui/react";
import Link from "next/link";
import { IoMdArrowForward } from "react-icons/io";
import { MdOutlineArrowOutward } from "react-icons/md";

const Hero = () => {
  return (
    <Box
      pos="relative"
      minH="50vh"
      _before={{
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.5)",
      }}
    >
      <video playsInline autoPlay loop muted controls={false}>
        <source
          src="https://dimetechgroup.com/dimetechgroup-hero-video.mp4"
          type="video/mp4"
        />
      </video>
      <Stack
        pos="absolute"
        top="40%"
        left="50%"
        transform="translate(-50%, -50%)"
        textAlign="center"
        color="white"
        align="center"
        w={{ base: "sm", md: "3xl" }}
      >
        <Heading
          textTransform="uppercase"
          color="white"
          as="h1"
          fontSize={{ base: "sm", sm: "3xl", md: "4xl", lg: "6xl" }}
          fontWeight="extrabold"
        >
          Sustainable Technology Solutions
        </Heading>
        <Text
          hideBelow="sm"
          fontWeight="bold"
          fontSize={{ base: "xs", sm: "md", md: "xl" }}
        >
          Delivering technology solutions built for long-term success. From
          innovative software to streamlined systems, we&apos;re here to keep
          your business ahead of the curve.
        </Text>
        <HStack>
          <a href="https://crm.dimetechgroup.com/index.php/request_estimate/form/1">
            <Button colorScheme="secondary" size={{ base: "xs", md: "sm" }}>
              inquire now <IoMdArrowForward />
            </Button>
          </a>

          <Link href="/services">
            <Button colorScheme="primary" size={{ base: "xs", md: "sm" }}>
              Our Solutions <MdOutlineArrowOutward />
            </Button>
          </Link>
        </HStack>
      </Stack>
    </Box>
  );
};

export default Hero;
