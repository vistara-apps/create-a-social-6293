import React from 'react';
import { CheckSquare, Folder, Users, Calendar, X } from 'lucide-react';

export default function Sidebar({ currentView, setCurrentView, isOpen, setIsOpen }) {
  const navigation = [
    { name: 'My Tasks', key: 'todos', icon: CheckSquare },
    { name: 'Projects', key: 'projects', icon: Folder },
    { name: 'Team Tasks', key: 'team', icon: Users },
    { name: 'Calendar', key: 'calendar', icon: Calendar },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden">
        <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
        <button
          onClick={() => setIsOpen(false)}
          className="p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.key;
          
          return (
            <button
              key={item.key}
              onClick={() => {
                setCurrentView(item.key);
                setIsOpen(false);
              }}
              className={`w-full flex items-center px-3 py-2 text-left rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-primary-100 text-primary-700 border-primary-200'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className={`h-5 w-5 mr-3 ${isActive ? 'text-primary-600' : 'text-gray-500'}`} />
              {item.name}
            </button>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <div className="bg-primary-50 rounded-lg p-4">
          <h3 className="text-sm font-medium text-primary-900 mb-1">Upgrade to Pro</h3>
          <p className="text-xs text-primary-700 mb-3">Get unlimited projects and team members</p>
          <button className="w-full text-xs bg-primary-600 text-white py-2 px-3 rounded-md hover:bg-primary-700 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 lg:z-0
        w-64 bg-white border-r border-gray-200
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {sidebarContent}
      </div>
    </>
  );
}