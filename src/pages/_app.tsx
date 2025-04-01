import React from "react";
import type { AppProps } from "next/app";
import Head from "next/head";
import { useRouter } from "next/router";
import { siteConfig } from "@/config/site";
import "../app/globals.css";
import FixedActionButtons from "../components/atoms/FixedActionButtons";
import Footer from "@/components/organisms/Footer";
import Header from "@/components/organisms/Header";
import LayoutWrapper from "@/components/layouts/LayoutWrapper";
import { Inter } from "next/font/google";
import { useEffect, useState } from "react";
import useModalStore from "@/store/useModalStore";

const inter = Inter({ subsets: ["latin"] });

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  // Use the position from store instead of screen size
  const buttonsPosition = useModalStore((state) => state.buttonsPosition);
  const setButtonsPosition = useModalStore((state) => state.setButtonsPosition);

  // Reset position to default "bottom" on route change
  useEffect(() => {
    // Always reset to bottom on route change
    setButtonsPosition("bottom");

    // Simple analytics tracking (would be replaced with real analytics)
    console.log(`App navigated to: ${router.asPath}`);
  }, [router.asPath, setButtonsPosition]);

  // Wait for component to mount for client-side rendering
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Only render client-side
  if (!isMounted) return null;

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={siteConfig.description} />
        <link rel="icon" href="/favicon.ico" />
        <title>{siteConfig.name}</title>
      </Head>
      <Header />
      <main className={inter.className}>
        {router.asPath === "/" ? (
          <Component {...pageProps} />
        ) : (
          <LayoutWrapper>
            <Component {...pageProps} />
          </LayoutWrapper>
        )}
      </main>
      <Footer />
      {/* Position action buttons based on store setting */}
      <FixedActionButtons customPosition={buttonsPosition} />
    </>
  );
}

export default MyApp;
