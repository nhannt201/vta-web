'use client';

import React, { useState, useEffect } from 'react';
import { StrapiUser } from '@/types/admin';
import useAdminStore from '@/store/useAdminStore';
import Button from '@/components/atoms/Button';
import Link from 'next/link';
import {
    Edit as EditIcon,
    Mail as MailIcon,
    User as UserIcon,
    Trash2 as Trash2Icon,
    Ban,
    CheckCircle,
    Search as SearchIcon,
    Filter as FilterIcon,
    X as XIcon,
    ChevronUp as ChevronUpIcon,
    ChevronDown as ChevronDownIcon
} from 'lucide-react';
import { getRoleLabel, getRoleClassNames } from '@/utils/adminUltils';

interface AdminUsersTableProps {
    users: StrapiUser[];
    isLoading: boolean;
    onEditClick: (user: StrapiUser) => void;
    onDeleteClick: (user: StrapiUser) => void;
    onToggleBlockClick: (user: StrapiUser) => void;
}

type SortField = 'id' | 'username' | 'email' | 'role';
type SortDirection = 'asc' | 'desc';

const AdminUsersTable: React.FC<AdminUsersTableProps> = ({
    users,
    isLoading,
    onEditClick,
    onDeleteClick,
    onToggleBlockClick
}) => {
    const currentUser = useAdminStore(state => state.user);
    const [filteredUsers, setFilteredUsers] = useState<StrapiUser[]>(users);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState<string>('all');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    // Thêm state cho việc sắp xếp
    const [sortField, setSortField] = useState<SortField>('id');
    const [sortDirection, setSortDirection] = useState<SortDirection>('desc'); // Mặc định ID lớn nằm trên cùng

    // Cập nhật filteredUsers khi users thay đổi
    useEffect(() => {
        applyFiltersAndSort();
    }, [users, searchTerm, roleFilter, statusFilter, sortField, sortDirection]);

    // Hàm lọc và sắp xếp người dùng
    const applyFiltersAndSort = () => {
        let result = [...users];

        // Áp dụng tìm kiếm nếu có
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase();
            result = result.filter(user =>
                user.username.toLowerCase().includes(term) ||
                user.email.toLowerCase().includes(term) ||
                (user.fullName && user.fullName.toLowerCase().includes(term))
            );
        }

        // Áp dụng lọc theo vai trò
        if (roleFilter !== 'all') {
            result = result.filter(user => user.role.name === roleFilter);
        }

        // Áp dụng lọc theo trạng thái
        if (statusFilter !== 'all') {
            if (statusFilter === 'active') {
                result = result.filter(user => user.confirmed && !user.blocked);
            } else if (statusFilter === 'blocked') {
                result = result.filter(user => user.blocked);
            } else if (statusFilter === 'unconfirmed') {
                result = result.filter(user => !user.confirmed);
            }
        }

        // Áp dụng sắp xếp
        result.sort((a, b) => {
            let comparison = 0;

            switch (sortField) {
                case 'id':
                    comparison = a.id > b.id ? 1 : -1;
                    break;
                case 'username':
                    comparison = a.username.localeCompare(b.username);
                    break;
                case 'email':
                    comparison = a.email.localeCompare(b.email);
                    break;
                case 'role':
                    comparison = (a.role?.type || '').localeCompare(b.role?.type || '');
                    break;
                default:
                    comparison = 0;
            }

            return sortDirection === 'asc' ? comparison : -comparison;
        });

        setFilteredUsers(result);
    };

    // Xử lý tìm kiếm
    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    // Xử lý reset bộ lọc
    const resetFilters = () => {
        setSearchTerm('');
        setRoleFilter('all');
        setStatusFilter('all');
        setSortField('id');
        setSortDirection('desc');
    };

    // Xử lý thay đổi sắp xếp
    const handleSort = (field: SortField) => {
        if (sortField === field) {
            // Nếu đang sắp xếp theo field này, đảo ngược hướng sắp xếp
            setSortDirection(prevDirection => prevDirection === 'asc' ? 'desc' : 'asc');
        } else {
            // Nếu chuyển sang sắp xếp field khác, thiết lập mặc định theo asc
            setSortField(field);
            setSortDirection('asc');
        }
    };

    // Hiển thị icon sắp xếp
    const renderSortIcon = (field: SortField) => {
        if (sortField !== field) return null;

        return sortDirection === 'asc'
            ? <ChevronUpIcon className="h-3.5 w-3.5 ml-1" />
            : <ChevronDownIcon className="h-3.5 w-3.5 ml-1" />;
    };

    return (
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            {/* Filter and search section */}
            <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex flex-1 items-center">
                        <div className="relative flex-1 max-w-md">
                            <input
                                type="text"
                                placeholder="Tìm kiếm theo tên, email..."
                                value={searchTerm}
                                onChange={handleSearch}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <XIcon className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-wrap md:flex-nowrap items-center gap-3">
                        <div className="flex items-center gap-2">
                            <label htmlFor="roleFilter" className="text-sm font-medium text-gray-600">Vai trò:</label>
                            <select
                                id="roleFilter"
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                                className="py-1.5 px-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="all">Tất cả</option>
                                <option value="admin">Quản trị viên</option>
                                <option value="editor">Biên tập viên</option>
                                <option value="collaborator">Cộng tác viên</option>
                            </select>
                        </div>

                        <div className="flex items-center gap-2">
                            <label htmlFor="statusFilter" className="text-sm font-medium text-gray-600">Trạng thái:</label>
                            <select
                                id="statusFilter"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="py-1.5 px-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="all">Tất cả</option>
                                <option value="active">Hoạt động</option>
                                <option value="blocked">Đã chặn</option>
                                <option value="unconfirmed">Chưa xác thực</option>
                            </select>
                        </div>

                        <Button
                            variant="outline"
                            onClick={resetFilters}
                            className="flex items-center text-xs px-3 py-1.5"
                        >
                            <XIcon className="h-3.5 w-3.5 mr-1" />
                            Xóa bộ lọc
                        </Button>
                    </div>
                </div>

                {/* Filter summary */}
                {(searchTerm || roleFilter !== 'all' || statusFilter !== 'all' || sortField !== 'id' || sortDirection !== 'desc') && (
                    <div className="mt-3 flex items-center">
                        <FilterIcon className="h-4 w-4 text-indigo-500 mr-2" />
                        <span className="text-xs text-gray-600">
                            Đang lọc: {filteredUsers.length} kết quả
                            {searchTerm && <span className="ml-1">• Tìm kiếm: &quot;{searchTerm}&quot;</span>}
                            {roleFilter !== 'all' && (
                                <span className="ml-1">• Vai trò: {getRoleLabel(roleFilter) || roleFilter}</span>
                            )}
                            {statusFilter !== 'all' && (
                                <span className="ml-1">• Trạng thái: {
                                    statusFilter === 'active' ? 'Hoạt động' :
                                        statusFilter === 'blocked' ? 'Đã chặn' : 'Chưa xác thực'
                                }</span>
                            )}
                            {(sortField !== 'id' || sortDirection !== 'desc') && (
                                <span className="ml-1">• Sắp xếp: {
                                    sortField === 'id' ? 'ID' :
                                        sortField === 'username' ? 'Tên người dùng' :
                                            sortField === 'email' ? 'Email' : 'Vai trò'
                                } {sortDirection === 'asc' ? '↑' : '↓'}</span>
                            )}
                        </span>
                    </div>
                )}
            </div>

            {/* Table section */}
            <div className="overflow-x-auto">
                <table className="w-full table-auto">
                    <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-500 border-b border-gray-200">
                        <tr>
                            <th className="px-4 py-3 whitespace-nowrap">
                                <button
                                    onClick={() => handleSort('id')}
                                    className="flex items-center font-semibold text-left focus:outline-none hover:text-indigo-500"
                                >
                                    ID
                                    {renderSortIcon('id')}
                                </button>
                            </th>
                            <th className="px-4 py-3 whitespace-nowrap">
                                <button
                                    onClick={() => handleSort('username')}
                                    className="flex items-center font-semibold text-left focus:outline-none hover:text-indigo-500"
                                >
                                    Tên người dùng
                                    {renderSortIcon('username')}
                                </button>
                            </th>
                            <th className="px-4 py-3 whitespace-nowrap">
                                <button
                                    onClick={() => handleSort('email')}
                                    className="flex items-center font-semibold text-left focus:outline-none hover:text-indigo-500"
                                >
                                    Email
                                    {renderSortIcon('email')}
                                </button>
                            </th>
                            <th className="px-4 py-3 whitespace-nowrap">
                                <button
                                    onClick={() => handleSort('role')}
                                    className="flex items-center font-semibold text-left focus:outline-none hover:text-indigo-500"
                                >
                                    Vai trò
                                    {renderSortIcon('role')}
                                </button>
                            </th>
                            <th className="px-4 py-3 whitespace-nowrap">
                                <div className="font-semibold text-left">Trạng thái</div>
                            </th>
                            <th className="px-4 py-3 whitespace-nowrap">
                                <div className="font-semibold text-center">Thao tác</div>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="text-sm divide-y divide-gray-200">
                        {isLoading ? (
                            <tr>
                                <td colSpan={6} className="px-4 py-8 text-center">
                                    <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-indigo-500 border-r-transparent"></div>
                                    <p className="mt-2 text-gray-500">Đang tải dữ liệu...</p>
                                </td>
                            </tr>
                        ) : filteredUsers.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                                    {searchTerm || roleFilter !== 'all' || statusFilter !== 'all'
                                        ? 'Không tìm thấy người dùng phù hợp với bộ lọc'
                                        : 'Không có dữ liệu người dùng'}
                                </td>
                            </tr>
                        ) : (
                            filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <div className="text-left">{user.id}</div>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 flex-shrink-0 mr-2 rounded-full bg-gray-200 flex items-center justify-center">
                                                <UserIcon className="h-4 w-4 text-gray-500" />
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-800">{user.fullName || user.username}</div>
                                                {user.fullName && <div className="text-xs text-gray-500">@{user.username}</div>}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <MailIcon className="h-4 w-4 mr-1 text-gray-500" />
                                            <div className="text-left text-gray-600">{user.email}</div>
                                        </div>
                                    </td>                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <div className="text-left">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleClassNames(user.role?.name)}`}>
                                                {getRoleLabel(user.role?.name) || 'N/A'}
                                            </span>

                                        </div>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <div className="text-left">
                                            {user.blocked ? (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                    Đã chặn
                                                </span>
                                            ) : !user.confirmed ? (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                                    Chưa xác thực
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    Hoạt động
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <div className="flex items-center justify-center space-x-3">
                                            {/* Hiển thị nút Edit với style khác khi đó là tài khoản của mình */}
                                            {user.id === currentUser?.id ? (
                                                <Link href="/admin/profile">
                                                    <Button
                                                        variant="outline"
                                                        className="p-1 text-blue-600 hover:text-blue-900 flex items-center"
                                                    >
                                                        <UserIcon className="h-4 w-4 mr-1" />
                                                        <span className="text-xs">Hồ sơ</span>
                                                    </Button>
                                                </Link>
                                            ) : (
                                                <Button
                                                    variant="text"
                                                    onClick={() => onEditClick(user)}
                                                    className="p-1 text-indigo-600 hover:text-indigo-900"
                                                >
                                                    <EditIcon className="h-4 w-4" />
                                                </Button>
                                            )}

                                            {/* Chỉ hiển thị nút Block/Unblock khi người dùng không phải là chính mình */}
                                            {user.id !== currentUser?.id && (
                                                <Button
                                                    variant="text"
                                                    onClick={() => onToggleBlockClick(user)}
                                                    className={`p-1 ${user.blocked ? 'text-green-600 hover:text-green-900' : 'text-orange-600 hover:text-orange-900'}`}
                                                    aria-label={user.blocked ? 'Bỏ chặn người dùng' : 'Chặn người dùng'}
                                                >
                                                    {user.blocked ? (
                                                        <span className="flex items-center">
                                                            <CheckCircle className="h-4 w-4" />
                                                        </span>
                                                    ) : (
                                                        <span className="flex items-center">
                                                            <Ban className="h-4 w-4" />
                                                        </span>
                                                    )}
                                                </Button>
                                            )}

                                            {/* Chỉ hiển thị nút Delete khi người dùng không phải là chính mình */}
                                            {user.id !== currentUser?.id && (
                                                <Button
                                                    variant="text"
                                                    onClick={() => onDeleteClick(user)}
                                                    className="p-1 text-red-600 hover:text-red-900"
                                                >
                                                    <Trash2Icon className="h-4 w-4" />
                                                </Button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminUsersTable;
