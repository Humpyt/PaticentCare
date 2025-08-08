import React, { useState } from 'react';
import { format, addHours, startOfDay, endOfDay, eachHourOfInterval } from 'date-fns';
import { Clock, User, GripVertical } from 'lucide-react';
import type { Schedule } from '../../types';

interface CalendarProps {
  schedules: Schedule[];
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  onScheduleSelect: (schedule: Schedule) => void;
}

export default function Calendar({ schedules, selectedDate, onScheduleSelect }: CalendarProps) {
  const [draggedTask, setDraggedTask] = useState<string | null>(null);
  
  const dayStart = startOfDay(selectedDate);
  const dayEnd = endOfDay(selectedDate);
  const hours = eachHourOfInterval({ start: dayStart, end: dayEnd });

  const getTasksForHour = (hour: Date) => {
    return schedules
      .flatMap(schedule => schedule.tasks)
      .filter(task => {
        const taskHour = parseInt(task.scheduledTime.split(':')[0]);
        return taskHour === hour.getHours();
      });
  };

  const getTaskTypeColor = (type: string) => {
    switch (type) {
      case 'medication':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'therapy':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'routine-care':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'check-up':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityIndicator = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-4 border-red-500';
      case 'medium':
        return 'border-l-4 border-yellow-500';
      case 'low':
        return 'border-l-4 border-green-500';
      default:
        return '';
    }
  };

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId);
  };

  const handleDragOver = (e: React.DragEvent, hour: Date) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, hour: Date) => {
    e.preventDefault();
    if (!draggedTask) return;

    // Here you would update the task's scheduled time
    console.log(`Moved task ${draggedTask} to ${format(hour, 'HH:mm')}`);
    setDraggedTask(null);
  };

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {format(selectedDate, 'EEEE, MMMM d, yyyy')}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-purple-100 rounded-full border border-purple-200"></span>
              <span className="text-sm text-gray-600">Medication</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-blue-100 rounded-full border border-blue-200"></span>
              <span className="text-sm text-gray-600">Therapy</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-green-100 rounded-full border border-green-200"></span>
              <span className="text-sm text-gray-600">Routine Care</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-yellow-100 rounded-full border border-yellow-200"></span>
              <span className="text-sm text-gray-600">Check-up</span>
            </div>
          </div>
        </div>

        <div className="border rounded-lg overflow-hidden">
          {hours.map((hour, index) => {
            const tasks = getTasksForHour(hour);
            const isCurrentHour = new Date().getHours() === hour.getHours();

            return (
              <div
                key={hour.toISOString()}
                className={`flex border-b last:border-b-0 ${
                  isCurrentHour ? 'bg-blue-50' : 'hover:bg-gray-50'
                }`}
                onDragOver={(e) => handleDragOver(e, hour)}
                onDrop={(e) => handleDrop(e, hour)}
              >
                <div className="w-24 p-4 border-r bg-gray-50">
                  <span className="text-sm font-medium text-gray-700">
                    {format(hour, 'h:mm a')}
                  </span>
                </div>
                <div className="flex-1 p-2 min-h-[100px]">
                  <div className="space-y-2">
                    {tasks.map(task => {
                      const schedule = schedules.find(s =>
                        s.tasks.some(t => t.id === task.id)
                      );
                      if (!schedule) return null;

                      return (
                        <div
                          key={task.id}
                          draggable
                          onDragStart={() => handleDragStart(task.id)}
                          onClick={() => onScheduleSelect(schedule)}
                          className={`
                            flex items-center group relative p-2 rounded border
                            ${getTaskTypeColor(task.type)}
                            ${getPriorityIndicator(task.priority)}
                            cursor-pointer hover:shadow-md transition-shadow
                          `}
                        >
                          <GripVertical className="h-4 w-4 text-gray-400 opacity-0 group-hover:opacity-100 cursor-grab" />
                          <div className="ml-2 flex-1">
                            <div className="font-medium text-sm">{task.title}</div>
                            <div className="flex items-center space-x-2 mt-1">
                              <div className="flex items-center text-xs text-gray-500">
                                <Clock className="h-3 w-3 mr-1" />
                                {task.duration}m
                              </div>
                              <div className="flex items-center text-xs text-gray-500">
                                <User className="h-3 w-3 mr-1" />
                                Caregiver #{schedule.caregiverId}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}