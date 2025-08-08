import React, { useState } from 'react';
import { Plus, Search, Filter, FileText, Truck, CheckCircle, XCircle, Clock, Eye, Edit, Download, Calendar, DollarSign, Package, User } from 'lucide-react';
import type { PurchaseOrder, PurchaseOrderItem, Supplier, InventoryItem } from '../types';
import { format, parseISO } from 'date-fns';
import AddPurchaseOrderModal from '../components/AddPurchaseOrderModal';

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
    currentStock: 150,
    minimumStock: 50,
    maximumStock: 500,
    unit: 'tablets',
    unitCost: 0.05,
    totalValue: 7.50,
    supplierId: '2',
    location: 'Pharmacy - Shelf A1',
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
    status: 'active',
    lastRestocked: '2024-02-15T10:00:00',
    createdAt: '2024-01-20T10:00:00',
    updatedAt: '2024-03-10T10:00:00'
  }
];

const mockPurchaseOrders: PurchaseOrder[] = [
  {
    id: '1',
    orderNumber: 'PO-2024-001',
    supplierId: '1',
    status: 'pending',
    orderDate: '2024-03-15',
    expectedDelivery: '2024-03-18',
    items: [
      {
        id: '1',
        itemId: '2',
        quantity: 500,
        unitCost: 0.25,
        totalCost: 125.00,
        receivedQuantity: 0,
        status: 'pending'
      }
    ],
    subtotal: 125.00,
    tax: 18.75,
    shipping: 10.00,
    total: 153.75,
    notes: 'Urgent order for surgical supplies',
    createdBy: 'Dr. Nakato John',
    createdAt: '2024-03-15T10:00:00',
    updatedAt: '2024-03-15T10:00:00'
  },
  {
    id: '2',
    orderNumber: 'PO-2024-002',
    supplierId: '2',
    status: 'approved',
    orderDate: '2024-03-18',
    expectedDelivery: '2024-03-23',
    items: [
      {
        id: '2',
        itemId: '1',
        quantity: 1000,
        unitCost: 0.05,
        totalCost: 50.00,
        receivedQuantity: 0,
        status: 'pending'
      }
    ],
    subtotal: 50.00,
    tax: 7.50,
    shipping: 5.00,
    total: 62.50,
    createdBy: 'Nurse Aisha Mary',
    approvedBy: 'Dr. Mukasa Peter',
    createdAt: '2024-03-18T14:30:00',
    updatedAt: '2024-03-19T09:15:00'
  },
  {
    id: '3',
    orderNumber: 'PO-2024-003',
    supplierId: '1',
    status: 'received',
    orderDate: '2024-03-10',
    expectedDelivery: '2024-03-13',
    actualDelivery: '2024-03-13',
    items: [
      {
        id: '3',
        itemId: '2',
        quantity: 200,
        unitCost: 0.25,
        totalCost: 50.00,
        receivedQuantity: 200,
        status: 'received'
      }
    ],
    subtotal: 50.00,
    tax: 7.50,
    shipping: 8.00,
    total: 65.50,
    createdBy: 'Admin User',
    approvedBy: 'Dr. Nakato John',
    createdAt: '2024-03-10T11:20:00',
    updatedAt: '2024-03-13T16:45:00'
  }
];

