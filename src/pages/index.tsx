import React from 'react';
import Head from 'next/head';
import HomePage from '@/components/templates/HomePage';
import { siteConfig } from '@/config/site';

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${siteConfig.name} - Đặt vé máy bay, tour và khách sạn`}</title>
        <meta name="description" content={siteConfig.description} />
        <meta property="og:title" content={`${siteConfig.name} - Đặt vé máy bay, tour và khách sạn`} />
        <meta property="og:description" content={siteConfig.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteConfig.url} />
        <meta property="og:image" content={siteConfig.ogImage} />
      </Head>
      
      <HomePage />
    </>
  );
}
