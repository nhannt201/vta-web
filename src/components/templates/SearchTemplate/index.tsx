import React, { useEffect, useState } from "react";
import { NextPage } from "next";
import { useRouter } from "next/router";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Title, Paragraph } from "@/components/atoms/Typography";
import Button from "@/components/atoms/Button";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { siteConfig } from "@/config/site";

// Mock data for search results
const mockFlights = [
  {
    id: "flight-1",
    title: "Vé máy bay Hà Nội đi TP.HCM",
    description:
      "Bay thẳng, thời gian bay 2h, nhiều chuyến bay mỗi ngày với các hãng Vietnam Airlines, VietJet Air, Bamboo Airways.",
    price: "1.290.000₫",
    image: "https://picsum.photos/800/400?random=101",
    url: "/flights/search-results?origin=HAN&destination=SGN",
    type: "flight",
  },
  {
    id: "flight-2",
    title: "Vé máy bay TP.HCM đi Đà Nẵng",
    description:
      "Khám phá Đà Nẵng với các chuyến bay thẳng chỉ từ 1 giờ bay, giá tốt nhất trên thị trường.",
    price: "890.000₫",
    image: "https://picsum.photos/800/400?random=102",
    url: "/flights/search-results?origin=SGN&destination=DAD",
    type: "flight",
  },
];

const mockHotels = [
  {
    id: "hotel-1",
    title: "Khách sạn Mường Thanh Grand Hà Nội",
    description:
      "Khách sạn 4 sao sang trọng tại trung tâm Hà Nội, với đầy đủ tiện nghi hiện đại và dịch vụ đẳng cấp.",
    price: "1.500.000₫/đêm",
    image: "https://picsum.photos/800/400?random=201",
    url: "/hotels/detail?id=hotel-1",
    type: "hotel",
  },
  {
    id: "hotel-2",
    title: "Vinpearl Resort & Spa Nha Trang",
    description:
      "Khu nghỉ dưỡng 5 sao với bãi biển riêng, hồ bơi vô cực và spa đẳng cấp thế giới.",
    price: "3.500.000₫/đêm",
    image: "https://picsum.photos/800/400?random=202",
    url: "/hotels/detail?id=hotel-2",
    type: "hotel",
  },
];

const mockTours = [
  {
    id: "tour-1",
    title: "Tour Hạ Long 2 ngày 1 đêm",
    description:
      "Khám phá kỳ quan thiên nhiên thế giới với tour trọn gói bao gồm du thuyền, ăn uống và các hoạt động thú vị.",
    price: "2.490.000₫",
    image: "https://picsum.photos/800/400?random=301",
    url: "/tours/detail?id=tour-1",
    type: "tour",
  },
  {
    id: "tour-2",
    title: "Tour Đà Lạt 3 ngày 2 đêm",
    description:
      "Trải nghiệm thành phố ngàn hoa với tour trọn gói bao gồm khách sạn, xe đưa đón và hướng dẫn viên.",
    price: "3.290.000₫",
    image: "https://picsum.photos/800/400?random=302",
    url: "/tours/detail?id=tour-2",
    type: "tour",
  },
];

// Combined data
const allMockData = [...mockFlights, ...mockHotels, ...mockTours];

interface SearchResultItem {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  url: string;
  type: "flight" | "hotel" | "tour";
}

