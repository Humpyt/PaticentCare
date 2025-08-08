import React from 'react';
import { format } from 'date-fns';
import { Clock, AlertCircle, CheckCircle, Calendar, User } from 'lucide-react';
import type { Schedule } from '../../types';

interface TaskListProps {
  schedules: Schedule[];
  onScheduleSelect: (schedule: Schedule) => void;
}

export default function TaskList({ schedules, onScheduleSelect }: TaskListProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTaskTypeColor = (type: string) => {
    switch (type) {
      case 'medication':
        return 'bg-purple-100 text-purple-800';
      case 'therapy':
        return 'bg-blue-100 text-blue-800';
      case 'routine-care':
        return 'bg-green-100 text-green-800';
      case 'check-up':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white shadow rounded-lg divide-y divide-gray-200">
      {schedules.map(schedule => (
        <div
          key={schedule.id}
          className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
          onClick={() => onScheduleSelect(schedule)}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Calendar className="h-5 w-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-900">
                {format(new Date(schedule.date), 'MMMM d, yyyy')}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-gray-400" />
                <span className="text-sm text-gray-500">
                  {schedule.startTime} - {schedule.endTime}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-400" />
                <span className="text-sm text-gray-500">
                  Caregiver #{schedule.caregiverId}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {schedule.tasks.map(task => (
              <div
                key={task.id}
                className="flex items-center justify-between p-3 border rounded-lg hover:shadow-sm transition-shadow"
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTaskTypeColor(task.type)}`}>
                      {task.type}
                    </span>
                    <h3 className="text-sm font-medium text-gray-900">{task.title}</h3>
                  </div>
                  <p className="mt-1 text-sm text-gray-500">{task.description}</p>
                </div>
                <div className="ml-4 flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-500">{task.scheduledTime}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(task.status)}
                    <span className="text-sm text-gray-500">{task.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}