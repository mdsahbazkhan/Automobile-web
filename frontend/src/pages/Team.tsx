// import React, { useState, useEffect } from 'react';
// import { Helmet } from 'react-helmet-async';
// import { User, Award, Wrench } from 'lucide-react';
// import ApiService from '../services/api';

// const Team: React.FC = () => {
//   const [teamMembers, setTeamMembers] = useState<any[]>([]);

//   useEffect(() => {
//     loadTeam();
//   }, []);

//   const loadTeam = async () => {
//     try {
//       const data = await ApiService.getTeam();
//       setTeamMembers(data);
//     } catch (error) {
//       console.error('Error loading team:', error);
//     }
//   };

//   return (
//     <>
//       <Helmet>
//         <title>Our Expert Team - AutoCare Ranchi | Experienced Car Mechanics</title>
//         <meta name="description" content="Meet our experienced team of car mechanics and technicians at AutoCare Ranchi. Expert professionals with years of experience in automotive repair." />
//         <meta name="keywords" content="car mechanics ranchi, auto technicians, experienced mechanics, car repair team" />
//       </Helmet>

//       <div className="py-16">
//         <div className="container mx-auto px-4">
//           <h1 className="text-4xl font-bold text-center mb-4">Meet Our Expert Team</h1>
//           <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
//             Our skilled and experienced team of mechanics and technicians are dedicated to
//             providing the best car service in Ranchi. Each team member brings years of
//             expertise and commitment to quality.
//           </p>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {teamMembers.map((member, index) => (
//               <div key={member._id || index} className="bg-white border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
//                 <div className="relative h-48 bg-gray-200 overflow-hidden">
//                   {member.image ? (
//                     <img
//                       src={member.image}
//                       alt={member.name}
//                       className="w-full h-full object-cover"
//                       onError={(e) => {
//                         const target = e.target as HTMLImageElement;
//                         target.style.display = 'none';
//                         target.nextElementSibling?.classList.remove('hidden');
//                       }}
//                     />
//                   ) : null}
//                   <div className={`absolute inset-0 flex items-center justify-center ${member.image ? 'hidden' : ''}`}>
//                     <User size={64} className="text-gray-400" />
//                   </div>
//                 </div>

//                 <div className="p-6">
//                   <h3 className="text-xl font-bold mb-2 text-primary">{member.name}</h3>
//                   <p className="text-secondary font-semibold mb-2">{member.role}</p>

//                   <div className="flex items-center gap-4 mb-3 text-sm">
//                     <div className="flex items-center gap-1">
//                       <Award size={16} className="text-accent" />
//                       <span>{member.experience}</span>
//                     </div>
//                   </div>

//                   <div className="mb-3">
//                     <div className="flex items-center gap-1 mb-1">
//                       <Wrench size={16} className="text-primary" />
//                       <span className="font-semibold text-sm">Specialization:</span>
//                     </div>
//                     <p className="text-sm text-gray-600">{member.specialization}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="mt-16 bg-gray-50 p-8 rounded-lg">
//             <h2 className="text-2xl font-bold text-center mb-8">Why Our Team Stands Out</h2>
//             <div className="grid md:grid-cols-3 gap-8 text-center">
//               <div>
//                 <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Award size={32} />
//                 </div>
//                 <h3 className="font-bold text-lg mb-2">Certified Professionals</h3>
//                 <p className="text-gray-600">All our mechanics are certified and regularly updated with latest automotive technologies</p>
//               </div>
//               <div>
//                 <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Wrench size={32} />
//                 </div>
//                 <h3 className="font-bold text-lg mb-2">Years of Experience</h3>
//                 <p className="text-gray-600">Combined experience of over 60+ years in automotive repair and maintenance</p>
//               </div>
//               <div>
//                 <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <User size={32} />
//                 </div>
//                 <h3 className="font-bold text-lg mb-2">Customer Focused</h3>
//                 <p className="text-gray-600">Dedicated to providing honest, transparent service with customer satisfaction as priority</p>
//               </div>
//             </div>
//           </div>

