'use client';
import React from 'react';
import { StrapiRole } from '@/types/admin';
import { Users } from 'lucide-react';
import { getRoleLabel } from '@/utils/adminUltils';

interface RoleStatisticsCardsProps {
  roles: StrapiRole[];
  isLoading: boolean;
}

const RoleStatisticsCards: React.FC<RoleStatisticsCardsProps> = ({
  roles,
  isLoading,
}) => {
  if (isLoading || roles.length === 0) {
    return null;
  }

  return (
    <div className="mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {roles.map(role => (
        <div
          key={role.id}
          className="bg-white p-5 rounded-lg shadow-md border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div
                className={`p-2 rounded-full ${
                  role.type === 'admin'
                    ? 'bg-indigo-100'
                    : role.type === 'editor'
                      ? 'bg-green-100'
                      : role.type === 'collaborator'
                        ? 'bg-amber-100'
                        : role.type === 'authenticated'
                          ? 'bg-blue-100'
                          : 'bg-gray-100'
                }`}
              >
                <Users
                  size={18}
                  className={`${
                    role.type === 'admin'
                      ? 'text-indigo-600'
                      : role.type === 'editor'
                        ? 'text-green-600'
                        : role.type === 'collaborator'
                          ? 'text-amber-600'
                          : role.type === 'authenticated'
                            ? 'text-blue-600'
                            : 'text-gray-600'
                  }`}
                />
              </div>
              <div>
                <h3 className="font-medium text-gray-800">
                  {getRoleLabel(role.name)}
                </h3>
                <p className="text-xs text-gray-500">{role.name}</p>
              </div>
            </div>
            <div className="text-xl font-semibold">{role.nb_users || 0}</div>
          </div>
          <p className="mt-2 text-sm text-gray-600 truncate">
            {role.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default RoleStatisticsCards;
