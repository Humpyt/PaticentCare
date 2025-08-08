import React, { useState } from 'react';
import { Users, Shield, Bell, Settings as SettingsIcon } from 'lucide-react';
import type { User, Permission, SystemSetting } from '../types';
import UserManagement from '../components/admin/UserManagement';
import RolesPermissions from '../components/admin/RolesPermissions';
import SystemSettings from '../components/admin/SystemSettings';
import AuditLogs from '../components/admin/AuditLogs';

const tabs = [
  { name: 'User Management', icon: Users },
  { name: 'Roles & Permissions', icon: Shield },
  { name: 'System Settings', icon: SettingsIcon },
  { name: 'Audit Logs', icon: Bell },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState('User Management');

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Admin Dashboard</h1>
        <p className="mt-2 text-sm text-gray-700">
          Manage system settings, users, and permissions
        </p>
      </div>

      <div className="mb-6">
        <div className="sm:hidden">
          <select
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value)}
            className="block w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
          >
            {tabs.map((tab) => (
              <option key={tab.name}>{tab.name}</option>
            ))}
          </select>
        </div>
        <div className="hidden sm:block">
          <nav className="flex space-x-4" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`${
                    activeTab === tab.name
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-500 hover:text-gray-700'
                  } px-3 py-2 font-medium text-sm rounded-md flex items-center space-x-2`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg">
        {activeTab === 'User Management' && <UserManagement />}
        {activeTab === 'Roles & Permissions' && <RolesPermissions />}
        {activeTab === 'System Settings' && <SystemSettings />}
        {activeTab === 'Audit Logs' && <AuditLogs />}
      </div>
    </div>
  );
}