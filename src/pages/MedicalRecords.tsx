import React, { useState } from 'react';
import { Plus, Search, Filter, FileText, Stethoscope, Pill, Activity, Calendar, AlertTriangle, Eye, Edit, Trash2 } from 'lucide-react';
import type { MedicalRecord, Medication, LabResult, VitalSigns, Patient, Doctor } from '../types';
import AddMedicalRecordModal from '../components/AddMedicalRecordModal';

const mockMedicalRecords: MedicalRecord[] = [
  {
    id: '1',
    patientId: '1',
    doctorId: '1',
    date: '2024-03-20',
    type: 'consultation',
    title: 'Regular Check-up',
    description: 'Routine health assessment and vital signs monitoring',
    diagnosis: 'Patient in good health, minor hypertension noted',
    treatment: 'Lifestyle modifications recommended',
    medications: [
      {
        id: '1',
        name: 'Lisinopril',
        dosage: '10mg',
        frequency: 'Once daily',
        duration: '30 days',
        instructions: 'Take with food in the morning',
        prescribedBy: 'Dr. Nakato John',
        prescribedDate: '2024-03-20',
        status: 'active'
      }
    ],
    vitalSigns: {
      bloodPressure: '140/90',
      heartRate: 78,
      temperature: 98.6,
      respiratoryRate: 16,
      oxygenSaturation: 98,
      weight: 75,
      height: 175,
      bmi: 24.5,
      recordedAt: '2024-03-20T10:30:00',
      recordedBy: 'Nurse Wasswa Peter'
    },
    notes: 'Patient reports feeling well. Recommend follow-up in 3 months.',
    followUpDate: '2024-06-20'
  },
  {
    id: '2',
    patientId: '2',
    doctorId: '2',
    date: '2024-03-19',
    type: 'lab-result',
    title: 'Blood Work Results',
    description: 'Complete blood count and metabolic panel',
    labResults: [
      {
        id: '1',
        testName: 'Hemoglobin',
        result: '14.2',
        normalRange: '12.0-15.5',
        unit: 'g/dL',
        status: 'normal',
        date: '2024-03-19',
        orderedBy: 'Dr. Mukasa Mary'
      },
      {
        id: '2',
        testName: 'Glucose',
        result: '110',
        normalRange: '70-100',
        unit: 'mg/dL',
        status: 'abnormal',
        date: '2024-03-19',
        orderedBy: 'Dr. Mukasa Mary'
      }
    ],
    notes: 'Slightly elevated glucose levels. Recommend dietary consultation.'
  }
];

const mockDoctors = [
  { id: '1', name: 'Dr. Nakato John', specialization: 'Internal Medicine' },
  { id: '2', name: 'Dr. Mukasa Mary', specialization: 'Cardiology' },
  { id: '3', name: 'Dr. Namuli Peter', specialization: 'Pediatrics' }
];

const mockPatients = [
  { id: '1', name: 'Aisha John', age: 45 },
  { id: '2', name: 'Moses Mary', age: 32 },
  { id: '3', name: 'Grace Peter', age: 28 }
];

