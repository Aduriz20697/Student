
import React, { useState } from 'react';
import { Difficulty } from '../types';
import { PlusIcon } from './icons/PlusIcon';

interface AddTaskFormProps {
  onAddTask: (text: string, difficulty: Difficulty) => void;
}

const difficultyOptions = [Difficulty.Easy, Difficulty.Medium, Difficulty.Hard];

export const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAddTask }) => {
  const [text, setText] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.Medium);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAddTask(text.trim(), difficulty);
      setText('');
      setDifficulty(Difficulty.Medium);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-slate-800 rounded-lg flex flex-col sm:flex-row items-center gap-3">
      <div className="relative w-full">
        <PlusIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new quest..."
          className="w-full bg-slate-900 border border-slate-700 rounded-md py-2.5 pl-10 pr-4 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
        />
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          className="w-full sm:w-auto bg-slate-900 border border-slate-700 rounded-md py-2.5 px-3 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
        >
          {difficultyOptions.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <button
          type="submit"
          className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-5 rounded-md transition-colors duration-200 flex items-center justify-center"
        >
          Add
        </button>
      </div>
    </form>
  );
};
