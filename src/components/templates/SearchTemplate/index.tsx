'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Title, Paragraph } from '@/components/atoms/Typography';
import Button from '@/components/atoms/Button';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { searchNewsArticles } from '@/actions/newsActions';
import { getCategories } from '@/actions/categoryActions';

interface SearchResultItem {
  id: number;
  documentId: string;
  title: string;
  excerpt: string;
  content: string;
  slug: string;
  image: {
    url: string;
  } | null;
  category: {
    name: string;
    slug: string;
  } | null;
  publishedAt: string | null;
  type: 'news';
  isHot: boolean;  // Add isHot property
}

const SearchTemplate = ({ query }: { query: string }) => {
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [relatedCategories, setRelatedCategories] = useState<
    { id: number; name: string; slug: string }[]
  >([]);

  // Thực hiện tìm kiếm với dữ liệu thật
  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query) {
        setSearchResults([]);
        return;
      }

      setLoading(true);
      try {
        // Tìm kiếm tin tức đã xuất bản với từ khóa
        const newsResponse = await searchNewsArticles(query, page, 10);

        // Tạo mảng kết quả tìm kiếm
        const formattedResults: SearchResultItem[] = newsResponse.data.map(
          item => ({
            id: item.id,
            documentId: item.documentId,
            title: item.title,
            excerpt: item.excerpt,
            content: item.content,
            slug: item.slug,
            image: item.image,
            category: item.category,
            publishedAt: item.publishedAt,
            type: 'news',
            isHot: item.isHot,  // Include isHot in the mapping
          }),
        );

        // Nếu đang ở trang đầu tiên, thay thế kết quả, ngược lại thêm vào kết quả hiện tại
        if (page === 1) {
          setSearchResults(formattedResults);
        } else {
          setSearchResults(prevResults => [
            ...prevResults,
            ...formattedResults,
          ]);
        }

        setTotalPages(Math.ceil(newsResponse.meta.pagination.total / 10));

        // Tìm các danh mục liên quan đến từ khóa
        const categoriesResponse = await getCategories({ search: query },);
        setRelatedCategories(categoriesResponse.data);
      } catch (error) {
        console.error('Error searching:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query, page]);

  // Hàm định dạng ngày đăng
  const formatPublishedDate = (dateString: string | null) => {
    if (!dateString) return 'Chưa đăng';
    try {
      const date = new Date(dateString);
      return formatDistanceToNow(date, { addSuffix: true, locale: vi });
    } catch {
      return 'Ngày không hợp lệ';
    }
  };

  // Hàm xử lý phân trang
  const handleLoadMore = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  return (
    <div className="container mx-auto px-4 pt-8 pb-8">
      {/* Search results */}
      {query ? (
        <>
          <div className="mb-8">
            <h1 className="mb-2 text-3xl md:text-4xl font-bold text-gray-800">
              Kết quả tìm kiếm cho &quot;{query}&quot;
            </h1>
            <Paragraph className="text-gray-600 text-sm md:text-base">
              Tìm thấy {searchResults.length} kết quả
            </Paragraph>

            {/* Hiển thị danh mục liên quan */}
            {relatedCategories.length > 0 && (
              <div className="mt-4 mb-6">
                <div>
                  <Paragraph className="text-gray-700 font-medium mb-1 text-sm md:text-base">
                    Danh mục liên quan:
                  </Paragraph>
                  <div className="flex flex-wrap gap-2">
                    {relatedCategories.map(category => (
                      <Link
                        key={category.id}
                        href={`/tim-kiem?q=${category.name}`}
                        className="px-3 py-1 bg-blue-100 text-blue-700 text-xs md:text-sm rounded-full hover:bg-blue-200 transition"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {loading && searchResults.length === 0 ? (
            <div className="flex justify-center py-10">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : searchResults.length > 0 ? (
            <>
              <div className="space-y-6">
                {searchResults.map(result => (
                  <div
                    key={result.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col md:flex-row"
                  >
                    {result.image && (
                      <div className="md:w-1/4 relative h-48 md:h-auto min-h-[200px]">
                        <Image
                          src={result.image.url}
                          alt={result.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                          priority
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="p-4 md:p-6 flex-1">
                      {result.category && (
                        <Link
                          href={`/tim-kiem?q=${result.category.name}`}
                          className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-full mb-2 hover:bg-blue-200 transition"
                        >
                          {result.category.name}
                        </Link>
                      )}
                      {/* Add Hot badge for hot articles */}
                      {result.isHot && (
                        <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-xs rounded-full mb-2 ml-2">
                          HOT
                        </span>
                      )}
                      <h3 className="text-lg md:text-xl font-bold mb-2">
                        <Link
                          href={`/${result.slug}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {result.title}
                        </Link>
                      </h3>
                      <p className="text-gray-600 text-sm md:text-base mb-4 line-clamp-2 md:line-clamp-3">
                        {result.excerpt}
                      </p>
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 md:gap-0">
                        <span className="text-gray-500 text-xs md:text-sm">
                          {result.publishedAt &&
                            formatPublishedDate(result.publishedAt)}
                        </span>
                        <Button
                          variant="outline"
                          href={`/${result.slug}`}
                          className="text-sm w-full md:w-auto"
                        >
                          Xem chi tiết
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Phân trang */}
              {page < totalPages && (
                <div className="mt-8 text-center">
                  <Button
                    variant="outline"
                    onClick={handleLoadMore}
                    disabled={loading}
                  >
                    {loading ? 'Đang tải...' : 'Xem thêm kết quả'}
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8 text-center">
              <div className="text-gray-400 mb-4">
                <svg
                  className="w-12 h-12 md:w-16 md:h-16 mx-auto"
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
              <h3 className="text-base md:text-lg font-medium text-gray-700 mb-2">
                Không tìm thấy kết quả
              </h3>
              <p className="text-gray-500 text-sm md:text-base mb-6">
                Không có kết quả phù hợp với từ khóa &quot;{query}&quot;. Vui
                lòng thử lại với từ khóa khác.
              </p>
              <div className="mt-6">
                <Title
                  variant="h3"
                  className="text-base md:text-lg mb-3 font-medium"
                >
                  Chủ đề phổ biến:
                </Title>
                <div className="flex flex-wrap justify-center gap-2 mt-3">
                  <Link
                    href="/tim-kiem?q=du lịch"
                    className="px-4 py-2 bg-gray-100 text-blue-600 text-xs md:text-sm rounded-full hover:bg-gray-200 transition"
                  >
                    Du lịch
                  </Link>
                  <Link
                    href="/tim-kiem?q=khách sạn"
                    className="px-4 py-2 bg-gray-100 text-blue-600 text-xs md:text-sm rounded-full hover:bg-gray-200 transition"
                  >
                    Khách sạn
                  </Link>
                  <Link
                    href="/tim-kiem?q=vé máy bay"
                    className="px-4 py-2 bg-gray-100 text-blue-600 text-xs md:text-sm rounded-full hover:bg-gray-200 transition"
                  >
                    Vé máy bay
                  </Link>
                  <Link
                    href="/tim-kiem?q=Đà Nẵng"
                    className="px-4 py-2 bg-gray-100 text-blue-600 text-xs md:text-sm rounded-full hover:bg-gray-200 transition"
                  >
                    Đà Nẵng
                  </Link>
                  <Link
                    href="/tim-kiem?q=Hà Nội"
                    className="px-4 py-2 bg-gray-100 text-blue-600 text-xs md:text-sm rounded-full hover:bg-gray-200 transition"
                  >
                    Hà Nội
                  </Link>
                  <Link
                    href="/tim-kiem?q=Phú Quốc"
                    className="px-4 py-2 bg-gray-100 text-blue-600 text-xs md:text-sm rounded-full hover:bg-gray-200 transition"
                  >
                    Phú Quốc
                  </Link>
                  <Link
                    href="/tim-kiem?q=TP.HCM"
                    className="px-4 py-2 bg-gray-100 text-blue-600 text-xs md:text-sm rounded-full hover:bg-gray-200 transition"
                  >
                    TP.HCM
                  </Link>
                </div>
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
            Nhập từ khóa tìm kiếm vào ô trên để tìm kiếm tin tức, bài viết và
            thông tin liên quan.
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchTemplate;
