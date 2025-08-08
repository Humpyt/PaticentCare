import React, { useState } from 'react';
import { X, Search } from 'lucide-react';
import type { Task } from '../../types';
import { format } from 'date-fns';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (task: Omit<Task, 'id'>) => void;
  selectedDate: Date;
}

// Mock data for patients and caregivers
const mockPatients = [
  { id: '1', name: 'John Smith', room: '101' },
  { id: '2', name: 'Sarah Johnson', room: '102' },
  { id: '3', name: 'Michael Brown', room: '103' },
  { id: '4', name: 'Emily Davis', room: '104' },
];

const mockCaregivers = [
  { id: '1', name: 'Dr. Emma Wilson', specialty: 'General Care' },
  { id: '2', name: 'Dr. James Martinez', specialty: 'Physical Therapy' },
  { id: '3', name: 'Nurse Sarah Chen', specialty: 'Medication Management' },
  { id: '4', name: 'Nurse Robert Kim', specialty: 'Elder Care' },
];

export default function AddTaskModal({ isOpen, onClose, onAdd, selectedDate }: AddTaskModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    patientName: '',
    caregiverName: '',
    priority: 'medium' as Task['priority'],
    type: 'routine-care' as Task['type'],
    scheduledTime: '09:00',
    duration: 30,
    recurrence: 'once' as Task['recurrence'],
    notes: '',
  });

  const [patientSearch, setPatientSearch] = useState('');
  const [caregiverSearch, setCaregiverSearch] = useState('');
  const [showPatientDropdown, setShowPatientDropdown] = useState(false);
  const [showCaregiverDropdown, setShowCaregiverDropdown] = useState(false);

  const filteredPatients = mockPatients.filter(patient =>
    patient.name.toLowerCase().includes(patientSearch.toLowerCase())
  );

  const filteredCaregivers = mockCaregivers.filter(caregiver =>
    caregiver.name.toLowerCase().includes(caregiverSearch.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const task: Omit<Task, 'id'> = {
      ...formData,
      patientId: mockPatients.find(p => p.name === formData.patientName)?.id || '',
      caregiverId: mockCaregivers.find(c => c.name === formData.caregiverName)?.id || '',
      status: 'pending',
      scheduledDate: format(selectedDate, 'yyyy-MM-dd'),
    };
    onAdd(task);
    onClose();
  };

  const handlePatientSelect = (name: string) => {
    setFormData({ ...formData, patientName: name });
    setPatientSearch(name);
    setShowPatientDropdown(false);
  };

  const handleCaregiverSelect = (name: string) => {
    setFormData({ ...formData, caregiverName: name });
    setCaregiverSearch(name);
    setShowCaregiverDropdown(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Add New Task</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <X className="h-6 w-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700">Patient</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    value={patientSearch}
                    onChange={(e) => {
                      setPatientSearch(e.target.value);
                      setShowPatientDropdown(true);
                    }}
                    onFocus={() => setShowPatientDropdown(true)}
                  />
                  <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                </div>
                {showPatientDropdown && patientSearch && (
                  <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 text-sm">
                    {filteredPatients.map((patient) => (
                      <div
                        key={patient.id}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => handlePatientSelect(patient.name)}
                      >
                        <div className="font-medium">{patient.name}</div>
                        <div className="text-gray-500">Room {patient.room}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700">Caregiver</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    value={caregiverSearch}
                    onChange={(e) => {
                      setCaregiverSearch(e.target.value);
                      setShowCaregiverDropdown(true);
                    }}
                    onFocus={() => setShowCaregiverDropdown(true)}
                  />
                  <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                </div>
                {showCaregiverDropdown && caregiverSearch && (
                  <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 text-sm">
                    {filteredCaregivers.map((caregiver) => (
                      <div
                        key={caregiver.id}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => handleCaregiverSelect(caregiver.name)}
                      >
                        <div className="font-medium">{caregiver.name}</div>
                        <div className="text-gray-500">{caregiver.specialty}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Priority</label>
                <select
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as Task['priority'] })}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <select
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Task['type'] })}
                >
                  <option value="medication">Medication</option>
                  <option value="routine-care">Routine Care</option>
                  <option value="therapy">Therapy</option>
                  <option value="check-up">Check-up</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Time</label>
                <input
                  type="time"
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  value={formData.scheduledTime}
                  onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Duration (minutes)</label>
                <input
                  type="number"
                  required
                  min="5"
                  step="5"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Recurrence</label>
              <select
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                value={formData.recurrence}
                onChange={(e) => setFormData({ ...formData, recurrence: e.target.value as Task['recurrence'] })}
              >
                <option value="once">Once</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Notes</label>
              <textarea
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                rows={2}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}