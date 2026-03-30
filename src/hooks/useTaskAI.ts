import { useState, useEffect, useCallback } from 'react';
import { AvatarId, Message, Task, DeviceState } from '../types';
import { chatWithTaskAI, analyzeSentiment, generateSpeech } from '../services/gemini';
import { AVATARS } from '../constants';

export function useTaskAI() {
  const [avatarId, setAvatarId] = useState<AvatarId>('default');
  const [messages, setMessages] = useState<Message[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [deviceState, setDeviceState] = useState<DeviceState>({
    wifi: true,
    brightness: 80,
    bluetooth: false,
    volume: 50
  });
  const [isTyping, setIsTyping] = useState(false);
  const [currentSentiment, setCurrentSentiment] = useState('Neutral');

  const sendMessage = useCallback(async (text: string) => {
    const userMessage: Message = {
      role: 'user',
      text,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      // Analyze sentiment
      const sentiment = await analyzeSentiment(text);
      setCurrentSentiment(sentiment);

      // Check for device commands
      const lowerText = text.toLowerCase();
      if (lowerText.includes('turn off wifi')) {
        setDeviceState(prev => ({ ...prev, wifi: false }));
      } else if (lowerText.includes('turn on wifi')) {
        setDeviceState(prev => ({ ...prev, wifi: true }));
      } else if (lowerText.includes('set brightness to')) {
        const match = lowerText.match(/set brightness to (\d+)/);
        if (match) setDeviceState(prev => ({ ...prev, brightness: parseInt(match[1]) }));
      }

      // Chat with AI
      const aiResponse = await chatWithTaskAI(text, messages, avatarId, sentiment);
      
      const modelMessage: Message = {
        role: 'model',
        text: aiResponse,
        timestamp: Date.now(),
        sentiment
      };

      setMessages(prev => [...prev, modelMessage]);

      // If it's a wake up command or briefing request, generate speech
      if (lowerText.includes('wake up') || lowerText.includes('briefing')) {
        const audioUrl = await generateSpeech(aiResponse);
        if (audioUrl) {
          const audio = new Audio(audioUrl);
          audio.play();
        }
      }

    } catch (error) {
      console.error('Error in Task AI:', error);
    } finally {
      setIsTyping(false);
    }
  }, [messages, avatarId]);

  const addTask = (title: string, priority: 'low' | 'medium' | 'high' = 'medium') => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      completed: false,
      priority
    };
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return {
    avatarId,
    setAvatarId,
    messages,
    sendMessage,
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    deviceState,
    isTyping,
    currentSentiment
  };
}
