import React, { useState } from 'react';
import { Save, Upload, X } from 'lucide-react';
import type { SystemSetting } from '../../types';
import { useSystemSettings } from '../../contexts/SystemSettingsContext';

const initialSettings: SystemSetting[] = [
  {
    id: '1',
    name: 'System Name',
    value: localStorage.getItem('appName') || 'Healthcare Management System',
    category: 'general',
    description: 'Name of the healthcare system',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Session Timeout',
    value: '30',
    category: 'security',
    description: 'Session timeout in minutes',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Email Notifications',
    value: 'true',
    category: 'notifications',
    description: 'Enable email notifications for important events',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Default Currency',
    value: 'USD',
    category: 'billing',
    description: 'Default currency for financial transactions',
    lastUpdated: new Date().toISOString(),
  },
];

export default function SystemSettings() {
  const { updateSettings } = useSystemSettings();
  const [settings, setSettings] = useState<SystemSetting[]>(initialSettings);
  const [hasChanges, setHasChanges] = useState(false);
  const [logoPreview, setLogoPreview] = useState<string | null>(localStorage.getItem('logoUrl'));

  const handleSettingChange = (id: string, value: string) => {
    setSettings(settings.map(setting =>
      setting.id === id ? { ...setting, value, lastUpdated: new Date().toISOString() } : setting
    ));
    setHasChanges(true);
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setLogoPreview(base64String);
        setHasChanges(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setLogoPreview(null);
    setHasChanges(true);
  };

  const handleSaveChanges = () => {
    // Get system name
    const systemName = settings.find(s => s.name === 'System Name')?.value;

    // Update context with new settings
    updateSettings({
      appName: systemName,
      appLogo: logoPreview || '/logo.svg',
    });

    setHasChanges(false);
  };

  const getInputType = (setting: SystemSetting) => {
    switch (setting.name) {
      case 'Session Timeout':
        return 'number';
      case 'Email Notifications':
        return 'checkbox';
      default:
        return 'text';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900">System Settings</h3>
        <p className="mt-1 text-sm text-gray-500">
          Configure system-wide settings and preferences
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white shadow sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium leading-6 text-gray-900">System Logo</h3>
            <div className="mt-2 max-w-xl text-sm text-gray-500">
              <p>Upload your organization's logo. Recommended size: 64x64px</p>
            </div>
            <div className="mt-5 space-y-4">
              {logoPreview ? (
                <div className="flex items-center space-x-4">
                  <img src={logoPreview} alt="Logo preview" className="w-16 h-16 object-contain border rounded p-2" />
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="text-red-600 hover:text-red-700"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600">
                      <label htmlFor="logo-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                        <span>Upload a file</span>
                        <input
                          id="logo-upload"
                          name="logo-upload"
                          type="file"
                          className="sr-only"
                          accept="image/*"
                          onChange={handleLogoChange}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {settings.map((setting) => (
          <div key={setting.id} className="bg-white shadow sm:rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label
                    htmlFor={setting.id}
                    className="block text-sm font-medium text-gray-700"
                  >
                    {setting.name}
                  </label>
                  <p className="mt-1 text-sm text-gray-500">{setting.description}</p>
                  <div className="mt-2">
                    {getInputType(setting) === 'checkbox' ? (
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id={setting.id}
                          checked={setting.value === 'true'}
                          onChange={(e) => handleSettingChange(setting.id, e.target.checked.toString())}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor={setting.id} className="ml-2 text-sm text-gray-900">
                          Enable
                        </label>
                      </div>
                    ) : (
                      <input
                        type={getInputType(setting)}
                        id={setting.id}
                        value={setting.value}
                        onChange={(e) => handleSettingChange(setting.id, e.target.value)}
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                        min={getInputType(setting) === 'number' ? '1' : undefined}
                      />
                    )}
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    Last updated: {new Date(setting.lastUpdated).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSaveChanges}
            disabled={!hasChanges}
            className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
              hasChanges
                ? 'bg-blue-600 hover:bg-blue-700'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}