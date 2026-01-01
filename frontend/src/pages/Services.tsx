import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Wrench, Clock, IndianRupee } from 'lucide-react';
import ApiService from '../services/api';

const Services: React.FC = () => {
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const data = await ApiService.getServices();
      setServices(data);
    } catch (error) {
      console.error('Error loading services:', error);
    }
  };

  return (
    <>
      <Helmet>
        <title>Car Services in Ranchi - AutoCare Ranchi | Professional Car Repair</title>
        <meta name="description" content="Complete car service and repair in Ranchi. Engine repair, brake service, AC repair, battery replacement, and more. Affordable pricing and expert mechanics." />
        <meta name="keywords" content="car service ranchi, engine repair, brake repair, ac service, battery replacement, oil change" />
      </Helmet>

      <div className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">Our Services</h1>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Professional car service and repair solutions for all major car brands in Ranchi. 
            Quality work, genuine parts, and transparent pricing.
          </p>

          <div className="grid md:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={service._id || index} className="bg-white border rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-3 text-primary">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1">
                    <IndianRupee size={16} className="text-secondary" />
                    <span className="font-semibold">{service.priceRange}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} className="text-accent" />
                    <span>{service.duration}</span>
                  </div>
                </div>

                {service.includes && service.includes.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 flex items-center gap-1">
                      <Wrench size={16} />
                      Includes:
                    </h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {service.includes.map((item: string, idx: number) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-primary rounded-full"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <a
                  href={`https://wa.me/919876543210?text=Hi, I need ${service.name} for my car`}
                  className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700 inline-block"
                >
                  Book This Service
                </a>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gray-50 p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4">Need a Custom Service?</h2>
            <p className="text-gray-600 mb-6">
              Don't see what you're looking for? We provide custom car repair and maintenance 
              services for all types of automotive issues.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919876543210"
                className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                Call for Quote
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi, I need a custom car service quote"
                className="bg-secondary text-black px-6 py-3 rounded-lg hover:bg-yellow-500"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;