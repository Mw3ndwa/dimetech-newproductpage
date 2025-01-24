"use client";

import { useEffect, useState } from "react";
import cookie from "js-cookie";
import { Button, Flex, Stack, Text } from "@chakra-ui/react";

const CookieConcentBanner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consentCookie = cookie.get("cookieConsent");

    if (!consentCookie) {
      setShowBanner(true);
    }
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
    <Stack
      pos="fixed"
      bottom={0}
      right="50%"
      left="50%"
      transform="translate(-50%, -10%)"
      align="center"
      w="xl"
      bg="gray.100"
      boxShadow="md"
      p={5}
      zIndex={1000}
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
  );
};

export default CookieConcentBanner;
