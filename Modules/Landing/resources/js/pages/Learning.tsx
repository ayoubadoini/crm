import { useLanguage } from '../contexts/LanguageContext';
import { BookOpen, Video, Users, Award, ArrowRight, Download, Play } from 'lucide-react';
import {Helmet} from 'react-helmet-async'
export function Learning() {
  const { t } = useLanguage();

  const learningResources = [
    {
      icon: BookOpen,
      title: t('documentation'),
      description: t('documentationDesc'),
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      items: ['User Guides', 'API Reference', 'Best Practices', 'FAQs'],
    },
    {
      icon: Video,
      title: t('videoTutorials'),
      description: t('videoTutorialsDesc'),
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      items: ['Getting Started', 'Module Tutorials', 'Advanced Features', 'Tips & Tricks'],
    },
    {
      icon: Users,
      title: t('webinars'),
      description: t('webinarsDesc'),
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      items: ['Live Sessions', 'Q&A Forums', 'Expert Talks', 'Case Studies'],
    },
    {
      icon: Award,
      title: t('certification'),
      description: t('certificationDesc'),
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      items: ['Certification Program', 'Exam Prep', 'Practice Tests', 'Badges'],
    },
  ];

  const featuredCourses = [
    {
      title: 'OneERP Fundamentals',
      duration: '4 hours',
      level: 'Beginner',
      modules: 12,
    },
    {
      title: 'Advanced Sales Management',
      duration: '6 hours',
      level: 'Advanced',
      modules: 18,
    },
    {
      title: 'Financial Reporting Masterclass',
      duration: '5 hours',
      level: 'Intermediate',
      modules: 15,
    },
  ];

  return (
     <>
     <Helmet>
         <title>{t('learningTitle')} </title>
        <meta name="description" content="OneERP Landing Page" />
      </Helmet>
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-white mb-4">
            {t('learningTitle')}
          </h1>
          <p className="text-xl text-blue-50 max-w-3xl mx-auto">
            {t('learningDescription')}
          </p>
        </div>
      </div>

      {/* Learning Resources */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {learningResources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${resource.color}`}></div>
                <div className="p-8">
                  <div className={`w-16 h-16 ${resource.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className={`w-8 h-8 ${resource.iconColor}`} />
                  </div>
                  <h3 className="text-gray-900 mb-3">
                    {resource.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {resource.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {resource.items.map((item, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <div className={`w-1.5 h-1.5 rounded-full ${resource.iconColor.replace('text-', 'bg-')} mr-3`}></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button className={`inline-flex items-center ${resource.iconColor} hover:gap-2 gap-1 transition-all`}>
                    {t('explore')}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Featured Courses */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">
              Featured Courses
            </h2>
            <p className="text-gray-600">
              Start your learning journey with our most popular courses
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredCourses.map((course, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Play className="w-16 h-16 text-white opacity-80" />
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                      course.level === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {course.level}
                    </span>
                  </div>
                  <h3 className="text-gray-900 mb-3">
                    {course.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span>{course.duration}</span>
                    <span>{course.modules} modules</span>
                  </div>
                  <button className="w-full py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
                    Start Learning
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Download Resources */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-12 text-center">
          <Download className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h2 className="text-gray-900 mb-4">
            Download Resources
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Access our comprehensive library of downloadable guides, templates, and resources to accelerate your learning.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg">
            Browse Resources
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
