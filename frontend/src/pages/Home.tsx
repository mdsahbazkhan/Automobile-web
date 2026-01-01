import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Star, Shield, Users, Clock, MessageCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useState, useEffect } from 'react';
import ApiService from '../services/api';

const Home: React.FC = () => {
  const { t } = useLanguage();
  const [services, setServices] = useState<any[]>([]);
  
  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const data = await ApiService.getServices();
      setServices(data.slice(0, 6)); // Show first 6 services
    } catch (error) {
      console.error('Error loading services:', error);
    }
  };
  
  const trustBadges = [
    { icon: Users, text: t('trust.mechanics'), color: 'from-blue-500 to-blue-600' },
    { icon: Shield, text: t('trust.parts'), color: 'from-green-500 to-green-600' },
    { icon: Clock, text: t('trust.service'), color: 'from-purple-500 to-purple-600' },
    { icon: Star, text: t('trust.satisfaction'), color: 'from-orange-500 to-orange-600' }
  ];

  return (
    <>
      <Helmet>
        <title>AutoCare Ranchi - Best Car Service in Ranchi | Car Repair Garage</title>
        <meta name="description" content="Professional car service in Ranchi. Expert mechanics, genuine parts, affordable pricing. Emergency car breakdown support available 24/7." />
        <meta name="keywords" content="car service ranchi, car repair ranchi, auto garage ranchi, car mechanic ranchi" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-blue-600/10"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                {t('home.title')}
              </span>
            </h1>
            <p className="text-2xl md:text-3xl mb-6 text-gray-700 font-medium">
              {t('home.subtitle')}
            </p>
            <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto text-gray-600 leading-relaxed">
              {t('home.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="https://wa.me/919876543210?text=Hi, I need car service booking"
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 hover:from-green-600 hover:to-green-700 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                <MessageCircle size={24} />
                {t('home.whatsapp.btn')}
                <ArrowRight size={20} />
              </a>
              <a
                href="tel:+919876543210"
                className="bg-white/80 backdrop-blur-lg border-2 border-primary text-primary px-8 py-4 rounded-2xl font-semibold hover:bg-primary hover:text-white transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                {t('home.call.btn')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">{t('home.why.title')}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustBadges.map((badge, index) => (
              <div key={index} className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className={`bg-gradient-to-r ${badge.color} text-white w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:shadow-2xl transition-all`}>
                  <badge.icon size={40} />
                </div>
                <h3 className="font-bold text-xl text-gray-800 mb-2">{badge.text}</h3>
                <p className="text-gray-600">Professional quality you can trust</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">{t('home.services.title')}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={service.id || index} className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="text-4xl mb-4">🔧</div>
                <h3 className="font-bold text-xl mb-3 text-gray-800">{service.name}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <div className="w-full h-1 bg-gradient-to-r from-primary to-blue-600 rounded-full"></div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/services" className="bg-gradient-to-r from-primary to-blue-600 text-white px-10 py-4 rounded-2xl hover:from-blue-600 hover:to-blue-700 font-semibold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all inline-flex items-center gap-3">
              View All Services
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Google Rating */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">{t('home.reviews.title')}</h2>
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-12 rounded-3xl shadow-xl border border-yellow-100 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={32} fill="currentColor" className="drop-shadow-sm" />
                ))}
              </div>
              <span className="text-3xl font-bold text-gray-800">4.4/5</span>
            </div>
            <p className="text-xl text-gray-700 mb-8 font-medium">{t('home.reviews.based')}</p>
            <a href="/reviews" className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-3 rounded-2xl hover:from-yellow-600 hover:to-orange-600 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all inline-flex items-center gap-2">
              {t('home.reviews.btn')}
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;