//           <div className="mt-12 text-center">
//             <h2 className="text-2xl font-bold mb-4">Ready to Experience Expert Service?</h2>
//             <p className="text-gray-600 mb-6">
//               Our team is ready to take care of your car with the expertise and dedication you deserve.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <a
//                 href="tel:+919876543210"
//                 className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700"
//               >
//                 Call Our Team
//               </a>
//               <a
//                 href="https://wa.me/919876543210?text=Hi, I want to book a service with your expert team"
//                 className="bg-secondary text-black px-6 py-3 rounded-lg hover:bg-yellow-500"
//               >
//                 Book via WhatsApp
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Team;

import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { User, Award, Wrench } from "lucide-react";
import ApiService from "../services/api";

const Team: React.FC = () => {
  const [teamMembers, setTeamMembers] = useState<any[]>([]);

  useEffect(() => {
    loadTeam();
  }, []);

  const loadTeam = async () => {
    try {
      const data = await ApiService.getTeam();
      setTeamMembers(data);
    } catch (error) {
      console.error("Error loading team:", error);
    }
  };

  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>Our Expert Team - AutoCare Ranchi</title>
        <meta
          name="description"
          content="Meet our experienced mechanics and technicians at AutoCare Ranchi. Trusted professionals for quality car service."
        />
        <meta
          name="keywords"
          content="car mechanics ranchi, auto technicians, car service team"
        />
      </Helmet>

      <div className="py-16">
        <div className="container mx-auto px-4">
          {/* Heading */}
          <h1 className="text-4xl font-bold text-center mb-4">
            Meet Our Expert Team
          </h1>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Our skilled mechanics and technicians are committed to providing
            reliable and professional car service in Ranchi.
          </p>

          {/* Team Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={member._id || index}
                className="bg-white border rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                {/* Image Section */}
                <div className="relative  bg-gray-100 flex items-center justify-center overflow-hidden">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="max-w-full max-h-full object-contain"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                        target.parentElement
                          ?.querySelector(".fallback-icon")
                          ?.classList.remove("hidden");
                      }}
                    />
                  ) : null}

                  <div
                    className={`fallback-icon absolute inset-0 flex items-center justify-center ${
                      member.image ? "hidden" : ""
                    }`}
                  >
                    <User size={64} className="text-gray-400" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1 text-primary">
                    {member.name}
                  </h3>
                  <p className="text-secondary font-semibold mb-2">
                    {member.role}
                  </p>

                  {/* Experience */}
                  <div className="flex items-center gap-2 mb-3 text-sm">
                    <Award size={16} className="text-accent" />
                    <span>{member.experience}</span>
                  </div>

                  {/* Specialization */}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Wrench size={16} className="text-primary" />
                      <span className="font-semibold text-sm">
                        Specialization
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {member.specialization}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Why Us Section */}
          <div className="mt-16 bg-gray-50 p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-center mb-8">
              Why Our Team Stands Out
            </h2>

            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">
                  Certified Professionals
                </h3>
                <p className="text-gray-600">
                  Trained and certified mechanics using modern tools
                </p>
              </div>

              <div>
                <div className="bg-secondary text-black w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wrench size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Years of Experience</h3>
                <p className="text-gray-600">
                  60+ years combined automotive experience
                </p>
              </div>

              <div>
                <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Customer Focused</h3>
                <p className="text-gray-600">
                  Honest service with customer satisfaction first
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold mb-4">
              Ready to Experience Expert Service?
            </h2>
            <p className="text-gray-600 mb-6">Contact our expert team today.</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919876543210"
                className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Call Our Team
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi, I want to book a service"
                className="bg-secondary text-black px-6 py-3 rounded-lg hover:bg-yellow-500 transition"
              >
                Book via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Team;
