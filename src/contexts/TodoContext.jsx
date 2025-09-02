import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const TodoContext = createContext();

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
}

export function TodoProvider({ children }) {
  const { user } = useAuth();
  const [todos, setTodos] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // Load data from localStorage
    const savedTodos = localStorage.getItem('todos');
    const savedProjects = localStorage.getItem('projects');
    
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    } else {
      // Initialize with sample data
      const sampleTodos = [
        {
          id: 1,
          title: 'Welcome to SocialTodo!',
          description: 'Complete this task to get started',
          completed: false,
          priority: 'medium',
          dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          assignedTo: user?.id,
          assignedBy: user?.id,
          projectId: null,
          createdAt: new Date().toISOString(),
          sharedWith: []
        },
        {
          id: 2,
          title: 'Set up your first project',
          description: 'Create a project to organize your tasks better',
          completed: false,
          priority: 'high',
          dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
          assignedTo: user?.id,
          assignedBy: user?.id,
          projectId: null,
          createdAt: new Date().toISOString(),
          sharedWith: []
        }
      ];
      setTodos(sampleTodos);
    }
    
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    } else {
      // Initialize with sample project
      const sampleProjects = [
        {
          id: 1,
          name: 'Getting Started',
          description: 'Learn the basics of SocialTodo',
          color: '#3b82f6',
          members: [user?.id],
          createdBy: user?.id,
          createdAt: new Date().toISOString()
        }
      ];
      setProjects(sampleProjects);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects));
  }, [projects]);

  const addTodo = (todoData) => {
    const newTodo = {
      id: Date.now(),
      ...todoData,
      completed: false,
      assignedTo: user?.id,
      assignedBy: user?.id,
      createdAt: new Date().toISOString(),
      sharedWith: todoData.sharedWith || []
    };
    setTodos(prev => [newTodo, ...prev]);
    return newTodo;
  };

  const updateTodo = (id, updates) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, ...updates } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const addProject = (projectData) => {
    const newProject = {
      id: Date.now(),
      ...projectData,
      members: [user?.id],
      createdBy: user?.id,
      createdAt: new Date().toISOString()
    };
    setProjects(prev => [newProject, ...prev]);
    return newProject;
  };

  const updateProject = (id, updates) => {
    setProjects(prev => prev.map(project => 
      project.id === id ? { ...project, ...updates } : project
    ));
  };

  const deleteProject = (id) => {
    setProjects(prev => prev.filter(project => project.id !== id));
    // Also remove todos associated with this project
    setTodos(prev => prev.filter(todo => todo.projectId !== id));
  };

  const value = {
    todos,
    projects,
    addTodo,
    updateTodo,
    deleteTodo,
    addProject,
    updateProject,
    deleteProject
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
}