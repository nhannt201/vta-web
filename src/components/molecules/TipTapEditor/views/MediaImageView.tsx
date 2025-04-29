import React from 'react';
import { NodeViewContent, NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import Image from 'next/image';

const MediaImageView: React.FC<NodeViewProps> = ({
  node,
  selected,
  editor,
  getPos,
}) => {
  const { src, alt, title, width, height, alignment } = node.attrs;
  const isEditable = editor?.isEditable || false;

  // Determine image alignment style
  const mediaStyle =
    alignment === 'center'
      ? { margin: '0 auto' }
      : alignment === 'left'
        ? { marginRight: 'auto', marginLeft: 0 }
        : { marginLeft: 'auto', marginRight: 0 };

  // Handle click to select the image
  const handleSelectImage = () => {
    if (typeof getPos === 'function' && editor && isEditable) {
      const pos = getPos();
      editor.chain().focus().setNodeSelection(pos).run();
    }
  };

  return (
    <NodeViewWrapper
      className={`relative my-6 w-full break-inside-avoid flex flex-col ${alignment === 'center'
        ? 'mx-auto text-center'
        : alignment === 'left'
          ? 'mr-auto ml-0 text-left'
          : 'ml-auto mr-0 text-right'
        } ${selected ? 'outline outline-2 outline-blue-500/50 ring-4 ring-blue-200/50' : 'hover:outline hover:outline-1 hover:outline-blue-300/30'}`}
      data-alignment={alignment}
      data-media-type="image"
      data-preview-mode={!isEditable ? 'true' : 'false'}
    >
      {src && (
        <div
          style={{
            ...mediaStyle,
            position: 'relative',
            width: width ? `${width}px` : '100%',
            height: height ? `${height}px` : 'auto',
            maxWidth: '100%',
          }}
          className={`cursor-pointer ${isEditable ? 'group' : ''}`}
          onClick={handleSelectImage}
        >
          <Image
            src={src}
            alt={alt || ''}
            title={title || ''}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: 'contain' }}
            className="max-w-full h-auto block"
            draggable={false}
          />
        </div>
      )}
      <NodeViewContent
        className={`mt-2 italic text-sm text-gray-600 min-h-6 ${alignment === 'center'
          ? 'mx-auto text-center'
          : alignment === 'left'
            ? 'mr-auto ml-0 text-left'
            : 'ml-auto mr-0 text-right'
          }`}
        as="figcaption"
      />
    </NodeViewWrapper>
  );
};

export default MediaImageView;
