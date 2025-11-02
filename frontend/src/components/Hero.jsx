import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 text-white py-8 px-4 overflow-hidden">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Animated gradient orbs */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-gradient-to-br from-pink-500 to-violet-600 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-fuchsia-500 to-purple-600 rounded-full opacity-10 blur-3xl"></div>

      {/* Decorative elements */}
      <div className="absolute top-8 left-8 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
      <div className="absolute top-16 right-12 w-1.5 h-1.5 bg-pink-400 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-12 left-1/4 w-1 h-1 bg-cyan-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-16 right-1/3 w-2 h-2 bg-violet-400 rounded-full animate-ping" style={{ animationDelay: '1.5s' }}></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Event Badge */}
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-white px-4 py-1.5 rounded-full text-xs font-bold mb-3 shadow-2xl shadow-orange-500/30 border border-white/30 backdrop-blur-sm">
          <svg className="w-3.5 h-3.5 animate-bounce" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
          </svg>
          <span className="tracking-wider">MEGA SHOW ANNOUNCED</span>
        </div>

        {/* Main heading with glow effect */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-2">
          <span className="inline-block bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-300 bg-clip-text text-transparent drop-shadow-2xl">
            Unleash Your Inner Voice
          </span>
        </h1>

        <p className="text-sm sm:text-base text-gray-200 mb-4 font-medium max-w-2xl mx-auto">
          Join our singing competition and showcase your talent to the world!
        </p>

        {/* Event Details - Enhanced Cards in a Row */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 max-w-3xl mx-auto mb-5">
          {/* Date Card */}
          <div className="group relative h-full">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl sm:rounded-2xl blur opacity-40 group-hover:opacity-60 transition-opacity"></div>
            <div className="relative h-full bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/30 rounded-xl sm:rounded-2xl px-2 py-2 sm:px-4 sm:py-3 shadow-2xl hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-1.5 sm:gap-3 h-full">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl shadow-lg flex-shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-[10px] sm:text-xs text-gray-300 font-semibold leading-tight">Event Date</p>
                  <p className="text-[11px] sm:text-sm font-bold text-white leading-tight">10 Dec 2025</p>
                </div>
              </div>
            </div>
          </div>

          {/* Location Card */}
          <div className="group relative h-full">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-600 rounded-xl sm:rounded-2xl blur opacity-40 group-hover:opacity-60 transition-opacity"></div>
            <div className="relative h-full bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/30 rounded-xl sm:rounded-2xl px-2 py-2 sm:px-4 sm:py-3 shadow-2xl hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-1.5 sm:gap-3 h-full">
                <div className="bg-gradient-to-br from-pink-500 to-violet-600 p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl shadow-lg flex-shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-[10px] sm:text-xs text-gray-300 font-semibold leading-tight">Location</p>
                  <p className="text-[11px] sm:text-sm font-bold text-white leading-tight">Raipur, CG</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button - Enhanced */}
        <Link
          to="/sing"
          className="group inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-pink-600 via-violet-600 to-indigo-600 text-white font-bold rounded-full hover:from-pink-700 hover:via-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-2xl shadow-violet-500/50 hover:shadow-violet-500/80 hover:scale-110 transform text-sm sm:text-base border border-white/20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          <svg className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
          </svg>
          <span className="relative z-10">Register Now</span>
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default Hero;