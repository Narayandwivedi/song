import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Music2, Home, User, Mail, BookOpen, Menu, X, LogIn, Crown, Home as Home2Icon, Home as Home3Icon, Home as Home4Icon } from 'lucide-react';

const Navbar4 = () => {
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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group cursor-pointer">
            <Music2 className="w-8 h-8 text-gray-900" strokeWidth={2} />
            <span className="text-2xl font-bold text-gray-900">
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
                  className="group relative px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors duration-300 flex items-center space-x-1.5"
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium text-xs">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <Link to="/signup" className="px-4 py-2 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-colors duration-300 shadow-md text-xs">
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-300"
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
        <div className="px-4 pt-2 pb-6 space-y-2 bg-gray-50 border-t border-gray-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm">{item.name}</span>
              </Link>
            );
          })}
          <Link to="/signup" className="block w-full mt-4 px-6 py-3 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-colors duration-300 shadow-md text-center">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar4;
