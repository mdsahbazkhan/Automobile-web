import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Mail,
  Navigation,
} from "lucide-react";
import ApiService from "../services/api";

const Contact: React.FC = () => {
  const [contact, setContact] = useState({
    phone: "+91 6207785264",
    email: "amdsahbaz19@gmail.com",
    address: "Booty Road, beside Bharat petrol pump, Krishna Pura, Ohdar Village, Ranchi, Dumardaga, Jharkhand 834012",
    hours:
      "Monday - Saturday: 7:00 AM - 6:00 PM\nSunday: Closed (Emergency only)",
  });

  useEffect(() => {
    loadContact();
  }, []);

  const loadContact = async () => {
    try {
      const data = await ApiService.getContact();
      if (data) {
        setContact(data);
      }
    } catch (error) {
      console.error("Error loading contact:", error);
    }
  };
  return (
    <>
      <Helmet>
        <title>
          Contact AutoCare Ranchi - Car Service Garage Location & Hours
        </title>
        <meta
          name="description"
          content="Contact AutoCare Ranchi for car service booking. Find our location, phone number, WhatsApp, working hours, and directions in Ranchi."
        />
        <meta
          name="keywords"
          content="car service contact ranchi, auto garage location, car repair phone number, ranchi car service address"
        />
      </Helmet>

      <div className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">Contact Us</h1>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Get in touch with AutoCare Ranchi for all your car service needs.
            We're here to help you keep your car running smoothly.
          </p>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary text-white p-3 rounded-full">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Phone</h3>
                    <a
                      href={`tel:${contact.phone}`}
                      className="text-primary hover:underline text-lg"
                    >
                      {contact.phone}
                    </a>
                    <p className="text-gray-600 text-sm">
                      Available 24/7 for emergencies
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-500 text-white p-3 rounded-full">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">WhatsApp</h3>
                    <a
                      href={`https://wa.me/${contact.phone.replace(
                        /[^0-9]/g,
                        ""
                      )}?text=Hi, I need car service in Ranchi`}
                      className="text-green-600 hover:underline text-lg"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {contact.phone}
                    </a>
                    <p className="text-gray-600 text-sm">
                      Quick booking and support
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-secondary text-white p-3 rounded-full">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-secondary hover:underline text-lg"
                    >
                      {contact.email}
                    </a>
                    <p className="text-gray-600 text-sm">
                      For detailed inquiries
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-accent text-white p-3 rounded-full">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Address</h3>
                    <p className="text-gray-800 text-lg whitespace-pre-line">
                      {contact.address}
                    </p>
                    <a
                      href="https://maps.app.goo.gl/zD3XPCpT3vFSTnyE9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline text-sm flex items-center gap-1 mt-1"
                    >
                      <Navigation size={14} />
                      Get Directions
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-gray-600 text-white p-3 rounded-full">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">
                      Working Hours
                    </h3>
                    <div className="text-gray-800 whitespace-pre-line">
                      {contact.hours}
                      <p className="text-sm text-red-600 mt-1">
                        <strong>Emergency Service:</strong> Available 24/7
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href={`tel:${contact.phone}`}
                    className="bg-primary text-white px-4 py-3 rounded-lg text-center hover:bg-blue-700 transition-colors"
                  >
                    Call Now
                  </a>
                  <a
                    href={`https://wa.me/${contact.phone.replace(
                      /[^0-9]/g,
                      ""
                    )}?text=Hi, I want to book car service`}
                    className="bg-green-500 text-white px-4 py-3 rounded-lg text-center hover:bg-green-600 transition-colors"
                  >
                    WhatsApp
                  </a>
                  <a
                    href="https://maps.app.goo.gl/zD3XPCpT3vFSTnyE9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-secondary text-black px-4 py-3 rounded-lg text-center hover:bg-yellow-500 transition-colors"
                  >
                    Directions
                  </a>
                  <a
                    href={`tel:${contact.phone}`}
                    className="bg-red-500 text-white px-4 py-3 rounded-lg text-center hover:bg-red-600 transition-colors"
                  >
                    Emergency
                  </a>
                </div>
              </div>
            </div>

            {/* Map and Location Info */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Find Us</h2>

              {/* Google Maps Embed */}
              <div className="rounded-lg overflow-hidden mb-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3661.4769013341283!2d85.39501837595022!3d23.40713380186683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e397bde05c5d%3A0x760c7122ee19bdc3!2sKamal%20Automobile%20Workshop!5e0!3m2!1sen!2sin!4v1767268166553!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Kamal Automobile Workshop Location"
                ></iframe>
              </div>

              {/* Google Reviews Widget */}
            
               
                
                <div className="flex gap-2 mt-4 mb-2">
                  <a
                    href="https://maps.app.goo.gl/zD3XPCpT3vFSTnyE9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
                  >
                    View All Reviews
                  </a>
                  <a
                    href="https://maps.app.goo.gl/zD3XPCpT3vFSTnyE9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors"
                  >
                    Write a Review
                  </a>
                </div>
              

              {/* Location Details */}
              <div className="bg-white border rounded-lg p-6">
                <h3 className="font-bold text-lg mb-4">Location Details</h3>
                <div className="space-y-3 text-gray-700">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>Near City Center, easily accessible</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>Ample parking space available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>Public transport connectivity</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>Comfortable waiting area</span>
                  </div>
                </div>
              </div>

              {/* Landmarks */}
              <div className="mt-6 bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-4">Nearby Landmarks</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• 500m from Ranchi Railway Station</li>
                  <li>• Opposite to City Mall</li>
                  <li>• Near State Bank of India</li>
                  <li>• 2km from Birsa Munda Airport</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Emergency Banner */}
          <div className="mt-16 bg-red-600 text-white p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4">
              🚨 Emergency Breakdown Service
            </h2>
            <p className="mb-6 text-lg">
              Car broke down? Don't worry! We provide 24/7 emergency car
              breakdown assistance anywhere in Ranchi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${contact.phone}`}
                className="bg-white text-red-600 px-8 py-3 rounded-lg hover:bg-gray-100 font-bold text-lg"
              >
                Emergency Call: {contact.phone}
              </a>
              <a
                href={`https://wa.me/${contact.phone.replace(
                  /[^0-9]/g,
                  ""
                )}?text=EMERGENCY: My car broke down in Ranchi. Need immediate help!`}
                className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 font-bold text-lg"
              >
                Emergency WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
