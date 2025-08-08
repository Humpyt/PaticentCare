import React, { useState } from 'react';
import { Plus, Calendar as CalendarIcon, Clock, Search, Filter, User, Stethoscope, Phone, Mail, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import type { Appointment, Doctor, Patient } from '../types';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, parseISO } from 'date-fns';
import AddAppointmentModal from '../components/AddAppointmentModal';

const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    doctorId: '1',
    date: '2024-03-21',
    time: '09:00',
    duration: 30,
    type: 'consultation',
    status: 'scheduled',
    reason: 'Regular check-up and blood pressure monitoring',
    notes: 'Patient has been experiencing mild headaches',
    location: 'Room 101',
    reminderSent: true,
    createdAt: '2024-03-15T10:00:00',
    updatedAt: '2024-03-15T10:00:00'
  },
  {
    id: '2',
    patientId: '2',
    doctorId: '2',
    date: '2024-03-21',
    time: '10:30',
    duration: 45,
    type: 'follow-up',
    status: 'confirmed',
    reason: 'Follow-up for cardiac evaluation',
    location: 'Cardiology Wing - Room 205',
    reminderSent: true,
    createdAt: '2024-03-18T14:30:00',
    updatedAt: '2024-03-20T09:15:00'
  },
  {
    id: '3',
    patientId: '3',
    doctorId: '3',
    date: '2024-03-22',
    time: '14:00',
    duration: 60,
    type: 'procedure',
    status: 'scheduled',
    reason: 'Minor surgical procedure',
    notes: 'Patient should fast 12 hours before procedure',
    location: 'Surgery Suite 3',
    reminderSent: false,
    createdAt: '2024-03-19T11:20:00',
    updatedAt: '2024-03-19T11:20:00'
  }
];

const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Nakato John',
    specialization: 'Internal Medicine',
    licenseNumber: 'MD-001',
    email: 'nakato.john@hospital.com',
    phone: '+256-700-123456',
    department: 'Internal Medicine',
    availability: [
      { dayOfWeek: 1, startTime: '08:00', endTime: '17:00', isAvailable: true },
      { dayOfWeek: 2, startTime: '08:00', endTime: '17:00', isAvailable: true },
      { dayOfWeek: 3, startTime: '08:00', endTime: '17:00', isAvailable: true },
      { dayOfWeek: 4, startTime: '08:00', endTime: '17:00', isAvailable: true },
      { dayOfWeek: 5, startTime: '08:00', endTime: '15:00', isAvailable: true }
    ],
    status: 'active'
  },
  {
    id: '2',
    name: 'Dr. Mukasa Mary',
    specialization: 'Cardiology',
    licenseNumber: 'MD-002',
    email: 'mukasa.mary@hospital.com',
    phone: '+256-700-234567',
    department: 'Cardiology',
    availability: [
      { dayOfWeek: 1, startTime: '09:00', endTime: '16:00', isAvailable: true },
      { dayOfWeek: 2, startTime: '09:00', endTime: '16:00', isAvailable: true },
      { dayOfWeek: 4, startTime: '09:00', endTime: '16:00', isAvailable: true },
      { dayOfWeek: 5, startTime: '09:00', endTime: '16:00', isAvailable: true }
    ],
    status: 'active'
  },
  {
    id: '3',
    name: 'Dr. Namuli Peter',
    specialization: 'Pediatrics',
    licenseNumber: 'MD-003',
    email: 'namuli.peter@hospital.com',
    phone: '+256-700-345678',
    department: 'Pediatrics',
    availability: [
      { dayOfWeek: 1, startTime: '08:00', endTime: '16:00', isAvailable: true },
      { dayOfWeek: 2, startTime: '08:00', endTime: '16:00', isAvailable: true },
      { dayOfWeek: 3, startTime: '08:00', endTime: '16:00', isAvailable: true },
      { dayOfWeek: 4, startTime: '08:00', endTime: '16:00', isAvailable: true },
      { dayOfWeek: 5, startTime: '08:00', endTime: '14:00', isAvailable: true }
    ],
    status: 'active'
  }
];

