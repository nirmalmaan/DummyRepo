'use client';

import React from 'react';
import { Users, BookOpen, Shield, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const portals = [
    {
      title: 'Student Dashboard',
      description: 'Track your learning progress, complete lessons, and play educational games.',
      icon: BookOpen,
      color: 'bg-blue-500',
      href: '/student',
      features: ['Progress Tracking', 'Interactive Lessons', 'Educational Games', 'AI Insights']
    },
    {
      title: 'Teacher Portal',
      description: 'Manage your classes, create quizzes, and monitor student performance.',
      icon: Users,
      color: 'bg-green-500',
      href: '/teacher',
      features: ['Class Management', 'Quiz Creation', 'Performance Analytics', 'AI Insights']
    },
    {
      title: 'Parent Portal',
      description: 'Monitor your children\'s progress and control screen time.',
      icon: Shield,
      color: 'bg-purple-500',
      href: '/parent',
      features: ['Progress Monitoring', 'Screen Time Control', 'Teacher Communication', 'Reports']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Welcome to BrightXR</h1>
            <p className="text-xl text-gray-600 mt-2">Choose your portal to get started</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {portals.map((portal, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* Portal Header */}
              <div className={`${portal.color} p-6 rounded-t-xl`}>
                <div className="flex items-center justify-between">
                  <portal.icon className="w-12 h-12 text-white" />
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mt-4">{portal.title}</h2>
              </div>

              {/* Portal Content */}
              <div className="p-6">
                <p className="text-gray-600 mb-6">{portal.description}</p>
                
                {/* Features List */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Key Features:</h3>
                  <ul className="space-y-2">
                    {portal.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <Link 
                  href={portal.href}
                  className="block w-full bg-gray-900 text-white text-center py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                >
                  Access Portal
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Choose BrightXR?</h2>
            <p className="text-gray-600 mb-6">
              BrightXR combines cutting-edge AR/VR technology with AI-powered insights to create 
              engaging and effective learning experiences. Whether you're a student, teacher, or parent, 
              our platform provides the tools you need to succeed in education.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Interactive Learning</h3>
                <p className="text-sm text-gray-600">Engage with immersive 3D content</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Collaborative</h3>
                <p className="text-sm text-gray-600">Connect with teachers and peers</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Safe & Secure</h3>
                <p className="text-sm text-gray-600">Protected learning environment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


