import React, { useState } from 'react';
import { Printer, Download, Filter, Calendar, RefreshCw, FileText, Users, DollarSign, Activity } from 'lucide-react';
import { format, subDays, subMonths } from 'date-fns';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

// Mock data with more realistic healthcare metrics
const patientMetrics = {
  admissionsByDepartment: [
    { name: 'Cardiology', value: 85 },
    { name: 'Neurology', value: 55 },
    { name: 'Orthopedics', value: 70 },
    { name: 'Pediatrics', value: 45 },
  ],
  patientOutcomes: [
    { name: 'Recovered', value: 65 },
    { name: 'Under Treatment', value: 20 },
    { name: 'Critical Care', value: 10 },
    { name: 'Referred', value: 5 },
  ],
  lengthOfStay: [
    { days: '1-3', patients: 45 },
    { days: '4-7', patients: 30 },
    { days: '8-14', patients: 15 },
    { days: '15+', patients: 10 },
  ],
};

const financialMetrics = {
  revenueByService: [
    { month: 'Jan', inpatient: 45000, outpatient: 28000, emergency: 15000 },
    { month: 'Feb', inpatient: 48000, outpatient: 32000, emergency: 18000 },
    { month: 'Mar', inpatient: 52000, outpatient: 35000, emergency: 20000 },
    { month: 'Apr', inpatient: 49000, outpatient: 30000, emergency: 17000 },
    { month: 'May', inpatient: 53000, outpatient: 33000, emergency: 19000 },
    { month: 'Jun', inpatient: 55000, outpatient: 36000, emergency: 21000 },
  ],
  insuranceClaims: [
    { status: 'Approved', value: 75 },
    { status: 'Pending', value: 15 },
    { status: 'Rejected', value: 5 },
    { status: 'Under Review', value: 5 },
  ],
};

const staffMetrics = {
  departmentWorkload: [
    { department: 'Cardiology', patients: 85, capacity: 100, utilization: 85 },
    { department: 'Neurology', patients: 65, capacity: 80, utilization: 81 },
    { department: 'Orthopedics', patients: 70, capacity: 90, utilization: 78 },
    { department: 'Pediatrics', patients: 45, capacity: 60, utilization: 75 },
  ],
  staffEfficiency: [
    { name: 'Dr. Wilson', patientsPerDay: 12, satisfactionRate: 95, responseTime: 25 },
    { name: 'Dr. Martinez', patientsPerDay: 10, satisfactionRate: 92, responseTime: 28 },
    { name: 'Dr. Chen', patientsPerDay: 15, satisfactionRate: 98, responseTime: 20 },
    { name: 'Dr. Johnson', patientsPerDay: 11, satisfactionRate: 94, responseTime: 22 },
  ],
};

const qualityMetrics = {
  patientSatisfaction: [
    { month: 'Jan', score: 4.5 },
    { month: 'Feb', score: 4.6 },
    { month: 'Mar', score: 4.8 },
    { month: 'Apr', score: 4.7 },
    { month: 'May', score: 4.9 },
    { month: 'Jun', score: 4.8 },
  ],
  readmissionRates: [
    { month: 'Jan', rate: 2.5 },
    { month: 'Feb', rate: 2.3 },
    { month: 'Mar', rate: 2.1 },
    { month: 'Apr', rate: 2.0 },
    { month: 'May', rate: 1.8 },
    { month: 'Jun', rate: 1.7 },
  ],
};

