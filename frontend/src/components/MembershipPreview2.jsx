import React from 'react';
import { Link } from 'react-router-dom';
import { Music, Users, TreePine, UtensilsCrossed, ArrowRight, Star } from 'lucide-react';

const MembershipPreview2 = () => {
  const benefits = [
    { icon: Music, title: 'Singing Lessons', description: 'Professional vocal training' },
    { icon: Users, title: 'Family Competitions', description: 'Fun contests with families' },
    { icon: TreePine, title: 'Picnic Outings', description: 'Practice in nature' },
    { icon: UtensilsCrossed, title: 'Dinner Events', description: 'Network with singers' },
  ];

  return (
    <div className="relative bg-gradient-to-b from-gray-50 via-cyan-50 to-slate-100 py-16 px-4 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-300 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-tr from-cyan-200 to-teal-300 rounded-full opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white px-4 py-2 rounded-full text-xs font-bold mb-4 shadow-2xl shadow-cyan-500/20 border border-cyan-400/30">
            <Star className="w-4 h-4 animate-pulse" fill="currentColor" />
            <span className="tracking-wider">PREMIUM MEMBERSHIP</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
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
            const gradients = [
              'from-blue-500 to-cyan-600',
              'from-cyan-500 to-teal-600',
              'from-teal-500 to-emerald-600',
              'from-blue-500 to-cyan-600'
            ];
            const borderColors = [
              'border-blue-200',
              'border-cyan-200',
              'border-teal-200',
              'border-blue-200'
            ];
            return (
              <div
                key={index}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${gradients[index]} rounded-xl sm:rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                <div className={`relative bg-white border-2 ${borderColors[index]} rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 shadow-lg`}>
                  <div className={`inline-flex p-2 sm:p-2.5 lg:p-3 rounded-lg sm:rounded-xl bg-gradient-to-r ${gradients[index]} mb-2 sm:mb-3 lg:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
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
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>

          <div className="relative max-w-4xl mx-auto bg-white border-2 border-cyan-200 rounded-3xl p-8 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

            <div className="relative grid md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2 text-center md:text-left">
                <p className="text-cyan-600 text-sm font-semibold uppercase tracking-wide mb-2">Annual Membership</p>
                <div className="flex items-baseline justify-center md:justify-start gap-2 mb-3">
                  <span className="text-6xl font-black text-gray-900">₹18,999</span>
                  <span className="text-gray-600 text-lg">/year</span>
                </div>
                <ul className="space-y-2 text-gray-700 text-sm font-medium">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Unlimited lessons & events
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Community access
                  </li>
                </ul>
              </div>

              <div className="text-center md:text-right">
                <Link
                  to="/membership"
                  className="group/btn inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white font-bold rounded-full hover:from-blue-700 hover:via-cyan-700 hover:to-teal-700 transition-all duration-300 shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-110 transform relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
                  <span className="relative z-10">View Details</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembershipPreview2;
