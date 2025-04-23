'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Download, Video, Save } from 'lucide-react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import { MediaFile } from '@/types/media';
import { formatFileSize, formatDate, getMediaUrl, getFileTypeFromMime } from '@/utils/mediaUtils';

interface MediaPreviewModalProps {
    media: MediaFile;
    onClose: () => void;
    onDelete: () => void;
    onUpdate: (fields: { name?: string; alternativeText?: string; caption?: string }) => void;
    onMove: () => void;
}

const MediaPreviewModal: React.FC<MediaPreviewModalProps> = ({
    media,
    onClose,
    onDelete,
    onUpdate,
    onMove
}) => {
    // Initialize state
    const [name, setName] = useState(media.name);
    const [alternativeText, setAlternativeText] = useState(media.alternativeText || '');
    const [caption, setCaption] = useState(media.caption || '');
    const [isUpdating, setIsUpdating] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    // Check if the media is supported (image or video)
    const mediaType = getFileTypeFromMime(media.mime);

    const handleDownload = () => {
        window.open(getMediaUrl(media.hash, media.ext), '_blank');
    };

    const getFileIcon = () => {
        if (mediaType === 'image') {
            return null; // No icon needed for images as we show the image
        } else if (mediaType === 'video') {
            return <Video className="w-20 h-20 text-purple-500" />;
        } else {
            return null; // We only support images and videos
        }
    };

    const handleSave = async () => {
        try {
            setIsUpdating(true);
            setSaveSuccess(false);

            // Call API to update information
            await onUpdate({
                name,
                alternativeText,
                caption
            });

            // Show success state
            setSaveSuccess(true);

            // Automatically close modal after successful save (after 1 second)
            setTimeout(() => {
                onClose();
            }, 1000);
        } catch (error) {
            console.error('Error updating media:', error);
            alert('Cập nhật không thành công, vui lòng thử lại sau.');
        } finally {
            setIsUpdating(false);
        }
    };

    const renderEditableField = (label: string, value: string, setter: (value: string) => void) => {
        return (
            <div className="mb-4">
                <Input
                    id={`file-${label.toLowerCase().replace(/\s+/g, '-')}`}
                    name={`file-${label.toLowerCase().replace(/\s+/g, '-')}`}
                    label={label}
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                />
            </div>
        );
    };

    const renderInfoField = (label: string, value: string | number | React.ReactNode) => {
        return (
            <div className="mb-4">
                <p className="text-sm text-gray-500">{label}</p>
                <div className="text-sm font-medium break-words">{value || '-'}</div>
            </div>
        );
    };

    const modalContent = (
        <div className="flex flex-col h-full">
            <div className="flex flex-col md:flex-row flex-grow p-6 overflow-y-auto">
                {/* Media preview */}
                <div className="md:w-3/5 flex items-center justify-center bg-gray-50 rounded-xl p-4">
                    {mediaType === 'image' ? (
                        <div className="relative w-full h-80">
                            <Image
                                src={getMediaUrl(media.hash, media.ext)}
                                alt={media.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 60vw"
                                className="object-contain"
                            />
                        </div>
                    ) : mediaType === 'video' ? (
                        <video
                            src={getMediaUrl(media.hash, media.ext)}
                            controls
                            className="max-w-full max-h-80"
                        >
                            Your browser does not support the video tag.
                        </video>
                    ) : (
                        <div className="flex flex-col items-center justify-center">
                            <p className="mt-4 text-xl font-medium">Unsupported File Type</p>
                        </div>
                    )}
                </div>

                {/* Media details */}
                <div className="md:w-2/5 md:pl-6 mt-6 md:mt-0">
                    <div className="bg-gray-50 rounded-xl p-5">
                        <div className="mb-5">
                            <h4 className="font-semibold text-gray-800 mb-4">Thông tin file</h4>

                            {renderEditableField("Tên file", name, setName)}
                            {renderEditableField("Mô tả thay thế", alternativeText, setAlternativeText)}
                            {renderEditableField("Chú thích", caption, setCaption)}

                            {renderInfoField("Loại file", media.mime)}
                            {renderInfoField("Kích thước file", formatFileSize(media.size))}

                            {media.width && media.height && (
                                renderInfoField("Kích thước", `${media.width} × ${media.height}`)
                            )}
                            {renderInfoField("Ngày tạo", formatDate(media.createdAt))}
                            {renderInfoField("Cập nhật", formatDate(media.updatedAt))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer with buttons anchored at the bottom */}
            <div className="border-t border-gray-200 p-4 flex flex-wrap justify-end gap-2 mt-auto">
                <Button
                    variant="secondary"
                    onClick={handleDownload}
                    disabled={isUpdating}
                >
                    <Download className="w-4 h-4 mr-2" />
                    Tải xuống
                </Button>

                <Button
                    variant={saveSuccess ? "secondary" : "primary"}
                    onClick={handleSave}
                    isLoading={isUpdating}
                    loadingText="Đang lưu..."
                    disabled={isUpdating}
                >
                    {saveSuccess ? (
                        <>
                            <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Lưu thành công
                        </>
                    ) : (
                        <>
                            <Save className="w-4 h-4 mr-2" />
                            Lưu
                        </>
                    )}
                </Button>
            </div>
        </div>
    );

    return (
        <CenterModal
            isOpen={true}
            onClose={onClose}
            title={media.name}
            width="xlarge"
            showCloseButton={true}
            contentClassName="p-0 flex flex-col h-[85vh]"
            preventBackdropClose={false}
        >
            {modalContent}
        </CenterModal>
    );
};

export default MediaPreviewModal;
