import React from 'react';


interface TipTapViewProps {
    content: string;
    saveAsJson?: boolean;
}

function TipTapView({ content, saveAsJson = true }: TipTapViewProps) {
    let contentToRender = content;

    // If content is stored as JSON, extract the HTML content
    if (saveAsJson && content && content.trim().startsWith('{')) {
        try {
            const jsonContent = JSON.parse(content);
            contentToRender = typeof jsonContent.content === 'string'
                ? jsonContent.content
                : '';
        } catch (e) {
            console.error('Error parsing JSON content for preview', e);
        }
    }

    return (
        <div className="border-0 rounded-0 overflow-visible">
            <article
                className="p-4"
                dangerouslySetInnerHTML={{ __html: contentToRender }}
            />
        </div>
    );
}

export default TipTapView;