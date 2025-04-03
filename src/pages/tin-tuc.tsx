import NewsTemplate from "@/components/templates/NewsTemplate";
import Head from "next/head";

export default function NewsPage() {
  return (
    <>
      <Head>
        <title>Tin tức du lịch | Vietnam Tickets</title>
        <meta
          name="description"
          content="Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets."
        />
      </Head>
      <NewsTemplate />
    </>
  );
}
