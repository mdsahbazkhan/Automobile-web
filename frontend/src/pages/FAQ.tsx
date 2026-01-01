import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { ChevronDown, ChevronUp } from "lucide-react";
import ApiService from "../services/api";

const FAQ: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [faqs, setFaqs] = useState<any[]>([]);

  useEffect(() => {
    loadFAQs();
  }, []);

  const loadFAQs = async () => {
    try {
      const data = await ApiService.getFAQ();
      setFaqs(data);
    } catch (error) {
      console.error("Error loading FAQs:", error);
    }
  };

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <>
      <Helmet>
        <title>FAQ - AutoCare Ranchi | Frequently Asked Questions</title>
        <meta
          name="description"
          content="Find answers to frequently asked questions about car service, pricing, warranty, and more at AutoCare Ranchi."
        />
        <meta
          name="keywords"
          content="car service faq, car repair questions, auto service queries, ranchi garage faq"
        />
      </Helmet>

      <div className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Find answers to common questions about our car service, pricing,
            warranty, and policies. Can't find what you're looking for? Contact
            us directly!
          </p>

          <div className="max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <div
                key={faq._id || index}
                className="mb-4 border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 flex items-center justify-between focus:outline-none focus:bg-gray-50"
                >
                  <span className="font-semibold text-gray-800">
                    {faq.question}
                  </span>
                  {openFAQ === index ? (
                    <ChevronUp
                      className="text-primary flex-shrink-0 ml-4"
                      size={20}
                    />
                  ) : (
                    <ChevronDown
                      className="text-primary flex-shrink-0 ml-4"
                      size={20}
                    />
                  )}
                </button>
                {openFAQ === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="mt-16 bg-primary text-white p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
            <p className="mb-6 max-w-2xl mx-auto">
              Our friendly team is here to help! Contact us directly for any
              specific questions about your car service needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919876543210"
                className="bg-white text-primary px-6 py-3 rounded-lg hover:bg-gray-100 font-semibold"
              >
                Call: +91 98765 43210
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi, I have a question about car service"
                className="bg-secondary text-black px-6 py-3 rounded-lg hover:bg-yellow-500 font-semibold"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Tips Section */}
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Book in Advance</h3>
              <p className="text-gray-600">
                Schedule your service in advance to avoid waiting times and
                ensure slot availability.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Bring Documents</h3>
              <p className="text-gray-600">
                Carry your car registration, insurance papers, and previous
                service records for reference.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Regular Maintenance</h3>
              <p className="text-gray-600">
                Follow recommended service intervals to keep your car in optimal
                condition and avoid major repairs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQ;
