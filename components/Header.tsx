
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-600">
        Study Quest AI
      </h1>
      <p className="text-slate-400 mt-2">Turn your tasks into epic adventures.</p>
    </header>
  );
};
