import React from 'react';
import { NodeViewContent, NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import { Trash2Icon, EditIcon } from 'lucide-react';

const MediaImageView: React.FC<NodeViewProps> = ({
    node,
    selected,
    editor,
    deleteNode,
}) => {
    const { src, alt, title, width, height, alignment } = node.attrs;
    const isEditable = editor?.isEditable || false;

    // Determine image alignment style
    const mediaStyle = alignment === 'center' ? { margin: '0 auto' } :
        alignment === 'left' ? { marginRight: 'auto', marginLeft: 0 } :
            { marginLeft: 'auto', marginRight: 0 };

    // Handle delete button click
    const handleDelete = () => {
        deleteNode();
    };

    // Handle edit button click - this will be handled by the selection
    const handleEdit = () => {
        // This will select the node which will trigger the editor's selection handlers
        if (editor) {
            const { view, state } = editor;
            const { tr } = state;
            const position = editor.state.selection.from;

            editor.view.dispatch(tr.setSelection(editor.state.selection));
            editor.view.focus();
        }
    };

    return (
        <NodeViewWrapper
            className={`media-container media-image-container media-align-${alignment || 'center'} ${selected ? 'media-selected' : ''}`}
            data-alignment={alignment}
            data-media-type="image"
            data-preview-mode={!isEditable ? 'true' : 'false'}
        >
            {src && (
                <img
                    src={src}
                    alt={alt || ''}
                    title={title || ''}
                    width={width}
                    height={height}
                    style={mediaStyle}
                    className="media-image"
                    contentEditable={false}
                    draggable={false}
                />
            )}

            {isEditable && (
                <div className="media-control-overlay">
                    <button
                        className="media-control-btn media-edit-btn"
                        onClick={handleEdit}
                        title="Chỉnh sửa hình ảnh"
                        type="button"
                    >
                        <EditIcon size={16} />
                    </button>
                    <button
                        className="media-control-btn media-delete-btn"
                        onClick={handleDelete}
                        title="Xóa hình ảnh"
                        type="button"
                    >
                        <Trash2Icon size={16} />
                    </button>
                </div>
            )}

            <NodeViewContent
                className="media-caption"
                as="figcaption"
            />
        </NodeViewWrapper>
    );
};

export default MediaImageView;
