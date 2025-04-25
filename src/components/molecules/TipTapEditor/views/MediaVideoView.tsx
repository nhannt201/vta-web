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
            { marginLeft: 'auto', marginRight: 0 }; return (
                <NodeViewWrapper
                    className={`relative my-6 w-full break-inside-avoid flex flex-col ${alignment === 'center' ? 'mx-auto text-center' :
                            alignment === 'left' ? 'mr-auto ml-0 text-left' :
                                'ml-auto mr-0 text-right'
                        } ${selected ? 'outline outline-2 outline-blue-500/50' : ''}`}
                    data-alignment={alignment}
                    data-media-type="video"
                    data-preview-mode={!isEditable ? 'true' : 'false'}
                >
                    {src && (<video
                        src={src}
                        width={width}
                        height={height}
                        controls={!!controls}
                        style={mediaStyle}
                        className="max-w-full block"
                        contentEditable={false}
                        draggable={false}
                    />
                    )}            <NodeViewContent
                        className="mt-2 italic text-center text-sm text-gray-600 min-h-6"
                        as="figcaption"
                    />
                </NodeViewWrapper>
            );
};

export default MediaVideoView;
