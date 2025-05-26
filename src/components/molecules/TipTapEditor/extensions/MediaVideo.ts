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
    };
  }
}

export const MediaVideo = Node.create<MediaVideoOptions>({
  name: 'mediaVideo',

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
  },  addAttributes() {
    return {      src: {
        default: null,
        parseHTML: element => {
          const video = element.querySelector('video');
          return video?.getAttribute('src') || null;
        },
      },
      alt: {
        default: null,
        parseHTML: element => {
          const video = element.querySelector('video');
          return video?.getAttribute('alt') || null;
        },
      },
      width: {
        default: 640,
        parseHTML: element => {
          const video = element.querySelector('video');
          const width = video?.getAttribute('width');
          return width ? parseInt(width) : 640;
        },
      },
      height: {
        default: 360,
        parseHTML: element => {
          const video = element.querySelector('video');
          const height = video?.getAttribute('height');
          return height ? parseInt(height) : 360;
        },
      },      controls: {
        default: true,
        parseHTML: element => {
          const video = element.querySelector('video');
          return video?.getAttribute('controls') !== 'false';
        },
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
        parseHTML: element => {
          const id = element.getAttribute('data-media-id');
          return id ? parseInt(id) : null;
        },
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
      // First priority: figure with specific video marker
      {
        tag: 'figure[data-media-type="video"]',
        priority: 100, // High priority to override MediaImage
        contentElement: 'figcaption',
        getAttrs: (element) => {
          const video = element.querySelector('video');
          if (!video) {
            return false;
          }
          
          const attrs = {
            src: video.getAttribute('src'),
            width: video.getAttribute('width') ? parseInt(video.getAttribute('width')!) : 640,
            height: video.getAttribute('height') ? parseInt(video.getAttribute('height')!) : 360,
            controls: video.getAttribute('controls') !== 'false',
            alt: video.getAttribute('alt'),
            mediaId: element.getAttribute('data-media-id') ? parseInt(element.getAttribute('data-media-id')!) : null,
            alignment: element.getAttribute('data-alignment') || 'center',
          };
          
          return attrs;
        },
      },
      // Second priority: any figure with video element
      {
        tag: 'figure',
        priority: 90, // Lower than specific marker but higher than MediaImage
        getAttrs: (element) => {
          const video = element.querySelector('video');
          if (!video) {
            return false;
          }
          
          const attrs = {
            src: video.getAttribute('src'),
            width: video.getAttribute('width') ? parseInt(video.getAttribute('width')!) : 640,
            height: video.getAttribute('height') ? parseInt(video.getAttribute('height')!) : 360,
            controls: video.getAttribute('controls') !== 'false',
            alt: video.getAttribute('alt'),
            mediaId: element.getAttribute('data-media-id') ? parseInt(element.getAttribute('data-media-id')!) : null,
            alignment: element.getAttribute('data-alignment') || 'center',
          };
          
          return attrs;
        },
        contentElement: 'figcaption',
      },
    ];
  },  renderHTML({ HTMLAttributes }) {
    const { src, width, height, controls, mediaId, ...rest } =
      HTMLAttributes;

    // Video attributes - filter out null/undefined values
    const videoAttributes: Record<string, unknown> = {};
    if (src) videoAttributes.src = src;
    if (width) videoAttributes.width = width;
    if (height) videoAttributes.height = height;
    if (controls) videoAttributes.controls = 'true';
    videoAttributes.draggable = false;
    videoAttributes.contenteditable = false;

    // Figure attributes - always centered for simplicity
    const figureAttributes = mergeAttributes(
      {
        'data-alignment': 'center',
        'data-media-type': 'video',
        'data-media-id': mediaId,
        class: 'my-6 w-full break-inside-avoid flex flex-col mx-auto text-center',
      },
      rest,
    );

    return [
      'figure',
      figureAttributes,
      ['video', videoAttributes],
      ['figcaption', {}, 0],
    ];
  },

  addCommands() {
    return {
      setMediaVideo:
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

  addNodeView() {
    return ReactNodeViewRenderer(MediaVideoView);
  },
});

export default MediaVideo;
