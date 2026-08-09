import React from 'react';
import { TaskProvider, useTasks } from './context/TaskContext';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskFilters from './components/TaskFilters';

function AppContent() {
  const { theme } = useTasks();

  return (
    <div className={`app-wrapper ${theme}`}>
      <main className="app-container">
        <header className="app-header">
          <h1 id="app-title">TaskFlow</h1>
          <p className="subtitle">Optimize your day, one task at a time</p>
        </header>

        <section className="card">
          <TaskForm />
          <TaskFilters />
          <TaskList />
        </section>
      </main>
    </div>
  );
}

export function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}

export default App;
