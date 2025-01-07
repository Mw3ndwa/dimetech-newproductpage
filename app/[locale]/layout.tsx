import { CTA } from "@/components/common";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { routing } from "@/i18n/routing";
import { Box, Stack } from "@chakra-ui/react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import React from "react";

const LocaleLayout = async ({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) => {
  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  //providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  return (
    <>
      <NextIntlClientProvider messages={messages}>
        <Stack minH="100vh" gap={0}>
          <Navbar />
          <main>{children}</main>

          <Box mt="auto">
            <CTA />
            <Footer />
          </Box>
        </Stack>
      </NextIntlClientProvider>
    </>
  );
};

export default LocaleLayout;