export default function MedicalRecords() {
  const [records, setRecords] = useState<MedicalRecord[]>(mockMedicalRecords);
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedPatient, setSelectedPatient] = useState<string>('all');

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.diagnosis?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || record.type === filterType;
    const matchesPatient = selectedPatient === 'all' || record.patientId === selectedPatient;
    return matchesSearch && matchesType && matchesPatient;
  });

  const getPatientName = (patientId: string) => {
    const patient = mockPatients.find(p => p.id === patientId);
    return patient ? patient.name : 'Unknown Patient';
  };

  const getDoctorName = (doctorId: string) => {
    const doctor = mockDoctors.find(d => d.id === doctorId);
    return doctor ? doctor.name : 'Unknown Doctor';
  };

  const handleAddRecord = (newRecord: Omit<MedicalRecord, 'id'>) => {
    const record: MedicalRecord = {
      ...newRecord,
      id: (records.length + 1).toString()
    };
    setRecords(prev => [record, ...prev]);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'consultation': return <Stethoscope className="h-4 w-4" />;
      case 'prescription': return <Pill className="h-4 w-4" />;
      case 'lab-result': return <Activity className="h-4 w-4" />;
      case 'diagnosis': return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-green-600 bg-green-100';
      case 'abnormal': return 'text-yellow-600 bg-yellow-100';
      case 'critical': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Medical Records</h1>
          <p className="text-gray-600">Comprehensive patient medical history and clinical data</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Record</span>
        </button>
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
                placeholder="Search records..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Patient</label>
            <select
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Patients</option>
              {mockPatients.map(patient => (
                <option key={patient.id} value={patient.id}>{patient.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Record Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Types</option>
              <option value="consultation">Consultation</option>
              <option value="diagnosis">Diagnosis</option>
              <option value="prescription">Prescription</option>
              <option value="lab-result">Lab Result</option>
              <option value="imaging">Imaging</option>
              <option value="surgery">Surgery</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center justify-center space-x-2">
              <Filter className="h-5 w-5" />
              <span>Advanced Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Records List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Records List */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Records ({filteredRecords.length})</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredRecords.map((record) => (
              <div
                key={record.id}
                onClick={() => setSelectedRecord(record)}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedRecord?.id === record.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      {getTypeIcon(record.type)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{record.title}</h3>
                      <p className="text-sm text-gray-600">{getPatientName(record.patientId)}</p>
                      <p className="text-sm text-gray-500">{getDoctorName(record.doctorId)}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {record.type.replace('-', ' ')}
                        </span>
                        <span className="text-xs text-gray-500">{record.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <button className="p-1 text-gray-400 hover:text-blue-600">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-green-600">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Record Details */}
        <div className="bg-white rounded-lg shadow-sm border">
          {selectedRecord ? (
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Record Details</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  selectedRecord.type === 'consultation' ? 'bg-blue-100 text-blue-800' :
                  selectedRecord.type === 'lab-result' ? 'bg-green-100 text-green-800' :
                  selectedRecord.type === 'prescription' ? 'bg-purple-100 text-purple-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {selectedRecord.type.replace('-', ' ')}
                </span>
              </div>

              <div className="space-y-6">
                {/* Basic Info */}
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Basic Information</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Patient:</span>
                      <p className="font-medium">{getPatientName(selectedRecord.patientId)}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Doctor:</span>
                      <p className="font-medium">{getDoctorName(selectedRecord.doctorId)}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Date:</span>
                      <p className="font-medium">{selectedRecord.date}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Follow-up:</span>
                      <p className="font-medium">{selectedRecord.followUpDate || 'None scheduled'}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-700">{selectedRecord.description}</p>
                </div>

                {/* Diagnosis */}
                {selectedRecord.diagnosis && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Diagnosis</h3>
                    <p className="text-gray-700">{selectedRecord.diagnosis}</p>
                  </div>
                )}

                {/* Treatment */}
                {selectedRecord.treatment && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Treatment</h3>
                    <p className="text-gray-700">{selectedRecord.treatment}</p>
                  </div>
                )}

                {/* Vital Signs */}
                {selectedRecord.vitalSigns && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Vital Signs</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Blood Pressure:</span>
                        <span className="font-medium">{selectedRecord.vitalSigns.bloodPressure}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Heart Rate:</span>
                        <span className="font-medium">{selectedRecord.vitalSigns.heartRate} bpm</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Temperature:</span>
                        <span className="font-medium">{selectedRecord.vitalSigns.temperature}°F</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">O2 Saturation:</span>
                        <span className="font-medium">{selectedRecord.vitalSigns.oxygenSaturation}%</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Medications */}
                {selectedRecord.medications && selectedRecord.medications.length > 0 && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Medications</h3>
                    <div className="space-y-3">
                      {selectedRecord.medications.map((med) => (
                        <div key={med.id} className="border border-gray-200 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{med.name}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              med.status === 'active' ? 'bg-green-100 text-green-800' :
                              med.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {med.status}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p><span className="font-medium">Dosage:</span> {med.dosage}</p>
                            <p><span className="font-medium">Frequency:</span> {med.frequency}</p>
                            <p><span className="font-medium">Duration:</span> {med.duration}</p>
                            <p><span className="font-medium">Instructions:</span> {med.instructions}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Lab Results */}
                {selectedRecord.labResults && selectedRecord.labResults.length > 0 && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Lab Results</h3>
                    <div className="space-y-3">
                      {selectedRecord.labResults.map((result) => (
                        <div key={result.id} className="border border-gray-200 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{result.testName}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(result.status)}`}>
                              {result.status}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600">
                            <p><span className="font-medium">Result:</span> {result.result} {result.unit}</p>
                            <p><span className="font-medium">Normal Range:</span> {result.normalRange} {result.unit}</p>
                            <p><span className="font-medium">Date:</span> {result.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Notes */}
                {selectedRecord.notes && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Notes</h3>
                    <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedRecord.notes}</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Select a medical record to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Medical Record Modal */}
      <AddMedicalRecordModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddRecord}
        patients={mockPatients}
        doctors={mockDoctors}
      />
    </div>
  );
}