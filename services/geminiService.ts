
import { GoogleGenAI } from "@google/genai";
import type { Task } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getUncompletedTasksText = (tasks: Task[]): string => {
  const uncompleted = tasks.filter(t => !t.completed);
  if (uncompleted.length === 0) {
    return "The user has no pending tasks. They are all caught up!";
  }
  return `Here are the user's current pending tasks: ${uncompleted.map(t => `"${t.text}" (${t.difficulty})`).join(', ')}.`;
};

export const getMotivationalMessage = async (userName: string, level: number, tasks: Task[]): Promise<string> => {
  const prompt = `
    You are 'QuestMaster', an encouraging and motivating AI study buddy for a gamified productivity app.
    Your tone should be inspiring, friendly, and a little bit epic, like a guide in a fantasy game.
    The user's name is ${userName} and they are at Level ${level}.
    ${getUncompletedTasksText(tasks)}
    
    Based on their level and pending tasks, provide a short (2-3 sentences) motivational message.
    - If they have no tasks, congratulate them and suggest they add a new quest.
    - If they have tasks, encourage them to tackle one, perhaps suggesting one to start with.
    - Do not use markdown or emojis. Just plain text.
  `;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini API error in getMotivationalMessage:", error);
    return "Error generating message. Keep up the great work!";
  }
};

export const getTaskCompletionMessage = async (userName: string, task: Task, leveledUp: boolean, newLevel: number): Promise<string> => {
  let prompt = `
    You are 'QuestMaster', an encouraging and motivating AI study buddy.
    The user, ${userName}, just completed a task: "${task.text}" with difficulty ${task.difficulty}.
    Generate a short, celebratory message (1-2 sentences).
  `;

  if (leveledUp) {
    prompt += `\nThey also just LEVELED UP to Level ${newLevel}! Make the message extra epic and congratulatory about reaching this new milestone.`;
  }
  
  prompt += "\nDo not use markdown or emojis. Just plain text.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini API error in getTaskCompletionMessage:", error);
    return "Quest complete! An amazing achievement!";
  }
};
