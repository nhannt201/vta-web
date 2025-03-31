import React, { useState, useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface ImageGalleryProps {
  images: string[];
  title: string;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, title }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Preload image
  useEffect(() => {
    const img = new Image();
    img.onload = () => setIsLoaded(true);
    img.src = images[currentImageIndex];
  }, [currentImageIndex, images]);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="relative h-[300px] md:h-[380px] bg-gray-200 rounded-lg overflow-hidden">
      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      )}
      
      {/* Image */}
      <div className="absolute inset-0">
        <img 
          src={images[currentImageIndex]} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        {/* Separate overlay div */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.1)' }}
        ></div>
        
        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent py-3 px-4">
          <span className="text-white text-sm">{title} - Ảnh {currentImageIndex + 1}/{images.length}</span>
        </div>
      </div>
      
      {/* Gallery navigation */}
      <button 
        onClick={prevImage} 
        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 p-1.5 rounded-full shadow hover:bg-white z-10"
        aria-label="Previous image"
      >
        <ChevronLeftIcon className="h-5 w-5 text-gray-800" />
      </button>
      <button 
        onClick={nextImage} 
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 p-1.5 rounded-full shadow hover:bg-white z-10"
        aria-label="Next image"
      >
        <ChevronRightIcon className="h-5 w-5 text-gray-800" />
      </button>
      
      {/* Thumbnail indicators */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center space-x-1.5 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              currentImageIndex === index ? 'bg-white scale-110' : 'bg-white/60 hover:bg-white/80'
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;
