// pages/_document.tsx
import Document, { Html, Head, Main, NextScript } from "next/document";

class MyDocument extends Document {
  render() {
    return (
      <Html lang="vi">
        <Head>
          {/* Metadata */}
          <meta
            name="description"
            content="Nền tảng đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam. Đặt vé nhanh chóng, giá tốt, dịch vụ chuyên nghiệp."
          />
          <meta
            name="keywords"
            content="đặt vé máy bay, đặt phòng khách sạn, tour du lịch, vietnam tickets, vé máy bay giá rẻ"
          />
          <meta name="author" content="VietName Tickets Team" />

          {/* Open Graph */}
          <meta
            property="og:title"
            content="VietName Tickets - Đặt vé máy bay, tour và khách sạn"
          />
          <meta
            property="og:description"
            content="Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam."
          />
          <meta property="og:url" content="https://vietnametickets.com" />
          <meta property="og:site_name" content="VietName Tickets" />
          <meta
            property="og:image"
            content="https://picsum.photos/1200/630?random=1"
          />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:locale" content="vi_VN" />
          <meta property="og:type" content="website" />

          {/* Link favicon */}
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/apple-touch-icon.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="32x32"
            href="/favicon-32x32.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="16x16"
            href="/favicon-16x16.png"
          />
          <link rel="manifest" href="/site.webmanifest" />
          <link rel="shortcut icon" href="/favicon.ico" />
        </Head>
        <body className="antialiased">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
