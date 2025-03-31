import React from 'react';
import Image from 'next/image';
import { GuideContent } from '@/types/content';
import { Title, Subtitle, Paragraph } from '@/components/atoms/Typography';
import { UserIcon, ClockIcon, TagIcon } from '@heroicons/react/24/outline';

interface GuideTemplateProps {
  content: GuideContent;
}

const GuideTemplate: React.FC<GuideTemplateProps> = ({ content }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Title variant="h1" className="text-3xl md:text-4xl font-bold mb-4">
            {content.title}
          </Title>
          
          <div className="flex flex-wrap items-center text-gray-600 mb-4 gap-4">
            <div className="flex items-center">
              <UserIcon className="h-5 w-5 text-blue-600 mr-1" />
              <span>{content.author.name}</span>
            </div>
            
            <div className="flex items-center">
              <ClockIcon className="h-5 w-5 text-blue-600 mr-1" />
              <span>{content.readingTime} phút đọc</span>
            </div>
            
            <div className="flex items-center">
              <span className="text-gray-400 text-sm">
                Cập nhật: {new Date(content.updatedAt).toLocaleDateString('vi-VN')}
              </span>
            </div>
          </div>
          
          <Paragraph className="text-gray-700 text-lg">
            {content.description}
          </Paragraph>
        </div>

        {/* Cover image */}
        <div className="relative w-full h-[400px] rounded-xl overflow-hidden mb-8">
          <Image 
            src={content.coverImage} 
            alt={content.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 800px"
            priority
          />
        </div>

        {/* Guide sections */}
        <div className="space-y-10 mb-8">
          {content.sections.map((section, index) => (
            <div key={index} className="border-b border-gray-200 pb-8 last:border-b-0">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">{section.title}</h2>
              <div className="mb-4">
                <p className="text-gray-700 whitespace-pre-line">{section.content}</p>
              </div>
              
              {section.image && (
                <div className="relative w-full h-[300px] rounded-lg overflow-hidden mt-6">
                  <Image 
                    src={section.image} 
                    alt={section.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 800px"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-8">
          <div className="flex items-center mb-2">
            <TagIcon className="h-5 w-5 text-blue-600 mr-1" />
            <span className="font-medium text-gray-700">Từ khóa:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {content.tags.map((tag, index) => (
              <span 
                key={index} 
                className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuideTemplate;
