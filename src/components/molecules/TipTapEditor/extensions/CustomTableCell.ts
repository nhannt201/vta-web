import TableCell from "@tiptap/extension-table-cell"
import { mergeAttributes } from "@tiptap/react"

 const CustomTableCell = TableCell.extend({
    addAttributes() {
        return {
            ...this.parent?.(),
            class: {
                default: null,
                parseHTML: el => el.getAttribute('class'),
                renderHTML: attrs => ({ class: attrs.class }),
            },
        }
    },
    renderHTML({ HTMLAttributes }) {
        return ['td', mergeAttributes(HTMLAttributes), 0]
    },
})


export default CustomTableCell