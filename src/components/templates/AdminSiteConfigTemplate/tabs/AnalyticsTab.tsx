'use client';

import React, { useState } from 'react';
import { updateAnalyticsConfig } from '@/actions/siteConfigActions';
import { AnalyticsConfig } from '@/types/siteConfig';
import { toast } from 'react-hot-toast';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import Checkbox from '@/components/atoms/Checkbox';
import { Save, HelpCircle } from 'lucide-react';

interface AnalyticsTabProps {
    analyticsConfig: AnalyticsConfig;
    setAnalyticsConfig: (config: AnalyticsConfig) => void;
    isLoading?: boolean;
    onSaveComplete?: () => void;
}

const AnalyticsTab: React.FC<AnalyticsTabProps> = ({
    analyticsConfig,
    setAnalyticsConfig,
    isLoading = false,
    onSaveComplete
}) => {
    const [isSaving, setIsSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');

    const handleInputChange = (field: keyof AnalyticsConfig, value: string | boolean) => {
        setAnalyticsConfig({
            ...analyticsConfig,
            [field]: value
        });
    };
    const handleSave = async () => {
        try {
            setIsSaving(true);
            setSaveStatus('saving');

            // Validate GTM ID format if provided
            if (analyticsConfig.googleTagManagerId && !analyticsConfig.googleTagManagerId.match(/^GTM-[A-Z0-9]+$/)) {
                toast.error('GTM ID phải có định dạng GTM-XXXXXXX');
                setSaveStatus('error');
                return;
            }            // Validate GA4 ID format if provided
            if (analyticsConfig.googleAnalyticsId && !analyticsConfig.googleAnalyticsId.match(/^G-[A-Z0-9]+$/)) {
                toast.error('Google Analytics ID phải có định dạng G-XXXXXXXXXX');
                setSaveStatus('error');
                return;
            }

            // Validate Google Site Verification format if provided
            if (analyticsConfig.googleSiteVerification && analyticsConfig.googleSiteVerification.length < 10) {
                toast.error('Google Site Verification code không hợp lệ');
                setSaveStatus('error');
                return;
            }

            await updateAnalyticsConfig(analyticsConfig);
            setSaveStatus('success');
            onSaveComplete?.();
        } catch (error) {
            console.error('Error updating analytics config:', error);
            setSaveStatus('error');
            toast.error('Có lỗi xảy ra khi lưu cấu hình Analytics');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-medium text-gray-900">Cấu hình Analytics</h3>
                    <p className="text-sm text-gray-500 mt-1">
                        Thiết lập Google Tag Manager và Google Analytics để theo dõi lưu lượng truy cập
                    </p>
                </div>                <Button
                    onClick={handleSave}
                    disabled={isSaving || isLoading}
                    loading={isSaving}
                    loadingText="Đang lưu..."
                    variant="primary"
                    className="flex items-center"
                >
                    <Save size={16} className="mr-2" />
                    Lưu cấu hình
                </Button>
            </div>

            {/* Google Tag Manager Section */}
            <div className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <h4 className="text-base font-medium text-gray-900">Google Tag Manager</h4>
                            <div className="ml-2 group relative">
                                <HelpCircle size={16} className="text-gray-400 cursor-help" />
                                <div className="invisible group-hover:visible absolute z-10 w-64 p-2 text-xs text-white bg-gray-900 rounded-md shadow-lg -top-2 left-6">
                                    GTM cho phép quản lý tất cả các mã tracking từ một giao diện duy nhất
                                </div>
                            </div>                        </div>
                        <Checkbox
                            id="enableGTM"
                            name="enableGTM"
                            checked={analyticsConfig.enableGoogleTagManager}
                            onChange={(e) => handleInputChange('enableGoogleTagManager', e.target.checked)}
                            label="Kích hoạt GTM"
                        />
                    </div>
                </div>                <div className="px-6 py-4 space-y-4">
                    <div>
                        <Input
                            id="gtmId"
                            name="gtmId"
                            type="text"
                            value={analyticsConfig.googleTagManagerId || ''}
                            onChange={(e) => handleInputChange('googleTagManagerId', e.target.value)}
                            placeholder="GTM-XXXXXXX"
                            label="GTM Container ID"
                            readOnly={isLoading}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Ví dụ: GTM-XXXXXXX (tìm thấy trong Google Tag Manager)
                        </p>
                    </div>
                </div>
            </div>

            {/* Google Analytics Section */}
            <div className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <h4 className="text-base font-medium text-gray-900">Google Analytics 4</h4>
                            <div className="ml-2 group relative">
                                <HelpCircle size={16} className="text-gray-400 cursor-help" />
                                <div className="invisible group-hover:visible absolute z-10 w-64 p-2 text-xs text-white bg-gray-900 rounded-md shadow-lg -top-2 left-6">
                                    GA4 cung cấp thông tin chi tiết về hành vi người dùng và hiệu suất trang web
                                </div>
                            </div>                        </div>
                        <Checkbox
                            id="enableGA4"
                            name="enableGA4"
                            checked={analyticsConfig.enableGoogleAnalytics}
                            onChange={(e) => handleInputChange('enableGoogleAnalytics', e.target.checked)}
                            label="Kích hoạt GA4"
                        />
                    </div>
                </div>                <div className="px-6 py-4 space-y-4">
                    <div>
                        <Input
                            id="gaId"
                            name="gaId"
                            type="text"
                            value={analyticsConfig.googleAnalyticsId || ''}
                            onChange={(e) => handleInputChange('googleAnalyticsId', e.target.value)}
                            placeholder="G-XXXXXXXXXX"
                            label="GA4 Measurement ID"
                            readOnly={isLoading}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Ví dụ: G-XXXXXXXXXX (tìm thấy trong Google Analytics)
                        </p>
                    </div>
                </div>
            </div>

            {/* Google Site Verification Section */}
            <div className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center">
                        <h4 className="text-base font-medium text-gray-900">Google Site Verification</h4>
                        <div className="ml-2 group relative">
                            <HelpCircle size={16} className="text-gray-400 cursor-help" />
                            <div className="invisible group-hover:visible absolute z-10 w-64 p-2 text-xs text-white bg-gray-900 rounded-md shadow-lg -top-2 left-6">
                                Xác thực trang web với Google Search Console để theo dõi SEO
                            </div>
                        </div>
                    </div>
                </div>                <div className="px-6 py-4 space-y-4">
                    <div>
                        <Input
                            id="siteVerification"
                            name="siteVerification"
                            type="text"
                            value={analyticsConfig.googleSiteVerification || ''}
                            onChange={(e) => handleInputChange('googleSiteVerification', e.target.value)}
                            placeholder="Nhập mã verification từ Google Search Console"
                            label="Google Site Verification Code"
                            readOnly={isLoading}
                        />                        <p className="text-xs text-gray-500 mt-1">
                            Chỉ nhập content value từ meta tag, ví dụ: abc123def456... (không bao gồm &lt;meta name=&quot;google-site-verification&quot;&gt;)
                        </p>
                    </div>
                </div>
            </div>

            {/* Advanced Settings */}
            <div className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h4 className="text-base font-medium text-gray-900">Cài đặt nâng cao</h4>
                    <p className="text-sm text-gray-500 mt-1">
                        Các tùy chọn bổ sung cho tracking và debug
                    </p>
                </div>                <div className="px-6 py-4 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 border rounded-lg hover:bg-gray-50">
                            <Checkbox
                                id="debugMode"
                                name="debugMode"
                                checked={analyticsConfig.enableDebugMode || false}
                                onChange={(e) => handleInputChange('enableDebugMode', e.target.checked)}
                                label={
                                    <div>
                                        <span className="text-sm font-medium text-gray-700">Debug Mode</span>
                                        <p className="text-xs text-gray-500">Kích hoạt chế độ debug cho development</p>
                                    </div>
                                }
                            />
                        </div>

                        <div className="p-3 border rounded-lg hover:bg-gray-50">
                            <Checkbox
                                id="customEvents"
                                name="customEvents"
                                checked={analyticsConfig.customEvents || false}
                                onChange={(e) => handleInputChange('customEvents', e.target.checked)}
                                label={
                                    <div>
                                        <span className="text-sm font-medium text-gray-700">Custom Events</span>
                                        <p className="text-xs text-gray-500">Theo dõi custom events</p>
                                    </div>
                                }
                            />
                        </div>

                        <div className="p-3 border rounded-lg hover:bg-gray-50">
                            <Checkbox
                                id="enableConversion"
                                name="enableConversion"
                                checked={analyticsConfig.enableConversion || false}
                                onChange={(e) => handleInputChange('enableConversion', e.target.checked)}
                                label={
                                    <div>
                                        <span className="text-sm font-medium text-gray-700">Conversion Tracking</span>
                                        <p className="text-xs text-gray-500">Theo dõi conversion tracking</p>
                                    </div>
                                }
                            />
                        </div>

                        <div className="p-3 border rounded-lg hover:bg-gray-50">
                            <Checkbox
                                id="enableEcommerce"
                                name="enableEcommerce"
                                checked={analyticsConfig.enableEcommerce || false}
                                onChange={(e) => handleInputChange('enableEcommerce', e.target.checked)}
                                label={
                                    <div>
                                        <span className="text-sm font-medium text-gray-700">E-commerce Tracking</span>
                                        <p className="text-xs text-gray-500">Theo dõi e-commerce events</p>
                                    </div>
                                }
                            />
                        </div>
                    </div>
                </div>
            </div>            {/* Help Section */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h5 className="text-sm font-medium text-blue-900 mb-2">💡 Hướng dẫn thiết lập</h5>
                <ul className="text-sm text-blue-800 space-y-1">
                    <li>• <strong>GTM:</strong> Tạo container tại <a href="https://tagmanager.google.com" target="_blank" rel="noopener noreferrer" className="underline">Google Tag Manager</a></li>
                    <li>• <strong>GA4:</strong> Tạo property tại <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer" className="underline">Google Analytics</a></li>
                    <li>• <strong>Site Verification:</strong> Lấy mã từ <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer" className="underline">Google Search Console</a></li>
                    <li>• Chỉ cần GTM nếu bạn đã cài GA4 qua GTM container</li>
                    <li>• Debug mode chỉ hoạt động trong môi trường development</li>
                </ul>
            </div>

            {/* Save Status Indicator */}
            <SaveStatusIndicator
                status={saveStatus}
                message={saveStatus === 'success' ? 'Đã lưu cấu hình Analytics thành công' : undefined}
            />
        </div>
    );
};

export default AnalyticsTab;
