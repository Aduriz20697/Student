
import React from 'react';
import type { Task } from '../types';
import { Difficulty } from '../types';
import { CheckIcon } from './icons/CheckIcon';

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const difficultyColors: Record<Difficulty, string> = {
  [Difficulty.Easy]: 'bg-green-500/20 text-green-400 border-green-500/30',
  [Difficulty.Medium]: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  [Difficulty.Hard]: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  const { id, text, difficulty, completed } = task;

  return (
    <div
      className={`
        flex items-center p-4 rounded-lg transition-all duration-300
        ${completed ? 'bg-slate-800/50 opacity-60' : 'bg-slate-800 hover:bg-slate-700/50 border border-slate-700'}
      `}
    >
      <button
        onClick={() => onToggle(id)}
        disabled={completed}
        className={`
          w-7 h-7 rounded-full border-2 flex-shrink-0 mr-4
          flex items-center justify-center transition-colors duration-200
          ${completed ? 'bg-indigo-500 border-indigo-500' : 'border-slate-500 hover:border-indigo-400'}
        `}
        aria-label={completed ? 'Task completed' : 'Complete task'}
      >
        {completed && <CheckIcon className="w-4 h-4 text-white" />}
      </button>
      <div className="flex-grow">
        <p className={`font-medium ${completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
          {text}
        </p>
      </div>
      <div className="flex items-center space-x-3 ml-4">
        <span
          className={`px-2 py-1 text-xs font-bold rounded-md border ${difficultyColors[difficulty]}`}
        >
          {difficulty}
        </span>
        <button
          onClick={() => onDelete(id)}
          className="text-slate-500 hover:text-red-400 transition-colors duration-200"
          aria-label="Delete task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};
