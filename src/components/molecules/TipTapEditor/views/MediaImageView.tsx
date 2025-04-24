import React from 'react';
import { NodeViewContent, NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import Image from 'next/image';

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
                <div style={{
                    ...mediaStyle,
                    position: 'relative',
                    width: width ? `${width}px` : '100%',
                    height: height ? `${height}px` : 'auto',
                    maxWidth: '100%'
                }}>
                    <Image
                        src={src}
                        alt={alt || ''}
                        title={title || ''}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        style={{ objectFit: 'contain' }}
                        className="media-image"
                        draggable={false}
                    />
                </div>
            )}

            <NodeViewContent
                className="media-caption"
                as="figcaption"
            />
        </NodeViewWrapper>
    );
};

export default MediaImageView;
