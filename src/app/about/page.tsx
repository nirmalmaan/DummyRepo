import React from 'react';
import { Users, Target, Eye, Brain, Award, Globe, Heart, Zap } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Eye,
      title: 'Innovation',
      description: 'Pushing the boundaries of educational technology with cutting-edge AR/VR solutions'
    },
    {
      icon: Brain,
      title: 'Intelligence',
      description: 'Leveraging AI to provide personalized learning experiences and insights'
    },
    {
      icon: Heart,
      title: 'Empathy',
      description: 'Understanding the unique needs of every student, teacher, and parent'
    },
    {
      icon: Globe,
      title: 'Accessibility',
      description: 'Making quality education available to learners everywhere'
    }
  ];

  const team = [
    {
      name: 'Dr. Priya Sharma',
      role: 'CEO & Founder',
      bio: 'Former educator with 15+ years of experience in EdTech and a passion for making learning accessible to all.',
      image: '/api/placeholder/150/150'
    },
    {
      name: 'Rajesh Kumar',
      role: 'CTO',
      bio: 'Tech visionary with expertise in AR/VR, AI, and educational software development.',
      image: '/api/placeholder/150/150'
    },
    {
      name: 'Meera Patel',
      role: 'Head of Education',
      bio: 'Curriculum specialist with deep understanding of pedagogical approaches and learning methodologies.',
      image: '/api/placeholder/150/150'
    }
  ];

  const milestones = [
    {
      year: '2020',
      title: 'Founded',
      description: 'BrightXR was established with a vision to revolutionize education through technology'
    },
    {
      year: '2021',
      title: 'First Prototype',
      description: 'Developed our first AR/VR learning module for mathematics'
    },
    {
      year: '2022',
      title: 'Beta Launch',
      description: 'Launched beta version with 100+ students and teachers'
    },
    {
      year: '2023',
      title: 'AI Integration',
      description: 'Integrated Brighta AI for personalized learning insights'
    },
    {
      year: '2024',
      title: 'Full Launch',
      description: 'Public launch with comprehensive features for students, teachers, and parents'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            About BrightXR
          </h1>
          <p className="text-xl lg:text-2xl text-purple-100 max-w-4xl mx-auto leading-relaxed">
            We're on a mission to transform education through immersive technology, 
            AI-powered insights, and a deep commitment to making learning engaging and effective.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At BrightXR, we believe that every student deserves access to engaging, 
                personalized, and effective learning experiences. Our mission is to bridge 
                the gap between traditional education and modern technology.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We combine the power of Augmented Reality (AR), Virtual Reality (VR), 
                and Artificial Intelligence (AI) to create immersive learning environments 
                that make complex concepts come alive and learning truly enjoyable.
              </p>
              <div className="flex items-center space-x-4">
                <Target className="w-8 h-8 text-purple-600" />
                <span className="text-lg font-semibold text-gray-900">
                  Making Learning Fun, Effective, and Accessible
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl p-8">
                <div className="w-full h-80 bg-gradient-to-br from-purple-400 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Eye className="w-24 h-24 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do and shape the future of education technology.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full text-white mb-6">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate educators, technologists, and innovators working together 
              to transform the future of learning.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-indigo-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-16 h-16 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <div className="text-purple-600 font-medium mb-3">
                  {member.role}
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From a simple idea to a comprehensive educational platform, 
              here's how we've grown and evolved.
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-purple-200"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-600 rounded-full border-4 border-white shadow-lg"></div>
                  
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-lg shadow-lg p-6">
                      <div className="text-2xl font-bold text-purple-600 mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Join Us in Transforming Education
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Whether you're a student, teacher, parent, or school administrator, 
            we invite you to be part of this educational revolution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/auth"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Get Started Today
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition-all duration-200"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}


