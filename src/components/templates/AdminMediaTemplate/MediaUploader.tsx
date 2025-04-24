'use client';
import React, { useState, useCallback } from 'react';
import { useDropzone, FileRejection } from 'react-dropzone';
import { uploadMediaFile } from '@/actions/mediaActions';
import { addFileToVirtualFolder } from '@/actions/virtualFolderActions';
import { MediaVirtualFolder } from '@/types/folder';
import Button from '@/components/atoms/Button';
import Select from '@/components/atoms/Select';
import { Upload, X, Check, Loader2, AlertTriangle, FileVideo, Image as ImageIcon } from 'lucide-react';

interface MediaUploaderProps {
    onClose?: () => void;
    onUploadComplete: () => void;
    currentFolderId?: string | null;
    selectedFolderId?: string | null;
    folders: MediaVirtualFolder[];
}

// Maximum file size: 50MB in bytes
const MAX_FILE_SIZE = 50 * 1024 * 1024;

const MediaUploader: React.FC<MediaUploaderProps> = ({
    onClose,
    onUploadComplete,
    currentFolderId = null,
    selectedFolderId = null,
    folders = [],
}) => {
    const [files, setFiles] = useState<File[]>([]);
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
    const [uploadStatus, setUploadStatus] = useState<Record<string, 'idle' | 'uploading' | 'success' | 'error'>>({});
    const [uploadErrors, setUploadErrors] = useState<Record<string, string>>({});
    const [selectedFolderForUpload, setSelectedFolderForUpload] = useState<string>(
        // Prioritize selectedFolderId if provided, fall back to currentFolderId
        selectedFolderId === null
            ? (currentFolderId === null ? 'null' : currentFolderId)
            : selectedFolderId
    );
    const [fileRejections, setFileRejections] = useState<string[]>([]);

    // Convert folders to Select options format - using documentId instead of id
    const folderOptions = [
        { value: 'null', label: 'Không có thư mục (Root)' },
        ...folders.map(folder => ({
            value: folder.documentId,
            label: folder.name
        }))
    ];

    const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
        // Handle rejected files
        if (rejectedFiles.length > 0) {
            const errorMessages = rejectedFiles.map(rejection => {
                const file = rejection.file;
                const errors = rejection.errors;

                // Get first error message
                const errorMessage = errors.length > 0
                    ? errors[0].message
                    : `Tệp "${file.name}" không hợp lệ`;

                return errorMessage;
            });

            setFileRejections(errorMessages);
        }

        // Handle accepted files
        if (acceptedFiles.length > 0) {
            setFiles(prevFiles => [...prevFiles, ...acceptedFiles]);

            // Initialize progress and status for new files
            const newProgress: Record<string, number> = {};
            const newStatus: Record<string, 'idle' | 'uploading' | 'success' | 'error'> = {};

            acceptedFiles.forEach(file => {
                const fileId = `${file.name}-${file.size}`;
                newProgress[fileId] = 0;
                newStatus[fileId] = 'idle';
            });

            setUploadProgress(prev => ({ ...prev, ...newProgress }));
            setUploadStatus(prev => ({ ...prev, ...newStatus }));
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': [],
            'video/*': [],
        },
        maxSize: MAX_FILE_SIZE,
        maxFiles: 10,
        validator: (file) => {
            // Custom validator to provide better error messages
            if (file.size > MAX_FILE_SIZE) {
                return {
                    code: 'file-too-large',
                    message: `Tệp quá lớn. Kích thước tối đa là ${(MAX_FILE_SIZE / (1024 * 1024)).toFixed(0)}MB`
                };
            }

            // Check file type
            if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
                return {
                    code: 'file-invalid-type',
                    message: 'Chỉ hỗ trợ tệp hình ảnh và video'
                };
            }

            return null;
        }
    });

    const removeFile = (index: number) => {
        setFiles(files => {
            const newFiles = [...files];
            newFiles.splice(index, 1);
            return newFiles;
        });
    };

    const getFileIcon = (mimeType: string) => {
        if (mimeType.startsWith('image/')) {
            return <ImageIcon className="h-5 w-5 text-blue-500 mr-2" />;
        } else if (mimeType.startsWith('video/')) {
            return <FileVideo className="h-5 w-5 text-purple-500 mr-2" />;
        }
        return null;
    };

    const uploadFiles = async () => {
        if (files.length === 0) return;

        setUploading(true);
        let allSuccess = true;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const fileId = `${file.name}-${file.size}`;

            try {
                setUploadStatus(prev => ({ ...prev, [fileId]: 'uploading' }));

                // Create FormData for the file
                const formData = new FormData();
                formData.append('files', file);

                // Upload the file - using a mock progress for now
                const updateProgress = () => {
                    let progress = 0;
                    const interval = setInterval(() => {
                        progress += 5;
                        if (progress > 95) {
                            clearInterval(interval);
                        }
                        setUploadProgress(prev => ({ ...prev, [fileId]: progress }));
                    }, 100);

                    return () => clearInterval(interval);
                };

                const cleanup = updateProgress();

                // Upload the file
                const uploadResponse = await uploadMediaFile(formData);

                // Clear the mock progress interval
                cleanup();                // If upload successful, add file to the selected folder or remove from all folders if 'null'
                if (uploadResponse && uploadResponse.length > 0) {
                    const uploadedFileId = uploadResponse[0].id;

                    // Add to selected folder (or remove from all folders if 'null')
                    try {
                        if (selectedFolderForUpload === 'null') {
                            // Remove from all folders (place in root)
                            await addFileToVirtualFolder(uploadedFileId, null);
                        } else {
                            // Add to the selected folder
                            await addFileToVirtualFolder(uploadedFileId, selectedFolderForUpload);
                        }
                    } catch (error) {
                        console.error('Error associating file with folder:', error);
                        // File is uploaded but folder association failed - we could show a warning here
                    }
                }

                setUploadStatus(prev => ({ ...prev, [fileId]: 'success' }));
                setUploadProgress(prev => ({ ...prev, [fileId]: 100 }));
            } catch (error) {
                console.error('Error uploading file:', error);
                setUploadStatus(prev => ({ ...prev, [fileId]: 'error' }));
                setUploadErrors(prev => ({
                    ...prev,
                    [fileId]: error instanceof Error ? error.message : 'Tải lên thất bại'
                }));
                allSuccess = false;
            }
        }

        setUploading(false);

        if (allSuccess) {
            setTimeout(() => {
                onUploadComplete();
                if (onClose) onClose();
            }, 1000);
        }
    };

    return (
        <div className="p-6">
            {/* Folder selection */}
            <div className="mb-6">
                <Select
                    id="folder-select"
                    name="folder"
                    label="Tải lên vào thư mục:"
                    options={folderOptions}
                    value={selectedFolderForUpload}
                    onChange={(e) => setSelectedFolderForUpload(e.target.value)}
                    disabled={uploading}
                />
            </div>

            {/* Dropzone area */}
            <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
                ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
            >
                <input {...getInputProps()} />
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-600">
                    {isDragActive
                        ? 'Thả tệp ở đây...'
                        : 'Kéo & thả tệp vào đây, hoặc click để chọn tệp'}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                    Chỉ hỗ trợ hình ảnh và video (tối đa 50MB)
                </p>
            </div>

            {/* Rejection messages */}
            {fileRejections.length > 0 && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                    <div className="flex items-center mb-2">
                        <AlertTriangle className="text-red-500 h-5 w-5 mr-2" />
                        <h4 className="text-sm font-medium text-red-800">Có lỗi xảy ra</h4>
                    </div>
                    <ul className="pl-5 text-xs text-red-700 list-disc">
                        {fileRejections.map((message, index) => (
                            <li key={index}>{message}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* File list */}
            {files.length > 0 && (
                <div className="mt-6">
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Tệp cần tải lên ({files.length})</h3>
                    <ul className="divide-y divide-gray-200 border border-gray-200 rounded-md">
                        {files.map((file, index) => {
                            const fileId = `${file.name}-${file.size}`;
                            const status = uploadStatus[fileId] || 'idle';
                            const progress = uploadProgress[fileId] || 0;
                            const error = uploadErrors[fileId];

                            return (
                                <li key={index} className="px-4 py-3">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center overflow-hidden">
                                            {getFileIcon(file.type)}
                                            <span className="truncate max-w-xs">{file.name}</span>
                                            <span className="ml-2 text-xs text-gray-500">({(file.size / (1024 * 1024)).toFixed(2)} MB)</span>
                                        </div>

                                        <div className="flex items-center">
                                            {status === 'idle' && (
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        removeFile(index);
                                                    }}
                                                    className="text-red-500 hover:text-red-700 transition-colors"
                                                    disabled={uploading}
                                                >
                                                    <X className="h-5 w-5" />
                                                </button>
                                            )}

                                            {status === 'uploading' && (
                                                <Loader2 className="h-5 w-5 text-blue-600 animate-spin ml-2" />
                                            )}

                                            {status === 'success' && (
                                                <Check className="h-5 w-5 text-green-600" />
                                            )}

                                            {status === 'error' && (
                                                <div className="flex items-center">
                                                    <span className="text-xs text-red-600 mr-2">{error}</span>
                                                    <X className="h-5 w-5 text-red-600" />
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Progress bar */}
                                    {status === 'uploading' && (
                                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                                            <div
                                                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                                                style={{ width: `${progress}%` }}
                                            />
                                            <div className="text-xs text-gray-500 text-right mt-1">
                                                {progress}%
                                            </div>
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}

            {/* Action buttons */}
            <div className="mt-6 flex justify-end space-x-3">
                {onClose && (
                    <Button
                        variant="outline"
                        onClick={onClose}
                        disabled={uploading}
                    >
                        Hủy
                    </Button>
                )}

                <Button
                    variant="primary"
                    onClick={uploadFiles}
                    disabled={files.length === 0 || uploading}
                >
                    {uploading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Đang tải lên...
                        </>
                    ) : (
                        <>
                            <Upload className="mr-2 h-4 w-4" />
                            Tải lên {files.length > 0 ? `(${files.length})` : ''}
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
};

export default MediaUploader;
