
import React from 'react';
import type { Task } from '../types';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: number) => void;
  onDeleteTask: (id: number) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onToggleTask, onDeleteTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10 px-6 bg-slate-800/50 rounded-lg mt-4 border-2 border-dashed border-slate-700">
        <h3 className="text-xl font-semibold text-slate-300">No Quests Await!</h3>
        <p className="text-slate-400 mt-2">Add a new task above to start your adventure.</p>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-3">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} />
      ))}
    </div>
  );
};