const mockPatients = [
  { id: '1', name: 'Aisha John', age: 45, phone: '+256-700-111111', email: 'aisha.john@email.com' },
  { id: '2', name: 'Moses Mary', age: 32, phone: '+256-700-222222', email: 'moses.mary@email.com' },
  { id: '3', name: 'Grace Peter', age: 28, phone: '+256-700-333333', email: 'grace.peter@email.com' }
];

export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState<'calendar' | 'list'>('calendar');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterDoctor, setFilterDoctor] = useState<string>('all');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const getPatientName = (patientId: string) => {
    const patient = mockPatients.find(p => p.id === patientId);
    return patient ? patient.name : 'Unknown Patient';
  };

  const getDoctorName = (doctorId: string) => {
    const doctor = mockDoctors.find(d => d.id === doctorId);
    return doctor ? doctor.name : 'Unknown Doctor';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'scheduled': return <Clock className="h-4 w-4 text-blue-600" />;
      case 'cancelled': return <XCircle className="h-4 w-4 text-red-600" />;
      case 'completed': return <CheckCircle className="h-4 w-4 text-gray-600" />;
      case 'no-show': return <AlertCircle className="h-4 w-4 text-orange-600" />;
      default: return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'no-show': return 'bg-orange-100 text-orange-800';
      case 'in-progress': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = getPatientName(appointment.patientId).toLowerCase().includes(searchTerm.toLowerCase()) ||
                         getDoctorName(appointment.doctorId).toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.reason.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || appointment.status === filterStatus;
    const matchesDoctor = filterDoctor === 'all' || appointment.doctorId === filterDoctor;
    return matchesSearch && matchesStatus && matchesDoctor;
  });

  const todayAppointments = appointments.filter(apt => 
    isSameDay(parseISO(apt.date), selectedDate)
  );

  const weekStart = startOfWeek(selectedDate);
  const weekEnd = endOfWeek(selectedDate);
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const getAppointmentsForDay = (day: Date) => {
    return appointments.filter(apt => isSameDay(parseISO(apt.date), day));
  };

  const updateAppointmentStatus = (appointmentId: string, newStatus: string) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === appointmentId 
        ? { ...apt, status: newStatus as any, updatedAt: new Date().toISOString() }
        : apt
    ));
  };

  const handleAddAppointment = (newAppointment: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>) => {
    const appointment: Appointment = {
      ...newAppointment,
      id: (appointments.length + 1).toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setAppointments(prev => [appointment, ...prev]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-600">Manage patient appointments and scheduling</p>
        </div>
        <div className="flex space-x-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setView('calendar')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                view === 'calendar' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <CalendarIcon className="h-4 w-4 inline mr-2" />
              Calendar
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                view === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <User className="h-4 w-4 inline mr-2" />
              List
            </button>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>New Appointment</span>
          </button>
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
                placeholder="Search appointments..."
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
              <option value="scheduled">Scheduled</option>
              <option value="confirmed">Confirmed</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
              <option value="no-show">No Show</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Doctor</label>
            <select
              value={filterDoctor}
              onChange={(e) => setFilterDoctor(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Doctors</option>
              {mockDoctors.map(doctor => (
                <option key={doctor.id} value={doctor.id}>{doctor.name}</option>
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

      {view === 'calendar' ? (
        /* Calendar View */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {format(selectedDate, 'MMMM yyyy')}
                  </h2>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedDate(addDays(selectedDate, -7))}
                      className="p-2 text-gray-400 hover:text-gray-600"
                    >
                      ←
                    </button>
                    <button
                      onClick={() => setSelectedDate(new Date())}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200"
                    >
                      Today
                    </button>
                    <button
                      onClick={() => setSelectedDate(addDays(selectedDate, 7))}
                      className="p-2 text-gray-400 hover:text-gray-600"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-7 gap-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                  {weekDays.map(day => {
                    const dayAppointments = getAppointmentsForDay(day);
                    const isToday = isSameDay(day, new Date());
                    const isSelected = isSameDay(day, selectedDate);
                    
                    return (
                      <div
                        key={day.toISOString()}
                        onClick={() => setSelectedDate(day)}
                        className={`min-h-24 p-2 border rounded-lg cursor-pointer transition-colors ${
                          isSelected ? 'border-blue-500 bg-blue-50' :
                          isToday ? 'border-blue-300 bg-blue-25' :
                          'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className={`text-sm font-medium mb-1 ${
                          isToday ? 'text-blue-600' : 'text-gray-900'
                        }`}>
                          {format(day, 'd')}
                        </div>
                        <div className="space-y-1">
                          {dayAppointments.slice(0, 2).map(apt => (
                            <div
                              key={apt.id}
                              className="text-xs p-1 bg-blue-100 text-blue-800 rounded truncate"
                            >
                              {apt.time} - {getPatientName(apt.patientId)}
                            </div>
                          ))}
                          {dayAppointments.length > 2 && (
                            <div className="text-xs text-gray-500">
                              +{dayAppointments.length - 2} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Today's Appointments */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                {format(selectedDate, 'MMM d, yyyy')}
              </h3>
              <p className="text-sm text-gray-600">{todayAppointments.length} appointments</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {todayAppointments.length > 0 ? (
                  todayAppointments.map(appointment => (
                    <div
                      key={appointment.id}
                      onClick={() => setSelectedAppointment(appointment)}
                      className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(appointment.status)}
                          <span className="font-medium text-gray-900">{appointment.time}</span>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                          {appointment.status}
                        </span>
                      </div>
                      <p className="font-medium text-gray-900">{getPatientName(appointment.patientId)}</p>
                      <p className="text-sm text-gray-600">{getDoctorName(appointment.doctorId)}</p>
                      <p className="text-sm text-gray-500 mt-1">{appointment.reason}</p>
                      {appointment.location && (
                        <p className="text-xs text-gray-500 mt-1">📍 {appointment.location}</p>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No appointments scheduled</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* List View */
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6">
            <div className="space-y-4">
              {filteredAppointments.map(appointment => {
                const patient = mockPatients.find(p => p.id === appointment.patientId);
                const doctor = mockDoctors.find(d => d.id === appointment.doctorId);
                
                return (
                  <div key={appointment.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          {getStatusIcon(appointment.status)}
                          <h3 className="text-lg font-semibold text-gray-900">
                            {getPatientName(appointment.patientId)}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                            {appointment.status}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-500">Date & Time</p>
                            <p className="font-medium">{appointment.date} at {appointment.time}</p>
                            <p className="text-sm text-gray-600">{appointment.duration} minutes</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Doctor</p>
                            <p className="font-medium">{getDoctorName(appointment.doctorId)}</p>
                            <p className="text-sm text-gray-600">{doctor?.specialization}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Contact</p>
                            <p className="text-sm text-gray-600">{patient?.phone}</p>
                            <p className="text-sm text-gray-600">{patient?.email}</p>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <p className="text-sm text-gray-500 mb-1">Reason for Visit</p>
                          <p className="text-gray-700">{appointment.reason}</p>
                        </div>
                        
                        {appointment.location && (
                          <div className="mb-4">
                            <p className="text-sm text-gray-500 mb-1">Location</p>
                            <p className="text-gray-700">📍 {appointment.location}</p>
                          </div>
                        )}
                        
                        {appointment.notes && (
                          <div className="mb-4">
                            <p className="text-sm text-gray-500 mb-1">Notes</p>
                            <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{appointment.notes}</p>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-col space-y-2 ml-6">
                        {appointment.status === 'scheduled' && (
                          <button
                            onClick={() => updateAppointmentStatus(appointment.id, 'confirmed')}
                            className="px-3 py-1 bg-green-100 text-green-700 rounded-md hover:bg-green-200 text-sm"
                          >
                            Confirm
                          </button>
                        )}
                        {(appointment.status === 'scheduled' || appointment.status === 'confirmed') && (
                          <button
                            onClick={() => updateAppointmentStatus(appointment.id, 'in-progress')}
                            className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 text-sm"
                          >
                            Start
                          </button>
                        )}
                        {appointment.status === 'in-progress' && (
                          <button
                            onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm"
                          >
                            Complete
                          </button>
                        )}
                        <button
                          onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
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
          </div>
        </div>
      )}

      {/* Add Appointment Modal */}
      <AddAppointmentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddAppointment}
        patients={mockPatients}
        doctors={mockDoctors}
      />
    </div>
  );
}