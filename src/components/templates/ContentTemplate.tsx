import React from "react";
import { ContentItem, NewsContentItem, HotelContent } from "@/types/content";
import HotelDetailPage from "./HotelDetailTemplate";
import NewsDetailTemplate from "./NewsDetailTemplate";

interface ContentTemplateProps {
  content: ContentItem;
}

const ContentTemplate: React.FC<ContentTemplateProps> = ({ content }) => {
  // Handle different content types
  switch (content.contentType) {
    case "hotel":
      return <HotelDetailPage content={content as HotelContent} />;
    case "news":
      // Cast to NewsContentItem to access newsItem
      return <NewsDetailTemplate content={content as NewsContentItem} />;
    default:
      return (
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl text-gray-800">
            Không tìm thấy template phù hợp
          </h1>
        </div>
      );
  }
};

export default ContentTemplate;
