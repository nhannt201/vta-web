import React from 'react';
import { PolicyContent } from '@/types/content';
import { Title, Subtitle, Paragraph } from '@/components/atoms/Typography';
import { DocumentTextIcon, CalendarIcon } from '@heroicons/react/24/outline';

interface PolicyTemplateProps {
  content: PolicyContent;
}

const PolicyTemplate: React.FC<PolicyTemplateProps> = ({ content }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Title variant="h1" className="text-3xl md:text-4xl font-bold mb-4">
            {content.title}
          </Title>
          
          <div className="flex items-center mb-4 text-gray-600">
            <CalendarIcon className="h-5 w-5 text-blue-600 mr-1" />
            <span>Hiệu lực từ: {new Date(content.effectiveDate).toLocaleDateString('vi-VN')}</span>
          </div>
          
          <Paragraph className="text-gray-700">
            {content.description}
          </Paragraph>
        </div>

        <div className="space-y-8 mb-8">
          {content.sections.map((section, index) => (
            <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
              <div className="flex items-start mb-3">
                <DocumentTextIcon className="h-6 w-6 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                <h2 className="text-xl font-bold text-gray-800">{section.title}</h2>
              </div>
              <div className="pl-8">
                <p className="text-gray-700 whitespace-pre-line">{section.content}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 p-4 rounded-lg mt-8 text-sm text-gray-600">
          <p>Bản cập nhật gần nhất: {new Date(content.updatedAt).toLocaleDateString('vi-VN')}</p>
          <p className="mt-2">
            Nếu bạn có bất kỳ câu hỏi nào về chính sách này, vui lòng liên hệ với bộ phận Chăm sóc Khách hàng của chúng tôi.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PolicyTemplate;