const SearchTemplate: NextPage = () => {
  const router = useRouter();
  const { q } = router.query;
  const [query, setQuery] = useState<string>("");
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<
    "all" | "flight" | "hotel" | "tour"
  >("all");

  // Set query from URL
  useEffect(() => {
    if (typeof q === "string") {
      setQuery(q);
    }
  }, [q]);

  // Perform search (mock)
  useEffect(() => {
    if (!query) {
      setSearchResults([]);
      return;
    }

    // Simulate search with mock data
    const lowerQuery = query.toLowerCase();
    const results = allMockData.filter(
      (item) =>
        item.title.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery),
    ) as SearchResultItem[]; // Type assertion to fix the error

    setSearchResults(results);
  }, [query]);

  // Filter results by type
  const filteredResults =
    activeFilter === "all"
      ? searchResults
      : searchResults.filter((item) => item.type === activeFilter);

  // Handle search form submit
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/tim-kiem?q=${encodeURIComponent(query)}`);
  };

  // Get title for result type
  const getTypeTitle = (type: string): string => {
    switch (type) {
      case "flight":
        return "Vé máy bay";
      case "hotel":
        return "Khách sạn";
      case "tour":
        return "Tour du lịch";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>{`Kết quả tìm kiếm: ${query} - ${siteConfig.name}`}</title>
        <meta
          name="description"
          content={`Kết quả tìm kiếm cho "${query}" tại Vietnam Tickets`}
        />
      </Head>

      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Search form */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <form onSubmit={handleSearch} className="flex">
              <div className="relative flex-grow">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm kiếm vé máy bay, khách sạn, tour du lịch..."
                  className="w-full pl-4 pr-10 py-3 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                className="rounded-l-none rounded-r-lg bg-blue-600 px-4 hover:bg-blue-700 transition-colors"
              >
                <MagnifyingGlassIcon className="h-5 w-5 text-white" />
              </Button>
            </form>
          </div>

          {/* Search results */}
          {query ? (
            <>
              <div className="mb-8">
                <Title className="mb-2">
                  Kết quả tìm kiếm cho &quot;{query}&quot;
                </Title>
                <Paragraph className="text-gray-600">
                  Tìm thấy {filteredResults.length} kết quả
                </Paragraph>

                {/* Filters */}
                <div className="mt-4 flex space-x-2">
                  <button
                    className={`px-4 py-2 rounded-full ${
                      activeFilter === "all"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                    onClick={() => setActiveFilter("all")}
                  >
                    Tất cả ({searchResults.length})
                  </button>
                  <button
                    className={`px-4 py-2 rounded-full ${
                      activeFilter === "flight"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                    onClick={() => setActiveFilter("flight")}
                  >
                    Vé máy bay (
                    {
                      searchResults.filter((item) => item.type === "flight")
                        .length
                    }
                    )
                  </button>
                  <button
                    className={`px-4 py-2 rounded-full ${
                      activeFilter === "hotel"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                    onClick={() => setActiveFilter("hotel")}
                  >
                    Khách sạn (
                    {
                      searchResults.filter((item) => item.type === "hotel")
                        .length
                    }
                    )
                  </button>
                  <button
                    className={`px-4 py-2 rounded-full ${
                      activeFilter === "tour"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                    onClick={() => setActiveFilter("tour")}
                  >
                    Tour du lịch (
                    {
                      searchResults.filter((item) => item.type === "tour")
                        .length
                    }
                    )
                  </button>
                </div>
              </div>

              {filteredResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredResults.map((result) => (
                    <div
                      key={result.id}
                      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <div className="relative h-48">
                        <Image
                          src={result.image}
                          alt={result.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-0 left-0 bg-blue-600 text-white px-3 py-1 m-2 text-sm rounded">
                          {getTypeTitle(result.type)}
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="text-lg font-bold mb-2">
                          {result.title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {result.description}
                        </p>
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-blue-600">
                            {result.price}
                          </span>
                          <Button variant="outline" href={result.url}>
                            Chi tiết
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-md p-8 text-center">
                  <div className="text-gray-400 mb-4">
                    <svg
                      className="w-16 h-16 mx-auto"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-700 mb-2">
                    Không tìm thấy kết quả
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Không có kết quả phù hợp với từ khóa &quot;{query}&quot;.
                    Vui lòng thử lại với từ khóa khác.
                  </p>
                  <div className="mt-4">
                    <Title variant="h3" className="text-lg mb-2">
                      Gợi ý tìm kiếm:
                    </Title>
                    <ul className="text-blue-600 space-y-1">
                      <li>
                        <Link
                          href="/tim-kiem?q=Hà Nội"
                          className="hover:underline"
                        >
                          Vé máy bay đi Hà Nội
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/tim-kiem?q=Đà Nẵng"
                          className="hover:underline"
                        >
                          Khách sạn tại Đà Nẵng
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/tim-kiem?q=Phú Quốc"
                          className="hover:underline"
                        >
                          Tour Phú Quốc
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="text-gray-400 mb-4">
                <svg
                  className="w-16 h-16 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                Vui lòng nhập từ khóa tìm kiếm
              </h3>
              <p className="text-gray-500">
                Nhập từ khóa tìm kiếm vào ô trên để tìm kiếm vé máy bay, khách
                sạn, tour du lịch và các dịch vụ khác.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default SearchTemplate;
