"use client";
import { ChakraProvider, ColorModeScript } from "@chakra-ui/react";
import { theme } from "@/theme";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ColorModeScript initialColorMode={theme.config?.initialColorMode ?? "light"} />
      <ChakraProvider theme={theme}>{children}</ChakraProvider>
    </>
  );
}