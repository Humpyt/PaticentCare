import React, { useState } from 'react';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import type { HumanResource } from '../types';
import AddStaffModal from '../components/AddStaffModal';
import Pagination from '../components/Pagination';
import { generateMockStaff } from '../utils/mockData';

const mockStaff = generateMockStaff(10);

export default function HumanResources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [staff, setStaff] = useState<HumanResource[]>(mockStaff);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<HumanResource | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleAddStaff = (newStaff: Omit<HumanResource, 'id'>) => {
    const staffMember = {
      ...newStaff,
      id: (staff.length + 1).toString(),
    };
    setStaff([...staff, staffMember]);
  };

  const handleEditStaff = (updatedStaff: Omit<HumanResource, 'id'>) => {
    if (!editingStaff) return;
    const updatedStaffList = staff.map((s) =>
      s.id === editingStaff.id ? { ...updatedStaff, id: editingStaff.id } : s
    );
    setStaff(updatedStaffList);
    setEditingStaff(null);
  };

  const handleDeleteStaff = (id: string) => {
    if (window.confirm('Are you sure you want to delete this staff member?')) {
      setStaff(staff.filter((s) => s.id !== id));
    }
  };

  const filteredStaff = staff.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredStaff.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStaff = filteredStaff.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Human Resources</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage your healthcare staff and assignments
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingStaff(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Staff Member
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
            placeholder="Search staff..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {paginatedStaff.map((staffMember) => (
            <li key={staffMember.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-blue-600 font-semibold text-lg">
                          {staffMember.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">
                        {staffMember.name}
                      </h3>
                      <div className="mt-1 flex items-center">
                        <span className="text-sm text-gray-500">
                          {staffMember.contacts.email}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ${staffMember.paymentRate.amount}/{staffMember.paymentRate.period}
                      </p>
                      <p className="text-sm text-gray-500">
                        {staffMember.patientsAssigned.length} patients assigned
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setEditingStaff(staffMember);
                          setIsModalOpen(true);
                        }}
                        className="inline-flex items-center p-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteStaff(staffMember.id)}
                        className="inline-flex items-center p-2 border border-gray-300 rounded-md text-sm font-medium text-red-700 bg-white hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="flex flex-wrap gap-2">
                    {staffMember.skills.map((skill, index) => (
                      <span
                        key={`${staffMember.id}-${skill}-${index}`}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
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

      <AddStaffModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingStaff(null);
        }}
        onAdd={editingStaff ? handleEditStaff : handleAddStaff}
        initialData={editingStaff || undefined}
        mode={editingStaff ? 'edit' : 'add'}
      />
    </div>
  );
}