import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Award, Heart, Shield } from 'lucide-react';

const About: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>About AutoCare Ranchi - Professional Car Service Garage</title>
        <meta name="description" content="Learn about AutoCare Ranchi's history, experienced team, and commitment to quality car service in Ranchi." />
      </Helmet>

      <div className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-12">About AutoCare Ranchi</h1>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Established in 2010, AutoCare Ranchi has been serving the car owners of Ranchi 
                with dedication and expertise for over a decade. What started as a small garage 
                with a passion for automobiles has grown into one of the most trusted car service 
                centers in the city.
              </p>
              <p className="text-gray-600 mb-4">
                Our founder, with over 20 years of experience in automotive repair, built this 
                business on the principles of honesty, quality workmanship, and customer satisfaction. 
                Today, we continue to uphold these values while embracing modern technology and techniques.
              </p>
              <p className="text-gray-600">
                We believe that every car deserves the best care, and every customer deserves 
                transparent, reliable service at fair prices.
              </p>
            </div>
            <div className="bg-gray-100 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Our Experience</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                    14+
                  </div>
                  <span className="text-lg">Years in Business</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-secondary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                    5K+
                  </div>
                  <span className="text-lg">Cars Serviced</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-accent text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                    98%
                  </div>
                  <span className="text-lg">Customer Satisfaction</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">Honesty</h3>
                <p className="text-gray-600">
                  We believe in transparent communication and honest pricing. 
                  No hidden charges, no unnecessary repairs.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">Quality</h3>
                <p className="text-gray-600">
                  We use only genuine spare parts and follow manufacturer 
                  specifications for all repairs and maintenance.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">Reliability</h3>
                <p className="text-gray-600">
                  Our experienced team ensures your car is serviced right the first time, 
                  every time. We stand behind our work.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg text-center">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              To provide exceptional car service and repair solutions that keep our customers 
              safe on the road while building long-lasting relationships based on trust, 
              quality, and value. We are committed to being Ranchi's most reliable automotive 
              service partner.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;