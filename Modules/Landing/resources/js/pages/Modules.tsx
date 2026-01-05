import { useLanguage } from '../contexts/LanguageContext';
import { 
  ShoppingCart, 
  ShoppingBag, 
  PieChart, 
  Factory, 
  DollarSign, 
  Calculator,
  ArrowRight
} from 'lucide-react';
import {Helmet} from 'react-helmet-async'
export function Modules() {
  const { t } = useLanguage();

  const modules = [
    {
      icon: ShoppingCart,
      title: t('salesModule'),
      description: t('salesDesc'),
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      icon: ShoppingBag,
      title: t('purchaseModule'),
      description: t('purchaseDesc'),
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
    {
      icon: PieChart,
      title: t('budgetModule'),
      description: t('budgetDesc'),
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      icon: Factory,
      title: t('manufacturingModule'),
      description: t('manufacturingDesc'),
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      icon: DollarSign,
      title: t('financeModule'),
      description: t('financeDesc'),
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50',
      iconColor: 'text-teal-600',
    },
    {
      icon: Calculator,
      title: t('accountingModule'),
      description: t('accountingDesc'),
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
    },
  ];

  return (
     <>
     <Helmet>
         <title>{t('modulesTitle')} </title>
        <meta name="description" content="OneERP Landing Page" />
      </Helmet>
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-white mb-4">
            {t('modulesTitle')}
          </h1>
          <p className="text-xl text-blue-50 max-w-3xl mx-auto">
            {t('modulesDescription')}
          </p>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module, index) => {
            const Icon = module.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div className={`h-2 bg-gradient-to-r ${module.color}`}></div>
                <div className="p-8">
                  <div className={`w-16 h-16 ${module.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-8 h-8 ${module.iconColor}`} />
                  </div>
                  <h3 className="text-gray-900 mb-3">
                    {module.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {module.description}
                  </p>
                  <button className={`inline-flex items-center text-sm ${module.iconColor} hover:gap-2 gap-1 transition-all`}>
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-gray-900 mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-gray-600 mb-8">
            Get started with OneERP today and experience the power of integrated business management.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl">
            Request a Demo
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