export default function Reports() {
  const [reportCategory, setReportCategory] = useState('clinical');
  const [dateRange, setDateRange] = useState('month');
  const [isGenerating, setIsGenerating] = useState(false);
  const [startDate, setStartDate] = useState(format(subMonths(new Date(), 1), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const handleGeneratePDF = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      alert('PDF Report generated successfully!');
    }, 1500);
  };

  const renderClinicalMetrics = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Admissions by Department</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={patientMetrics.admissionsByDepartment}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {patientMetrics.admissionsByDepartment.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Patient Outcomes</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={patientMetrics.lengthOfStay}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="days" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="patients" fill="#0088FE" name="Number of Patients" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quality Metrics</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={qualityMetrics.patientSatisfaction}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 5]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="score" stroke="#0088FE" name="Patient Satisfaction Score" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderFinancialMetrics = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Revenue by Service Type</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={financialMetrics.revenueByService}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="inpatient" fill="#0088FE" name="Inpatient" />
              <Bar dataKey="outpatient" fill="#00C49F" name="Outpatient" />
              <Bar dataKey="emergency" fill="#FFBB28" name="Emergency" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Insurance Claims Status</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={financialMetrics.insuranceClaims}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {financialMetrics.insuranceClaims.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderStaffMetrics = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Department Utilization</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={staffMetrics.departmentWorkload}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="patients" fill="#0088FE" name="Current Patients" />
              <Bar dataKey="capacity" fill="#00C49F" name="Total Capacity" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Staff Performance Metrics</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patients/Day
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Satisfaction Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Response Time (min)
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {staffMetrics.staffEfficiency.map((staff) => (
                <tr key={staff.name}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {staff.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {staff.patientsPerDay}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {staff.satisfactionRate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {staff.responseTime} min
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
            <p className="mt-2 text-sm text-gray-700">
              Comprehensive healthcare analytics and reporting
            </p>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={handleGeneratePDF}
              disabled={isGenerating}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300"
            >
              {isGenerating ? (
                <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
              ) : (
                <Printer className="h-5 w-5 mr-2" />
              )}
              Generate PDF
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <Download className="h-5 w-5 mr-2" />
              Export Data
            </button>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => setReportCategory('clinical')}
              className={`flex items-center p-4 rounded-lg ${
                reportCategory === 'clinical'
                  ? 'bg-blue-50 border-2 border-blue-500'
                  : 'border-2 border-transparent hover:bg-gray-50'
              }`}
            >
              <Activity className={`h-6 w-6 mr-3 ${
                reportCategory === 'clinical' ? 'text-blue-500' : 'text-gray-400'
              }`} />
              <div className="text-left">
                <h3 className="font-medium">Clinical Metrics</h3>
                <p className="text-sm text-gray-500">Patient outcomes & care quality</p>
              </div>
            </button>

            <button
              onClick={() => setReportCategory('financial')}
              className={`flex items-center p-4 rounded-lg ${
                reportCategory === 'financial'
                  ? 'bg-blue-50 border-2 border-blue-500'
                  : 'border-2 border-transparent hover:bg-gray-50'
              }`}
            >
              <DollarSign className={`h-6 w-6 mr-3 ${
                reportCategory === 'financial' ? 'text-blue-500' : 'text-gray-400'
              }`} />
              <div className="text-left">
                <h3 className="font-medium">Financial Reports</h3>
                <p className="text-sm text-gray-500">Revenue & billing analysis</p>
              </div>
            </button>

            <button
              onClick={() => setReportCategory('staff')}
              className={`flex items-center p-4 rounded-lg ${
                reportCategory === 'staff'
                  ? 'bg-blue-50 border-2 border-blue-500'
                  : 'border-2 border-transparent hover:bg-gray-50'
              }`}
            >
              <Users className={`h-6 w-6 mr-3 ${
                reportCategory === 'staff' ? 'text-blue-500' : 'text-gray-400'
              }`} />
              <div className="text-left">
                <h3 className="font-medium">Staff Analytics</h3>
                <p className="text-sm text-gray-500">Performance & workload</p>
              </div>
            </button>

            <button
              onClick={() => setReportCategory('compliance')}
              className={`flex items-center p-4 rounded-lg ${
                reportCategory === 'compliance'
                  ? 'bg-blue-50 border-2 border-blue-500'
                  : 'border-2 border-transparent hover:bg-gray-50'
              }`}
            >
              <FileText className={`h-6 w-6 mr-3 ${
                reportCategory === 'compliance' ? 'text-blue-500' : 'text-gray-400'
              }`} />
              <div className="text-left">
                <h3 className="font-medium">Compliance</h3>
                <p className="text-sm text-gray-500">Regulatory & safety reports</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-4">
        <div className="flex items-center space-x-4">
          <div>
            <label htmlFor="start-date" className="block text-sm font-medium text-gray-700">
              Start Date
            </label>
            <input
              type="date"
              id="start-date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="end-date" className="block text-sm font-medium text-gray-700">
              End Date
            </label>
            <input
              type="date"
              id="end-date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
          </div>
        </div>
        
        <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
          <Filter className="h-5 w-5 mr-2" />
          Advanced Filters
        </button>
      </div>

      {reportCategory === 'clinical' && renderClinicalMetrics()}
      {reportCategory === 'financial' && renderFinancialMetrics()}
      {reportCategory === 'staff' && renderStaffMetrics()}
      {reportCategory === 'compliance' && (
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Compliance reports are generated separately due to regulatory requirements.</p>
        </div>
      )}
    </div>
  );
}