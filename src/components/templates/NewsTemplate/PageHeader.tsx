import React from "react";
import { motion } from "framer-motion";
import { NewspaperIcon } from "@heroicons/react/24/outline";

const PageHeader: React.FC = () => {
  return (
    <>
      {/* Hidden SEO content - visible to search engines but hidden visually */}
      <div className="sr-only">
        <h1>Tin tức du lịch - Cập nhật tin mới & hướng dẫn du lịch từ Vietnam Tickets</h1>
        <p>Khám phá các tin tức du lịch mới nhất, hướng dẫn du lịch chi tiết, địa điểm nổi tiếng và kinh nghiệm du lịch hữu ích từ Vietnam Tickets.</p>
      </div>
    </>
  );
};

export default PageHeader;
