import React, { useState } from 'react';
import { Plus, Search, Filter, Package, AlertTriangle, TrendingDown, TrendingUp, Eye, Edit, Trash2, Download, Upload, BarChart3, Calendar, MapPin, DollarSign } from 'lucide-react';
import type { InventoryItem, Supplier, StockMovement, StockAlert } from '../types';
import { format, parseISO, isAfter, isBefore, addDays } from 'date-fns';
import AddInventoryItemModal from '../components/AddInventoryItemModal';

const mockSuppliers: Supplier[] = [
  {
    id: '1',
    name: 'Kampala Medical Supplies Ltd',
    contactPerson: 'Nakato Sarah',
    email: 'sarah@kms.co.ug',
    phone: '+256-700-123456',
    address: 'Plot 15, Industrial Area',
    city: 'Kampala',
    country: 'Uganda',
    paymentTerms: 'Net 30',
    deliveryTime: 3,
    rating: 4.5,
    status: 'active',
    createdAt: '2024-01-15T10:00:00',
    updatedAt: '2024-03-15T10:00:00'
  },
  {
    id: '2',
    name: 'East Africa Pharmaceuticals',
    contactPerson: 'Mukasa John',
    email: 'john@eapharma.com',
    phone: '+256-700-234567',
    address: 'Jinja Road, Block 8',
    city: 'Kampala',
    country: 'Uganda',
    paymentTerms: 'Net 15',
    deliveryTime: 5,
    rating: 4.2,
    status: 'active',
    createdAt: '2024-02-01T10:00:00',
    updatedAt: '2024-03-10T10:00:00'
  }
];

const mockInventoryItems: InventoryItem[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg Tablets',
    description: 'Pain relief and fever reducer',
    category: 'medication',
    sku: 'MED-PAR-500',
    barcode: '1234567890123',
    currentStock: 150,
    minimumStock: 50,
    maximumStock: 500,
    unit: 'tablets',
    unitCost: 0.05,
    totalValue: 7.50,
    supplierId: '2',
    location: 'Pharmacy - Shelf A1',
    expiryDate: '2025-12-31',
    batchNumber: 'PAR2024001',
    status: 'active',
    lastRestocked: '2024-03-01T10:00:00',
    createdAt: '2024-01-15T10:00:00',
    updatedAt: '2024-03-15T10:00:00'
  },
  {
    id: '2',
    name: 'Disposable Syringes 5ml',
    description: 'Sterile disposable syringes',
    category: 'medical_supplies',
    sku: 'SUP-SYR-5ML',
    currentStock: 25,
    minimumStock: 100,
    maximumStock: 1000,
    unit: 'pieces',
    unitCost: 0.25,
    totalValue: 6.25,
    supplierId: '1',
    location: 'Supply Room - Cabinet B2',
    batchNumber: 'SYR2024002',
    status: 'active',
    lastRestocked: '2024-02-15T10:00:00',
    createdAt: '2024-01-20T10:00:00',
    updatedAt: '2024-03-10T10:00:00'
  },
  {
    id: '3',
    name: 'Blood Pressure Monitor',
    description: 'Digital automatic blood pressure monitor',
    category: 'equipment',
    sku: 'EQP-BPM-001',
    currentStock: 8,
    minimumStock: 5,
    maximumStock: 20,
    unit: 'units',
    unitCost: 45.00,
    totalValue: 360.00,
    supplierId: '1',
    location: 'Equipment Room - Rack C1',
    status: 'active',
    lastRestocked: '2024-01-10T10:00:00',
    createdAt: '2024-01-10T10:00:00',
    updatedAt: '2024-02-20T10:00:00'
  },
  {
    id: '4',
    name: 'Surgical Gloves (Latex)',
    description: 'Sterile latex surgical gloves - Size M',
    category: 'consumables',
    sku: 'CON-GLV-LAT-M',
    currentStock: 5,
    minimumStock: 50,
    maximumStock: 500,
    unit: 'pairs',
    unitCost: 0.15,
    totalValue: 0.75,
    supplierId: '1',
    location: 'Surgery - Storage Room',
    expiryDate: '2026-06-30',
    batchNumber: 'GLV2024003',
    status: 'active',
    lastRestocked: '2024-02-01T10:00:00',
    createdAt: '2024-01-25T10:00:00',
    updatedAt: '2024-03-05T10:00:00'
  },
  {
    id: '5',
    name: 'Amoxicillin 250mg Capsules',
    description: 'Antibiotic medication',
    category: 'medication',
    sku: 'MED-AMX-250',
    currentStock: 0,
    minimumStock: 30,
    maximumStock: 200,
    unit: 'capsules',
    unitCost: 0.12,
    totalValue: 0.00,
    supplierId: '2',
    location: 'Pharmacy - Shelf A2',
    expiryDate: '2025-08-15',
    batchNumber: 'AMX2024004',
    status: 'active',
    lastRestocked: '2024-01-20T10:00:00',
    createdAt: '2024-01-15T10:00:00',
    updatedAt: '2024-03-12T10:00:00'
  }
];

