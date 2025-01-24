"use client";
import { Box } from "@chakra-ui/react";
import React from "react";
import { FloatingWhatsApp } from "react-floating-whatsapp";

const WhatsAppButton = () => {
  return (
    <Box position="fixed" zIndex={9999} bottom={0} right={0}>
      <FloatingWhatsApp
        accountName="Dimetech Group"
        phoneNumber="+254708178500"
        avatar="/w-favicon.png"
        darkMode
      />
    </Box>
  );
};

export default WhatsAppButton;
