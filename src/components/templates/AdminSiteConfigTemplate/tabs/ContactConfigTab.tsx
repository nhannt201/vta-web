'use client';
import React, { useState, useEffect } from 'react';
import { updateContactConfig } from '@/actions/siteConfigActions';
import { toast } from 'react-hot-toast';
import { ContactConfig, OfficeBranch, FAQItem } from '@/types/siteConfig';
import Button from '@/components/atoms/Button';
import AdminCard from '@/components/molecules/AdminCard';
import { Cog, Save, Edit, Trash, Plus } from 'lucide-react';
import SaveStatusIndicator from '@/components/atoms/SaveStatusIndicator';
import BranchEditModal from './ContactConfigComponents/BranchEditModal';
import FAQEditModal from './ContactConfigComponents/FAQEditModal';
import ContactMethodsModal from './ContactConfigComponents/ContactMethodsModal';

interface ContactConfigTabProps {
    contactConfig: ContactConfig;
    setContactConfig: (field: string, value: unknown) => void;
    isLoading: boolean;
    onSaveComplete?: () => void;
}

const ContactConfigTab: React.FC<ContactConfigTabProps> = ({
    contactConfig,
    setContactConfig,
    isLoading,
    onSaveComplete
}) => {
    const [isSaving, setIsSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');

    // Modals state
    const [showBranchModal, setShowBranchModal] = useState(false);
    const [showFAQModal, setShowFAQModal] = useState(false);
    const [showContactMethodsModal, setShowContactMethodsModal] = useState(false);    const [currentBranchEdit, setCurrentBranchEdit] = useState<OfficeBranch | undefined>();
    const [currentFAQEdit, setCurrentFAQEdit] = useState<FAQItem | undefined>();
    
    // Local state for contact config
    const [localContactConfig, setLocalContactConfig] = useState<ContactConfig>({
        branches: contactConfig.branches || [],
        faqItems: contactConfig.faqItems || [],
        messengerUrl: contactConfig.messengerUrl || '',
        supportEmail: contactConfig.supportEmail || '',
        mainPhone: contactConfig.mainPhone || '',
        whatsappUrl: contactConfig.whatsappUrl || '',
        socialLinks: contactConfig.socialLinks || {
            facebook: '',
            instagram: '',
            twitter: '',
            youtube: '',
            linkedin: '',
            tiktok: '',
            zalo: ''
        },
        showFixedActionButtons: contactConfig.showFixedActionButtons !== false
    });    // Update local state when props change - CHỈ khi component lần đầu mount
    // Sử dụng tham chiếu để theo dõi nếu component đã được mount
    const isInitialMount = React.useRef(true); 
    
    useEffect(() => {
        // Chỉ cập nhật localContactConfig nếu đây là lần đầu component mount
        if (isInitialMount.current) {
            setLocalContactConfig({
                branches: contactConfig.branches || [],
                faqItems: contactConfig.faqItems || [],
                messengerUrl: contactConfig.messengerUrl || '',
                supportEmail: contactConfig.supportEmail || '',
                mainPhone: contactConfig.mainPhone || '',
                whatsappUrl: contactConfig.whatsappUrl || '',
                socialLinks: contactConfig.socialLinks || {
                    facebook: '',
                    instagram: '',
                    twitter: '',
                    youtube: '',
                    linkedin: '',
                    tiktok: '',
                    zalo: ''
                },
                showFixedActionButtons: contactConfig.showFixedActionButtons !== false
            });

            // Đánh dấu rằng component đã được mount
            isInitialMount.current = false;
        }
    }, [
        contactConfig.branches,
        contactConfig.faqItems,
        contactConfig.messengerUrl,
        contactConfig.supportEmail,
        contactConfig.mainPhone,
        contactConfig.whatsappUrl,
        contactConfig.socialLinks,
        contactConfig.showFixedActionButtons
    ]);    // Save contact configuration
    const handleSave = async () => {
        try {
            setIsSaving(true);
            setSaveStatus('saving');

            // Update the contactConfig with our local state
            const response = await updateContactConfig(localContactConfig);

            if (response) {
                // QUAN TRỌNG: KHÔNG sử dụng response.data để cập nhật lại state
                // Chỉ cập nhật state của component cha để đồng bộ với state local
                setContactConfig('contactConfig', localContactConfig);

                setSaveStatus('success');
                toast.success('Đã lưu cấu hình liên hệ thành công');

                // Call the completion callback
                if (onSaveComplete) {
                    onSaveComplete();
                }
            }
        } catch (error) {
            console.error('Error saving contact config:', error);
            setSaveStatus('error');
            toast.error('Không thể lưu cấu hình liên hệ. Dữ liệu của bạn vẫn được giữ nguyên trên giao diện.');

            // Dữ liệu vẫn được giữ nguyên trong localContactConfig
            // Không cần phải làm gì thêm ở đây vì đã sử dụng state cục bộ
        } finally {
            setIsSaving(false);
        }
    };    // Handle branch updates
    const handleBranchSave = (branch: OfficeBranch) => {
        let updatedBranches;

        if (currentBranchEdit) {
            // Editing existing branch
            updatedBranches = localContactConfig.branches.map(b =>
                b.id === branch.id ? branch : b
            );
        } else {
            // Adding new branch
            updatedBranches = [...localContactConfig.branches, branch];
        }

        setLocalContactConfig(prev => ({
            ...prev,
            branches: updatedBranches
        }));

        setShowBranchModal(false);
    };    // Handle branch deletion
    const handleBranchDelete = (branchId: number) => {
        if (confirm('Bạn có chắc chắn muốn xóa chi nhánh này không?')) {
            const updatedBranches = localContactConfig.branches.filter(b => b.id !== branchId);

            setLocalContactConfig(prev => ({
                ...prev,
                branches: updatedBranches
            }));
        }
    };    // Handle FAQ updates
    const handleFAQSave = (faq: FAQItem) => {
        let updatedFAQs;

        if (currentFAQEdit) {
            // Editing existing FAQ
            const index = localContactConfig.faqItems.findIndex(
                f => f.question === currentFAQEdit.question && f.answer === currentFAQEdit.answer
            );

            updatedFAQs = [...localContactConfig.faqItems];

            if (index !== -1) {
                updatedFAQs[index] = faq;
            } else {
                updatedFAQs.push(faq);
            }
        } else {
            // Adding new FAQ
            updatedFAQs = [...localContactConfig.faqItems, faq];
        }

        setLocalContactConfig(prev => ({
            ...prev,
            faqItems: updatedFAQs
        }));

        setShowFAQModal(false);
    };    // Handle FAQ deletion
    const handleFAQDelete = (index: number) => {
        if (confirm('Bạn có chắc chắn muốn xóa câu hỏi này không?')) {
            const updatedFAQs = localContactConfig.faqItems.filter((_, i) => i !== index);

            setLocalContactConfig(prev => ({
                ...prev,
                faqItems: updatedFAQs
            }));
        }
    };// Handle contact methods updates
    const handleContactMethodsUpdate = (data: {
        messengerUrl: string;
        supportEmail: string;
        mainPhone: string;
        whatsappUrl: string;
        socialLinks: {
            facebook: string;
            instagram: string;
            twitter: string;
            youtube: string;
            linkedin: string;
            tiktok: string;
            zalo: string;
        };
        showFixedActionButtons: boolean;
    }) => {
        setLocalContactConfig(prev => ({
            ...prev,
            messengerUrl: data.messengerUrl,
            supportEmail: data.supportEmail,
            mainPhone: data.mainPhone,
            whatsappUrl: data.whatsappUrl,
            socialLinks: data.socialLinks,
            showFixedActionButtons: data.showFixedActionButtons
        }));

        setShowContactMethodsModal(false);
    };

    // Render branch actions
    const branchActionsButton = (
        <Button
            variant="outline"
            onClick={() => {
                setCurrentBranchEdit(undefined);
                setShowBranchModal(true);
            }}
        >
            <Plus size={16} className="mr-2" />
            Thêm chi nhánh
        </Button>
    );

    // Render FAQ actions
    const faqActionsButton = (
        <Button
            variant="outline"
            onClick={() => {
                setCurrentFAQEdit(undefined);
                setShowFAQModal(true);
            }}
        >
            <Plus size={16} className="mr-2" />
            Thêm câu hỏi
        </Button>
    );

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Cấu hình thông tin liên hệ</h2>
                <div className="flex space-x-2">
                    <SaveStatusIndicator status={saveStatus} />
                    <Button
                        variant="primary"
                        onClick={handleSave}
                        loading={isSaving}
                        disabled={isSaving || isLoading}
                    >
                        <Save size={16} className="mr-2" />
                        Lưu cấu hình
                    </Button>
                </div>
            </div>

            {/* General Contact Methods Section */}
            <AdminCard title="Thông tin liên hệ chung">
                <div className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <p className="text-sm font-medium mb-1">Số điện thoại chính:</p>
                            <p className="text-gray-700">{localContactConfig.mainPhone || '(Chưa cấu hình)'}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium mb-1">Email hỗ trợ:</p>
                            <p className="text-gray-700">{localContactConfig.supportEmail || '(Chưa cấu hình)'}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium mb-1">URL Messenger:</p>
                            <p className="text-gray-700 truncate">
                                {localContactConfig.messengerUrl || '(Chưa cấu hình)'}
                            </p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <Button
                            variant="outline"
                            onClick={() => {
                                setShowContactMethodsModal(true);
                            }}
                        >
                            <Cog size={16} className="mr-2" />
                            Chỉnh sửa thông tin liên hệ
                        </Button>
                    </div>
                </div>
            </AdminCard>

            {/* Branch Offices Section */}
            <AdminCard title="Văn phòng chi nhánh" titleRight={branchActionsButton}>
                <div className="p-4">
                    {localContactConfig.branches.length === 0 ? (
                        <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                            <p className="text-gray-500">Chưa có chi nhánh nào được tạo</p>
                            <Button
                                variant="outline"
                                className="mt-2"
                                onClick={() => {
                                    setCurrentBranchEdit(undefined);
                                    setShowBranchModal(true);
                                }}
                            >
                                <Plus size={16} className="mr-2" />
                                Thêm chi nhánh đầu tiên
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                            {localContactConfig.branches.map((branch) => (
                                <div
                                    key={branch.id}
                                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                                >
                                    <div className="flex justify-between mb-2">
                                        <h3 className="font-medium text-lg">{branch.name}</h3>
                                        <div className="flex space-x-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => {
                                                    setCurrentBranchEdit(branch);
                                                    setShowBranchModal(true);
                                                }}
                                            >
                                                <Edit size={14} className="mr-1" />
                                                Sửa
                                            </Button>
                                            <Button
                                                variant="danger"
                                                size="small"
                                                onClick={() => handleBranchDelete(branch.id)}
                                            >
                                                <Trash size={14} className="mr-1" />
                                                Xóa
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="space-y-1 text-sm text-gray-600">
                                        <p><strong>Địa chỉ:</strong> {branch.address}</p>
                                        <p><strong>Điện thoại:</strong> {branch.phone}</p>
                                        <p><strong>Email:</strong> {branch.email}</p>
                                        <p><strong>Giờ làm việc:</strong> {branch.hours}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </AdminCard>

            {/* FAQ Section */}
            <AdminCard title="Câu hỏi thường gặp (FAQ)" titleRight={faqActionsButton}>
                <div className="p-4">
                    {localContactConfig.faqItems.length === 0 ? (
                        <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                            <p className="text-gray-500">Chưa có câu hỏi thường gặp nào được tạo</p>
                            <Button
                                variant="outline"
                                className="mt-2"
                                onClick={() => {
                                    setCurrentFAQEdit(undefined);
                                    setShowFAQModal(true);
                                }}
                            >
                                <Plus size={16} className="mr-2" />
                                Thêm câu hỏi đầu tiên
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {localContactConfig.faqItems.map((faq, index) => (
                                <div
                                    key={index}
                                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                                >
                                    <div className="flex justify-between mb-2">
                                        <h3 className="font-medium">{faq.question}</h3>
                                        <div className="flex space-x-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => {
                                                    setCurrentFAQEdit(faq);
                                                    setShowFAQModal(true);
                                                }}
                                            >
                                                <Edit size={14} className="mr-1" />
                                                Sửa
                                            </Button>
                                            <Button
                                                variant="danger"
                                                size="small"
                                                onClick={() => handleFAQDelete(index)}
                                            >
                                                <Trash size={14} className="mr-1" />
                                                Xóa
                                            </Button>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-sm">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </AdminCard>

            {/* Branch Edit Modal */}
            <BranchEditModal
                isOpen={showBranchModal}
                onClose={() => setShowBranchModal(false)}
                branch={currentBranchEdit}
                title={currentBranchEdit ? 'Chỉnh sửa chi nhánh' : 'Thêm chi nhánh mới'}
                onSave={handleBranchSave}
            />

            {/* FAQ Edit Modal */}
            <FAQEditModal
                isOpen={showFAQModal}
                onClose={() => setShowFAQModal(false)}
                faqItem={currentFAQEdit}
                title={currentFAQEdit ? 'Chỉnh sửa câu hỏi' : 'Thêm câu hỏi mới'}
                onSave={handleFAQSave}
            />

            {/* Contact Methods Modal */}
            <ContactMethodsModal
                isOpen={showContactMethodsModal}
                onClose={() => setShowContactMethodsModal(false)}
                initialData={localContactConfig}
                onSave={handleContactMethodsUpdate}
            />
        </div>
    );
};

export default ContactConfigTab;
