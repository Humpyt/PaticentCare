import React, { useState } from 'react';
import { Plus, Search, Pencil, Trash2, Calendar } from 'lucide-react';
import type { Customer } from '../types';
import { format } from 'date-fns';
import AddPatientModal from '../components/AddPatientModal';
import Pagination from '../components/Pagination';
import { generateMockCustomers } from '../utils/mockData';

const mockCustomers = generateMockCustomers(40);

export default function CustomerRecords() {
  const [searchTerm, setSearchTerm] = useState('');
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleAddPatient = (patient: Omit<Customer, 'id'>) => {
    const newPatient = {
      ...patient,
      id: (customers.length + 1).toString(),
    };
    setCustomers([...customers, newPatient]);
  };

  const handleEditPatient = (updatedPatient: Omit<Customer, 'id'>) => {
    if (!editingCustomer) return;
    const updatedCustomers = customers.map((c) =>
      c.id === editingCustomer.id ? { ...updatedPatient, id: editingCustomer.id } : c
    );
    setCustomers(updatedCustomers);
    setEditingCustomer(null);
  };

  const handleDeletePatient = (id: string) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      setCustomers(customers.filter((c) => c.id !== id));
    }
  };

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCustomers = filteredCustomers.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Patient Records</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage patient information and care details
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingCustomer(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Patient
        </button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <ul className="divide-y divide-gray-200">
          {paginatedCustomers.map((customer) => (
            <li key={customer.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {customer.name}
                    </h3>
                    <div className="mt-1 flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-500">
                        Registered: {format(new Date(customer.registrationDate), 'MMM d, yyyy')}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ${customer.paymentRate.amount}/{customer.paymentRate.period}
                      </p>
                      <p className="text-sm text-gray-500">
                        Contract: {customer.contractLength}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setEditingCustomer(customer);
                          setIsModalOpen(true);
                        }}
                        className="inline-flex items-center p-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeletePatient(customer.id)}
                        className="inline-flex items-center p-2 border border-gray-300 rounded-md text-sm font-medium text-red-700 bg-white hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Managing Doctor</p>
                      <p className="text-sm font-medium text-gray-900">
                        {customer.managingDoctor.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Assigned Nurse</p>
                      <p className="text-sm font-medium text-gray-900">
                        {customer.nurseAssigned}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {customer.diagnosis}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>

      <AddPatientModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCustomer(null);
        }}
        onAdd={editingCustomer ? handleEditPatient : handleAddPatient}
        initialData={editingCustomer || undefined}
        mode={editingCustomer ? 'edit' : 'add'}
      />
    </div>
  );
}