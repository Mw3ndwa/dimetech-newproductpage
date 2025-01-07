import { BASE_URL as url } from "@/config";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";
import "./global.scss";
import { Providers } from "../providers";
import { Box, Stack } from "@chakra-ui/react";
import NextTopLoader from "nextjs-toploader";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { CTA } from "@/components/common";
import { notFound } from "next/navigation";

export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  //providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  return (
    <html lang="en">
      <body>
        <NextTopLoader />
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <Stack minH="100vh" gap={0}>
              <Navbar />
              <main>{children}</main>

              <Box mt="auto">
                <CTA />
                <Footer />
              </Box>
            </Stack>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  metadataBase: new URL(url),
  icons: {
    icon: "/favicon.png",
  },
  title: "Dimetech group | Digital solutions provider",
  description: `Dimetech Group is a full-service digital and
   media content service provider based in Kenya.
    We combine creativity, technological trends, and strategic planning to help businesses 
    flourish in this fast-paced digital era. With technological expertise and analytical 
    know-how, our team of curious, creative, and technical experts provide support 
    to help businesses in the digital transformation of their business models. 
    Providing Custom, Dynamic & Robust Web Application Development Services in Kenya. 
    We offer outstanding Web Design in Nairobi, Kenya.`,
  openGraph: {
    title: "Dimetech group | Digital solutions provider",

    description:
      "Dimetech Group is a full-service digital and media content service provider based in Kenya.",
    url: url,
  },
  keywords: [
    "Best web developers kenya",
    "Web Experts in Nairobi",
    "Digital marketing in Nairobi",
    "Web Design Company in Kenya",
    "Programatic ads in Nairobi",
  ],
};
