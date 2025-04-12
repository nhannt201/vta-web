import React from 'react';

interface HighlightMatchProps {
    text: string;
    highlight: string;
}

const HighlightMatch: React.FC<HighlightMatchProps> = ({ text, highlight }) => {
    if (!highlight.trim()) {
        return <span>{text}</span>;
    }

    // Split the search term into keywords for better matching
    const keywords = highlight.toLowerCase().split(/\s+/).filter(k => k.length > 0);

    // If no valid keywords, return the original text
    if (keywords.length === 0) {
        return <span>{text}</span>;
    }

    // Create a regex pattern from all keywords with word boundaries
    const regex = new RegExp(
        `(${keywords.map(k => k.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')).join('|')})`,
        'gi'
    );

    // Split text by the matches
    const parts = text.split(regex);

    return (
        <>
            {parts.map((part, index) => {
                // Check if this part matches any keyword (case insensitive)
                const isMatch = keywords.some(
                    keyword => part.toLowerCase() === keyword
                );

                return isMatch ? (
                    <span key={index} className="bg-yellow-100 font-medium">
                        {part}
                    </span>
                ) : (
                    <span key={index}>{part}</span>
                );
            })}
        </>
    );
};

export default HighlightMatch;
