import React from 'react';

interface TipTapViewProps {
  content: string;
  saveAsJson?: boolean;
}

function TipTapView({ content, saveAsJson = true }: TipTapViewProps) {
  let contentToRender = content;

  // If content is stored as JSON, try to extract HTML content
  if (saveAsJson && content && content.trim().startsWith('{')) {
    try {
      const jsonContent = JSON.parse(content);

      // Try different possible structures for the HTML content
      if (typeof jsonContent === 'string') {
        contentToRender = jsonContent;
      } else if (jsonContent.content && typeof jsonContent.content === 'string') {
        contentToRender = jsonContent.content;
      } else if (jsonContent.html && typeof jsonContent.html === 'string') {
        contentToRender = jsonContent.html;
      } else {
        // If it's a TipTap JSON structure, fallback to treating as HTML
        // This is a simplified approach for SSR compatibility
        contentToRender = content;
      }
    } catch {
      // Fallback to treating as HTML if JSON parsing fails
      contentToRender = content;
    }
  }

  return (
    <div className="border-0 rounded-0 overflow-visible">
      <article
        className="prose prose-sm sm:prose md:prose-lg lg:prose-xl xl:prose-2xl dark:prose-invert max-w-prose mx-auto"
        dangerouslySetInnerHTML={{ __html: contentToRender }}
      />
    </div>
  );
}

export default TipTapView;
