"use client";

import { useEffect, useState } from "react";
import cookie from "js-cookie";
import { Box, Button, Flex, Stack, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";

const CookieConcentBanner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consentCookie = cookie.get("cookieConsent");

    if (!consentCookie) {
      setShowBanner(true);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBanner(true);
    }, 5000); // Delay for 5 seconds

    return () => clearTimeout(timer); // Cleanup the timer on unmount
  }, []);

  const handleAccept = () => {
    setShowBanner(false);
    cookie.set("cookieConsent", "accepted", { expires: 365 });
  };

  const handleReject = () => {
    setShowBanner(false);
    cookie.set("cookieConsent", "rejected", { expires: 365 });
  };

  if (!showBanner) {
    return null;
  }
  return (
    <Box
      pos="fixed"
      zIndex={1000}
      bottom={10}
      left="50%"
      transform="translateX(-50%)"
    >
      <motion.div
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={slideUpVariants}
      >
        <Stack
          align="center"
          w="xl"
          bg="gray.100"
          boxShadow="md"
          p={5}
          border="2px solid red"
          borderRadius="md"
        >
          <Text>
            This website uses cookies to improve your browsing experience.
          </Text>
          <Text>Please click Accept to continue.</Text>
          <Flex gap={2}>
            <Button colorScheme="green" onClick={handleAccept}>
              Accept
            </Button>
            <Button colorScheme="red" onClick={handleReject}>
              Reject
            </Button>
          </Flex>
        </Stack>
      </motion.div>
    </Box>
  );
};

export default CookieConcentBanner;

const slideUpVariants = {
  hidden: {
    y: "100%", // Start off-screen at the bottom
    opacity: 0, // Fully transparent
  },
  visible: {
    y: "0%", // Fully in view
    opacity: 1, // Fully opaque
    transition: { duration: 0.5, ease: "easeOut" }, // Smooth slide-up
  },
  exit: {
    y: "100%", // Slide back down
    opacity: 0, // Fade out
    transition: { duration: 0.5, ease: "easeIn" }, // Smooth slide-down
  },
};
