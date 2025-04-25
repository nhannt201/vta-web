import Heading, { Level } from '@tiptap/extension-heading';

// Tạo extension Custom Heading với các lớp Tailwind
const CustomHeading = Heading.extend({
  name: 'customHeading',

  addOptions() {
    return {
      ...this.parent?.(),
      levels: [1, 2, 3, 4, 5, 6] as Level[],
    };
  },

  renderHTML({ node, HTMLAttributes }) {
    const level = node.attrs.level as 1 | 2 | 3 | 4 | 5 | 6;
    const classes = {
      1: 'text-4xl font-bold leading-tight mt-6 mb-4',
      2: 'text-3xl font-bold leading-snug mt-6 mb-3',
      3: 'text-2xl font-semibold leading-snug mt-5 mb-2',
      4: 'text-xl font-semibold leading-snug mt-4 mb-2',
      5: 'text-lg font-medium leading-normal mt-4 mb-2',
      6: 'text-base font-medium leading-normal mt-4 mb-2',
    };

    const hasLevel = this.options.levels.includes(level);
    const tag = hasLevel ? `h${level}` : 'p';

    // Kết hợp các lớp tailwind với bất kỳ lớp được cung cấp qua HTMLAttributes
    return [
      tag,
      {
        ...HTMLAttributes,
        class: `${classes[level] || ''} ${HTMLAttributes.class || ''}`.trim(),
      },
      0,
    ];
  },
});

export default CustomHeading;
