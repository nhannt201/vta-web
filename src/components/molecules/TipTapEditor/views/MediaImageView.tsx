import React from 'react';
import { NodeViewContent, NodeViewProps, NodeViewWrapper } from '@tiptap/react';

const MediaImageView: React.FC<NodeViewProps> = ({
    node,
    selected,
    editor,
}) => {
    const { src, alt, title, width, height, alignment } = node.attrs;
    const isEditable = editor?.isEditable || false;

    // Determine image alignment style
    const mediaStyle = alignment === 'center' ? { margin: '0 auto' } :
        alignment === 'left' ? { marginRight: 'auto', marginLeft: 0 } :
            { marginLeft: 'auto', marginRight: 0 };

    return (
        <NodeViewWrapper
            className={`media-container media-image-container media-align-${alignment || 'center'} ${selected ? 'media-selected' : ''}`}
            data-alignment={alignment}
            data-media-type="image"
            data-preview-mode={!isEditable ? 'true' : 'false'}
        >
            {src && (
                <img
                    src={src}
                    alt={alt || ''}
                    title={title || ''}
                    width={width}
                    height={height}
                    style={mediaStyle}
                    className="media-image"
                    contentEditable={false}
                    draggable={false}
                />
            )}

            <NodeViewContent
                className="media-caption"
                as="figcaption"
            />
        </NodeViewWrapper>
    );
};

export default MediaImageView;
