import { BASE_URL as url } from "@/config";
import type { Metadata } from "next";
import { Oxanium } from "next/font/google";
import "./global.scss";
import { Providers } from "./providers";
import { Box, Stack } from "@chakra-ui/react";
import NextTopLoader from "nextjs-toploader";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { CTA } from "@/components/common";

const oxanium = Oxanium({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={oxanium.className}>
        <NextTopLoader />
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
