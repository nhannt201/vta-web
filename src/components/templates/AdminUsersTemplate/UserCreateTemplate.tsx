'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useAdminStore from '@/store/useAdminStore';
import { StrapiRole } from '@/types/admin';
import { ArrowLeftIcon, SaveIcon } from 'lucide-react';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';
import Select from '@/components/atoms/Select';
import { convertRoleOptions } from '@/utils/adminUltils';
import TextArea from '@/components/atoms/TextArea';

const AdminUserCreateTemplate: React.FC = () => {
    const { user } = useAdminStore();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [roles, setRoles] = useState<StrapiRole[]>([]);
    const [isLoadingRoles, setIsLoadingRoles] = useState(true);

    // Form state
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: '',
        fullName: '',
        introduce: null,
    });

    // Kiểm tra quyền truy cập
    useEffect(() => {
        if (user && user.role !== 'admin') {
            router.push('/admin');
        }
    }, [user, router]);

    // Lấy danh sách roles
    useEffect(() => {
        async function fetchRoles() {
            try {
                setIsLoadingRoles(true);

                const response = await fetch('/api/admin/users/roles');
                const data = await response.json();

                if (response.ok && data.success) {
                    // Lọc bỏ vai trò 'authenticated' và 'public'
                    const filteredRoles = data.roles.filter(
                        (role: StrapiRole) => !['authenticated', 'public'].includes(role.type)
                    );
                    setRoles(filteredRoles);
                } else {
                    setError('Không thể tải danh sách vai trò người dùng');
                }
            } catch (err) {
                setError('Đã xảy ra lỗi khi tải danh sách vai trò');
                console.error(err);
            } finally {
                setIsLoadingRoles(false);
            }
        }

        fetchRoles();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setSuccess(null);

        try {
            // Validate form data
            if (!formData.username || !formData.email || !formData.password || !formData.role) {
                setError('Vui lòng điền đầy đủ thông tin');
                setIsLoading(false);
                return;
            }

            // Call API to create user
            const response = await fetch('/api/admin/users/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: formData.username,
                    email: formData.email,
                    password: formData.password,
                    role: parseInt(formData.role),
                    fullName: formData.fullName,
                    introduce: formData.introduce,
                }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setSuccess('Tạo người dùng thành công');
                // Reset form
                setFormData({
                    username: '',
                    email: '',
                    password: '',
                    role: '',
                    fullName: '',
                    introduce: null,
                });

                // Redirect to users list after 2 seconds
                setTimeout(() => {
                    router.push('/admin/users');
                }, 2000);
            } else {
                setError(data.message || 'Không thể tạo người dùng');
            }
        } catch (err) {
            setError('Đã xảy ra lỗi khi tạo người dùng');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            <div className="mb-8">
                <AdminPageHeader
                    title="Thêm người dùng mới"
                    actionButtons={[
                        {
                            label: 'Quay lại',
                            icon: <ArrowLeftIcon className="h-4 w-4" />,
                            href: '/admin/users',
                            variant: 'outline'
                        }
                    ]}
                />
            </div>

            {/* Thông báo lỗi */}
            {error && (
                <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
                    <div className="flex">
                        <div className="ml-3">
                            <p className="text-sm text-red-700">{error}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Thông báo thành công */}
            {success && (
                <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-6">
                    <div className="flex">
                        <div className="ml-3">
                            <p className="text-sm text-green-700">{success}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Form tạo người dùng */}
            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                <div className="p-6">
                    <form onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            <Input
                                id="username"
                                name="username"
                                label="Tên người dùng"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Nhập tên người dùng. Ví dụ: thanhnam"
                                required
                            />

                            <Input
                                id="email"
                                name="email"
                                type="email"
                                label="Email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Nhập email người dùng"
                                required
                            />

                            <Input
                                id="password"
                                name="password"
                                type="password"
                                label="Mật khẩu"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                required
                                error={formData.password && formData.password.length < 8 ? 'Mật khẩu phải có ít nhất 8 ký tự' : undefined}
                            />

                            <Select
                                id="role"
                                name="role"
                                label="Vai trò"
                                value={formData.role}
                                onChange={handleChange}
                                options={convertRoleOptions(roles)}
                                placeholder="-- Chọn vai trò --"
                                required
                                disabled={isLoadingRoles}
                            />




                            {!isLoadingRoles && roles.length > 0 && formData.role && (
                                <p className="mt-2 text-xs text-gray-500">
                                    {roles.find(r => r.id.toString() === formData.role)?.description}
                                </p>
                            )}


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
                                    Tạo người dùng
                                </Button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminUserCreateTemplate;
