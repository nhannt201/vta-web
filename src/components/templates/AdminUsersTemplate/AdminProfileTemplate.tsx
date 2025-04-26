'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useAdminStore from '@/store/useAdminStore';
import { useShallow } from 'zustand/react/shallow';
import { SaveIcon, UserIcon, LockIcon } from 'lucide-react';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';

const AdminProfileTemplate: React.FC = () => {
    const { user } = useAdminStore(
        useShallow((state) => ({ user: state.user }))
    );
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null); const [activeTab, setActiveTab] = useState<'info' | 'password'>('info');

    // Form state
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        fullName: '',
        introduce: '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    // Kiểm tra quyền truy cập và điền thông tin người dùng
    useEffect(() => {
        if (!user) {
            router.push('/admin');
            return;
        }        // Điền thông tin người dùng vào form
        setFormData(prev => ({
            ...prev,
            username: user.username || '',
            email: user.email || '',
            fullName: user.fullName || '',
            introduce: user.introduce || '',
        }));
    }, [user, router]); const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }; const handleSubmitPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setIsLoading(true);
        setError(null);
        setSuccess(null);

        try {
            // Validate form data
            if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
                setError('Vui lòng điền đầy đủ thông tin');
                setIsLoading(false);
                return;
            }

            if (formData.newPassword !== formData.confirmPassword) {
                setError('Mật khẩu mới và xác nhận mật khẩu không khớp');
                setIsLoading(false);
                return;
            }

            if (formData.newPassword.length < 8) {
                setError('Mật khẩu mới phải có ít nhất 8 ký tự');
                setIsLoading(false);
                return;
            }

            // Call API to update password
            const response = await fetch('/api/admin/users/update-password', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: user.id,
                    newPassword: formData.newPassword,
                }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setSuccess('Cập nhật mật khẩu thành công');
                // Reset password fields
                setFormData(prev => ({
                    ...prev,
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: '',
                }));
            } else {
                setError(data.message || 'Không thể cập nhật mật khẩu');
            }
        } catch (err) {
            setError('Đã xảy ra lỗi khi cập nhật mật khẩu');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmitProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setIsLoading(true);
        setError(null);
        setSuccess(null);

        try {            // Call API to update profile
            const response = await fetch('/api/admin/users/update-profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: user.id,
                    fullName: formData.fullName,
                    introduce: formData.introduce,
                }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                // Update user in store
                useAdminStore.getState().updateUser({
                    ...user,
                    fullName: formData.fullName,
                    introduce: formData.introduce,
                });
                setSuccess('Cập nhật thông tin cá nhân thành công');
            } else {
                setError(data.message || 'Không thể cập nhật thông tin cá nhân');
            }
        } catch (err) {
            setError('Đã xảy ra lỗi khi cập nhật thông tin cá nhân');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (<div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
        <div className="mb-8">
            <AdminPageHeader
                title={`Thông tin cá nhân: ${user?.fullName || user?.username || ''}`}
            />
        </div>



        {/* Tabs */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">                <div className="border-b border-gray-200">
            <nav className="flex">
                <button
                    className={`px-6 py-4 text-sm font-medium border-b-2 ${activeTab === 'info'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                    onClick={() => setActiveTab('info')}
                >
                    <UserIcon className="inline-block h-4 w-4 mr-2" />
                    Thông tin cơ bản
                </button>
                <button
                    className={`px-6 py-4 text-sm font-medium border-b-2 ${activeTab === 'password'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                    onClick={() => setActiveTab('password')}
                >
                    <LockIcon className="inline-block h-4 w-4 mr-2" />
                    Đổi mật khẩu
                </button>
            </nav>
        </div>

            {/* Thông báo lỗi */}
            {error && (
                <div className="bg-red-50 border-l-4 border-red-400 p-4 m-6">
                    <div className="flex">
                        <div className="ml-3">
                            <p className="text-sm text-red-700">{error}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Thông báo thành công */}
            {success && (
                <div className="bg-green-50 border-l-4 border-green-400 p-4 m-6">
                    <div className="flex">
                        <div className="ml-3">
                            <p className="text-sm text-green-700">{success}</p>
                        </div>
                    </div>
                </div>
            )}                <div className="p-6">
                {activeTab === 'info' && (
                    <form onSubmit={handleSubmitProfile}>
                        <div className="space-y-6">
                            <Input
                                id="username"
                                name="username"
                                label="Tên người dùng"
                                value={formData.username}
                                readOnly={true}
                                required
                            />

                            <Input
                                id="email"
                                name="email"
                                type="email"
                                label="Email"
                                value={formData.email}
                                readOnly={true}
                                required
                            />

                            <div className="pt-4 pb-4 text-sm text-gray-500 italic">
                                Thông tin tài khoản không thể thay đổi.
                            </div>

                            <Input
                                id="fullName"
                                name="fullName"
                                label="Họ và tên"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Nhập họ và tên của bạn"
                            />

                            <TextArea
                                id="introduce"
                                name="introduce"
                                label="Giới thiệu"
                                value={formData.introduce || ''}
                                onChange={handleChange}
                                placeholder="Giới thiệu ngắn về bản thân"
                                rows={4}
                                maxLength={500}
                            />

                            <div className="pt-4">
                                <Button
                                    type="submit"
                                    loading={isLoading}
                                    loadingText="Đang xử lý..."
                                    disabled={isLoading}
                                >
                                    <SaveIcon className="h-4 w-4 mr-2" />
                                    Cập nhật thông tin
                                </Button>
                            </div>
                        </div>
                    </form>
                )}

                {activeTab === 'password' && (
                    <form onSubmit={handleSubmitPassword}>
                        <div className="space-y-6">
                            <Input
                                id="currentPassword"
                                name="currentPassword"
                                type="password"
                                label="Mật khẩu hiện tại"
                                value={formData.currentPassword}
                                onChange={handleChange}
                                required
                            />

                            <Input
                                id="newPassword"
                                name="newPassword"
                                type="password"
                                label="Mật khẩu mới"
                                value={formData.newPassword}
                                onChange={handleChange}
                                required
                                error={formData.newPassword && formData.newPassword.length < 8 ? 'Mật khẩu phải có ít nhất 8 ký tự' : undefined}
                            />

                            <Input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                label="Xác nhận mật khẩu mới"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                error={
                                    formData.confirmPassword &&
                                        formData.newPassword !== formData.confirmPassword
                                        ? 'Mật khẩu xác nhận không khớp'
                                        : undefined
                                }
                            />

                            <div className="pt-4">
                                <Button
                                    type="submit"
                                    loading={isLoading}
                                    loadingText="Đang xử lý..."
                                    disabled={isLoading}
                                >
                                    <SaveIcon className="h-4 w-4 mr-2" />
                                    Cập nhật mật khẩu
                                </Button>
                            </div>
                        </div>
                    </form>
                )}
            </div>
        </div>
    </div>
    );
};

export default AdminProfileTemplate;
