import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import MediaVideoView from '../views/MediaVideoView';

export interface MediaVideoOptions {
  HTMLAttributes: Record<string, unknown>;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    mediaVideo: {
      /**
       * Add a media video with caption support
       */
      setMediaVideo: (options: { 
        src: string; 
        width?: number | string;
        height?: number | string;
        mediaId?: number;
        caption?: string;
        alignment?: 'left' | 'center' | 'right';
        alt?: string;
      }) => ReturnType;
    }
  }
}

export const MediaVideo = Node.create<MediaVideoOptions>({
  name: 'mediaVideo',
  
  group: 'block',
  
  content: 'inline*',
  
  draggable: true,
  
  isolating: true,
    addOptions() {
    return {
      HTMLAttributes: {
        class: 'relative my-6 w-full break-inside-avoid flex flex-col',
      },
    };
  },
  
  addAttributes() {
    return {
      src: {
        default: null,
        parseHTML: element => element.querySelector('video')?.getAttribute('src'),
      },
      alt: {
        default: null,
      },
      width: {
        default: 640,
        parseHTML: element => element.querySelector('video')?.getAttribute('width'),
      },
      height: {
        default: 360,
        parseHTML: element => element.querySelector('video')?.getAttribute('height'),
      },
      controls: {
        default: true,
        parseHTML: element => element.querySelector('video')?.hasAttribute('controls'),
      },
      mediaId: {
        default: null,
        renderHTML: attributes => {
          if (!attributes.mediaId) {
            return {};
          }
          return {
            'data-media-id': attributes.mediaId,
          };
        },
        parseHTML: element => element.getAttribute('data-media-id'),
      },
      alignment: {
        default: 'center',
        renderHTML: attributes => {
          return {
            'data-alignment': attributes.alignment,
            class: `media-align-${attributes.alignment}`,
          };
        },
        parseHTML: element => element.getAttribute('data-alignment') || 'center',
      },
    };
  },
    parseHTML() {
    return [
      {
        tag: 'figure.flex.flex-col',
        contentElement: 'figcaption',
      },
    ];
  },
  
  renderHTML({ HTMLAttributes }) {
    const { src, width, height, controls, alignment, mediaId, ...rest } = HTMLAttributes;
      const videoAttributes = {
      src,
      controls: controls ? 'true' : null,
      width,
      height,
      class: 'max-w-full block',
      draggable: false,
      contenteditable: false,
    };
      const getAlignmentClasses = (align: string = 'center') => {
      switch (align) {
        case 'left':
          return 'mr-auto ml-0 text-left';
        case 'right':
          return 'ml-auto mr-0 text-right';
        default:
          return 'mx-auto text-center';
      }
    };
    
    const figureAttributes = mergeAttributes(
      this.options.HTMLAttributes,
      {
        'data-alignment': alignment,
        'data-media-id': mediaId,
        class: `relative my-6 w-full break-inside-avoid flex flex-col ${getAlignmentClasses(alignment as string)}`,
      },
      rest
    );
      // This follows the structure from the Figure example
    return [
      'figure', 
      figureAttributes,
      ['video', videoAttributes],
      ['figcaption', { class: 'mt-2 italic text-center text-sm text-gray-600 min-h-6' }, 0], // 0 is a placeholder for content
    ];
  },
  
  addCommands() {
    return {
      setMediaVideo: options => ({ chain }) => {
        const { caption, ...attrs } = options;
        
        return chain()
          .insertContent({
            type: this.name,
            attrs,
            content: caption ? [{ type: 'text', text: caption }] : [],
          })
          // Set cursor at end of caption field if caption exists
          .command(({ tr, commands }) => {
            if (caption) {
              const position = tr.selection.anchor;
              
              return commands.setTextSelection(position);
            }
            return true;
          })
          .run();
      },
    };
  },
  
  addNodeView() {
    return ReactNodeViewRenderer(MediaVideoView);
  },
});

export default MediaVideo;