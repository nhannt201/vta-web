import React from 'react';
import { NodeViewContent, NodeViewProps, NodeViewWrapper } from '@tiptap/react';

const MediaVideoView: React.FC<NodeViewProps> = ({
    node,
    selected,
    editor,
}) => {
    const { src, width, height, controls, alignment } = node.attrs;
    const isEditable = editor?.isEditable || false;

    // Determine video alignment style
    const mediaStyle = alignment === 'center' ? { margin: '0 auto' } :
        alignment === 'left' ? { marginRight: 'auto', marginLeft: 0 } :
            { marginLeft: 'auto', marginRight: 0 };

    return (
        <NodeViewWrapper
            className={`media-container media-video-container media-align-${alignment || 'center'} ${selected ? 'media-selected' : ''}`}
            data-alignment={alignment}
            data-media-type="video"
            data-preview-mode={!isEditable ? 'true' : 'false'}
        >
            {src && (
                <video
                    src={src}
                    width={width}
                    height={height}
                    controls={!!controls}
                    style={mediaStyle}
                    className="media-video prose-video"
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

export default MediaVideoView;
