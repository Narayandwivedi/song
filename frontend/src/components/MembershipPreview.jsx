import React from 'react';
import { Link } from 'react-router-dom';
import { Music, Users, TreePine, UtensilsCrossed, ArrowRight, Sparkles, Crown } from 'lucide-react';

const MembershipPreview = () => {
  const benefits = [
    {
      icon: Music,
      title: 'Singing Lessons',
      description: 'Professional vocal training',
      gradient: 'from-violet-500 to-purple-600',
      glow: 'from-violet-400 to-purple-500'
    },
    {
      icon: Users,
      title: 'Family Competitions',
      description: 'Fun contests with families',
      gradient: 'from-pink-500 to-rose-600',
      glow: 'from-pink-400 to-rose-500'
    },
    {
      icon: TreePine,
      title: 'Picnic Outings',
      description: 'Practice in nature',
      gradient: 'from-emerald-500 to-green-600',
      glow: 'from-emerald-400 to-green-500'
    },
    {
      icon: UtensilsCrossed,
      title: 'Dinner Events',
      description: 'Network with singers',
      gradient: 'from-orange-500 to-amber-600',
      glow: 'from-orange-400 to-amber-500'
    },
  ];

  return (
    <div className="relative bg-gradient-to-b from-gray-900 via-indigo-950 to-purple-950 py-12 sm:py-16 px-4 overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-violet-600 to-purple-700 rounded-full opacity-10 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-tr from-fuchsia-600 to-pink-700 rounded-full opacity-10 blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      {/* Decorative particles */}
      <div className="absolute top-20 right-20 w-2 h-2 bg-violet-400 rounded-full animate-ping"></div>
      <div className="absolute top-40 left-16 w-1.5 h-1.5 bg-pink-400 rounded-full animate-ping" style={{ animationDelay: '0.7s' }}></div>
      <div className="absolute bottom-32 right-32 w-1 h-1 bg-fuchsia-400 rounded-full animate-ping" style={{ animationDelay: '1.2s' }}></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-white px-4 py-1.5 rounded-full text-xs font-bold mb-4 shadow-2xl shadow-orange-500/30 border border-white/30 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span className="tracking-wider">EXCLUSIVE OFFER</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3">
            <span className="inline-block bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-300 bg-clip-text text-transparent drop-shadow-2xl">
              Become a Member
            </span>
          </h2>

          <p className="text-gray-200 text-sm sm:text-base max-w-2xl mx-auto font-medium">
            Join Euphonny and unlock exclusive benefits to grow as a singer
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative"
              >
                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${benefit.glow} rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300`}></div>

                {/* Card */}
                <div className="relative bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center hover:from-white/20 hover:to-white/10 transition-all duration-300 hover:scale-105 hover:-translate-y-1 shadow-xl hover:shadow-2xl">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${benefit.gradient} mb-3 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-5 h-5 text-white" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-white font-bold text-sm mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-300 text-xs font-medium">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing & CTA */}
        <div className="relative group">
          {/* Premium glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>

          {/* Main card */}
          <div className="relative bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 rounded-3xl p-8 shadow-2xl border border-white/20 overflow-hidden">
            {/* Animated shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

            <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-center sm:text-left flex-1">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                  <Crown className="w-5 h-5 text-yellow-300" strokeWidth={2.5} />
                  <p className="text-white font-bold text-sm tracking-wide">ANNUAL MEMBERSHIP</p>
                </div>
                <div className="flex items-baseline justify-center sm:justify-start gap-2 mb-2">
                  <span className="text-5xl sm:text-6xl font-black text-white drop-shadow-2xl">
                    ₹18,999
                  </span>
                  <span className="text-white/80 text-base font-semibold">/year</span>
                </div>
                <p className="text-white/90 text-sm font-semibold flex items-center justify-center sm:justify-start gap-1.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Unlimited access to lessons, events & community
                </p>
              </div>

              <Link
                to="/membership"
                className="group/btn relative inline-flex items-center gap-2 px-8 py-4 bg-white text-violet-600 font-black rounded-full hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-white/50 hover:scale-110 transform text-base border-4 border-white/20 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-violet-100 to-white/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative z-10">View Details</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" strokeWidth={3} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembershipPreview;
