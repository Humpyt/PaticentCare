import React, { createContext, useState, useContext } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Activity, Users, FileText, Wallet, Settings, Calendar, LogOut, PieChart, Heart, CalendarDays, Package, Building } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import HumanResources from './pages/HumanResources';
import PatientRecords from './pages/CustomerRecords';
import MedicalRecords from './pages/MedicalRecords';
import Appointments from './pages/Appointments';
import Inventory from './pages/Inventory';
import PurchaseOrders from './pages/PurchaseOrders';
import Suppliers from './pages/Suppliers';
import FinancialRecords from './pages/FinancialRecords';
import Accounts from './pages/Accounts';
import Admin from './pages/Admin';
import CaregiverScheduling from './pages/CaregiverScheduling';
import Reports from './pages/Reports';
import Login from './pages/Login';
import { SystemSettingsProvider } from './contexts/SystemSettingsContext';

export const CurrencyContext = createContext<string>('USD');

const navigation = [
  { name: 'Dashboard', href: '/', icon: Activity },
  { name: 'Human Resources', href: '/human-resources', icon: Users },
  { name: 'Patient Records', href: '/customer-records', icon: Users },
  { name: 'Medical Records', href: '/medical-records', icon: Heart },
  { name: 'Appointments', href: '/appointments', icon: CalendarDays },
  { name: 'Inventory', href: '/inventory', icon: Package },
  { name: 'Purchase Orders', href: '/purchase-orders', icon: FileText },
  { name: 'Suppliers', href: '/suppliers', icon: Building },
  { name: 'Financial Records', href: '/financial-records', icon: FileText },
  { name: 'Accounts', href: '/accounts', icon: Wallet },
  { name: 'Caregiver Scheduling', href: '/caregiver-scheduling', icon: Calendar },
  { name: 'Reports', href: '/reports', icon: PieChart },
  { name: 'Admin', href: '/admin', icon: Settings },
];

const footerNavigation = [
  { name: 'Logout', href: '/login', icon: LogOut },
];

function App() {
  const [currency, setCurrency] = useState('USD');

  return (
    <SystemSettingsProvider>
      <CurrencyContext.Provider value={currency}>
        <BrowserRouter>
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
            <div className="flex h-screen">
              <Sidebar navigation={navigation} footerNavigation={footerNavigation} />
              <main className="flex-1 overflow-auto p-8 scrollbar-thin">
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/human-resources" element={<HumanResources />} />
                  <Route path="/customer-records" element={<PatientRecords />} />
                  <Route path="/medical-records" element={<MedicalRecords />} />
                  <Route path="/appointments" element={<Appointments />} />
                  <Route path="/inventory" element={<Inventory />} />
                  <Route path="/purchase-orders" element={<PurchaseOrders />} />
                  <Route path="/suppliers" element={<Suppliers />} />
                  <Route path="/financial-records" element={<FinancialRecords />} />
                  <Route path="/accounts" element={<Accounts />} />
                  <Route path="/caregiver-scheduling" element={<CaregiverScheduling />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/admin" element={<Admin />} />
                </Routes>
              </main>
            </div>
          </div>
        </BrowserRouter>
      </CurrencyContext.Provider>
    </SystemSettingsProvider>
  );
}

export default App;