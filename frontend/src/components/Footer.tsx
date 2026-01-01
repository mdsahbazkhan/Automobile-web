import React from "react";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-blue-600 rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                AutoCare Ranchi
              </h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your trusted car service partner in Ranchi. Quality service,
              honest pricing, and customer satisfaction guaranteed.
            </p>
            <div className="flex space-x-4">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-600 px-4 py-2 rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-lg"
              >
                <Phone size={18} />
                <span className="font-medium">+91 6207782564</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Quick Links
            </h4>
            <ul className="space-y-3 text-gray-300">
              <li>
                <a
                  href="/services"
                  className="hover:text-white transition-colors hover:translate-x-1 transform inline-block"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/brands"
                  className="hover:text-white transition-colors hover:translate-x-1 transform inline-block"
                >
                  Brands We Service
                </a>
              </li>
              <li>
                <a
                  href="/team"
                  className="hover:text-white transition-colors hover:translate-x-1 transform inline-block"
                >
                  Our Team
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  className="hover:text-white transition-colors hover:translate-x-1 transform inline-block"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="/reviews"
                  className="hover:text-white transition-colors hover:translate-x-1 transform inline-block"
                >
                  Reviews
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-white transition-colors hover:translate-x-1 transform inline-block"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Contact Info
            </h4>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <span>
                  Booty Road, beside Bharat petrol pump, Ranchi,
                  JH-834012
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Clock size={18} />
                </div>
                <span>Mon-Sat: 7AM-6PM</span>
              </div>
              <a
                href="https://wa.me/916207785264"
                className="flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-600 px-4 py-3 rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-lg"
              >
                <MessageCircle size={18} />
                <span className="font-medium">WhatsApp Booking</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-6 rounded-2xl">
            <p className="text-gray-400 mb-2">
              &copy; 2024 AutoCare Ranchi. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Professional car service you can trust
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
