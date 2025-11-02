import React from 'react';
import { Link } from 'react-router-dom';
import { Music, Users, TreePine, UtensilsCrossed, ArrowRight, Zap } from 'lucide-react';

const MembershipPreview3 = () => {
  const benefits = [
    { icon: Music, title: 'Singing Lessons', description: 'Professional vocal training', color: 'from-orange-500 to-rose-600', border: 'border-orange-200' },
    { icon: Users, title: 'Family Competitions', description: 'Fun contests with families', color: 'from-rose-500 to-pink-600', border: 'border-rose-200' },
    { icon: TreePine, title: 'Picnic Outings', description: 'Practice in nature', color: 'from-pink-500 to-rose-600', border: 'border-pink-200' },
    { icon: UtensilsCrossed, title: 'Dinner Events', description: 'Network with singers', color: 'from-rose-500 to-orange-600', border: 'border-rose-200' },
  ];

  return (
    <div className="relative bg-gradient-to-b from-gray-50 via-orange-50 to-rose-50 py-16 px-4 overflow-hidden">
      {/* Diagonal pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(251, 146, 60, 0.3) 35px, rgba(251, 146, 60, 0.3) 70px)',
        }}></div>
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-orange-200 to-rose-300 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-tr from-rose-200 to-pink-300 rounded-full opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Centered header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 via-rose-600 to-pink-600 text-white px-5 py-2 rounded-full text-sm font-bold mb-4 shadow-2xl shadow-orange-500/20 border border-orange-400/30 animate-pulse">
            <Zap className="w-4 h-4" fill="currentColor" />
            <span className="tracking-wider">EXCLUSIVE MEMBERSHIP</span>
          </div>

          <h2 className="text-5xl sm:text-6xl font-black mb-4 leading-tight">
            <span className="inline-block bg-gradient-to-r from-orange-600 via-rose-600 to-pink-600 bg-clip-text text-transparent">
              Join Euphonny
            </span>
          </h2>

          <p className="text-gray-600 text-lg max-w-xl mx-auto font-medium">
            Get unlimited access to all benefits for just ₹18,999/year
          </p>
        </div>

        {/* Benefits Grid - 2x2 */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 mb-10">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${benefit.color} rounded-xl sm:rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                <div className={`relative bg-white border-2 ${benefit.border} rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 shadow-lg`}>
                  <div className={`inline-flex p-2 sm:p-2.5 lg:p-3 rounded-lg sm:rounded-xl bg-gradient-to-r ${benefit.color} mb-2 sm:mb-3 lg:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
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

        {/* CTA Card */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-rose-400 to-pink-400 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>

          <div className="relative bg-gradient-to-r from-orange-600 via-rose-600 to-pink-600 rounded-3xl p-10 shadow-2xl text-center border border-orange-400/30 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

            <div className="relative">
              <p className="text-white text-sm font-bold uppercase tracking-wider mb-2">Annual Membership</p>
              <div className="text-7xl font-black text-white mb-2">₹18,999</div>
              <p className="text-white/90 text-base font-semibold mb-6">Everything included • Unlimited access</p>

              <Link
                to="/membership"
                className="group/btn inline-flex items-center gap-3 px-10 py-4 bg-white text-rose-600 font-black rounded-full hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-white/50 hover:scale-110 transform text-lg relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-orange-50 to-white/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative z-10">Get Started</span>
                <ArrowRight className="w-6 h-6 relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" strokeWidth={3} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembershipPreview3;
