import React, { createContext, useContext, useState } from 'react';

interface LanguageContextType {
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Header
    'emergency.text': 'Emergency Car Breakdown Support in Ranchi',
    'emergency.call': 'Call Now',
    'emergency.whatsapp': 'WhatsApp',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.brands': 'Brands',
    'nav.team': 'Team',
    'nav.gallery': 'Gallery',
    'nav.reviews': 'Reviews',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    
    // Home Page
    'home.title': 'AutoCare Ranchi',
    'home.subtitle': 'Your Trusted Car Service Partner in Ranchi',
    'home.description': 'Professional car repair and maintenance services with experienced mechanics, genuine spare parts, and honest pricing. Your car deserves the best care.',
    'home.whatsapp.btn': 'Book Service via WhatsApp',
    'home.call.btn': 'Call Now: +91 98765 43210',
    'home.why.title': 'Why Choose AutoCare Ranchi?',
    'home.services.title': 'Our Services',
    'home.reviews.title': 'Customer Reviews',
    'home.reviews.based': 'Based on 150+ Google Reviews',
    'home.reviews.btn': 'Read All Reviews',
    
    // Trust Badges
    'trust.mechanics': 'Experienced Mechanics',
    'trust.parts': 'Genuine Spare Parts',
    'trust.service': 'Quick Service',
    'trust.satisfaction': 'Customer Satisfaction',
    
    // Services
    'service.general': 'General Car Service',
    'service.engine': 'Engine Repair',
    'service.brake': 'Brake & Clutch Repair',
    'service.ac': 'AC Service & Gas Refill',
    'service.battery': 'Battery Replacement',
    'service.oil': 'Oil Change',
    
    // Footer
    'footer.description': 'Your trusted car service partner in Ranchi. Quality service, honest pricing, and customer satisfaction guaranteed.',
    'footer.links': 'Quick Links',
    'footer.contact': 'Contact Info',
    'footer.whatsapp': 'WhatsApp Booking',
    'footer.hours': 'Mon-Sat: 9AM-7PM',
    'footer.copyright': '© 2024 AutoCare Ranchi. All rights reserved.',
    'footer.tagline': 'Professional car service you can trust'
  },
  hi: {
    // Header
    'emergency.text': 'रांची में आपातकालीन कार ब्रेकडाउन सहायता',
    'emergency.call': 'अभी कॉल करें',
    'emergency.whatsapp': 'व्हाट्सऐप',
    'nav.home': 'होम',
    'nav.about': 'हमारे बारे में',
    'nav.services': 'सेवाएं',
    'nav.brands': 'ब्रांड्स',
    'nav.team': 'टीम',
    'nav.gallery': 'गैलरी',
    'nav.reviews': 'समीक्षा',
    'nav.faq': 'सवाल-जवाब',
    'nav.contact': 'संपर्क',
    
    // Home Page
    'home.title': 'ऑटोकेयर रांची',
    'home.subtitle': 'रांची में आपका विश्वसनीय कार सेवा साझीदार',
    'home.description': 'अनुभवी मैकेनिक, असली स्पेयर पार्ट्स और ईमानदार मूल्य निर्धारण के साथ पेशेवर कार मरम्मत और रखरखाव सेवाएं। आपकी कार को सबसे अच्छी देखभाल मिलनी चाहिए।',
    'home.whatsapp.btn': 'व्हाट्सऐप से सेवा बुक करें',
    'home.call.btn': 'अभी कॉल करें: +91 98765 43210',
    'home.why.title': 'ऑटोकेयर रांची क्यों चुनें?',
    'home.services.title': 'हमारी सेवाएं',
    'home.reviews.title': 'ग्राहक समीक्षा',
    'home.reviews.based': '150+ गूगल समीक्षाओं के आधार पर',
    'home.reviews.btn': 'सभी समीक्षाएं पढ़ें',
    
    // Trust Badges
    'trust.mechanics': 'अनुभवी मैकेनिक',
    'trust.parts': 'असली स्पेयर पार्ट्स',
    'trust.service': 'त्वरित सेवा',
    'trust.satisfaction': 'ग्राहक संतुष्टि',
    
    // Services
    'service.general': 'सामान्य कार सेवा',
    'service.engine': 'इंजन मरम्मत',
    'service.brake': 'ब्रेक और क्लच मरम्मत',
    'service.ac': 'एसी सेवा और गैस रिफिल',
    'service.battery': 'बैटरी बदलना',
    'service.oil': 'तेल बदलना',
    
    // Footer
    'footer.description': 'रांची में आपका विश्वसनीय कार सेवा साझीदार। गुणवत्तापूर्ण सेवा, ईमानदार मूल्य निर्धारण और ग्राहक संतुष्टि की गारंटी।',
    'footer.links': 'त्वरित लिंक',
    'footer.contact': 'संपर्क जानकारी',
    'footer.whatsapp': 'व्हाट्सऐप बुकिंग',
    'footer.hours': 'सोम-शनि: सुबह 9 से शाम 7 बजे',
    'footer.copyright': '© 2024 ऑटोकेयर रांची। सभी अधिकार सुरक्षित।',
    'footer.tagline': 'पेशेवर कार सेवा जिस पर आप भरोसा कर सकते हैं'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};