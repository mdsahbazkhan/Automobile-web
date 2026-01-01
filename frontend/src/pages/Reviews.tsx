import React, { useState, useEffect } from "react";
import ApiService from "../services/api";

import { Helmet } from "react-helmet-async";
import { Star, User, Calendar } from "lucide-react";

const Reviews: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: "Pradeep Kumar",
      rating: 4,
      date: "2024-01-15",
      review:
        "Excellent service! My Maruti Swift was having engine issues and they fixed it perfectly. Honest pricing and quality work. Highly recommended!",
      service: "Engine Repair",
    },
    {
      id: 2,
      name: "Sunita Devi",
      rating: 5,
      date: "2024-01-10",
      review:
        "Very professional team. Got my Hyundai i20 AC serviced here. Cool air is working perfectly now. Fair pricing and quick service.",
      service: "AC Service",
    },
    {
      id: 3,
      name: "Rakesh Singh",
      rating: 4,
      date: "2024-01-08",
      review:
        "Good service for my Tata Nexon. Brake repair was done well. Only suggestion is to improve waiting area comfort.",
      service: "Brake Repair",
    },
    {
      id: 4,
      name: "Amit Sharma",
      rating: 5,
      date: "2024-01-05",
      review:
        "Best garage in Ranchi! They helped me during emergency breakdown. Very responsive and solved the issue quickly. Thank you team!",
      service: "Emergency Service",
    },
    {
      id: 5,
      name: "Neha Gupta",
      rating: 5,
      date: "2024-01-02",
      review:
        "Trustworthy mechanics. Got my Honda City serviced here regularly. They explain everything clearly and use genuine parts.",
      service: "General Service",
    },
    {
      id: 6,
      name: "Vikash Yadav",
      rating: 4,
      date: "2023-12-28",
      review:
        "Good experience overall. Battery replacement was done efficiently. Reasonable pricing compared to other garages in Ranchi.",
      service: "Battery Replacement",
    },
    {
      id: 7,
      name: "Ravi Prasad",
      rating: 4,
      date: "2023-12-25",
      review:
        "Excellent work on my Toyota Innova suspension. Smooth ride now! Professional team and clean workshop. Will come back again.",
      service: "Suspension Repair",
    },
    {
      id: 8,
      name: "Deepika Singh",
      rating: 4,
      date: "2023-12-20",
      review:
        "Very satisfied with the service. Oil change and general checkup was thorough. They also gave useful maintenance tips.",
      service: "Oil Change",
    },
  ];

  const averageRating =
    reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const ratingCounts = [5, 4, 3, 2, 1].map(
    (rating) => reviews.filter((review) => review.rating === rating).length
  );

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={16}
        className={
          index < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }
      />
    ));
  };

  return (
    <>
      <Helmet>
        <title>
          Customer Reviews - AutoCare Ranchi | Google Reviews & Testimonials
        </title>
        <meta
          name="description"
          content="Read customer reviews and testimonials for AutoCare Ranchi. See what our satisfied customers say about our car service and repair quality."
        />
        <meta
          name="keywords"
          content="car service reviews ranchi, customer testimonials, google reviews, car repair feedback"
        />
      </Helmet>

      <div className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">
            Customer Reviews
          </h1>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            See what our satisfied customers have to say about our car service
            and repair quality. Your trust and satisfaction are our top
            priorities.
          </p>

          {/* Google My Business Reviews Embed */}
          <div className="mb-12">
            <div className="bg-white border rounded-lg p-6 shadow-md">
              <h2 className="text-2xl font-bold mb-4 text-center">
                Google Reviews
              </h2>
              <div className="w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3661.4769013341283!2d85.39501837595022!3d23.40713380186683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e397bde05c5d%3A0x760c7122ee19bdc3!2sKamal%20Automobile%20Workshop!5e0!3m2!1sen!2sin!4v1767268166553!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Kamal Automobile Workshop Reviews"
                ></iframe>
              </div>
              <div className="text-center mt-4">
                <a
                  href="https://maps.app.goo.gl/zD3XPCpT3vFSTnyE9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
                >
                  View All Google Reviews
                </a>
              </div>
            </div>
          </div>

          {/* Rating Summary */}
          <div className="bg-white border rounded-lg p-8 mb-12 text-center shadow-md">
            <div className="mb-4">
              <div className="text-5xl font-bold text-primary mb-2">
                {averageRating.toFixed(1)}
              </div>
              <div className="flex justify-center mb-2">
                {renderStars(Math.round(averageRating))}
              </div>
              <p className="text-gray-600">
                Based on {reviews.length} Customer Reviews
              </p>
            </div>

            <div className="grid md:grid-cols-5 gap-4 mt-8">
              {[5, 4, 3, 2, 1].map((rating, index) => (
                <div key={rating} className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <span className="text-sm mr-1">{rating}</span>
                    <Star size={14} className="text-yellow-400 fill-current" />
                  </div>
                  <div className="bg-gray-200 h-2 rounded-full">
                    <div
                      className="bg-yellow-400 h-2 rounded-full"
                      style={{
                        width: `${
                          (ratingCounts[index] / reviews.length) * 100
                        }%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-600">
                    {ratingCounts[index]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Reviews */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white border rounded-lg p-6 shadow-md"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center">
                      <User size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold">{review.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar size={14} />
                        {new Date(review.date).toLocaleDateString("en-IN")}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="text-gray-700 mb-3">{review.review}</p>
                <div className="flex items-center justify-between">
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {review.service}
                  </span>
                  <span className="text-xs text-gray-500">Customer Review</span>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 bg-gradient-to-r from-primary to-blue-700 text-white p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4">
              Experience Our Quality Service
            </h2>
            <p className="mb-6 max-w-2xl mx-auto">
              Join hundreds of satisfied customers who trust AutoCare Ranchi for
              their car service needs. Book your service today and experience
              the difference!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919876543210?text=Hi, I want to book car service after reading reviews"
                className="bg-secondary text-black px-6 py-3 rounded-lg hover:bg-yellow-500 font-semibold"
              >
                Book Service Now
              </a>
              <a
                href="tel:+919876543210"
                className="bg-white text-primary px-6 py-3 rounded-lg hover:bg-gray-100 font-semibold"
              >
                Call for Booking
              </a>
            </div>
          </div>

          {/* Leave Review Section */}
          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold mb-4">Share Your Experience</h2>
            <p className="text-gray-600 mb-6">
              Had a great experience with us? We'd love to hear from you! Leave
              us a review on Google.
            </p>
            <a
              href="https://maps.app.goo.gl/zD3XPCpT3vFSTnyE9"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-block"
            >
              Write a Google Review
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Reviews;
