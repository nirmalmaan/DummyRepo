import React from 'react';
import { 
  BookOpen, 
  Gamepad2, 
  Brain, 
  Users, 
  BarChart3, 
  Eye,
  Shield,
  Zap,
  Target,
  Clock,
  Download,
  FileText,
  Globe,
  Smartphone,
  TrendingUp,
  Award
} from 'lucide-react';

export default function FeaturesPage() {
  const studentFeatures = [
    {
      icon: Eye,
      title: 'AR/VR Learning',
      description: 'Immerse yourself in 3D learning experiences that make complex concepts come alive',
      benefits: ['Visual learning', 'Interactive 3D models', 'Real-world applications']
    },
    {
      icon: Brain,
      title: 'Brighta AI',
      description: 'Personalized learning paths and AI-powered insights to identify and improve weak areas',
      benefits: ['Adaptive learning', 'Weak point analysis', 'Personalized recommendations']
    },
    {
      icon: Gamepad2,
      title: 'Educational Games',
      description: 'Learn through fun, engaging games that reinforce concepts and make studying enjoyable',
      benefits: ['Gamified learning', 'Concept reinforcement', 'Progress tracking']
    },
    {
      icon: BarChart3,
      title: 'Progress Dashboard',
      description: 'Track your learning journey with detailed analytics and performance insights',
      benefits: ['Performance metrics', 'Learning analytics', 'Achievement tracking']
    }
  ];

  const teacherFeatures = [
    {
      icon: BookOpen,
      title: 'Quiz Builder',
      description: 'Create engaging quizzes and assessments with our intuitive quiz builder tool',
      benefits: ['Easy quiz creation', 'Multiple question types', 'Auto-grading']
    },
    {
      icon: Users,
      title: 'Student Management',
      description: 'Manage your classes, track student progress, and provide personalized guidance',
      benefits: ['Class organization', 'Student tracking', 'Individual insights']
    },
    {
      icon: Brain,
      title: 'AI Insights',
      description: 'Get AI-powered insights about student performance and learning patterns',
      benefits: ['Performance analytics', 'Weak point identification', 'Improvement suggestions']
    },
    {
      icon: TrendingUp,
      title: 'Progress Reports',
      description: 'Generate comprehensive reports to track class and individual student progress',
      benefits: ['Detailed analytics', 'Export capabilities', 'Performance trends']
    }
  ];

  const parentFeatures = [
    {
      icon: Shield,
      title: 'Screen Time Control',
      description: 'Monitor and control your child\'s device usage and learning time',
      benefits: ['Usage monitoring', 'Time limits', 'Content filtering']
    },
    {
      icon: BarChart3,
      title: 'Progress Monitoring',
      description: 'Stay informed about your child\'s learning progress and achievements',
      benefits: ['Real-time updates', 'Performance tracking', 'Achievement notifications']
    },
    {
      icon: FileText,
      title: 'Detailed Reports',
      description: 'Access comprehensive reports about your child\'s learning journey',
      benefits: ['Weekly reports', 'Subject-wise analysis', 'Teacher feedback']
    },
    {
      icon: Users,
      title: 'Teacher Communication',
      description: 'Stay connected with teachers and get regular updates about your child',
      benefits: ['Direct messaging', 'Progress updates', 'Meeting scheduling']
    }
  ];

  const platformFeatures = [
    {
      icon: Globe,
      title: 'Cross-Platform',
      description: 'Access BrightXR from any device - web, mobile, or tablet',
      benefits: ['Web platform', 'Mobile apps', 'Seamless sync']
    },
    {
      icon: Zap,
      title: 'Real-time Updates',
      description: 'Get instant updates and notifications about progress and activities',
      benefits: ['Live tracking', 'Instant notifications', 'Real-time collaboration']
    },
    {
      icon: Target,
      title: 'Personalized Learning',
      description: 'AI-powered personalization that adapts to each learner\'s needs',
      benefits: ['Adaptive content', 'Personalized paths', 'Individual pacing']
    },
    {
      icon: Award,
      title: 'Achievement System',
      description: 'Motivate learning with badges, certificates, and achievement tracking',
      benefits: ['Gamification', 'Recognition system', 'Progress milestones']
    }
  ];

  const FeatureSection = ({ title, description, features, color }: {
    title: string;
    description: string;
    features: any[];
    color: string;
  }) => (
    <div className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          {title}
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {description}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${color} text-white mb-4`}>
              <feature.icon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {feature.description}
            </p>
            <ul className="space-y-2">
              {feature.benefits.map((benefit: string, idx: number) => (
                <li key={idx} className="flex items-center text-sm text-gray-500">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Powerful Features for
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
              Every Learner
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            BrightXR combines cutting-edge technology with proven educational methods 
            to create an unparalleled learning experience for students, teachers, and parents.
          </p>
        </div>
      </section>

      {/* Features Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Student Features */}
        <FeatureSection
          title="For Students"
          description="Transform your learning experience with immersive AR/VR technology and AI-powered insights"
          features={studentFeatures}
          color="bg-gradient-to-r from-blue-500 to-blue-600"
        />

        {/* Teacher Features */}
        <FeatureSection
          title="For Teachers"
          description="Empower your teaching with advanced tools for assessment, tracking, and student insights"
          features={teacherFeatures}
          color="bg-gradient-to-r from-purple-500 to-purple-600"
        />

        {/* Parent Features */}
        <FeatureSection
          title="For Parents"
          description="Stay connected and informed about your child's learning journey with comprehensive monitoring tools"
          features={parentFeatures}
          color="bg-gradient-to-r from-green-500 to-green-600"
        />

        {/* Platform Features */}
        <FeatureSection
          title="Platform Features"
          description="Built with modern technology to provide the best learning experience across all devices"
          features={platformFeatures}
          color="bg-gradient-to-r from-orange-500 to-orange-600"
        />

        {/* CTA Section */}
        <div className="text-center bg-white rounded-2xl shadow-xl p-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Ready to Experience the Future of Learning?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of students, teachers, and parents who are already 
            transforming education with BrightXR.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/auth"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Get Started Free
            </a>
            <a
              href="/demo"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              Watch Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


