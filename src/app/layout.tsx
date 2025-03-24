import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VietName Tickets - Đặt vé máy bay, tour và khách sạn",
  description: "Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam. Tìm và đặt vé với giá tốt nhất.",
  keywords: "đặt vé máy bay, đặt phòng khách sạn, tour du lịch, vietnam tickets, vé máy bay giá rẻ",
  authors: [{ name: "VietName Tickets Team" }],
  openGraph: {
    title: "VietName Tickets - Đặt vé máy bay, tour và khách sạn",
    description: "Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam.",
    url: "https://vietnametickets.com",
    siteName: "VietName Tickets",
    images: [
      {
        url: "https://picsum.photos/1200/630?random=1",
        width: 1200,
        height: 630,
        alt: "VietName Tickets",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
