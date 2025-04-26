import { StrapiRole } from "@/types/admin";

const roleMapping = {
    admin: 'Quản trị viên',
    editor: 'Biên tập viên',
    collaborator: 'Cộng tác viên',
};

// Lấy nhãn hiển thị cho vai trò
export function getRoleLabel(roleType?: string): string {
    if (!roleType) return 'N/A';
    
    // Chuyển đổi roleType sang chữ thường để so sánh
    const lowerCaseRole = roleType.toLowerCase();
    return roleMapping[lowerCaseRole as keyof typeof roleMapping] || roleType;
}

// Lấy class style cho vai trò
export function getRoleClassNames(roleType?: string): string {
    if (!roleType) return 'bg-gray-100 text-gray-800';
    
    // Chuyển đổi roleType sang chữ thường để so sánh
    const lowerCaseRole = roleType.toLowerCase();
    
    switch (lowerCaseRole) {
        case 'admin':
            return 'bg-indigo-100 text-indigo-800';
        case 'editor':
            return 'bg-green-100 text-green-800';
        case 'collaborator':
            return 'bg-amber-100 text-amber-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
}

export const convertRoleOptions = (roles: StrapiRole[]) => {
    return roles.map(role => ({
        value: role.id.toString(),
        label: getRoleLabel(role.name) || role.name,
    }));
}