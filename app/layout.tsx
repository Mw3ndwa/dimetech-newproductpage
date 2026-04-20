import { BASE_URL as url } from "@/config";
import type { Metadata } from "next";
import NextTopLoader from "nextjs-toploader";
import "./global.scss";
import { Providers } from "./providers";
import Navbar from "@/components/navbar";
import { CookieConcentBanner, CTA } from "@/components/common";
import Footer from "@/components/footer";
import { WhatsAppButton } from "@/components/common";
import { getMetadata } from "@/content/queries";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  return (
    <html suppressHydrationWarning>
      <head />
      <body suppressHydrationWarning>
        <NextTopLoader />
        <Providers>
          <Navbar />
          <main>{children}</main>
          <CTA />
          <Footer />
          <WhatsAppButton />
          <CookieConcentBanner />
        </Providers>
      </body>
    </html>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const { keywords, title, description } = await getMetadata();
  const formatedKeywords = keywords
    ? keywords.split(",").map((keyword) => keyword.trim())
    : [];

  return {
    metadataBase: new URL(url),
    icons: { icon: "/favicon.png" },
    title,
    description,
    openGraph: { title, description, url: url },
    keywords: formatedKeywords,
  };
}