'use client';
import React, { useState, useEffect } from 'react';
import { Editor } from '@tiptap/react';
import { LinkIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/atoms/Popover';
import Button from '@/components/atoms/Button';
import Select from '@/components/atoms/Select';
import Input from '@/components/atoms/Input';

interface LinkToolbarProps {
    editor: Editor;
}

const LinkToolbar: React.FC<LinkToolbarProps> = ({ editor }) => {
    const [linkUrl, setLinkUrl] = useState<string>('');
    const [openInNewTab, setOpenInNewTab] = useState<boolean>(false);
    const [relAttribute, setRelAttribute] = useState<string>('');

    // Lấy thông tin link hiện tại khi popover mở
    useEffect(() => {
        if (editor.isActive('link')) {
            const attributes = editor.getAttributes('link');
            setLinkUrl(attributes.href || '');
            setOpenInNewTab(attributes.target === '_blank');
            setRelAttribute(attributes.rel || '');
        } else {
            // Reset form khi không có link được chọn
            setLinkUrl('');
            setOpenInNewTab(false);
            setRelAttribute('');
        }
    }, [editor.isActive('link'), editor]); const addLink = () => {
        if (linkUrl) {
            // Check if link has http or https prefix
            const url = linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`;

            // Tạo đối tượng attributes cho link với type cụ thể
            const linkAttributes: {
                href: string;
                target?: string;
                rel?: string;
            } = { href: url };

            // Thêm target nếu chọn mở trong tab mới
            if (openInNewTab) {
                linkAttributes.target = '_blank';
            }

            // Thêm rel attribute nếu được chọn
            if (relAttribute) {
                linkAttributes.rel = relAttribute;
            }

            editor.chain().focus().extendMarkRange('link').setLink(linkAttributes).run();
        } else {
            editor.chain().focus().extendMarkRange('link').unsetLink().run();
        }
    }; return (
        <Popover>
            <PopoverTrigger asChild>
                <button
                    className={`p-1 rounded flex items-center justify-center bg-transparent text-slate-500 cursor-pointer hover:bg-slate-100 ${editor.isActive('link') ? 'bg-sky-100 text-sky-600' : ''}`}
                    title="Chèn liên kết"
                    type="button"
                >
                    <LinkIcon size={18} />
                </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-4">
                <div className="flex flex-col gap-3">
                    <h3 className="text-sm font-medium text-gray-700">Thiết lập liên kết</h3>                    {/* URL Input */}
                    <div>
                        <Input
                            id="link-url"
                            name="link-url"
                            type="text"
                            placeholder="https://example.com"
                            value={linkUrl}
                            onChange={(e) => setLinkUrl(e.target.value)}
                            label="URL"
                            className="text-sm"
                        />
                        {/* Bọc Input trong div và thêm sự kiện keydown trực tiếp vào div */}
                        <div className="hidden">
                            <input
                                type="text"
                                onKeyDown={(e) => e.key === 'Enter' && addLink()}
                                value={linkUrl}
                                onChange={() => { }}
                            />
                        </div>
                    </div>

                    {/* Open in new tab option */}
                    <div className="flex items-center">
                        <input
                            id="open-new-tab"
                            type="checkbox"
                            className="h-4 w-4 text-blue-600 rounded border-gray-300"
                            checked={openInNewTab}
                            onChange={(e) => setOpenInNewTab(e.target.checked)}
                        />
                        <label htmlFor="open-new-tab" className="ml-2 block text-sm text-gray-700">
                            Mở trong tab mới
                        </label>
                    </div>

                    {/* Rel attribute */}
                    <div>
                        <Select
                            id="rel-attribute"
                            name="rel-attribute"
                            label="Thuộc tính rel"
                            value={relAttribute}
                            onChange={(e) => setRelAttribute(e.target.value)}
                            options={[
                                { value: '', label: 'Không có' },
                                { value: 'nofollow', label: 'nofollow' },
                                { value: 'noopener', label: 'noopener' },
                                { value: 'noreferrer', label: 'noreferrer' },
                                { value: 'nofollow noopener noreferrer', label: 'nofollow noopener noreferrer' }
                            ]}
                            className="text-sm"
                        />
                    </div>

                    {/* Action buttons */}
                    <div className="flex justify-between mt-2">
                        <Button
                            variant="danger"
                            size="sm"
                            onClick={() => editor.chain().focus().unsetLink().run()}
                            disabled={!editor.isActive('link')}
                        >
                            Xóa liên kết
                        </Button>
                        <Button
                            variant="primary"
                            size="sm"
                            onClick={addLink}
                        >
                            {editor.isActive('link') ? 'Cập nhật' : 'Thêm liên kết'}
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default LinkToolbar;
