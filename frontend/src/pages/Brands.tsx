import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle } from 'lucide-react';

const Brands: React.FC = () => {
  const brands = [
    {
      name: 'Maruti Suzuki',
      models: ['Swift', 'Baleno', 'Dzire', 'Alto', 'WagonR', 'Vitara Brezza'],
      specialty: 'Complete service and repair for all Maruti models'
    },
    {
      name: 'Hyundai',
      models: ['i20', 'Creta', 'Verna', 'Grand i10', 'Santro', 'Venue'],
      specialty: 'Expert Hyundai service with genuine parts'
    },
    {
      name: 'Tata',
      models: ['Nexon', 'Harrier', 'Tiago', 'Tigor', 'Safari', 'Punch'],
      specialty: 'Specialized Tata vehicle maintenance and repair'
    },
    {
      name: 'Honda',
      models: ['City', 'Amaze', 'Jazz', 'WR-V', 'CR-V', 'Civic'],
      specialty: 'Honda certified service procedures'
    },
    {
      name: 'Toyota',
      models: ['Innova', 'Fortuner', 'Etios', 'Corolla', 'Camry', 'Glanza'],
      specialty: 'Toyota quality service standards'
    },
    {
      name: 'Mahindra',
      models: ['Scorpio', 'XUV500', 'Bolero', 'Thar', 'XUV300', 'KUV100'],
      specialty: 'SUV and utility vehicle expertise'
    },
    {
      name: 'Ford',
      models: ['EcoSport', 'Figo', 'Aspire', 'Endeavour', 'Freestyle'],
      specialty: 'Ford vehicle service and maintenance'
    },
    {
      name: 'Renault',
      models: ['Kwid', 'Duster', 'Captur', 'Triber', 'Kiger'],
      specialty: 'French automotive technology service'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Car Brands We Service - AutoCare Ranchi | All Major Car Brands</title>
        <meta name="description" content="We service all major car brands in Ranchi including Maruti, Hyundai, Tata, Honda, Toyota, Mahindra, Ford, and Renault. Expert service for all models." />
        <meta name="keywords" content="maruti service ranchi, hyundai service ranchi, tata service ranchi, honda service ranchi, toyota service ranchi" />
      </Helmet>

      <div className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">Brands We Service</h1>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            We provide expert service and repair for all major car brands. Our experienced 
            mechanics are trained to work on various makes and models with genuine spare parts.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {brands.map((brand, index) => (
              <div key={index} className="bg-white border rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="text-accent" size={24} />
                  <h3 className="text-xl font-bold text-primary">{brand.name}</h3>
                </div>
                
                <p className="text-gray-600 mb-4 text-sm">{brand.specialty}</p>
                
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Popular Models:</h4>
                  <div className="flex flex-wrap gap-2">
                    {brand.models.map((model, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                        {model}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={`https://wa.me/919876543210?text=Hi, I need service for my ${brand.name} car`}
                  className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700 inline-block text-sm"
                >
                  Book {brand.name} Service
                </a>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-primary to-blue-700 text-white p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4">Don't See Your Car Brand?</h2>
            <p className="mb-6 max-w-2xl mx-auto">
              We service many more brands and models! Our experienced mechanics can work on 
              most car brands. Contact us to confirm service availability for your specific vehicle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919876543210"
                className="bg-white text-primary px-6 py-3 rounded-lg hover:bg-gray-100 font-semibold"
              >
                Call to Confirm
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi, I want to check if you service my car brand"
                className="bg-secondary text-black px-6 py-3 rounded-lg hover:bg-yellow-500 font-semibold"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Genuine Parts</h3>
              <p className="text-gray-600">We use only genuine or OEM equivalent parts for all brands</p>
            </div>
            <div>
              <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Expert Technicians</h3>
              <p className="text-gray-600">Our mechanics are trained on multiple car brands and models</p>
            </div>
            <div>
              <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Warranty Coverage</h3>
              <p className="text-gray-600">All our work comes with warranty regardless of car brand</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Brands;