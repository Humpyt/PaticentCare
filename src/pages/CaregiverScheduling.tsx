import React, { useState } from 'react';
import { Plus, Calendar as CalendarIcon, Clock, Filter } from 'lucide-react';
import type { Schedule, Task } from '../types';
import AddTaskModal from '../components/scheduling/AddTaskModal';
import TaskList from '../components/scheduling/TaskList';
import Calendar from '../components/scheduling/Calendar';
import ScheduleDetails from '../components/scheduling/ScheduleDetails';

const mockSchedules: Schedule[] = [
  {
    id: '1',
    caregiverId: '1',
    patientId: '1',
    startTime: '09:00',
    endTime: '17:00',
    date: '2024-03-20',
    status: 'scheduled',
    tasks: [
      {
        id: '1',
        title: 'Morning Medication',
        description: 'Administer prescribed morning medication',
        patientId: '1',
        caregiverId: '1',
        status: 'pending',
        priority: 'high',
        type: 'medication',
        scheduledDate: '2024-03-20',
        scheduledTime: '09:30',
        duration: 15,
        recurrence: 'daily',
      },
      {
        id: '2',
        title: 'Physical Therapy',
        description: 'Assist with prescribed exercises',
        patientId: '1',
        caregiverId: '1',
        status: 'pending',
        priority: 'medium',
        type: 'therapy',
        scheduledDate: '2024-03-20',
        scheduledTime: '11:00',
        duration: 45,
        recurrence: 'weekly',
      },
    ],
  },
];

export default function CaregiverScheduling() {
  const [view, setView] = useState<'calendar' | 'list'>('calendar');
  const [schedules, setSchedules] = useState<Schedule[]>(mockSchedules);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(null);

  const handleAddTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...task,
      id: Math.random().toString(36).substr(2, 9),
    };

    // Find if there's an existing schedule for the given date
    const existingSchedule = schedules.find(
      schedule => schedule.date === task.scheduledDate &&
      schedule.caregiverId === task.caregiverId
    );

    if (existingSchedule) {
      // Add task to existing schedule
      setSchedules(prevSchedules =>
        prevSchedules.map(schedule =>
          schedule.id === existingSchedule.id
            ? { ...schedule, tasks: [...schedule.tasks, newTask] }
            : schedule
        )
      );
    } else {
      // Create new schedule with the task
      const newSchedule: Schedule = {
        id: Math.random().toString(36).substr(2, 9),
        caregiverId: task.caregiverId,
        patientId: task.patientId,
        startTime: task.scheduledTime,
        endTime: '17:00', // Default end time
        date: task.scheduledDate,
        status: 'scheduled',
        tasks: [newTask],
      };
      setSchedules(prevSchedules => [...prevSchedules, newSchedule]);
    }

    // If the task is added to the currently selected date, update the selected schedule
    if (task.scheduledDate === selectedSchedule?.date) {
      setSelectedSchedule(prevSchedule => {
        if (!prevSchedule) return null;
        return {
          ...prevSchedule,
          tasks: [...prevSchedule.tasks, newTask],
        };
      });
    }
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    // Find and set the schedule for the selected date
    const scheduleForDate = schedules.find(
      schedule => schedule.date === date.toISOString().split('T')[0]
    );
    setSelectedSchedule(scheduleForDate || null);
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Caregiver Scheduling</h1>
            <p className="mt-2 text-sm text-gray-700">
              Manage caregiver schedules and tasks
            </p>
          </div>
          <div className="flex space-x-4">
            <div className="flex rounded-md shadow-sm">
              <button
                onClick={() => setView('calendar')}
                className={`px-4 py-2 text-sm font-medium rounded-l-md border ${
                  view === 'calendar'
                    ? 'bg-blue-50 text-blue-700 border-blue-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                <CalendarIcon className="h-5 w-5" />
              </button>
              <button
                onClick={() => setView('list')}
                className={`px-4 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
                  view === 'list'
                    ? 'bg-blue-50 text-blue-700 border-blue-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Clock className="h-5 w-5" />
              </button>
            </div>
            <button
              onClick={() => setIsTaskModalOpen(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Task
            </button>
          </div>
        </div>
      </div>

      <div className="flex space-x-8">
        <div className="flex-1">
          {view === 'calendar' ? (
            <Calendar
              schedules={schedules}
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              onScheduleSelect={setSelectedSchedule}
            />
          ) : (
            <TaskList
              schedules={schedules}
              onScheduleSelect={setSelectedSchedule}
            />
          )}
        </div>
        {selectedSchedule && (
          <div className="w-96">
            <ScheduleDetails
              schedule={selectedSchedule}
              onClose={() => setSelectedSchedule(null)}
            />
          </div>
        )}
      </div>

      <AddTaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onAdd={handleAddTask}
        selectedDate={selectedDate}
      />
    </div>
  );
}