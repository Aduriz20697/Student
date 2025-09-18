
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface AiAssistantProps {
  message: string;
  isLoading: boolean;
  onGetNewTip: () => void;
}

const LoadingSkeleton: React.FC = () => (
  <div className="space-y-2 animate-pulse">
    <div className="h-4 bg-slate-700 rounded w-5/6"></div>
    <div className="h-4 bg-slate-700 rounded w-full"></div>
    <div className="h-4 bg-slate-700 rounded w-3/4"></div>
  </div>
);

export const AiAssistant: React.FC<AiAssistantProps> = ({ message, isLoading, onGetNewTip }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
      <div className="flex items-center mb-4">
        <SparklesIcon className="w-6 h-6 text-indigo-400 mr-3" />
        <h2 className="text-xl font-bold text-slate-200">AI QuestMaster</h2>
      </div>
      <div className="min-h-[6rem] text-slate-300 italic border-l-4 border-indigo-500/50 pl-4 py-2">
        {isLoading ? <LoadingSkeleton /> : <p>"{message}"</p>}
      </div>
      <button 
        onClick={onGetNewTip}
        disabled={isLoading}
        className="mt-4 w-full text-center bg-slate-700/50 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-indigo-300 font-semibold py-2 px-4 rounded-md transition-colors"
      >
        {isLoading ? 'Thinking...' : 'Get a new tip'}
      </button>
    </div>
  );
};
