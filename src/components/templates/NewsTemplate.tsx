import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarIcon,
  ClockIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { Title, Paragraph } from "@/components/atoms/Typography";
import Button from "@/components/atoms/Button";
import { NewsContentItem } from "@/types/content";
import MainLayout from "@/components/layouts/MainLayout";
import { newsItems } from "@/data/mock/news";
import PromotionsInNews from "@/components/organisms/PromotionsInNews";

// News category badge with dynamic colors
const NewsCategoryBadge = ({ category }: { category: string }) => {
  const colorMap: Record<string, string> = {
    "Tin tức": "bg-blue-600",
    "Du lịch": "bg-green-600",
    "Hướng dẫn": "bg-purple-600",
    "Cẩm nang": "bg-orange-600",
    "Xu hướng": "bg-pink-600",
    "Khuyến mãi": "bg-red-600",
    "Ẩm thực": "bg-yellow-600",
  };

  return (
    <span
      className={`${
        colorMap[category] || "bg-blue-600"
      } text-white px-3 py-1.5 text-sm font-medium rounded-md shadow-sm`}
    >
      {category}
    </span>
  );
};

// News card for displaying news items in a grid
const NewsCard = ({ news }: { news: NewsContentItem }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="relative h-48">
        <Image
          src={news.image}
          alt={news.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-3 left-3">
          <NewsCategoryBadge category={news.category} />
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <CalendarIcon className="h-3.5 w-3.5" />
            <span>{news.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <ClockIcon className="h-3.5 w-3.5" />
            <span>{news.readTime}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold mb-2 line-clamp-2 h-14">
          <Link
            href={`/${news.slug.join("/")}`}
            className="text-gray-800 hover:text-blue-600 transition-colors"
          >
            {news.title}
          </Link>
        </h3>

        <p className="text-sm text-gray-600 mb-4 line-clamp-3 h-[4.5rem]">
          {news.excerpt}
        </p>

        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
          <span className="text-xs text-gray-500">Bởi {news.author}</span>
          <Link
            href={`/${news.slug.join("/")}`}
            className="flex items-center gap-1 text-blue-600 text-sm font-medium hover:text-blue-800"
          >
            Đọc tiếp
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

// Get all unique categories from news items
const allCategories = [
  "Tất cả",
  ...Array.from(new Set(newsItems.map((item) => item.category))),
];

const NewsTemplate = () => {
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter news by category and search query
  const filteredNews = newsItems.filter((item) => {
    const matchesCategory =
      activeCategory === "Tất cả" || item.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredNews = filteredNews.length > 0 ? filteredNews[0] : null;
  const regularNews = filteredNews.slice(1);

  return (
    <MainLayout>
      <div className="pt-20 bg-gradient-to-b from-blue-50 to-white">
        {/* Hero Section with Search */}
        <section className="container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-4xl mx-auto text-center mb-8">
            <Title variant="h1" className="mb-4">
              Tin tức du lịch
            </Title>
            <Paragraph className="text-gray-600 text-lg mb-6">
              Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ
              Vietnam Tickets
            </Paragraph>

            {/* Search bar */}
            <div className="max-w-xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Tìm kiếm tin tức..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Category filter buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {allCategories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-blue-50 hover:text-blue-600"
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Article */}
        {featuredNews && (
          <section className="container mx-auto px-4 mb-12">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2 relative h-64 md:h-auto">
                  <Image
                    src={featuredNews.image}
                    alt={featuredNews.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <NewsCategoryBadge category={featuredNews.category} />
                  </div>
                </div>
                <div className="md:w-1/2 p-6 md:p-8">
                  <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="h-4 w-4" />
                      <span>{featuredNews.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ClockIcon className="h-4 w-4" />
                      <span>{featuredNews.readTime}</span>
                    </div>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
                    <Link
                      href={`/${featuredNews.slug.join("/")}`}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {featuredNews.title}
                    </Link>
                  </h2>

                  <p className="text-gray-600 mb-6">{featuredNews.excerpt}</p>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Image
                        src={featuredNews.authorAvatar}
                        alt={featuredNews.author}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                      <div>
                        <div className="font-medium text-gray-800">
                          {featuredNews.author}
                        </div>
                        <div className="text-xs text-gray-500">
                          {featuredNews.authorPosition}
                        </div>
                      </div>
                    </div>

                    <Link
                      href={`/${featuredNews.slug.join("/")}`}
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                    >
                      Đọc bài viết
                      <ChevronRightIcon className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* News Grid */}
        <section className="container mx-auto px-4 mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {regularNews.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <NewsCard news={news} />
              </motion.div>
            ))}
          </div>

          {regularNews.length === 0 && (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">😢</div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">
                Không tìm thấy kết quả
              </h3>
              <p className="text-gray-500 mb-6">
                Không có bài viết nào phù hợp với tiêu chí tìm kiếm của bạn.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveCategory("Tất cả");
                  setSearchQuery("");
                }}
              >
                Xem tất cả tin tức
              </Button>
            </div>
          )}
        </section>

        {/* Promotions Section */}
        <div className="mt-12">
          <PromotionsInNews />
        </div>
      </div>
    </MainLayout>
  );
};

export default NewsTemplate;
