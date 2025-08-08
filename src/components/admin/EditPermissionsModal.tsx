import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import type { Permission } from '../../types';

interface EditPermissionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (permissions: string[]) => void;
  availablePermissions: Permission[];
  selectedPermissions: string[];
  roleName: string;
}

export default function EditPermissionsModal({
  isOpen,
  onClose,
  onSave,
  availablePermissions,
  selectedPermissions,
  roleName,
}: EditPermissionsModalProps) {
  const [selected, setSelected] = useState<string[]>(selectedPermissions);

  const handleTogglePermission = (permissionId: string) => {
    setSelected(prev =>
      prev.includes(permissionId)
        ? prev.filter(id => id !== permissionId)
        : [...prev, permissionId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(selected);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            Edit Permissions for {roleName} Role
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <X className="h-6 w-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            {availablePermissions.map((permission) => (
              <div key={permission.id} className="flex items-center">
                <input
                  type="checkbox"
                  id={permission.id}
                  checked={selected.includes(permission.id)}
                  onChange={() => handleTogglePermission(permission.id)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor={permission.id} className="ml-3">
                  <div className="text-sm font-medium text-gray-900">
                    {permission.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {permission.description}
                  </div>
                  <div className="mt-1 flex space-x-2">
                    {permission.actions.map((action) => (
                      <span
                        key={action}
                        className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        <Check className="h-3 w-3 mr-1" />
                        {action}
                      </span>
                    ))}
                  </div>
                </label>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              Save Permissions
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}