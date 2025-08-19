'use client';

import React from 'react';
import { BookOpen, Gamepad2, Brain, Award, Clock, TrendingUp, Target, Star } from 'lucide-react';

export default function StudentDashboard() {
  const subjects = [
    {
      name: 'Mathematics',
      progress: 78,
      icon: '🔢',
      color: 'bg-blue-500',
      lastLesson: 'Algebra Basics',
      nextLesson: 'Linear Equations'
    },
    {
      name: 'Science',
      progress: 85,
      icon: '🔬',
      color: 'bg-green-500',
      lastLesson: 'Chemical Reactions',
      nextLesson: 'Periodic Table'
    },
    {
      name: 'English',
      progress: 92,
      icon: '📚',
      color: 'bg-purple-500',
      lastLesson: 'Grammar Rules',
      nextLesson: 'Essay Writing'
    }
  ];

  const recentAchievements = [
    { title: 'Math Master', description: 'Completed 10 algebra problems', icon: Award, color: 'text-blue-600' },
    { title: 'Science Explorer', description: 'Finished chemistry module', icon: Brain, color: 'text-green-600' },
    { title: 'Grammar Guru', description: 'Perfect score on grammar quiz', icon: Star, color: 'text-purple-600' }
  ];

  const recommendedGames = [
    { name: 'Math Puzzle Adventure', subject: 'Mathematics', difficulty: 'Medium', rating: 4.8 },
    { name: 'Science Lab Explorer', subject: 'Science', difficulty: 'Hard', rating: 4.9 },
    { name: 'Word Quest', subject: 'English', difficulty: 'Easy', rating: 4.6 }
  ];

  const learningStats = [
    { label: 'Study Time Today', value: '2h 15m', icon: Clock, color: 'text-blue-600' },
    { label: 'Lessons Completed', value: '8', icon: BookOpen, color: 'text-green-600' },
    { label: 'Quiz Score Avg', value: '87%', icon: TrendingUp, color: 'text-purple-600' },
    { label: 'Streak Days', value: '12', icon: Target, color: 'text-orange-600' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
              <p className="text-gray-600">Welcome back! Ready to continue learning?</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Start Learning
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                View Progress
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Learning Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {learningStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subjects Progress */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Your Subjects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subjects.map((subject, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{subject.icon}</span>
                    <h3 className="font-semibold text-gray-900">{subject.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">{subject.progress}%</div>
                    <div className="text-sm text-gray-500">Progress</div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                  <div 
                    className={`${subject.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${subject.progress}%` }}
                  ></div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Lesson:</span>
                    <span className="text-gray-900">{subject.lastLesson}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Next:</span>
                    <span className="text-gray-900">{subject.nextLesson}</span>
                  </div>
                </div>
                
                <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  Continue Learning
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Achievements & Recommended Games */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Achievements */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h2>
            <div className="space-y-3">
              {recentAchievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <achievement.icon className={`w-6 h-6 ${achievement.color}`} />
                  <div>
                    <h3 className="font-medium text-gray-900">{achievement.title}</h3>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Games */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recommended Games</h2>
            <div className="space-y-3">
              {recommendedGames.map((game, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{game.name}</h3>
                    <p className="text-sm text-gray-600">{game.subject} • {game.difficulty}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{game.rating}</span>
                    <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors">
                      Play
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Learning Path */}
        <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
          <div className="flex items-center space-x-3 mb-4">
            <Brain className="w-6 h-6 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">AI Learning Path</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-purple-50 rounded-lg">
              <h3 className="font-medium text-purple-900 mb-2">Recommended Next Steps</h3>
              <p className="text-sm text-purple-700">
                Based on your performance, we recommend focusing on Linear Equations in Mathematics 
                and completing the Chemistry module in Science.
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-medium text-blue-900 mb-2">Learning Tips</h3>
              <p className="text-sm text-blue-700">
                Try practicing math problems for 20 minutes daily. Your consistent study pattern 
                shows great improvement potential!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


