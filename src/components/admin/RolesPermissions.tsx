import React, { useState } from 'react';
import { Shield, Check } from 'lucide-react';
import type { Permission } from '../../types';
import EditPermissionsModal from './EditPermissionsModal';

const initialPermissions: Permission[] = [
  {
    id: '1',
    name: 'Manage Patients',
    description: 'Full access to patient records',
    module: 'patients',
    actions: ['view', 'create', 'edit', 'delete'],
  },
  {
    id: '2',
    name: 'View Staff',
    description: 'View staff information',
    module: 'staff',
    actions: ['view'],
  },
  {
    id: '3',
    name: 'Manage Finance',
    description: 'Access to financial records and transactions',
    module: 'finance',
    actions: ['view', 'create', 'edit'],
  },
  {
    id: '4',
    name: 'System Settings',
    description: 'Configure system settings',
    module: 'admin',
    actions: ['view', 'edit'],
  },
];

interface RolePermissions {
  [key: string]: string[];
}

const initialRolePermissions: RolePermissions = {
  Admin: ['1', '2', '3', '4'],
  Manager: ['1', '2', '3'],
  Staff: ['2'],
};

export default function RolesPermissions() {
  const [permissions] = useState<Permission[]>(initialPermissions);
  const [rolePermissions, setRolePermissions] = useState<RolePermissions>(initialRolePermissions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const handleEditPermissions = (role: string) => {
    setSelectedRole(role);
    setIsModalOpen(true);
  };

  const handleSavePermissions = (newPermissions: string[]) => {
    if (selectedRole) {
      setRolePermissions({
        ...rolePermissions,
        [selectedRole]: newPermissions,
      });
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900">Roles & Permissions</h3>
        <p className="mt-1 text-sm text-gray-500">
          Manage user roles and their associated permissions
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Object.keys(rolePermissions).map((role) => (
          <div
            key={role}
            className="bg-white overflow-hidden shadow rounded-lg border border-gray-200"
          >
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Shield className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {role} Role
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {rolePermissions[role].length} Permissions
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <button
                  onClick={() => handleEditPermissions(role)}
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  Edit permissions
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h4 className="text-base font-medium text-gray-900 mb-4">Available Permissions</h4>
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {permissions.map((permission) => (
              <li key={permission.id}>
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <Shield className="h-5 w-5 text-gray-400" />
                      </div>
                      <div className="ml-4">
                        <h4 className="text-sm font-medium text-gray-900">
                          {permission.name}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {permission.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {permission.actions.map((action) => (
                        <span
                          key={`${permission.id}-${action}`}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                        >
                          <Check className="h-3 w-3 mr-1" />
                          {action}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {selectedRole && (
        <EditPermissionsModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedRole(null);
          }}
          onSave={handleSavePermissions}
          availablePermissions={permissions}
          selectedPermissions={rolePermissions[selectedRole]}
          roleName={selectedRole}
        />
      )}
    </div>
  );
}