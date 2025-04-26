'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useAdminStore from '@/store/useAdminStore';
import { useShallow } from 'zustand/react/shallow';
import { StrapiUser, StrapiRole } from '@/types/admin';
import { PlusIcon } from 'lucide-react';
import UserEditModal from './UserEditModal';
import UserActionConfirmModal from './UserActionConfirmModal';
import RoleStatisticsCards from './RoleStatisticsCards';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import AdminUsersTable from './AdminUsersTable';

const AdminUsersTemplate: React.FC = () => {
    const { user } = useAdminStore(
        useShallow((state) => ({ user: state.user }))
    );
    const router = useRouter();
    const [users, setUsers] = useState<StrapiUser[]>([]);
    const [roles, setRoles] = useState<StrapiRole[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingRoles, setIsLoadingRoles] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [selectedUser, setSelectedUser] = useState<StrapiUser | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [deleteConfirmUser, setDeleteConfirmUser] = useState<StrapiUser | null>(null);
    const [blockConfirmUser, setBlockConfirmUser] = useState<StrapiUser | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isToggleBlocking, setIsToggleBlocking] = useState(false);

    // Kiểm tra ban đầu dựa trên dữ liệu đã lưu trong store
    useEffect(() => {
        if (user && user.role !== 'admin') {
            router.push('/admin');
        }
    }, [user, router]);

    // Lấy danh sách vai trò
    useEffect(() => {
        async function fetchRoles() {
            try {
                setIsLoadingRoles(true);

                const response = await fetch('/api/admin/users/roles');
                const data = await response.json();

                if (response.ok && data.success) {
                    // Lọc bỏ vai trò 'authenticated' và 'public'
                    const filteredRoles = data.roles.filter(
                        (role: StrapiRole) => !['authenticated', 'public'].includes(role.name.toLowerCase())
                    );

                    setRoles(filteredRoles);
                } else {
                    console.error('Failed to load roles:', data.message);
                }
            } catch (err) {
                console.error('Error fetching roles:', err);
            } finally {
                setIsLoadingRoles(false);
            }
        }

        fetchRoles();
    }, []);

    // Lấy danh sách người dùng
    useEffect(() => {
        async function fetchUsers() {
            try {
                setIsLoading(true);
                setError(null);

                const response = await fetch('/api/admin/users');
                const data = await response.json();

                if (response.ok && data.success) {
                    // Lọc bỏ người dùng có vai trò 'authenticated' và 'public'
                    const filteredUsers = data.users.filter(
                        (user: StrapiUser) => !['authenticated', 'public'].includes(user.role?.type)
                    );
                    setUsers(filteredUsers);
                } else {
                    setError(data.message || 'Failed to fetch users');
                }
            } catch (err) {
                setError('An error occurred while fetching users');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        }

        fetchUsers();
    }, []);

    // Xử lý khi click vào nút chỉnh sửa
    const handleEditClick = (user: StrapiUser) => {
        setError(null); // Clear error message
        setSuccessMessage(null); // Clear success message
        setSelectedUser(user);
        setIsEditModalOpen(true);
    };

    // Xử lý lưu thay đổi người dùng
    const handleSaveUser = async (updatedUser: StrapiUser) => {
        try {
            setError(null);

            // Lấy thông tin người dùng hiện tại từ store
            const currentLoggedInUser = useAdminStore.getState().user;
            // Kiểm tra trường hợp đặc biệt: user đang thay đổi là người dùng hiện tại
            const isCurrentUser = currentLoggedInUser && updatedUser.id === currentLoggedInUser.id;

            // Lưu lại vai trò trước đó nếu đang cập nhật chính mình
            const isAdminToEditorChange = isCurrentUser &&
                currentLoggedInUser.role === 'admin' &&
                updatedUser.role.name.toLowerCase() !== 'admin';

            const response = await fetch('/api/admin/users/update', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: updatedUser.id,
                    username: updatedUser.username,
                    email: updatedUser.email,
                    role: updatedUser.role.id,
                    blocked: updatedUser.blocked,
                    fullName: updatedUser.fullName
                }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                // Cập nhật danh sách người dùng
                setUsers(prevUsers =>
                    prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u)
                );
                setIsEditModalOpen(false);
                setSelectedUser(null);

                // Nếu vai trò bị thay đổi từ admin sang editor và người dùng đó là người dùng hiện tại
                if (isAdminToEditorChange) {
                    setSuccessMessage(`Vai trò của bạn đã được thay đổi. Bạn sẽ được đăng xuất...`);

                    // Chờ 3 giây rồi đăng xuất
                    setTimeout(() => {
                        useAdminStore.getState().logout();
                        router.push('/admin/login');
                    }, 3000);
                } else {
                    setSuccessMessage(`Đã cập nhật thông tin người dùng ${updatedUser.username} thành công`);

                    // Ẩn thông báo thành công sau 5 giây
                    setTimeout(() => {
                        setSuccessMessage(null);
                    }, 5000);
                }
            } else {
                throw new Error(data.message || 'Failed to update user');
            }
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An error occurred while updating user');
            }
        }
    };

    // Xác nhận xóa người dùng
    const handleDeleteConfirm = (user: StrapiUser) => {
        setError(null); // Clear error message
        setSuccessMessage(null); // Clear success message
        setDeleteConfirmUser(user);
    };

    // Hủy xóa người dùng
    const handleDeleteCancel = () => {
        setDeleteConfirmUser(null);
        setError(null); // Clear any errors when canceling
    };

    // Xử lý xóa người dùng
    const handleDeleteUser = async () => {
        if (!deleteConfirmUser) return;

        try {
            setError(null);
            setIsDeleting(true);

            const response = await fetch(`/api/admin/users/delete?id=${deleteConfirmUser.id}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (response.ok && data.success) {
                // Cập nhật danh sách người dùng
                setUsers(prevUsers =>
                    prevUsers.filter(u => u.id !== deleteConfirmUser.id)
                );

                // Hiển thị thông báo thành công
                setSuccessMessage(`Đã xóa người dùng ${deleteConfirmUser.username} thành công`);

                // Ẩn thông báo thành công sau 5 giây
                setTimeout(() => {
                    setSuccessMessage(null);
                }, 5000);

                setDeleteConfirmUser(null);
            } else {
                setError(data.message || 'Failed to delete user');
            }
        } catch (err) {
            setError('An error occurred while deleting user');
            console.error(err);
        } finally {
            setIsDeleting(false);
        }
    };

    // Xử lý chặn/bỏ chặn người dùng
    const handleToggleBlockUser = (user: StrapiUser) => {
        // Không cho phép chặn chính mình
        if (user.id === useAdminStore.getState().user?.id) {
            setError('Không thể chặn tài khoản của chính mình');
            return;
        }

        // Clear error and success messages
        setError(null);
        setSuccessMessage(null);

        // Hiển thị modal xác nhận
        setBlockConfirmUser(user);
    };

    // Hủy xác nhận chặn/bỏ chặn
    const handleBlockCancel = () => {
        setBlockConfirmUser(null);
        setError(null); // Clear any errors when canceling
    };

    // Thực hiện chặn/bỏ chặn người dùng
    const handleConfirmToggleBlock = async () => {
        if (!blockConfirmUser) return;

        try {
            setError(null);
            setIsToggleBlocking(true);

            const response = await fetch('/api/admin/users/update', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: blockConfirmUser.id,
                    blocked: !blockConfirmUser.blocked
                }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                // Cập nhật danh sách người dùng
                setUsers(prevUsers =>
                    prevUsers.map(u => {
                        if (u.id === blockConfirmUser.id) {
                            return { ...u, blocked: !u.blocked };
                        }
                        return u;
                    })
                );

                // Hiển thị thông báo thành công
                setSuccessMessage(
                    blockConfirmUser.blocked
                        ? `Đã bỏ chặn người dùng ${blockConfirmUser.username} thành công`
                        : `Đã chặn người dùng ${blockConfirmUser.username} thành công`
                );

                // Ẩn thông báo thành công sau 5 giây
                setTimeout(() => {
                    setSuccessMessage(null);
                }, 5000);

                setBlockConfirmUser(null);
            } else {
                throw new Error(data.message || 'Failed to update user');
            }
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An error occurred while updating user');
            }
        } finally {
            setIsToggleBlocking(false);
        }
    };

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            <div className="mb-8">
                <AdminPageHeader
                    title="Quản lý người dùng"
                    actionButtons={[
                        {
                            label: 'Thêm người dùng',
                            icon: <PlusIcon className="h-4 w-4" />,
                            href: '/admin/users/create',
                            variant: 'primary'
                        }
                    ]}
                />
            </div>

            {/* Hiển thị thông báo lỗi nếu có */}
            {error && (
                <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
                    <div className="flex">
                        <div className="ml-3">
                            <p className="text-sm text-red-700">{error}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Hiển thị thông báo thành công nếu có */}
            {successMessage && (
                <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-6">
                    <div className="flex">
                        <div className="ml-3">
                            <p className="text-sm text-green-700">{successMessage}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Card hiển thị thống kê vai trò */}
            <RoleStatisticsCards roles={roles} isLoading={isLoadingRoles} />

            {/* Bảng hiển thị danh sách người dùng */}
            <AdminUsersTable
                users={users}
                isLoading={isLoading}
                onEditClick={handleEditClick}
                onDeleteClick={handleDeleteConfirm}
                onToggleBlockClick={handleToggleBlockUser}
            />

            {/* Use UserEditModal component */}
            <UserEditModal
                user={selectedUser}
                roles={roles}
                isOpen={isEditModalOpen}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setError(null);
                }}
                onSave={handleSaveUser}
            />

            {/* Use UserActionConfirmModal component for delete confirmation */}
            {deleteConfirmUser && (
                <UserActionConfirmModal
                    isOpen={!!deleteConfirmUser}
                    onClose={handleDeleteCancel}
                    onConfirm={handleDeleteUser}
                    title="Xác nhận xóa"
                    message={`Bạn có chắc chắn muốn xóa người dùng ${deleteConfirmUser.username}? Hành động này không thể hoàn tác.`}
                    confirmLabel="Xóa"
                    cancelLabel="Hủy"
                    variant="danger"
                    isLoading={isDeleting}
                />
            )}

            {/* Use UserActionConfirmModal component for block/unblock confirmation */}
            {blockConfirmUser && (
                <UserActionConfirmModal
                    isOpen={!!blockConfirmUser}
                    onClose={handleBlockCancel}
                    onConfirm={handleConfirmToggleBlock}
                    title={blockConfirmUser.blocked ? "Xác nhận bỏ chặn" : "Xác nhận chặn"}
                    message={blockConfirmUser.blocked
                        ? `Bạn có chắc chắn muốn bỏ chặn người dùng ${blockConfirmUser.username}? Họ sẽ có thể đăng nhập vào hệ thống.`
                        : `Bạn có chắc chắn muốn chặn người dùng ${blockConfirmUser.username}? Họ sẽ không thể đăng nhập vào hệ thống.`
                    }
                    confirmLabel={blockConfirmUser.blocked ? "Bỏ chặn" : "Chặn"}
                    cancelLabel="Hủy"
                    variant={blockConfirmUser.blocked ? "info" : "warning"}
                    isLoading={isToggleBlocking}
                />
            )}
        </div>
    );
};

export default AdminUsersTemplate;
