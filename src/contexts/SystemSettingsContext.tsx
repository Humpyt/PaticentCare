import React, { createContext, useContext, useState, useEffect } from 'react';

interface SystemSettings {
  currency: string;
  appName: string;
  appLogo: string;
}

interface SystemSettingsContextType {
  settings: SystemSettings;
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
}

const defaultSettings: SystemSettings = {
  currency: 'USD',
  appName: localStorage.getItem('appName') || 'Healthcare Management System',
  appLogo: localStorage.getItem('logoUrl') || '/logo.svg',
};

const SystemSettingsContext = createContext<SystemSettingsContextType>({
  settings: defaultSettings,
  updateSettings: () => {},
});

export const useSystemSettings = () => useContext(SystemSettingsContext);

export const SystemSettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SystemSettings>(defaultSettings);

  useEffect(() => {
    // Listen for storage changes
    const handleStorageChange = () => {
      setSettings({
        ...settings,
        appName: localStorage.getItem('appName') || settings.appName,
        appLogo: localStorage.getItem('logoUrl') || settings.appLogo,
      });
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [settings]);

  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);

    // Update localStorage
    if (newSettings.appName) {
      localStorage.setItem('appName', newSettings.appName);
    }
    if (newSettings.appLogo) {
      localStorage.setItem('logoUrl', newSettings.appLogo);
    }

    // Dispatch storage event to notify other components
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <SystemSettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SystemSettingsContext.Provider>
  );
};

export default SystemSettingsContext;