import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Users, CheckSquare, MessageCircle, Zap } from 'lucide-react';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    
    setIsLoading(true);
    setTimeout(() => {
      login(username, password);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Side - Hero Section */}
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-8 lg:px-12 py-12">
          <div className="max-w-lg mx-auto lg:mx-0">
            <div className="flex items-center mb-8">
              <CheckSquare className="h-8 w-8 text-primary-600 mr-3" />
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">SocialTodo</h1>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Collaborate on tasks like never before
            </h2>
            
            <p className="text-lg text-gray-600 mb-8">
              Create, share, and complete tasks together with your team. 
              Stay organized and boost productivity with social collaboration.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start space-x-3">
                <Users className="h-6 w-6 text-primary-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Team Collaboration</h3>
                  <p className="text-sm text-gray-600">Share tasks and projects with teammates</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MessageCircle className="h-6 w-6 text-primary-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Real-time Updates</h3>
                  <p className="text-sm text-gray-600">See changes instantly across devices</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckSquare className="h-6 w-6 text-primary-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Smart Organization</h3>
                  <p className="text-sm text-gray-600">Organize tasks by projects and priorities</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Zap className="h-6 w-6 text-primary-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Boost Productivity</h3>
                  <p className="text-sm text-gray-600">Track progress and celebrate achievements</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex-1 flex items-center justify-center px-6 sm:px-8 py-12 bg-white lg:max-w-md lg:flex-initial">
          <div className="w-full max-w-sm">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Welcome back</h3>
              <p className="text-gray-600">Sign in to your account to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  required
                  className="input-field"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  className="input-field"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !username.trim()}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Demo account - use any username to get started
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}