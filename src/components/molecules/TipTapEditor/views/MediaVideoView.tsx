import React from 'react';
import { NodeViewContent, NodeViewProps, NodeViewWrapper } from '@tiptap/react';

const MediaVideoView: React.FC<NodeViewProps> = ({
  node,
  selected,
  editor,
  getPos,
}) => {
  const { src, width, height, controls } = node.attrs;
  const isEditable = editor?.isEditable || false;

  // Use default dimensions for video - always centered
  const defaultWidth = 640;
  const defaultHeight = 360;
  const videoWidth = width || defaultWidth;
  const videoHeight = height || defaultHeight;

  // Handle click to select the video
  const handleSelectVideo = () => {
    if (typeof getPos === 'function' && editor && isEditable) {
      const pos = getPos();
      editor.chain().focus().setNodeSelection(pos).run();
    }
  };

  return (
    <NodeViewWrapper
      className={`relative my-6 w-full break-inside-avoid flex flex-col mx-auto text-center ${selected ? 'outline outline-2 outline-blue-500/50 ring-4 ring-blue-200/50' : 'hover:outline hover:outline-1 hover:outline-blue-300/30'}`}
      data-alignment="center"
      data-media-type="video"
      data-preview-mode={!isEditable ? 'true' : 'false'}    >
      <div
        style={{
          margin: '0 auto',
          position: 'relative',
          width: `${videoWidth}px`,
          height: `${videoHeight}px`,
          maxWidth: '100%',
        }}
        className={`cursor-pointer ${isEditable ? 'group' : ''} ${!src ? 'bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center' : ''}`}
        onClick={handleSelectVideo}
      >
        {src ? (
          <video
            src={src}
            width={videoWidth}
            height={videoHeight}
            controls={isEditable ? false : (controls !== false)}
            className="max-w-full h-auto block pointer-events-none"
            contentEditable={false}
            draggable={false}
            style={{ objectFit: 'contain' }}
          />) : (
          <div className="text-gray-500 text-center flex flex-col items-center justify-center h-full">
            <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <p className="text-sm text-gray-400">Video không tìm thấy</p>
            <p className="text-xs text-gray-300 mt-1">Vui lòng chọn video khác</p>
          </div>
        )}
      </div>
      <NodeViewContent
        className="mt-2 italic text-sm text-gray-600 min-h-6 mx-auto text-center"
        as="figcaption"
      />
    </NodeViewWrapper>
  );
};

export default MediaVideoView;
