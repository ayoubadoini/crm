import { useLanguage } from '../contexts/LanguageContext';
import { Target, Eye, Users, Globe2, Award, TrendingUp } from 'lucide-react';
import {Helmet} from 'react-helmet-async'
export function About() {
  const { t } = useLanguage();

  const portfolioItems = [
    {
      icon: Globe2,
      title: t('portfolioItem1Title'),
      text: t('portfolioItem1Text'),
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Award,
      title: t('portfolioItem2Title'),
      text: t('portfolioItem2Text'),
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: TrendingUp,
      title: t('portfolioItem3Title'),
      text: t('portfolioItem3Text'),
      color: 'from-green-500 to-green-600',
    },
  ];

  return (
     <>
     <Helmet>
        <title>{t('aboutTitle')} </title>
        <meta name="description" content="OneERP Landing Page" />
      </Helmet>
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white mb-4">
            {t('aboutTitle')}
          </h1>
          <p className="text-xl text-blue-50 max-w-3xl">
            {t('aboutDescription')}
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-gray-900">{t('ourMission')}</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              {t('missionText')}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6 text-purple-600" />
              </div>
              <h2 className="text-gray-900">{t('ourVision')}</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              {t('visionText')}
            </p>
          </div>
        </div>
      </div>

      {/* Portfolio Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">
              {t('portfolio')}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-shadow"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-12 text-center">
          <Users className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h2 className="text-gray-900 mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join hundreds of successful companies that have transformed their operations with OneERP. 
            Our dedicated team is committed to your success every step of the way.
          </p>
        </div>
      </div>
    </div>
    </>
  );
}
