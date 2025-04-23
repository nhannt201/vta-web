'use client';
import { Extension } from '@tiptap/core';
import Image from '@tiptap/extension-image';

// Extend the default Image extension with custom attributes for media library
const MediaImage = Image.extend({
  name: 'mediaImage',
  addAttributes() {
    const parentAttributes = this.parent?.() || {};
    
    return {
      ...parentAttributes,
      src: {
        default: null,
      },
      alt: {
        default: null,
      },
      title: {
        default: null,
      },
      width: {
        default: null,
      },
      height: {
        default: null,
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
          if (!attributes.format || attributes.format === 'original') {
            return {};
          }
          return {
            'data-format': attributes.format,
          };
        },
        parseHTML: element => element.getAttribute('data-format') || 'original',
      },
      class: {
        default: 'mx-auto my-2 rounded-md max-w-full',
      },
    };
  },
  // Make images selectable by clicking on them
  addNodeView() {
    return ({ node, getPos, editor }) => {
      const dom = document.createElement('img');
      
      Object.entries(node.attrs).forEach(([key, value]) => {
        if (value && key !== 'mediaId' && key !== 'format') {
          dom.setAttribute(key, value.toString());
        }
      });
      
      // Add data attributes for mediaId and format
      if (node.attrs.mediaId) {
        dom.setAttribute('data-media-id', node.attrs.mediaId);
      }
      if (node.attrs.format) {
        dom.setAttribute('data-format', node.attrs.format);
      }

      // Add double-click handler
      dom.addEventListener('dblclick', () => {
        // Custom double-click event that can be captured by the editor
        const event = new CustomEvent('tiptap:image:dblclick', {
          bubbles: true,
          detail: {
            mediaId: node.attrs.mediaId,
            format: node.attrs.format || 'original'
          }
        });
        dom.dispatchEvent(event);
      });
      
      return {
        dom,
        update: (updatedNode) => {
          if (updatedNode.type.name !== 'mediaImage') return false;
          
          // Update attributes when the node changes
          Object.entries(updatedNode.attrs).forEach(([key, value]) => {
            if (value && key !== 'mediaId' && key !== 'format') {
              dom.setAttribute(key, value.toString());
            }
          });
          
          if (updatedNode.attrs.mediaId) {
            dom.setAttribute('data-media-id', updatedNode.attrs.mediaId);
          }
          if (updatedNode.attrs.format) {
            dom.setAttribute('data-format', updatedNode.attrs.format);
          }
          
          return true;
        }
      };
    };
  },
});

export default MediaImage;
