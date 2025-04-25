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
            colspan: {
                default: 1,
                parseHTML: element => {
                    const colspan = element.getAttribute('colspan')
                    return colspan ? parseInt(colspan, 10) : 1
                },
                renderHTML: attributes => ({
                    colspan: attributes.colspan > 1 ? attributes.colspan : null,
                }),
            },
            rowspan: {
                default: 1,
                parseHTML: element => {
                    const rowspan = element.getAttribute('rowspan')
                    return rowspan ? parseInt(rowspan, 10) : 1
                },
                renderHTML: attributes => ({
                    rowspan: attributes.rowspan > 1 ? attributes.rowspan : null,
                }),
            },
        }
    },
    renderHTML({ HTMLAttributes }) {
        // Apply default Tailwind styles for table cells
        const defaultClasses = 'border border-gray-300 p-2'
        
        // Merge with any custom classes
        if (HTMLAttributes.class) {
            HTMLAttributes.class = `${defaultClasses} ${HTMLAttributes.class}`
        } else {
            HTMLAttributes.class = defaultClasses
        }

        return ['td', mergeAttributes(HTMLAttributes), 0]
    },
})

export default CustomTableCell