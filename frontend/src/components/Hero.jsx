import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-900 text-white py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center text-center min-h-[20vh]">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
          Unleash Your Inner Voice
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
          Join our singing competition and showcase your talent. Register now for a chance to win!
        </p>
        <div className="mt-6">
          <Link
            to="/sing"
            className="inline-block px-8 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold rounded-full hover:from-violet-700 hover:to-fuchsia-700 transition-all duration-300 shadow-lg hover:shadow-violet-500/50 hover:scale-105 transform"
          >
            Register Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;