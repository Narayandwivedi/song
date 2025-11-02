import React from 'react';
import { Link } from 'react-router-dom';

const Hero2 = () => {
  return (
    <div className="relative bg-gradient-to-br from-gray-50 via-slate-100 to-gray-100 py-8 px-4 overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      {/* Colored gradient orbs */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-gradient-to-br from-blue-200 to-cyan-300 rounded-full opacity-30 blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gradient-to-tr from-teal-200 to-blue-300 rounded-full opacity-30 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Decorative particles */}
      <div className="absolute top-8 left-8 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
      <div className="absolute top-16 right-12 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-12 left-1/4 w-1 h-1 bg-teal-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Event Badge */}
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white px-4 py-1.5 rounded-full text-xs font-bold mb-3 shadow-2xl shadow-blue-500/20 border border-blue-400/30 backdrop-blur-sm animate-bounce">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
          </svg>
          <span className="tracking-wider">MEGA SHOW ANNOUNCED</span>
        </div>

        {/* Main heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-2 leading-tight">
          <span className="inline-block bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
            Unleash Your Inner Voice
          </span>
        </h1>

        <p className="text-sm sm:text-base text-gray-600 mb-4 font-medium max-w-2xl mx-auto">
          Join our singing competition and showcase your talent to the world!
        </p>

        {/* Event Details - Cards in a Row */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 max-w-3xl mx-auto mb-5">
          {/* Date Card */}
          <div className="group relative h-full">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-xl sm:rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative h-full bg-white border-2 border-blue-200 rounded-xl sm:rounded-2xl px-2 py-2 sm:px-4 sm:py-3 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="flex items-center gap-1.5 sm:gap-3 h-full">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl shadow-md flex-shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-[10px] sm:text-xs text-gray-500 font-semibold leading-tight">Event Date</p>
                  <p className="text-[11px] sm:text-sm font-bold text-gray-900 leading-tight">10 Dec 2025</p>
                </div>
              </div>
            </div>
          </div>

          {/* Location Card */}
          <div className="group relative h-full">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-xl sm:rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative h-full bg-white border-2 border-teal-200 rounded-xl sm:rounded-2xl px-2 py-2 sm:px-4 sm:py-3 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="flex items-center gap-1.5 sm:gap-3 h-full">
                <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl shadow-md flex-shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-[10px] sm:text-xs text-gray-500 font-semibold leading-tight">Location</p>
                  <p className="text-[11px] sm:text-sm font-bold text-gray-900 leading-tight">Raipur, CG</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          to="/sing"
          className="group inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white font-bold rounded-full hover:from-blue-700 hover:via-cyan-700 hover:to-teal-700 transition-all duration-300 shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-110 transform text-sm sm:text-base border border-blue-400/30 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          <svg className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300 relative z-10" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
          </svg>
          <span className="relative z-10">Register Now</span>
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default Hero2;
