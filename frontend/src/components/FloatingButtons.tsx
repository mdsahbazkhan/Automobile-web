import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const FloatingButtons: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
      <a
        href="https://wa.me/916207785264?text=Hi, I need car service in Ranchi"
        className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-4 rounded-2xl shadow-2xl transition-all transform hover:scale-110 hover:-translate-y-1 group"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={28} className="group-hover:animate-pulse" />
      </a>
      <a
        href="tel:+916207785264"
        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-4 rounded-2xl shadow-2xl transition-all transform hover:scale-110 hover:-translate-y-1 group"
      >
        <Phone size={28} className="group-hover:animate-pulse" />
      </a>
    </div>
  );
};

export default FloatingButtons;