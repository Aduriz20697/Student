
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { UserProfile } from './components/UserProfile';
import { TaskList } from './components/TaskList';
import { AddTaskForm } from './components/AddTaskForm';
import { AiAssistant } from './components/AiAssistant';
import type { Task, UserProfileData, Difficulty } from './types';
import { XP_VALUES, LEVEL_UP_BASE } from './constants';
import { getMotivationalMessage, getTaskCompletionMessage } from './services/geminiService';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const savedTasks = localStorage.getItem('studyQuestTasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Could not parse tasks from localStorage:", error);
      return [];
    }
  });

  const [userProfile, setUserProfile] = useState<UserProfileData>(() => {
    try {
      const savedProfile = localStorage.getItem('studyQuestProfile');
      return savedProfile ? JSON.parse(savedProfile) : {
        level: 1,
        xp: 0,
        xpToNextLevel: LEVEL_UP_BASE,
        name: 'Student',
      };
    } catch (error) {
      console.error("Could not parse profile from localStorage:", error);
      return {
        level: 1,
        xp: 0,
        xpToNextLevel: LEVEL_UP_BASE,
        name: 'Student',
      };
    }
  });

  const [aiMessage, setAiMessage] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState<boolean>(true);
  
  const fetchWelcomeMessage = useCallback(async () => {
    setIsAiLoading(true);
    try {
      const message = await getMotivationalMessage(userProfile.name, userProfile.level, tasks);
      setAiMessage(message);
    } catch (error) {
      console.error('Failed to get motivational message:', error);
      setAiMessage('Welcome! Ready to tackle your tasks? Let\'s get started!');
    } finally {
      setIsAiLoading(false);
    }
  }, [userProfile.name, userProfile.level, tasks]);

  useEffect(() => {
    fetchWelcomeMessage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem('studyQuestTasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('studyQuestProfile', JSON.stringify(userProfile));
  }, [userProfile]);
  
  const handleAddTask = (text: string, difficulty: Difficulty) => {
    const newTask: Task = {
      id: Date.now(),
      text,
      difficulty,
      completed: false,
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  const handleToggleTask = async (id: number) => {
    let completedTask: Task | undefined;
    
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.id === id && !task.completed) {
          completedTask = { ...task, completed: true };
          return completedTask;
        }
        return task;
      })
    );

    if (completedTask) {
      const xpGained = XP_VALUES[completedTask.difficulty];
      let newXp = userProfile.xp + xpGained;
      let newLevel = userProfile.level;
      let newXpToNextLevel = userProfile.xpToNextLevel;
      let leveledUp = false;

      while (newXp >= newXpToNextLevel) {
        leveledUp = true;
        newXp -= newXpToNextLevel;
        newLevel++;
        newXpToNextLevel = Math.floor(newXpToNextLevel * 1.5);
      }

      setUserProfile({ ...userProfile, xp: newXp, level: newLevel, xpToNextLevel: newXpToNextLevel });
      
      setIsAiLoading(true);
      try {
        const message = await getTaskCompletionMessage(userProfile.name, completedTask, leveledUp, newLevel);
        setAiMessage(message);
      } catch (error) {
        console.error('Failed to get completion message:', error);
        setAiMessage(`Great job on completing "${completedTask.text}"! Keep up the momentum!`);
      } finally {
        setIsAiLoading(false);
      }
    }
  };

  const handleDeleteTask = (id: number) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };
  
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        <main className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-slate-200 mb-4">Your Quests</h2>
            <AddTaskForm onAddTask={handleAddTask} />
            <TaskList tasks={tasks} onToggleTask={handleToggleTask} onDeleteTask={handleDeleteTask} />
          </div>
          <div className="md:col-span-1 space-y-8">
            <UserProfile profile={userProfile} />
            <AiAssistant message={aiMessage} isLoading={isAiLoading} onGetNewTip={fetchWelcomeMessage} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
