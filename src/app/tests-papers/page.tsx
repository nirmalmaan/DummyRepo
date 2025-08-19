'use client';

import React, { useState } from 'react';
import { Search, Download, Clock, FileText, Target, Calendar } from 'lucide-react';

export default function TestsPapersPage() {
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const practicePapers = [
    {
      id: 1,
      title: 'Class 8 Mathematics - Algebra Practice Test',
      subject: 'Mathematics',
      class: '8',
      totalQuestions: 25,
      timeLimit: 60,
      totalMarks: 100,
      difficulty: 'Medium'
    },
    {
      id: 2,
      title: 'Class 9 Science - Physics Fundamentals',
      subject: 'Science',
      class: '9',
      totalQuestions: 30,
      timeLimit: 90,
      totalMarks: 100,
      difficulty: 'Hard'
    }
  ];

  const previousYearPapers = [
    {
      id: 1,
      title: 'CBSE Class 10 Mathematics 2023',
      subject: 'Mathematics',
      class: '10',
      board: 'CBSE',
      year: 2023,
      totalQuestions: 38,
      timeLimit: 180,
      totalMarks: 80
    },
    {
      id: 2,
      title: 'ICSE Class 9 Science 2023',
      subject: 'Science',
      class: '9',
      board: 'ICSE',
      year: 2023,
      totalQuestions: 35,
      timeLimit: 150,
      totalMarks: 80
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Tests & Practice Papers
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Access comprehensive practice tests and previous year question papers 
            to excel in your studies and prepare for board examinations.
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Classes</option>
                <option value="8">Class 8</option>
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Subjects</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search papers..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>
          </div>
        </div>

        {/* Practice Papers */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Practice Tests</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practicePapers.map((paper) => (
              <div key={paper.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Target className="w-5 h-5 text-blue-600" />
                  <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded-full">Practice Test</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{paper.title}</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <FileText className="w-4 h-4" />
                    <span>{paper.totalQuestions} Questions</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{paper.timeLimit} min</span>
                  </div>
                </div>
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Start Test
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Previous Year Papers */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Previous Year Papers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {previousYearPapers.map((paper) => (
              <div key={paper.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Calendar className="w-5 h-5 text-green-600" />
                  <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded-full">Previous Year</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{paper.title}</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <FileText className="w-4 h-4" />
                    <span>{paper.totalQuestions} Questions</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{paper.timeLimit} min</span>
                  </div>
                </div>
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors">
                  Download PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
