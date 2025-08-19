import React from 'react';
import { Gamepad2, Puzzle, Palette, Brain, Target, Star, Play, Download } from 'lucide-react';

export default function GamesPage() {
  const games = [
    {
      id: 1,
      name: 'Math Puzzle Adventure',
      category: 'educational',
      subject: 'Mathematics',
      ageGroup: '8-12',
      description: 'Solve math puzzles while exploring a magical world. Practice addition, subtraction, multiplication, and division.',
      thumbnail: '/api/placeholder/300/200',
      difficulty: 'Medium',
      rating: 4.8,
      playCount: 1250,
      unityWebGLUrl: '/games/math-puzzle',
      isActive: true
    },
    {
      id: 2,
      name: 'Science Lab Explorer',
      category: 'educational',
      subject: 'Science',
      ageGroup: '10-15',
      description: 'Conduct virtual science experiments. Learn about chemistry, physics, and biology through interactive simulations.',
      thumbnail: '/api/placeholder/300/200',
      difficulty: 'Hard',
      rating: 4.9,
      playCount: 890,
      unityWebGLUrl: '/games/science-lab',
      isActive: true
    },
    {
      id: 3,
      name: 'Word Quest',
      category: 'educational',
      subject: 'English',
      ageGroup: '7-12',
      description: 'Build vocabulary and improve language skills through word puzzles and spelling challenges.',
      thumbnail: '/api/placeholder/300/200',
      difficulty: 'Easy',
      rating: 4.6,
      playCount: 2100,
      unityWebGLUrl: '/games/word-quest',
      isActive: true
    },
    {
      id: 4,
      name: 'Color Master',
      category: 'coloring',
      subject: 'Art',
      ageGroup: '5-10',
      description: 'Express creativity through digital coloring. Learn about colors, patterns, and artistic techniques.',
      thumbnail: '/api/placeholder/300/200',
      difficulty: 'Easy',
      rating: 4.7,
      playCount: 1800,
      unityWebGLUrl: '/games/color-master',
      isActive: true
    },
    {
      id: 5,
      name: 'Treasure Hunt',
      category: 'fun',
      subject: 'General',
      ageGroup: '8-14',
      description: 'Embark on an exciting treasure hunt adventure. Solve riddles and find hidden treasures.',
      thumbnail: '/api/placeholder/300/200',
      difficulty: 'Medium',
      rating: 4.5,
      playCount: 950,
      unityWebGLUrl: '/games/treasure-hunt',
      isActive: true
    },
    {
      id: 6,
      name: 'Memory Match',
      category: 'puzzle',
      subject: 'General',
      ageGroup: '6-12',
      description: 'Test your memory with matching card games. Improve concentration and cognitive skills.',
      thumbnail: '/api/placeholder/300/200',
      difficulty: 'Easy',
      rating: 4.4,
      playCount: 1600,
      unityWebGLUrl: '/games/memory-match',
      isActive: true
    }
  ];

  const categories = [
    { name: 'All', icon: Gamepad2, count: games.length },
    { name: 'Educational', icon: Brain, count: games.filter(g => g.category === 'educational').length },
    { name: 'Puzzle', icon: Puzzle, count: games.filter(g => g.category === 'puzzle').length },
    { name: 'Coloring', icon: Palette, count: games.filter(g => g.category === 'coloring').length },
    { name: 'Fun', icon: Target, count: games.filter(g => g.category === 'fun').length }
  ];

  const subjects = ['All', 'Mathematics', 'Science', 'English', 'Art', 'General'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Games Hub
          </h1>
          <p className="text-xl lg:text-2xl text-green-100 max-w-4xl mx-auto leading-relaxed">
            Learn while having fun! Access a collection of educational games, puzzles, 
            and interactive experiences designed to make learning engaging and enjoyable.
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Category</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    className="flex items-center space-x-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <category.icon className="w-4 h-4" />
                    <span>{category.name}</span>
                    <span className="text-xs bg-gray-300 text-gray-600 px-2 py-1 rounded-full">
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Subject Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>

            {/* Age Group Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age Group</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                <option value="all">All Ages</option>
                <option value="5-8">5-8 years</option>
                <option value="8-12">8-12 years</option>
                <option value="10-15">10-15 years</option>
              </select>
            </div>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <div key={game.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-200">
              {/* Game Thumbnail */}
              <div className="relative h-48 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
                <Gamepad2 className="w-16 h-16 text-green-600" />
                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    game.category === 'educational' ? 'bg-blue-100 text-blue-700' :
                    game.category === 'puzzle' ? 'bg-purple-100 text-purple-700' :
                    game.category === 'coloring' ? 'bg-pink-100 text-pink-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {game.category}
                  </span>
                </div>
              </div>

              {/* Game Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{game.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{game.rating}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {game.description}
                </p>

                {/* Game Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-sm text-gray-500">
                    <span className="font-medium">Subject:</span> {game.subject}
                  </div>
                  <div className="text-sm text-gray-500">
                    <span className="font-medium">Age:</span> {game.ageGroup}
                  </div>
                  <div className="text-sm text-gray-500">
                    <span className="font-medium">Difficulty:</span> {game.difficulty}
                  </div>
                  <div className="text-sm text-gray-500">
                    <span className="font-medium">Players:</span> {game.playCount.toLocaleString()}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2">
                    <Play className="w-4 h-4" />
                    <span>Play Now</span>
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white rounded-2xl shadow-xl p-12 mt-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Want More Games?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Get access to our premium game library with hundreds of educational games, 
            advanced features, and progress tracking.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/auth"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200"
            >
              Get Premium Access
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-green-600 text-green-600 font-semibold rounded-lg hover:bg-green-600 hover:text-white transition-all duration-200"
            >
              Request New Games
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


