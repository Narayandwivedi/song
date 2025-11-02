import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Music2, Home, User, Mail, BookOpen, Menu, X, LogIn, Crown, Home as Home2Icon, Home as Home3Icon, Home as Home4Icon } from 'lucide-react';

const Navbar3 = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', icon: Home, href: '/' },
    { name: 'Home 2', icon: Home2Icon, href: '/home2' },
    { name: 'Home 3', icon: Home3Icon, href: '/home3' },
    { name: 'Home 4', icon: Home4Icon, href: '/home4' },
    { name: 'About', icon: User, href: '/about' },
    { name: 'Membership', icon: Crown, href: '/membership' },
    { name: 'Blog', icon: BookOpen, href: '#' },
    { name: 'Contact', icon: Mail, href: '/contact' },
    { name: 'Login', icon: LogIn, href: '/login' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg shadow-xl border-b border-orange-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group cursor-pointer">
            <div className="relative">
              <Music2 className="w-8 h-8 text-orange-600 group-hover:text-orange-500 transition-all duration-300 group-hover:rotate-12" strokeWidth={2} />
              <div className="absolute inset-0 bg-orange-400 blur-lg opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 via-rose-600 to-pink-600 bg-clip-text text-transparent group-hover:from-orange-500 group-hover:via-rose-500 group-hover:to-pink-500 transition-all duration-300">
              Euphonny
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className="group relative px-3 py-2 text-gray-600 hover:text-rose-700 transition-all duration-300 flex items-center space-x-1.5"
                >
                  <Icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-medium text-xs">{item.name}</span>
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-rose-500 group-hover:w-3/4 group-hover:left-1/8 transition-all duration-300"></span>
                  <span className="absolute inset-0 bg-orange-100 opacity-0 group-hover:opacity-30 rounded-lg transition-opacity duration-300"></span>
                </Link>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <Link to="/signup" className="relative px-4 py-2 bg-gradient-to-r from-orange-600 to-rose-600 text-white font-semibold rounded-full hover:from-orange-700 hover:to-rose-700 transition-all duration-300 shadow-lg hover:shadow-orange-500/30 hover:scale-105 transform text-xs">
              Get Started
              <span className="absolute inset-0 rounded-full bg-white opacity-0 hover:opacity-20 transition-opacity duration-300"></span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-rose-700 hover:bg-orange-50 transition-all duration-300"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2 bg-gradient-to-b from-orange-50 to-rose-50 backdrop-blur-lg">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-rose-700 hover:bg-orange-100/50 rounded-lg transition-all duration-300 group"
                onClick={() => setIsOpen(false)}
              >
                <Icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium text-sm">{item.name}</span>
              </Link>
            );
          })}
          <Link to="/signup" className="block w-full mt-4 px-6 py-3 bg-gradient-to-r from-orange-600 to-rose-600 text-white font-semibold rounded-full hover:from-orange-700 hover:to-rose-700 transition-all duration-300 shadow-lg text-center">
            Get Started
          </Link>
        </div>
      </div>

      {/* Decorative audio wave effect */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-40"></div>
    </nav>
  );
};

export default Navbar3;
