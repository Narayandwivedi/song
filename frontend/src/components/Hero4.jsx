import React from 'react';
import { Link } from 'react-router-dom';

const Hero4 = () => {
  return (
    <div className="relative bg-white py-8 px-4">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(0, 0, 0, 0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Main heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-2 leading-tight">
          <span className="bg-gradient-to-r from-gray-800 via-gray-900 to-black bg-clip-text text-transparent">
            Unleash Your Inner Voice
          </span>
        </h1>

        <p className="text-sm sm:text-base text-gray-600 mb-4 font-medium max-w-2xl mx-auto">
          Join our singing competition and showcase your talent to the world!
        </p>

        {/* Event Details - Cards in a Row */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 max-w-3xl mx-auto mb-5">
          {/* Date Card */}
          <div className="relative h-full">
            <div className="relative h-full bg-gray-50 border border-gray-200 rounded-xl sm:rounded-2xl px-2 py-2 sm:px-4 sm:py-3 shadow-sm">
              <div className="flex items-center gap-1.5 sm:gap-3 h-full">
                <div className="bg-gradient-to-r from-slate-700 to-gray-900 p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl flex-shrink-0">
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
          <div className="relative h-full">
            <div className="relative h-full bg-gray-50 border border-gray-200 rounded-xl sm:rounded-2xl px-2 py-2 sm:px-4 sm:py-3 shadow-sm">
              <div className="flex items-center gap-1.5 sm:gap-3 h-full">
                <div className="bg-gradient-to-r from-gray-800 to-slate-900 p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl flex-shrink-0">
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
          className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-slate-800 to-gray-900 text-white font-bold rounded-full hover:from-slate-900 hover:to-black transition-colors duration-300 shadow-lg text-sm sm:text-base"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
          </svg>
          <span>Register Now</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default Hero4;
