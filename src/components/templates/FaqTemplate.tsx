import React, { useState } from 'react';
import { FaqContent } from '@/types/content';
import { Title, Subtitle } from '@/components/atoms/Typography';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

interface FaqTemplateProps {
  content: FaqContent;
}

const FaqTemplate: React.FC<FaqTemplateProps> = ({ content }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 text-center">
          <Title variant="h1" className="text-3xl md:text-4xl font-bold mb-4">
            {content.title}
          </Title>
          <p className="text-gray-600">{content.description}</p>
        </div>

        <Subtitle className="text-blue-600 mb-6 text-xl">
          Danh mục: {content.category}
        </Subtitle>

        <div className="space-y-4 mb-8">
          {content.faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300"
            >
              <button
                className="w-full flex justify-between items-center p-4 text-left bg-white hover:bg-gray-50 transition-colors"
                onClick={() => toggleFaq(index)}
              >
                <h3 className="font-medium text-gray-800">{faq.question}</h3>
                <ChevronDownIcon 
                  className={`h-5 w-5 text-gray-500 transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`} 
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="p-4 pt-0 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700 whitespace-pre-line">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-gray-500 text-sm mt-8">
          <p>Cập nhật lần cuối: {new Date(content.updatedAt).toLocaleDateString('vi-VN')}</p>
        </div>
      </div>
    </div>
  );
};

export default FaqTemplate;
