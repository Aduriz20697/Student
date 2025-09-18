
import React from 'react';
import type { UserProfileData } from '../types';

interface UserProfileProps {
  profile: UserProfileData;
}

export const UserProfile: React.FC<UserProfileProps> = ({ profile }) => {
  const { name, level, xp, xpToNextLevel } = profile;
  const progressPercentage = Math.min((xp / xpToNextLevel) * 100, 100);

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
      <h2 className="text-2xl font-bold text-slate-200 mb-4">{name}'s Progress</h2>
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-end mb-1">
            <span className="font-bold text-indigo-400">Level {level}</span>
            <span className="text-sm font-medium text-slate-400">
              {xp} / {xpToNextLevel} XP
            </span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-violet-500 to-indigo-500 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};
