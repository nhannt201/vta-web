import React, { useState } from "react";
import Image from "next/image";
import { EyeIcon } from "@heroicons/react/24/outline";
import { NewsContentItem } from "@/types/content";
import ImageGalleryViewer from "@/components/molecules/ImageGalleryViewer";

interface ArticleHeaderProps {
  article: NewsContentItem;
}

const ArticleHeader: React.FC<ArticleHeaderProps> = ({ article }) => {
  const [showGallery, setShowGallery] = useState(false);

  // For demo, we'll use the article image and some dummy additional images
  const galleryImages = [article.image];

  return (
    <>
      <div
        className="relative h-[300px] sm:h-[400px] md:h-[450px] w-full overflow-hidden cursor-pointer"
        onClick={() => setShowGallery(true)}
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          priority
        />

        {/* Overlay with gradient and text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col justify-end p-4 md:p-6">
          <div className="bg-blue-600 text-white px-3 py-1 text-sm font-medium rounded-md inline-block mb-3 md:mb-4 max-w-max">
            {article.category}
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs sm:text-sm text-white/90">
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <EyeIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>{article.viewCount} lượt xem</span>
            </span>
          </div>
        </div>
      </div>

      {/* Image Gallery Viewer */}
      {showGallery && (
        <ImageGalleryViewer
          images={galleryImages}
          title={article.title}
          isFullscreenModal={true}
          onClose={() => setShowGallery(false)}
        />
      )}
    </>
  );
};

export default ArticleHeader;
