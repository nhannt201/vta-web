import React from 'react';
import { NodeViewContent, NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import { Trash2Icon, EditIcon } from 'lucide-react';

const MediaVideoView: React.FC<NodeViewProps> = ({
    node,
    selected,
    editor,
    deleteNode,
}) => {
    const { src, width, height, controls, alignment } = node.attrs;
    const isEditable = editor?.isEditable || false;

    // Determine video alignment style
    const mediaStyle = alignment === 'center' ? { margin: '0 auto' } :
        alignment === 'left' ? { marginRight: 'auto', marginLeft: 0 } :
            { marginLeft: 'auto', marginRight: 0 };

    // Handle delete button click
    const handleDelete = () => {
        deleteNode();
    };

    // Handle edit button click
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
            className={`media-container media-video-container media-align-${alignment || 'center'} ${selected ? 'media-selected' : ''}`}
            data-alignment={alignment}
            data-media-type="video"
            data-preview-mode={!isEditable ? 'true' : 'false'}
        >
            {src && (
                <video
                    src={src}
                    width={width}
                    height={height}
                    controls={!!controls}
                    style={mediaStyle}
                    className="media-video prose-video"
                    contentEditable={false}
                    draggable={false}
                />
            )}

            {isEditable && (
                <div className="media-control-overlay">
                    <button
                        className="media-control-btn media-edit-btn"
                        onClick={handleEdit}
                        title="Chỉnh sửa video"
                        type="button"
                    >
                        <EditIcon size={16} />
                    </button>
                    <button
                        className="media-control-btn media-delete-btn"
                        onClick={handleDelete}
                        title="Xóa video"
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

export default MediaVideoView;
