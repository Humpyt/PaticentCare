export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  role: 'admin' | 'manager' | 'staff';
  status: 'active' | 'inactive';
  lastLogin: string;
  permissions: Permission[];
}

export interface Permission {
  id: string;
  name: string;
  description: string;
  module: 'patients' | 'staff' | 'finance' | 'admin';
  actions: ('view' | 'create' | 'edit' | 'delete')[];
}

export interface Schedule {
  id: string;
  caregiverId: string;
  patientId: string;
  startTime: string;
  endTime: string;
  date: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  tasks: Task[];
  notes?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  patientId: string;
  caregiverId: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  type: 'medication' | 'therapy' | 'routine-care' | 'check-up' | 'other';
  scheduledDate: string;
  scheduledTime: string;
  duration: number;
  recurrence: 'once' | 'daily' | 'weekly' | 'monthly';
  notes?: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  type: 'consultation' | 'diagnosis' | 'treatment' | 'prescription' | 'lab-result' | 'imaging' | 'surgery' | 'emergency';
  title: string;
  description: string;
  diagnosis?: string;
  treatment?: string;
  medications?: Medication[];
  labResults?: LabResult[];
  vitalSigns?: VitalSigns;
  notes?: string;
  attachments?: string[];
  followUpDate?: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  prescribedBy: string;
  prescribedDate: string;
  status: 'active' | 'completed' | 'discontinued';
}

export interface LabResult {
  id: string;
  testName: string;
  result: string;
  normalRange: string;
  unit: string;
  status: 'normal' | 'abnormal' | 'critical';
  date: string;
  orderedBy: string;
}

export interface VitalSigns {
  bloodPressure?: string;
  heartRate?: number;
  temperature?: number;
  respiratoryRate?: number;
  oxygenSaturation?: number;
  weight?: number;
  height?: number;
  bmi?: number;
  recordedAt: string;
  recordedBy: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  duration: number;
  type: 'consultation' | 'follow-up' | 'check-up' | 'procedure' | 'emergency' | 'telemedicine';
  status: 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
  reason: string;
  notes?: string;
  location?: string;
  reminderSent?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  licenseNumber: string;
  email: string;
  phone: string;
  department: string;
  availability: DoctorAvailability[];
  status: 'active' | 'inactive' | 'on-leave';
}

export interface DoctorAvailability {
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface SystemSetting {
  id: string;
  key: string;
  value: string;
  description: string;
  category: 'general' | 'security' | 'notifications' | 'medical';
}

export interface InventoryItem {
  id: string;
  name: string;
  description?: string;
  category: 'medication' | 'medical_supplies' | 'equipment' | 'consumables' | 'other';
  sku: string;
  barcode?: string;
  currentStock: number;
  minimumStock: number;
  maximumStock: number;
  unit: string;
  unitCost: number;
  totalValue: number;
  supplierId: string;
  location: string;
  expiryDate?: string;
  batchNumber?: string;
  status: 'active' | 'inactive' | 'discontinued';
  lastRestocked: string;
  createdAt: string;
  updatedAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  paymentTerms: string;
  deliveryTime: number; // in days
  rating: number;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface StockMovement {
  id: string;
  itemId: string;
  type: 'in' | 'out' | 'adjustment' | 'transfer' | 'expired' | 'damaged';
  quantity: number;
  unitCost?: number;
  totalCost?: number;
  reason: string;
  reference?: string; // PO number, patient ID, etc.
  performedBy: string;
  location: string;
  batchNumber?: string;
  expiryDate?: string;
  notes?: string;
  createdAt: string;
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  supplierId: string;
  status: 'draft' | 'pending' | 'approved' | 'ordered' | 'partially_received' | 'received' | 'cancelled';
  orderDate: string;
  expectedDelivery?: string;
  actualDelivery?: string;
  items: PurchaseOrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  notes?: string;
  createdBy: string;
  approvedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseOrderItem {
  id: string;
  itemId: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
  receivedQuantity: number;
  status: 'pending' | 'partially_received' | 'received';
}

export interface StockAlert {
  id: string;
  itemId: string;
  type: 'low_stock' | 'out_of_stock' | 'expiring_soon' | 'expired';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  isRead: boolean;
  createdAt: string;
}