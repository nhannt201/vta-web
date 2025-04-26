'use client';
import React, { useState, useEffect } from 'react';
import { StrapiUser, StrapiRole } from '@/types/admin';
import { Save, AlertCircle, LockIcon } from 'lucide-react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import useAdminStore from '@/store/useAdminStore';
import { convertRoleOptions } from '@/utils/adminUltils';

interface UserEditModalProps {
    user: StrapiUser | null;
    roles: StrapiRole[];
    isOpen: boolean;
    onClose: () => void;
    onSave: (updatedUser: StrapiUser) => Promise<void>;
}

const UserEditModal: React.FC<UserEditModalProps> = ({ user, roles, isOpen, onClose, onSave }) => {
    const [activeTab, setActiveTab] = useState<'info' | 'password'>('info'); const [formData, setFormData] = useState({
        username: '',
        email: '',
        role: '',
        blocked: false,
        fullName: '',
    });
    const [passwordData, setPasswordData] = useState({
        newPassword: '',
        confirmPassword: '',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);


    const roleOptions = convertRoleOptions(roles
        .filter(role => !['authenticated', 'public'].includes(role.type)))


    useEffect(() => {
        if (user) {
            setFormData({
                username: user.username,
                email: user.email,
                role: user.role?.id.toString() || '',
                blocked: user.blocked || false,
                fullName: user.fullName || '',
            });
        }
    }, [user]);

    if (!isOpen || !user) return null; const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        if (type === 'checkbox') {
            const target = e.target as HTMLInputElement;
            setFormData(prev => ({
                ...prev,
                [name]: target.checked
            }));
        } else {
            // Kiểm tra xem trường này thuộc form data nào
            if (name === 'newPassword' || name === 'confirmPassword') {
                setPasswordData(prev => ({
                    ...prev,
                    [name]: value
                }));
            } else {
                setFormData(prev => ({
                    ...prev,
                    [name]: value
                }));
            }
        }
    }; const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setSuccessMessage(null);

        try {            // Chuẩn bị dữ liệu cập nhật
            const selectedRole = roles.find(r => r.id.toString() === formData.role);

            if (!selectedRole) {
                throw new Error('Vai trò không hợp lệ');
            }

            // Kiểm tra nếu người dùng đang chỉnh sửa chính mình (admin không thể thay đổi quyền của chính mình)
            const currentAdminId = useAdminStore.getState().user?.id;
            const isCurrentAdmin = currentAdminId && user.id === currentAdminId;

            const updatedUser: StrapiUser = {
                ...user,
                username: formData.username,
                email: formData.email,
                blocked: formData.blocked,
                fullName: formData.fullName,
                // Nếu là admin hiện tại, giữ nguyên vai trò; nếu không, cập nhật vai trò đã chọn
                role: isCurrentAdmin ? user.role : selectedRole
            };

            // Gọi hàm save từ parent component
            await onSave(updatedUser);
            onClose();
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Đã xảy ra lỗi khi cập nhật người dùng');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handlePasswordSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setIsLoading(true);
        setError(null);
        setSuccessMessage(null);

        try {
            // Kiểm tra mật khẩu
            if (!passwordData.newPassword || !passwordData.confirmPassword) {
                throw new Error('Vui lòng điền đầy đủ thông tin mật khẩu');
            }

            if (passwordData.newPassword !== passwordData.confirmPassword) {
                throw new Error('Mật khẩu mới và xác nhận mật khẩu không khớp');
            }

            if (passwordData.newPassword.length < 8) {
                throw new Error('Mật khẩu mới phải có ít nhất 8 ký tự');
            }

            // Gửi API cập nhật mật khẩu
            const response = await fetch('/api/admin/users/update-password', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: user.id,
                    // Admin có thể đặt lại mật khẩu mà không cần mật khẩu hiện tại
                    currentPassword: 'admin-reset',
                    newPassword: passwordData.newPassword,
                }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setSuccessMessage('Cập nhật mật khẩu thành công');
                // Reset form mật khẩu
                setPasswordData({
                    newPassword: '',
                    confirmPassword: '',
                });
            } else {
                throw new Error(data.message || 'Không thể cập nhật mật khẩu');
            }
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Đã xảy ra lỗi khi cập nhật mật khẩu');
            }
        } finally {
            setIsLoading(false);
        }
    }; return (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title="Chỉnh sửa người dùng"
            width="small"
        >
            <div className="p-6">
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6 flex items-start">
                        <AlertCircle className="h-5 w-5 text-red-400 mr-2 mt-0.5" />
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                )}

                {successMessage && (
                    <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-6">
                        <div className="flex">
                            <div className="ml-3">
                                <p className="text-sm text-green-700">{successMessage}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tabs */}
                <div className="border-b border-gray-200 mb-4">
                    <nav className="flex -mb-px">
                        <button
                            type="button"
                            className={`py-2 px-4 text-sm font-medium ${activeTab === 'info'
                                ? 'border-b-2 border-blue-500 text-blue-600'
                                : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            onClick={() => setActiveTab('info')}
                        >
                            Thông tin
                        </button>
                        <button
                            type="button"
                            className={`py-2 px-4 text-sm font-medium ${activeTab === 'password'
                                ? 'border-b-2 border-blue-500 text-blue-600'
                                : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            onClick={() => setActiveTab('password')}
                        >
                            Đổi mật khẩu
                        </button>
                    </nav>
                </div>                {activeTab === 'info' && (
                    <form onSubmit={handleSubmit}>
                        <div className="space-y-4">
                            <Input
                                id="username"
                                name="username"
                                label="Tên người dùng"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />

                            <Input
                                id="fullName"
                                name="fullName"
                                label="Họ và tên"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Nhập họ và tên đầy đủ (không bắt buộc)"
                            />

                            <Input
                                id="email"
                                name="email"
                                type="email"
                                label="Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <Select
                                id="role"
                                name="role"
                                label="Vai trò"
                                value={formData.role}
                                onChange={handleChange}
                                options={roleOptions}
                                placeholder="-- Chọn vai trò --"
                                required
                                disabled={user?.id === useAdminStore.getState().user?.id}
                            />

                            {user?.id === useAdminStore.getState().user?.id && (
                                <p className="text-xs text-amber-600">Bạn không thể thay đổi vai trò của chính mình</p>
                            )}

                            <div className="flex items-center">
                                <input
                                    id="blocked"
                                    name="blocked"
                                    type="checkbox"
                                    checked={formData.blocked}
                                    onChange={handleChange}
                                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    disabled={user?.id === useAdminStore.getState().user?.id}
                                />
                                <label htmlFor="blocked" className={`ml-2 block text-sm ${user?.id === useAdminStore.getState().user?.id ? 'text-gray-400' : 'text-gray-700'}`}>
                                    Chặn người dùng
                                </label>
                            </div>

                            {user?.id === useAdminStore.getState().user?.id && (
                                <p className="text-xs text-amber-600">Bạn không thể chặn tài khoản của chính mình</p>
                            )}

                            {formData.blocked && user?.id !== useAdminStore.getState().user?.id && (
                                <p className="text-xs text-red-600 mt-1">
                                    Người dùng bị chặn sẽ không thể đăng nhập vào hệ thống
                                </p>
                            )}
                        </div>

                        <div className="mt-6 flex justify-end space-x-3">
                            <Button
                                variant="outline"
                                onClick={onClose}
                                disabled={isLoading}
                            >
                                Hủy
                            </Button>
                            <Button
                                variant="primary"
                                type="submit"
                                disabled={isLoading}
                                loading={isLoading}
                                loadingText="Đang xử lý..."
                            >
                                <Save className="h-4 w-4 mr-2" />
                                Lưu thay đổi
                            </Button>
                        </div>
                    </form>
                )}

                {activeTab === 'password' && (
                    <form onSubmit={handlePasswordSubmit}>
                        <div className="space-y-4">
                            <Input
                                id="newPassword"
                                name="newPassword"
                                type="password"
                                label="Mật khẩu mới"
                                value={passwordData.newPassword}
                                onChange={handleChange}
                                required
                                error={passwordData.newPassword && passwordData.newPassword.length < 8 ? 'Mật khẩu phải có ít nhất 8 ký tự' : undefined}
                            />

                            <Input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                label="Xác nhận mật khẩu mới"
                                value={passwordData.confirmPassword}
                                onChange={handleChange}
                                required
                                error={
                                    passwordData.confirmPassword && passwordData.newPassword !== passwordData.confirmPassword
                                        ? 'Mật khẩu xác nhận không khớp'
                                        : undefined
                                }
                            />

                            <p className="text-xs text-amber-600 mt-2">
                                <LockIcon className="h-4 w-4 inline-block mr-1" />
                                Admin có thể đặt lại mật khẩu cho người dùng mà không cần biết mật khẩu cũ
                            </p>
                        </div>

                        <div className="mt-6 flex justify-end space-x-3">
                            <Button
                                variant="outline"
                                type="button"
                                onClick={() => setActiveTab('info')}
                                disabled={isLoading}
                            >
                                Quay lại
                            </Button>
                            <Button
                                variant="primary"
                                type="submit"
                                disabled={isLoading}
                                loading={isLoading}
                                loadingText="Đang xử lý..."
                            >
                                <LockIcon className="h-4 w-4 mr-2" />
                                Cập nhật mật khẩu
                            </Button>
                        </div>
                    </form>
                )}
            </div>
        </CenterModal>
    );
};

export default UserEditModal;
