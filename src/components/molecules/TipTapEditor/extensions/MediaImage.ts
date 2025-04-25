'use client';
import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import MediaImageView from '../views/MediaImageView';

export interface MediaImageOptions {
  HTMLAttributes: Record<string, unknown>;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    mediaImage: {
      /**
       * Add a media image with caption support
       */
      setMediaImage: (options: { 
        src: string; 
        alt?: string; 
        title?: string;
        width?: number | string;
        height?: number | string;
        mediaId?: number;
        caption?: string;
        alignment?: 'left' | 'center' | 'right';
        format?: string;
      }) => ReturnType;
    }
  }
}

export const MediaImage = Node.create<MediaImageOptions>({
  name: 'mediaImage',
  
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
        parseHTML: element => element.querySelector('img')?.getAttribute('src'),
      },
      alt: {
        default: null,
        parseHTML: element => element.querySelector('img')?.getAttribute('alt'),
      },
      title: {
        default: null,
        parseHTML: element => element.querySelector('img')?.getAttribute('title'),
      },
      width: {
        default: null,
        parseHTML: element => element.querySelector('img')?.getAttribute('width'),
      },
      height: {
        default: null,
        parseHTML: element => element.querySelector('img')?.getAttribute('height'),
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
      format: {
        default: 'original',
        renderHTML: attributes => {
          return {
            'data-format': attributes.format || 'original',
          };
        },
        parseHTML: element => element.getAttribute('data-format') || 'original',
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
    const { src, alt, title, width, height, alignment, mediaId, format, ...rest } = HTMLAttributes;
      const imgAttributes = {
      src,
      alt: alt || '',
      title: title || '',
      width,
      height,
      class: 'max-w-full h-auto block',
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
        'data-format': format,
        class: `relative my-6 w-full break-inside-avoid flex flex-col ${getAlignmentClasses(alignment as string)}`,
      },
      rest
    );
      // This follows the structure from the Figure example
    return [
      'figure', 
      figureAttributes,
      ['img', imgAttributes],
      ['figcaption', { class: 'mt-2 italic text-center text-sm text-gray-600 min-h-6' }, 0], // 0 is a placeholder for content
    ];
  },
  
  addCommands() {
    return {
      setMediaImage: options => ({ chain }) => {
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
    return ReactNodeViewRenderer(MediaImageView);
  },
});

export default MediaImage;
