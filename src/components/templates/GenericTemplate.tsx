import React from 'react';
import { GenericContent } from '@/types/content';
import { Title, Subtitle } from '@/components/atoms/Typography';

interface GenericTemplateProps {
  content: GenericContent;
}

const GenericTemplate: React.FC<GenericTemplateProps> = ({ content }) => {
  // Standard generic template for all content types
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Title variant="h1" className="text-3xl md:text-4xl font-bold mb-4">
            {content.title}
          </Title>
          <p className="text-gray-600 mb-6">{content.description}</p>
        </div>

        {/* Main content */}
        <div 
          className="prose prose-blue max-w-none mb-10" 
          dangerouslySetInnerHTML={{ __html: content.content }}
        />

        {/* Optional sections */}
        {content.sections && content.sections.length > 0 && (
          <div className="mt-10 space-y-8">
            {content.sections.map((section, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <Subtitle className="text-blue-800 text-xl mb-4">
                  {section.title}
                </Subtitle>
                <div className="text-gray-700 whitespace-pre-line">
                  {section.content}
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="text-gray-500 text-sm mt-10">
          <p>Cập nhật lần cuối: {new Date(content.updatedAt).toLocaleDateString('vi-VN')}</p>
        </div>
      </div>
    </div>
  );
};

export default GenericTemplate;
