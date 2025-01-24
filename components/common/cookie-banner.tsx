"use client";

import { Button, Flex, Stack, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import cookie from "js-cookie";
import { useEffect, useState } from "react";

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
    }, 6000); // Delay for 5 seconds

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

  return (
    <>
      {showBanner && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={slideUpVariants}
          style={{
            position: "fixed",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1000,
          }}
        >
          <Stack
            align="center"
            transform="translateX(-50%)"
            w={{ base: "xs", md: "xl" }}
            bg="gray.100"
            boxShadow="md"
            p={5}
            border="2px solid red"
            borderRadius="md"
          >
            <Text textAlign="center">
              We use cookies to enhance your browsing experience, serve
              personalized content, and analyze website traffic.
            </Text>
            <Text textAlign="center">
              By clicking {`"Accept,"`} you consent to our use of cookies
            </Text>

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
      )}
    </>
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
