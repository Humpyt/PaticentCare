import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSystemSettings } from '../contexts/SystemSettingsContext';

interface SidebarProps {
  navigation: {
    name: string;
    href: string;
    icon: React.ComponentType<any>;
  }[];
  footerNavigation: {
    name: string;
    href: string;
    icon: React.ComponentType<any>;
  }[];
}

export default function Sidebar({ navigation, footerNavigation }: SidebarProps) {
  const location = useLocation();
  const { settings } = useSystemSettings();

  return (
    <div className="flex flex-col w-72 glass border-r border-white/20 h-full backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-center h-20 px-6 border-b border-white/10">
        <div className="flex items-center">
          <img 
            src="/file.svg" 
            alt="Cavemo Logo" 
            className="h-12 w-auto"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto scrollbar-thin">
        <div className="mb-6">
          <p className="text-xs font-semibold text-secondary-400 uppercase tracking-wider mb-3 px-3">
            Main Menu
          </p>
          {navigation.map((item, index) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`nav-item animate-slide-up ${
                  isActive ? 'nav-item-active' : 'nav-item-inactive'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-primary-500 text-white shadow-colored' 
                      : 'bg-secondary-100 text-secondary-500 group-hover:bg-secondary-200'
                  }`}>
                    <item.icon className="h-4 w-4" />
                  </div>
                  <span className="font-medium">{item.name}</span>
                </div>
                {isActive && (
                  <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse-soft" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        <div className="mb-4 p-4 bg-gradient-to-r from-warning-50 to-warning-100 rounded-xl border border-warning-200">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-warning-500 rounded-full animate-pulse" />
            <p className="text-xs font-medium text-warning-800">System Status</p>
          </div>
          <p className="text-xs text-warning-700 mt-1">All systems operational</p>
        </div>
        
        {footerNavigation.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className="nav-item nav-item-inactive text-danger-600 hover:bg-danger-50 hover:text-danger-700"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-danger-100 text-danger-500 transition-all duration-200 group-hover:bg-danger-200">
                <item.icon className="h-4 w-4" />
              </div>
              <span className="font-medium">{item.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}