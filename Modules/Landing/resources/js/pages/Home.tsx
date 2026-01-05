import { useState } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext.js';
import {Helmet} from 'react-helmet-async'
export function Home() {
  const { t } = useLanguage();
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication - in real app, this would call an API
    console.log('Auth attempt:', { email, password, type: isSignIn ? 'signin' : 'signup' });
    alert(isSignIn ? 'Sign in successful!' : 'Sign up successful!');
  };

  const features = [
    'Integrated business management',
    'Real-time analytics and reporting',
    'Scalable and customizable',
    'Cloud-based accessibility',
  ];

  return (
    <>
     <Helmet>
        <title>{t('homeTitle')} </title>
        <meta name="description" content="OneERP Landing Page" />
      </Helmet>
   
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-6">
            <h1 className="text-gray-900">
              {t('homeTitle')}
            </h1>
            <h2 className="text-gray-700">
              {t('homeSubtitle')}
            </h2>
            <p className="text-gray-600">
              {t('homeDescription')}
            </p>

            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/modules"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {t('getStarted')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center px-6 py-3 bg-white text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                {t('learnMore')}
              </Link>
            </div>
          </div>

          {/* Right Column - Authentication Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex space-x-2 mb-6 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setIsSignIn(true)}
                className={`flex-1 py-2 px-4 rounded-md transition-colors ${
                  isSignIn
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t('signIn')}
              </button>
              <button
                onClick={() => setIsSignIn(false)}
                className={`flex-1 py-2 px-4 rounded-md transition-colors ${
                  !isSignIn
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t('signUp')}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                  {t('email')}
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm text-gray-700 mb-2">
                  {t('password')}
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
              >
                {isSignIn ? t('signIn') : t('signUp')}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                {isSignIn ? "Don't have an account?" : 'Already have an account?'}
                <button
                  onClick={() => setIsSignIn(!isSignIn)}
                  className="text-blue-600 hover:underline ml-1"
                >
                  {isSignIn ? t('signUp') : t('signIn')}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
     </>
  );
}
