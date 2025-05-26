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
    };
  }
}

export const MediaImage = Node.create<MediaImageOptions>({
  name: 'mediaImage',

  group: 'block',

  content: 'inline*',

  draggable: false,

  isolating: true,
  
  selectable: true, // Ensure the node is selectable
  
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
        parseHTML: element =>
          element.querySelector('img')?.getAttribute('title'),
      },
      width: {
        default: null,
        parseHTML: element =>
          element.querySelector('img')?.getAttribute('width'),
      },
      height: {
        default: null,
        parseHTML: element =>
          element.querySelector('img')?.getAttribute('height'),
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
          };
        },
        parseHTML: element =>
          element.getAttribute('data-alignment') || 'center',
      },
    };
  },  parseHTML() {
    return [
      {
        tag: 'figure.flex.flex-col',
        contentElement: 'figcaption',
        getAttrs: (element) => {
          // Don't parse if it's a video figure
          if (element.getAttribute('data-media-type') === 'video' || element.querySelector('video')) {
            return false;
          }
          // Only parse if it contains an img element
          const img = element.querySelector('img');
          if (!img) {
            return false;
          }
          return {};
        },
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const {
      src,
      alt,
      title,
      width,
      height,
      'data-alignment': alignment,
      mediaId,
      format,
      ...rest
    } = HTMLAttributes;

    // Hàm trả về các class căn chỉnh dựa theo giá trị alignment
    const getAlignmentClasses = (align: string = 'center') => {
      switch (align) {
        case 'left':
          return 'items-start text-left';
        case 'center':
          return 'items-center text-center';
        case 'right':
          return 'items-end text-right';
        default:
          return 'text-center mx-auto';
      }
    };

    // Các thuộc tính cho thẻ img không thay đổi
    const imgAttributes = {
      src,
      alt: alt || '',
      title: title || '',
      width,
      height,
      draggable: false,
      contenteditable: false,
    };

    // Các thuộc tính cho thẻ figure, áp dụng các class căn chỉnh vào đây
    const figureAttributes = mergeAttributes(
      {
        'data-alignment': alignment,
        'data-media-id': mediaId,
        'data-format': format,
        class: `my-6 w-full break-inside-avoid flex flex-col ${getAlignmentClasses(alignment as string)}`,
      },
      rest,
    );

    return [
      'figure',
      figureAttributes,
      ['img', imgAttributes],
      // Bỏ thuộc tính class cho figcaption để figcaption thừa hưởng style của figure
      ['figcaption', {}, 0],
    ];
  },

  addCommands() {
    return {
      setMediaImage:
        options =>
        ({ chain }) => {
          const { caption, ...attrs } = options;

          return (
            chain()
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
              .run()
          );
        },
    };
  },

  // Add keyboard shortcuts to ensure proper deletion
  addKeyboardShortcuts() {
    return {
      Backspace: () => this.editor.commands.deleteSelection(),
      Delete: () => this.editor.commands.deleteSelection(),
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(MediaImageView);
  },
});

export default MediaImage;
