import { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { ContentItem } from "@/types/content";
import { findContentBySlug, mockData } from "@/data/mockData";
import HomePageTemplate from "@/components/templates/HomeTemplate";
import ContentTemplate from "@/components/templates/ContentTemplate";

interface DynamicPageProps {
  content: ContentItem | null;
}

const DynamicPage: NextPage<DynamicPageProps> = ({ content }) => {
  const router = useRouter();

  // If the page is still being generated via fallback, show loading
  if (router.isFallback) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  // If we're at the root path (/) or there's no content, render HomePage
  if (router.pathname === "/" || !content) {
    return <HomePageTemplate />;
  }

  // If a non-root path but no content found, show 404
  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
          <p className="text-xl text-gray-600 mb-8">
            Không tìm thấy trang bạn yêu cầu
          </p>
          <Link
            href="/"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Quay về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{content.title} | Vietnam Tickets</title>
        <meta name="description" content={content.description} />
        {/* {content.metadata.keywords && (
          <meta name="keywords" content={content.metadata.keywords.join(', ')} />
        )} */}
        {/* Open Graph tags */}
        <meta property="og:title" content={content.title} />
        <meta property="og:description" content={content.description} />
        {/* {content.metadata.ogImage && (
          <meta property="og:image" content={content.metadata.ogImage} />
        )} */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="vi_VN" />
      </Head>

      <main>
        <ContentTemplate content={content} />
      </main>
    </>
  );
};

export const getStaticProps: GetStaticProps<DynamicPageProps> = async ({
  params,
}) => {
  // Handle the root path (domain.com) - no content needed for HomePage
  if (!params?.slug) {
    return {
      props: {
        content: null,
      },
    };
  }

  // Handle all other paths
  const slugArray = Array.isArray(params.slug) ? params.slug : [params.slug];

  //   // Block access to internal template structure
  //   if (slugArray[0] === 'templates') {
  //     return {
  //       notFound: true
  //     };
  //   }

  const content = findContentBySlug(slugArray);

  if (!content) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      content,
    },
    // Enable ISR for dynamic content updates
    revalidate: 60,
  };
};

export const getStaticPaths: GetStaticPaths = async () => {
  // Generate paths from the content data
  const paths = mockData.map((item: ContentItem) => ({
    params: { slug: item.slug },
  }));

  return {
    paths,
    fallback: "blocking", // Show the fallback UI until the page is generated
  };
};

export default DynamicPage;