export default function PurchaseOrders() {
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(mockPurchaseOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSupplier, setFilterSupplier] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const getSupplierName = (supplierId: string) => {
    const supplier = mockSuppliers.find(s => s.id === supplierId);
    return supplier ? supplier.name : 'Unknown Supplier';
  };

  const getItemName = (itemId: string) => {
    const item = mockInventoryItems.find(i => i.id === itemId);
    return item ? item.name : 'Unknown Item';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft': return <FileText className="h-4 w-4 text-gray-600" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'ordered': return <Truck className="h-4 w-4 text-blue-600" />;
      case 'partially_received': return <Package className="h-4 w-4 text-orange-600" />;
      case 'received': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'cancelled': return <XCircle className="h-4 w-4 text-red-600" />;
      default: return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'ordered': return 'bg-blue-100 text-blue-800';
      case 'partially_received': return 'bg-orange-100 text-orange-800';
      case 'received': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredOrders = purchaseOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         getSupplierName(order.supplierId).toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.createdBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesSupplier = filterSupplier === 'all' || order.supplierId === filterSupplier;
    return matchesSearch && matchesStatus && matchesSupplier;
  });

  const totalOrders = purchaseOrders.length;
  const pendingOrders = purchaseOrders.filter(order => order.status === 'pending').length;
  const totalValue = purchaseOrders.reduce((sum, order) => sum + order.total, 0);
  const overdueOrders = purchaseOrders.filter(order => {
    if (!order.expectedDelivery || order.status === 'received' || order.status === 'cancelled') return false;
    return new Date() > parseISO(order.expectedDelivery);
  }).length;

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setPurchaseOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status: newStatus as any, updatedAt: new Date().toISOString() }
        : order
    ));
  };

  const handleAddOrder = (orderData: Omit<PurchaseOrder, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newOrder: PurchaseOrder = {
      ...orderData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setPurchaseOrders(prev => [newOrder, ...prev]);
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Purchase Orders</h1>
          <p className="text-gray-600">Manage procurement and supplier orders</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center space-x-2">
            <Download className="h-5 w-5" />
            <span>Export</span>
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>New Order</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{totalOrders}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Orders</p>
              <p className="text-2xl font-bold text-yellow-600">{pendingOrders}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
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
              <p className="text-sm font-medium text-gray-600">Overdue</p>
              <p className="text-2xl font-bold text-red-600">{overdueOrders}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <Truck className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="ordered">Ordered</option>
              <option value="partially_received">Partially Received</option>
              <option value="received">Received</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Supplier</label>
            <select
              value={filterSupplier}
              onChange={(e) => setFilterSupplier(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Suppliers</option>
              {mockSuppliers.map(supplier => (
                <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center justify-center space-x-2">
              <Filter className="h-5 w-5" />
              <span>More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Purchase Orders List */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6">
          <div className="space-y-4">
            {filteredOrders.map(order => {
              const supplier = mockSuppliers.find(s => s.id === order.supplierId);
              const isOverdue = order.expectedDelivery && 
                               order.status !== 'received' && 
                               order.status !== 'cancelled' && 
                               new Date() > parseISO(order.expectedDelivery);
              
              return (
                <div key={order.id} className={`border rounded-lg p-6 ${
                  isOverdue ? 'border-red-200 bg-red-50' : 'border-gray-200'
                }`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        {getStatusIcon(order.status)}
                        <h3 className="text-lg font-semibold text-gray-900">
                          {order.orderNumber}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                          {order.status.replace('_', ' ')}
                        </span>
                        {isOverdue && (
                          <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                            Overdue
                          </span>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-500">Supplier</p>
                          <p className="font-medium">{getSupplierName(order.supplierId)}</p>
                          <p className="text-sm text-gray-600">{supplier?.contactPerson}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Order Date</p>
                          <p className="font-medium">{format(parseISO(order.orderDate), 'MMM d, yyyy')}</p>
                          <p className="text-sm text-gray-600">by {order.createdBy}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Expected Delivery</p>
                          <p className="font-medium">
                            {order.expectedDelivery ? format(parseISO(order.expectedDelivery), 'MMM d, yyyy') : 'TBD'}
                          </p>
                          {order.actualDelivery && (
                            <p className="text-sm text-green-600">
                              Delivered: {format(parseISO(order.actualDelivery), 'MMM d, yyyy')}
                            </p>
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Total Amount</p>
                          <p className="font-medium text-lg">${order.total.toFixed(2)}</p>
                          <p className="text-sm text-gray-600">{order.items.length} items</p>
                        </div>
                      </div>
                      
                      {/* Order Items */}
                      <div className="mb-4">
                        <p className="text-sm text-gray-500 mb-2">Items</p>
                        <div className="bg-gray-50 rounded-lg p-3">
                          {order.items.map(item => (
                            <div key={item.id} className="flex justify-between items-center py-2">
                              <div>
                                <span className="font-medium">{getItemName(item.itemId)}</span>
                                <span className="text-gray-600 ml-2">× {item.quantity}</span>
                              </div>
                              <div className="text-right">
                                <div className="font-medium">${item.totalCost.toFixed(2)}</div>
                                <div className="text-sm text-gray-600">${item.unitCost.toFixed(2)} each</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {order.notes && (
                        <div className="mb-4">
                          <p className="text-sm text-gray-500 mb-1">Notes</p>
                          <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{order.notes}</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col space-y-2 ml-6">
                      {order.status === 'draft' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'pending')}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 text-sm"
                        >
                          Submit
                        </button>
                      )}
                      {order.status === 'pending' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'approved')}
                          className="px-3 py-1 bg-green-100 text-green-700 rounded-md hover:bg-green-200 text-sm"
                        >
                          Approve
                        </button>
                      )}
                      {order.status === 'approved' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'ordered')}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 text-sm"
                        >
                          Send Order
                        </button>
                      )}
                      {(order.status === 'ordered' || order.status === 'partially_received') && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'received')}
                          className="px-3 py-1 bg-green-100 text-green-700 rounded-md hover:bg-green-200 text-sm"
                        >
                          Mark Received
                        </button>
                      )}
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm"
                      >
                        <Eye className="h-4 w-4 inline mr-1" />
                        View
                      </button>
                      <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm">
                        <Edit className="h-4 w-4 inline mr-1" />
                        Edit
                      </button>
                      <button
                        onClick={() => updateOrderStatus(order.id, 'cancelled')}
                        className="px-3 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200 text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {filteredOrders.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p className="text-gray-500">No purchase orders found</p>
            </div>
          )}
        </div>
      </div>

      <AddPurchaseOrderModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddOrder}
        suppliers={mockSuppliers}
        inventoryItems={mockInventoryItems}
      />
    </div>
  );
}