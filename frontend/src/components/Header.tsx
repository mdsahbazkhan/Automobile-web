import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  return (
    <>
      {/* Emergency Banner */}
      <div className="bg-gradient-to-r from-red-500 to-red-600 text-white py-3 px-4 text-center shadow-lg">
        <div className="flex items-center justify-center gap-6 text-sm font-medium">
          <span className="flex items-center gap-2">🚨 {t('emergency.text')}</span>
          <a href="tel:+916207785264" className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full hover:bg-white/30 transition-all">
            <Phone size={16} />
            {t('emergency.call')}
          </a>
          <a href="https://wa.me/916207785264" className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full hover:bg-white/30 transition-all">
            <MessageCircle size={16} />
            {t('emergency.whatsapp')}
          </a>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white/95 backdrop-blur-lg shadow-xl sticky top-0 z-50 border-b border-blue-100">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between py-5">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                {t('home.title')}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-primary font-medium transition-colors relative group">
                {t('nav.home')}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-primary font-medium transition-colors relative group">
                {t('nav.about')}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
              <Link to="/services" className="text-gray-700 hover:text-primary font-medium transition-colors relative group">
                {t('nav.services')}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
              <Link to="/brands" className="text-gray-700 hover:text-primary font-medium transition-colors relative group">
                {t('nav.brands')}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
              <Link to="/team" className="text-gray-700 hover:text-primary font-medium transition-colors relative group">
                {t('nav.team')}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
              <Link to="/gallery" className="text-gray-700 hover:text-primary font-medium transition-colors relative group">
                {t('nav.gallery')}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
              <Link to="/reviews" className="text-gray-700 hover:text-primary font-medium transition-colors relative group">
                {t('nav.reviews')}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
              <Link to="/faq" className="text-gray-700 hover:text-primary font-medium transition-colors relative group">
                {t('nav.faq')}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
              
              {/* Language Toggle */}
              <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                    language === 'en' ? 'bg-primary text-white' : 'text-gray-600 hover:text-primary'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('hi')}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                    language === 'hi' ? 'bg-primary text-white' : 'text-gray-600 hover:text-primary'
                  }`}
                >
                  हिं
                </button>
              </div>
              
              <Link to="/contact" className="bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-2 rounded-full hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg font-medium">
                {t('nav.contact')}
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden pb-6 border-t border-gray-100 pt-6">
              <div className="flex flex-col space-y-4">
                <Link to="/" className="py-3 px-4 rounded-xl hover:bg-gray-50 font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav.home')}</Link>
                <Link to="/about" className="py-3 px-4 rounded-xl hover:bg-gray-50 font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav.about')}</Link>
                <Link to="/services" className="py-3 px-4 rounded-xl hover:bg-gray-50 font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav.services')}</Link>
                <Link to="/brands" className="py-3 px-4 rounded-xl hover:bg-gray-50 font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav.brands')}</Link>
                <Link to="/team" className="py-3 px-4 rounded-xl hover:bg-gray-50 font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav.team')}</Link>
                <Link to="/gallery" className="py-3 px-4 rounded-xl hover:bg-gray-50 font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav.gallery')}</Link>
                <Link to="/reviews" className="py-3 px-4 rounded-xl hover:bg-gray-50 font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav.reviews')}</Link>
                <Link to="/faq" className="py-3 px-4 rounded-xl hover:bg-gray-50 font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav.faq')}</Link>
                
                {/* Mobile Language Toggle */}
                <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-2 mx-4">
                  <Globe size={16} className="text-gray-600" />
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                      language === 'en' ? 'bg-primary text-white' : 'text-gray-600'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setLanguage('hi')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                      language === 'hi' ? 'bg-primary text-white' : 'text-gray-600'
                    }`}
                  >
                    हिंदी
                  </button>
                </div>
                
                <Link to="/contact" className="bg-gradient-to-r from-primary to-blue-600 text-white py-3 px-4 rounded-xl font-medium text-center" onClick={() => setIsMenuOpen(false)}>{t('nav.contact')}</Link>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;