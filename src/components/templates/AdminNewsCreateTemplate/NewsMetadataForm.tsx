import React from 'react';
import Image from 'next/image';
import { FireIcon, PhotoIcon } from '@heroicons/react/24/outline';
import Select from '@/components/atoms/Select';

interface NewsMetadataFormProps {
    newsData: {
        title: string;
        excerpt: string;
        category: string;
        tags: string;
        isHot: boolean;
        image: string;
        author: string;
        publishDate: string;
        status: string;
    };
    onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => void;
}

const NewsMetadataForm: React.FC<NewsMetadataFormProps> = ({
    newsData,
    onChange,
}) => {
    // Mock category options
    const categoryOptions = [
        { value: '', label: 'Chọn danh mục' },
        { value: 'du-lich', label: 'Du lịch' },
        { value: 'am-thuc', label: 'Ẩm thực' },
        { value: 'van-hoa', label: 'Văn hóa' },
        { value: 'su-kien', label: 'Sự kiện' },
        { value: 'khach-san', label: 'Khách sạn' },
    ];

    // Mock author options
    const authorOptions = [
        { value: '', label: 'Chọn tác giả' },
        { value: 'admin', label: 'Admin' },
        { value: 'editor', label: 'Editor' },
    ];

    return (
        <div className="space-y-5">
            <h2 className="text-lg font-medium text-gray-800 mb-4">Thông tin bài viết</h2>

            {/* Title */}
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                    Tiêu đề <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={newsData.title}
                    onChange={onChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập tiêu đề bài viết"
                />
            </div>

            {/* Excerpt */}
            <div>
                <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-1">
                    Tóm tắt <span className="text-red-500">*</span>
                </label>
                <textarea
                    id="excerpt"
                    name="excerpt"
                    value={newsData.excerpt}
                    onChange={onChange}
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập tóm tắt nội dung bài viết"
                />
            </div>

            {/* Category */}
            <div>
                <Select
                    id="category"
                    name="category"
                    label="Danh mục"
                    value={newsData.category}
                    onChange={onChange}
                    options={categoryOptions}
                    required
                />
            </div>

            {/* Tags */}
            <div>
                <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-1">
                    Tags
                </label>
                <input
                    type="text"
                    id="tags"
                    name="tags"
                    value={newsData.tags}
                    onChange={onChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập tags, phân cách bằng dấu phẩy (,)"
                />
                <p className="mt-1 text-xs text-gray-500">Ví dụ: du lịch, văn hóa, ẩm thực</p>
            </div>

            {/* Hot News Toggle */}
            <div className="flex items-center">
                <input
                    type="checkbox"
                    id="isHot"
                    name="isHot"
                    checked={newsData.isHot}
                    onChange={onChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="isHot" className="ml-2 flex items-center text-sm text-gray-700">
                    <FireIcon className="h-4 w-4 text-red-500 mr-1" />
                    Đánh dấu là tin nổi bật
                </label>
            </div>

            {/* Featured Image */}
            <div>
                <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
                    Ảnh đại diện <span className="text-red-500">*</span>
                </label>
                <div className="mt-1 flex items-center">
                    <div className="border border-gray-300 rounded-md p-2 w-full">
                        {newsData.image ? (
                            <div className="relative h-[150px] w-full">
                                <Image
                                    src={newsData.image}
                                    alt="Featured Image"
                                    fill
                                    className="object-cover rounded"
                                />
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-[150px] w-full border-2 border-dashed border-gray-300 rounded-md">
                                <PhotoIcon className="h-12 w-12 text-gray-400" />
                            </div>
                        )}
                        <input
                            type="text"
                            id="image"
                            name="image"
                            value={newsData.image}
                            onChange={onChange}
                            placeholder="URL hình ảnh hoặc chọn tải lên"
                            className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
            </div>

            {/* Author */}
            <div>
                <Select
                    id="author"
                    name="author"
                    label="Tác giả"
                    value={newsData.author}
                    onChange={onChange}
                    options={authorOptions}
                    required
                />
            </div>

            {/* Publish Date */}
            <div>
                <label htmlFor="publishDate" className="block text-sm font-medium text-gray-700 mb-1">
                    Ngày xuất bản
                </label>
                <input
                    type="datetime-local"
                    id="publishDate"
                    name="publishDate"
                    value={newsData.publishDate}
                    onChange={onChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
        </div>
    );
};

export default NewsMetadataForm;
