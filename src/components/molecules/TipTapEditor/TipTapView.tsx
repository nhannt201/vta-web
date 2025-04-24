import React from 'react';

import TipTapEditor from '.';

function TipTapView({ content }: { content: string }) {
    return <TipTapEditor initialContent={content} previewMode={true} />;
}

export default TipTapView