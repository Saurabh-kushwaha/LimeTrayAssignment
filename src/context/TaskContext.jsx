import React, { createContext, useContext, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const TaskContext = createContext();

export function TaskProvider({ children }) {
  // Store tasks and theme in localStorage
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  const [filter, setFilter] = useLocalStorage('filter', 'all');

  // Add task - memoized with useCallback
  const addTask = useCallback((text) => {
    const trimmedText = text.trim();
    if (!trimmedText) return;

    const newTask = {
      id: Date.now().toString(),
      text: trimmedText,
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  }, [setTasks]);

  // Toggle completed status - memoized with useCallback
  const toggleTask = useCallback((id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, [setTasks]);

  // Delete task - memoized with useCallback
  const deleteTask = useCallback((id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }, [setTasks]);

  // Reorder tasks after drag and drop - memoized with useCallback
  const reorderTasks = useCallback((startIndex, endIndex) => {
    setTasks((prevTasks) => {
      const result = Array.from(prevTasks);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    });
  }, [setTasks]);

  // Toggle theme - memoized with useCallback
  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, [setTheme]);

  // Filter tasks - memoized with useMemo
  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'completed':
        return tasks.filter((task) => task.completed);
      case 'pending':
        return tasks.filter((task) => !task.completed);
      case 'all':
      default:
        return tasks;
    }
  }, [tasks, filter]);

  // Memoize the context value to prevent unneeded re-renders of consumers
  const value = useMemo(
    () => ({
      tasks,
      filteredTasks,
      filter,
      theme,
      setFilter,
      addTask,
      toggleTask,
      deleteTask,
      reorderTasks,
      toggleTheme,
    }),
    [
      tasks,
      filteredTasks,
      filter,
      theme,
      setFilter,
      addTask,
      toggleTask,
      deleteTask,
      reorderTasks,
      toggleTheme,
    ]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
