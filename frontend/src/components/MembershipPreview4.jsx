import React from 'react';
import { Link } from 'react-router-dom';
import { Music, Users, TreePine, UtensilsCrossed, ArrowRight } from 'lucide-react';

const MembershipPreview4 = () => {
  const benefits = [
    { icon: Music, title: 'Singing Lessons', description: 'Professional vocal training', color: 'from-violet-500 to-purple-500' },
    { icon: Users, title: 'Family Competitions', description: 'Fun contests with families', color: 'from-fuchsia-500 to-pink-500' },
    { icon: TreePine, title: 'Picnic Outings', description: 'Practice in nature', color: 'from-cyan-500 to-blue-500' },
    { icon: UtensilsCrossed, title: 'Dinner Events', description: 'Network with singers', color: 'from-orange-500 to-red-500' },
  ];

  return (
    <div className="relative bg-gray-50 py-16 px-4">
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-gray-800 via-gray-900 to-black bg-clip-text text-transparent">
              Become a Member
            </span>
          </h2>

          <p className="text-gray-600 text-base max-w-2xl mx-auto font-medium">
            Unlock exclusive benefits and grow as a singer
          </p>
        </div>

        {/* Benefits - 2 cards per row */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="relative"
              >
                <div className="relative bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 hover:shadow-lg transition-all duration-300 shadow-sm">
                  <div className={`inline-flex p-2 sm:p-2.5 lg:p-3 rounded-lg sm:rounded-xl bg-gradient-to-r ${benefit.color} mb-2 sm:mb-3 lg:mb-4`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-sm sm:text-base lg:text-xl font-bold mb-1 sm:mb-2 text-gray-900 leading-tight">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-snug sm:leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing */}
        <div className="relative">
          <div className="relative max-w-4xl mx-auto bg-white border-2 border-gray-900 rounded-3xl p-8 shadow-xl">
            <div className="relative grid md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2 text-center md:text-left">
                <p className="text-gray-900 text-sm font-semibold uppercase tracking-wide mb-2">Annual Membership</p>
                <div className="flex items-baseline justify-center md:justify-start gap-2 mb-3">
                  <span className="text-6xl font-black text-gray-900">₹18,999</span>
                  <span className="text-gray-600 text-lg">/year</span>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm font-medium">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Unlimited lessons & events
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Community access
                  </li>
                </ul>
              </div>

              <div className="text-center md:text-right">
                <Link
                  to="/membership"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-800 transition-colors duration-300 shadow-lg"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembershipPreview4;
