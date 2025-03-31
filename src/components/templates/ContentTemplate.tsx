import React from 'react';
import { ContentItem } from '@/types/content';
import DestinationTemplate from './DestinationTemplate';
import GuideTemplate from './GuideTemplate';
import FaqTemplate from './FaqTemplate';
import PolicyTemplate from './PolicyTemplate';
import GenericTemplate from './GenericTemplate';
import InternationalTicketsTemplate from './InternationalTicketsTemplate';
import CountryTicketsTemplate from './CountryTicketsTemplate';
import DomesticTicketsTemplate from './DomesticTicketsTemplate';
import SpecialOffersTemplate from './SpecialOffersTemplate';
import FlightTicketsTemplate from './FlightTicketsTemplate';

interface ContentTemplateProps {
  content: ContentItem;
}

const ContentTemplate: React.FC<ContentTemplateProps> = ({ content }) => {
  // Handle generic content with different templates
  if (content.contentType === 'generic') {
    // Use template field to determine which template to render
    if (content.template === 'flight-tickets') {
      return <FlightTicketsTemplate content={content} />;
    }
    // Default to standard GenericTemplate
    return <GenericTemplate content={content} />;
  }
  
  // Handle other content types
  switch (content.contentType) {
    case 'destination':
      return <DestinationTemplate content={content} />;
    case 'guide':
      return <GuideTemplate content={content} />;
    case 'faq':
      return <FaqTemplate content={content} />;
    case 'policy':
      return <PolicyTemplate content={content} />;
    case 'international_tickets':
      return <InternationalTicketsTemplate content={content} />;
    case 'country_tickets':
      return <CountryTicketsTemplate content={content} />;
    case 'domestic_tickets':
      return <DomesticTicketsTemplate content={content} />;
    case 'special_offers':
      return <SpecialOffersTemplate content={content} />;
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
