'use client';
import React, { useState } from 'react';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';
import AdminCard from '@/components/molecules/AdminCard';
import { FileTextIcon, SaveIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { updateRobotsTxt } from '@/actions/siteConfigActions';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';

interface RobotsTabProps {
    robotsContent: string;
    setRobotsContent: (content: string) => void;
    isLoading: boolean;
    onSaveComplete?: () => void;
}

const RobotsTab: React.FC<RobotsTabProps> = ({
    robotsContent,
    setRobotsContent,
    isLoading,
    onSaveComplete
}) => {
    const [isSaving, setIsSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
    const [validationError, setValidationError] = useState<string | undefined>(undefined);

    // Handle robots content change
    const handleRobotsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setRobotsContent(e.target.value);
        setValidationError(undefined);
    };

    // Validate robots.txt content
    const validateRobotsContent = (content: string): string | undefined => {
        if (!content.trim()) {
            return 'Nội dung robots.txt không được để trống';
        }

        // Check for common syntax errors
        const lines = content.split('\n');
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();

            // Skip empty lines and comments
            if (!line || line.startsWith('#')) continue;

            // Check directive format (directive: value)
            if (!line.includes(':')) {
                return `Lỗi cú pháp ở dòng ${i + 1}: Thiếu dấu hai chấm (:)`;
            }

            const [directive] = line.split(':');
            const validDirectives = [
                'user-agent', 'allow', 'disallow', 'sitemap', 'crawl-delay', 'host'
            ];

            // Case-insensitive check for valid directives
            if (!validDirectives.some(d => d.toLowerCase() === directive.trim().toLowerCase())) {
                return `Lỗi cú pháp ở dòng ${i + 1}: "${directive.trim()}" không phải là chỉ thị hợp lệ`;
            }
        }

        return undefined;
    };    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate robots content
        const validationResult = validateRobotsContent(robotsContent);
        if (validationResult) {
            setValidationError(validationResult);
            toast.error(validationResult);
            return;
        }

        const saveToastId = toast.loading('Đang lưu cấu hình robots.txt...');
        setSaveStatus('saving');

        try {
            setIsSaving(true);

            await updateRobotsTxt(robotsContent);

            toast.success('Đã cập nhật robots.txt thành công', { id: saveToastId });
            setSaveStatus('success');

            // Call onSaveComplete callback if provided
            if (onSaveComplete) {
                onSaveComplete();
            }
        } catch (err) {
            console.error('Error updating robots.txt:', err);
            toast.error('Không thể cập nhật robots.txt', { id: saveToastId });
            setSaveStatus('error');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <AdminCard>
                <div className="space-y-6">
                    <div>
                        <div className="flex items-center mb-4">
                            <FileTextIcon size={20} className="mr-2 text-blue-600" />
                            <h2 className="text-lg font-medium">robots.txt</h2>
                        </div>

                        <p className="text-gray-500 text-sm mb-4">
                            File robots.txt được sử dụng để kiểm soát cách các công cụ tìm kiếm truy cập và lập chỉ mục trang web của bạn.
                            <br />
                            <a
                                href="https://developers.google.com/search/docs/crawling-indexing/robots/intro?hl=vi"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline"
                            >
                                Tìm hiểu thêm về robots.txt
                            </a>
                        </p>

                        <TextArea
                            id="robots"
                            name="robots"
                            rows={10}
                            value={robotsContent}
                            onChange={handleRobotsChange}
                            placeholder="User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: https://yourdomain.com/sitemap.xml"
                            className="font-mono"
                            error={validationError}
                        />

                        <div className="mt-2 text-xs text-gray-500">
                            Trang web của bạn sẽ phục vụ nội dung này tại địa chỉ <code>/robots.txt</code>
                            <br />
                            <span className="text-amber-700">
                                Lưu ý: Các thay đổi sẽ có hiệu lực ngay lập tức và ảnh hưởng đến cách công cụ tìm kiếm quét trang web của bạn.
                            </span>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button
                            variant="primary"
                            type="submit"
                            disabled={isLoading || isSaving}
                            className="flex items-center"
                        >
                            {isSaving ? (
                                <>Đang lưu...</>
                            ) : (
                                <>
                                    <SaveIcon size={16} className="mr-1" />
                                    Lưu thay đổi
                                </>
                            )}
                        </Button>                    </div>
                </div>
            </AdminCard>

            {/* Save status indicator */}
            <SaveStatusIndicator status={saveStatus} />
        </form>
    );
};

export default RobotsTab;