const mockStockAlerts: StockAlert[] = [
  {
    id: '1',
    itemId: '2',
    type: 'low_stock',
    severity: 'high',
    message: 'Disposable Syringes 5ml is below minimum stock level (25/100)',
    isRead: false,
    createdAt: '2024-03-20T10:00:00'
  },
  {
    id: '2',
    itemId: '4',
    type: 'low_stock',
    severity: 'critical',
    message: 'Surgical Gloves (Latex) is critically low (5/50)',
    isRead: false,
    createdAt: '2024-03-20T11:00:00'
  },
  {
    id: '3',
    itemId: '5',
    type: 'out_of_stock',
    severity: 'critical',
    message: 'Amoxicillin 250mg Capsules is out of stock',
    isRead: false,
    createdAt: '2024-03-20T12:00:00'
  }
];

export default function Inventory() {
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(mockInventoryItems);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterStockLevel, setFilterStockLevel] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [view, setView] = useState<'grid' | 'list'>('list');
  const [alerts] = useState<StockAlert[]>(mockStockAlerts);

  const handleAddItem = (newItem: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    const item: InventoryItem = {
      ...newItem,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setItems(prev => [...prev, item]);
  };

  const getSupplierName = (supplierId: string) => {
    const supplier = mockSuppliers.find(s => s.id === supplierId);
    return supplier ? supplier.name : 'Unknown Supplier';
  };

  const getStockStatus = (item: InventoryItem) => {
    if (item.currentStock === 0) return { status: 'out-of-stock', color: 'text-red-600', bg: 'bg-red-100' };
    if (item.currentStock <= item.minimumStock) return { status: 'low-stock', color: 'text-orange-600', bg: 'bg-orange-100' };
    if (item.currentStock >= item.maximumStock) return { status: 'overstock', color: 'text-purple-600', bg: 'bg-purple-100' };
    return { status: 'in-stock', color: 'text-green-600', bg: 'bg-green-100' };
  };

  const getExpiryStatus = (expiryDate?: string) => {
    if (!expiryDate) return null;
    const expiry = parseISO(expiryDate);
    const now = new Date();
    const thirtyDaysFromNow = addDays(now, 30);
    
    if (isBefore(expiry, now)) return { status: 'expired', color: 'text-red-600', bg: 'bg-red-100' };
    if (isBefore(expiry, thirtyDaysFromNow)) return { status: 'expiring-soon', color: 'text-orange-600', bg: 'bg-orange-100' };
    return { status: 'valid', color: 'text-green-600', bg: 'bg-green-100' };
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'medication': return '💊';
      case 'medical_supplies': return '🏥';
      case 'equipment': return '🔧';
      case 'consumables': return '🧤';
      default: return '📦';
    }
  };

  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    
    let matchesStockLevel = true;
    if (filterStockLevel === 'low') {
      matchesStockLevel = item.currentStock <= item.minimumStock;
    } else if (filterStockLevel === 'out') {
      matchesStockLevel = item.currentStock === 0;
    } else if (filterStockLevel === 'overstock') {
      matchesStockLevel = item.currentStock >= item.maximumStock;
    }
    
    return matchesSearch && matchesCategory && matchesStatus && matchesStockLevel;
  });

  const totalValue = inventoryItems.reduce((sum, item) => sum + item.totalValue, 0);
  const lowStockItems = inventoryItems.filter(item => item.currentStock <= item.minimumStock).length;
  const outOfStockItems = inventoryItems.filter(item => item.currentStock === 0).length;
  const unreadAlerts = alerts.filter(alert => !alert.isRead).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-gray-600">Manage medical supplies, equipment, and pharmaceuticals</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center space-x-2">
            <Download className="h-5 w-5" />
            <span>Export</span>
          </button>
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center space-x-2">
            <Upload className="h-5 w-5" />
            <span>Import</span>
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Add Item</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Items</p>
              <p className="text-2xl font-bold text-gray-900">{inventoryItems.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-gray-900">${totalValue.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Low Stock</p>
              <p className="text-2xl font-bold text-orange-600">{lowStockItems}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <TrendingDown className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Alerts</p>
              <p className="text-2xl font-bold text-red-600">{unreadAlerts}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      {unreadAlerts > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-3">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <h3 className="text-lg font-semibold text-red-800">Stock Alerts ({unreadAlerts})</h3>
          </div>
          <div className="space-y-2">
            {alerts.filter(alert => !alert.isRead).slice(0, 3).map(alert => (
              <div key={alert.id} className="flex items-center justify-between bg-white p-3 rounded-lg border border-red-200">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    alert.severity === 'critical' ? 'bg-red-600' :
                    alert.severity === 'high' ? 'bg-orange-500' :
                    alert.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <span className="text-gray-800">{alert.message}</span>
                </div>
                <span className="text-sm text-gray-500">{format(parseISO(alert.createdAt), 'MMM d, HH:mm')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Categories</option>
              <option value="medication">Medication</option>
              <option value="medical_supplies">Medical Supplies</option>
              <option value="equipment">Equipment</option>
              <option value="consumables">Consumables</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="discontinued">Discontinued</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Stock Level</label>
            <select
              value={filterStockLevel}
              onChange={(e) => setFilterStockLevel(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Levels</option>
              <option value="low">Low Stock</option>
              <option value="out">Out of Stock</option>
              <option value="overstock">Overstock</option>
            </select>
          </div>
          
          <div className="flex items-end space-x-2">
            <div className="flex bg-gray-100 rounded-lg p-1 flex-1">
              <button
                onClick={() => setView('list')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors flex-1 ${
                  view === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                List
              </button>
              <button
                onClick={() => setView('grid')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors flex-1 ${
                  view === 'grid' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Grid
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Items */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6">
          {view === 'list' ? (
            /* List View */
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expiry</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredItems.map(item => {
                    const stockStatus = getStockStatus(item);
                    const expiryStatus = getExpiryStatus(item.expiryDate);
                    
                    return (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="text-2xl mr-3">{getCategoryIcon(item.category)}</div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{item.name}</div>
                              <div className="text-sm text-gray-500">{item.description}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.sku}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                            {item.category.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${stockStatus.bg} ${stockStatus.color}`}>
                              {item.currentStock} {item.unit}
                            </span>
                            <span className="text-xs text-gray-500">/ {item.minimumStock} min</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ${item.totalValue.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {item.location}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {item.expiryDate ? (
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              expiryStatus ? `${expiryStatus.bg} ${expiryStatus.color}` : 'bg-gray-100 text-gray-800'
                            }`}>
                              {format(parseISO(item.expiryDate), 'MMM d, yyyy')}
                            </span>
                          ) : (
                            <span className="text-xs text-gray-400">N/A</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => setSelectedItem(item)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button className="text-gray-600 hover:text-gray-900">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-900">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            /* Grid View */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map(item => {
                const stockStatus = getStockStatus(item);
                const expiryStatus = getExpiryStatus(item.expiryDate);
                
                return (
                  <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="text-3xl">{getCategoryIcon(item.category)}</div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${stockStatus.bg} ${stockStatus.color}`}>
                        {stockStatus.status.replace('-', ' ')}
                      </span>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Stock:</span>
                        <span className="font-medium">{item.currentStock} {item.unit}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Value:</span>
                        <span className="font-medium">${item.totalValue.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">SKU:</span>
                        <span className="font-medium">{item.sku}</span>
                      </div>
                      {item.expiryDate && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Expires:</span>
                          <span className={`font-medium ${
                            expiryStatus ? expiryStatus.color : 'text-gray-900'
                          }`}>
                            {format(parseISO(item.expiryDate), 'MMM d, yyyy')}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedItem(item)}
                        className="flex-1 bg-blue-100 text-blue-700 px-3 py-2 rounded-md hover:bg-blue-200 text-sm font-medium"
                      >
                        View Details
                      </button>
                      <button className="bg-gray-100 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-200">
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p className="text-gray-500">No inventory items found</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Item Modal */}
      <AddInventoryItemModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddItem}
        suppliers={mockSuppliers}
      />
    </div>
  );
}