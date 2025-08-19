'use client';

import React from 'react';
import { Users, BarChart3, Clock, Shield, TrendingUp, Award, BookOpen, Eye } from 'lucide-react';

export default function ParentPortal() {
  const children = [
    {
      name: 'Aarav Sharma',
      class: 'Class 8',
      subjects: ['Mathematics', 'Science', 'English'],
      progress: 78,
      screenTime: '2h 15m',
      lastActive: '2 hours ago'
    },
    {
      name: 'Priya Sharma',
      class: 'Class 6',
      subjects: ['Mathematics', 'Science', 'Hindi'],
      progress: 85,
      screenTime: '1h 45m',
      lastActive: '1 hour ago'
    }
  ];

  const recentActivities = [
    { child: 'Aarav', action: 'Completed Math Quiz', time: '1 hour ago', score: '85%' },
    { child: 'Priya', action: 'Played Science Game', time: '2 hours ago', score: '92%' },
    { child: 'Aarav', action: 'Read English Chapter', time: '3 hours ago', score: 'N/A' },
    { child: 'Priya', action: 'Solved Math Problems', time: '4 hours ago', score: '78%' }
  ];

  const insights = [
    {
      type: 'warning',
      title: 'Screen Time Alert',
      message: 'Aarav has exceeded daily screen time limit by 15 minutes'
    },
    {
      type: 'success',
      title: 'Great Progress!',
      message: 'Priya improved 12% in Mathematics this week'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Parent Portal</h1>
              <p className="text-gray-600">Monitor your children's learning progress and screen time.</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                Set Limits
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                Contact Teacher
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Children Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {children.map((child, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{child.name}</h2>
                  <p className="text-gray-600">{child.class}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">{child.progress}%</div>
                  <div className="text-sm text-gray-500">Progress</div>
                </div>
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Subjects:</span>
                  <span className="text-gray-900">{child.subjects.join(', ')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Screen Time:</span>
                  <span className="text-gray-900">{child.screenTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Last Active:</span>
                  <span className="text-gray-900">{child.lastActive}</span>
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  View Progress
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  Set Limits
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <Clock className="w-8 h-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Screen Time</p>
                <p className="text-2xl font-bold text-gray-900">4h 0m</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <BookOpen className="w-8 h-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Lessons Completed</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <Award className="w-8 h-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Achievements</p>
                <p className="text-2xl font-bold text-gray-900">8</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <TrendingUp className="w-8 h-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg. Score</p>
                <p className="text-2xl font-bold text-gray-900">82%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activities & Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activities */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h2>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{activity.child}: {activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                  {activity.score !== 'N/A' && (
                    <span className="text-sm font-medium text-blue-600">{activity.score}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Eye className="w-6 h-6 text-purple-600" />
              <h2 className="text-lg font-semibold text-gray-900">AI Insights</h2>
            </div>
            <div className="space-y-3">
              {insights.map((insight, index) => (
                <div key={index} className={`p-3 rounded-lg ${
                  insight.type === 'warning' ? 'bg-yellow-50 border border-yellow-200' : 'bg-green-50 border border-green-200'
                }`}>
                  <h3 className={`font-medium text-sm ${
                    insight.type === 'warning' ? 'text-yellow-800' : 'text-green-800'
                  }`}>
                    {insight.title}
                  </h3>
                  <p className={`text-sm ${
                    insight.type === 'warning' ? 'text-yellow-700' : 'text-green-700'
                  }`}>
                    {insight.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


