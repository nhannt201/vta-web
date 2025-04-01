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

const inter = Inter({ subsets: ["latin"] });

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  // Simple analytics tracking (would be replaced with real analytics)
  React.useEffect(() => {
    const handleRouteChange = (url: string) => {
      console.log(`App navigated to: ${url}`);
      // Analytics tracking code would go here
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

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
      <FixedActionButtons className="fixed-action-buttons" />
    </>
  );
}

export default MyApp;
