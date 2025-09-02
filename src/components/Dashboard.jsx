import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import TodoList from './TodoList';
import ProjectView from './ProjectView';
import { TodoProvider } from '../contexts/TodoContext';

export default function Dashboard() {
  const [currentView, setCurrentView] = useState('todos');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <TodoProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar 
          currentView={currentView}
          setCurrentView={setCurrentView}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header 
            setSidebarOpen={setSidebarOpen}
          />
          
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {currentView === 'todos' && <TodoList />}
              {currentView === 'projects' && <ProjectView />}
            </div>
          </main>
        </div>
      </div>
    </TodoProvider>
  );
}