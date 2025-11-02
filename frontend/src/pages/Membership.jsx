import React from 'react';
import { Check, Music, Users, TreePine, UtensilsCrossed, Sparkles } from 'lucide-react';

const Membership = () => {
  const benefits = [
    {
      icon: Music,
      title: 'Professional Singing Lessons',
      description: 'Learn to sing from experienced vocal coaches. Master techniques, breath control, pitch, and more.',
      color: 'from-violet-500 to-purple-500'
    },
    {
      icon: Users,
      title: 'Family Singing Competitions',
      description: 'Participate in friendly competitions with your family. Build bonds through music and showcase your talent together.',
      color: 'from-fuchsia-500 to-pink-500'
    },
    {
      icon: TreePine,
      title: 'Community Picnic Outings',
      description: 'Join our community for outdoor picnics where we practice singing in nature. Network with fellow music enthusiasts.',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: UtensilsCrossed,
      title: 'Exclusive Dinner Events',
      description: 'Attend special dinner gatherings with singers and their families. Share experiences, stories, and build lasting friendships.',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-fuchsia-500 rounded-full opacity-10 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-900 px-4 py-2 rounded-full text-sm font-bold mb-6 shadow-lg">
            <Sparkles className="w-4 h-4" />
            EXCLUSIVE MEMBERSHIP
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Join Euphonny Membership
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Become part of a vibrant community of music lovers. Learn, compete, and celebrate the joy of singing together.
          </p>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Membership Benefits
        </h2>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Everything you need to grow as a singer and connect with a passionate community
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${benefit.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-bold mb-2 text-white">
                  {benefit.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* What's Included Section */}
        <div className="bg-gradient-to-br from-violet-900/50 to-fuchsia-900/50 backdrop-blur-sm border border-white/20 rounded-3xl p-8 sm:p-12 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">
            What's Included
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {[
              'Weekly professional singing lessons',
              'Access to all family competitions',
              'Monthly community picnic outings',
              'Quarterly dinner events with singers',
              'Personalized vocal training program',
              'Performance opportunities on stage',
              'Networking with music professionals',
              'Exclusive member-only events',
              'Practice session recordings',
              'Community support & mentorship'
            ].map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                </div>
                <span className="text-gray-200">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Section */}
        <div className="max-w-2xl mx-auto">
          <div className="relative bg-gradient-to-br from-purple-600 to-fuchsia-600 rounded-3xl p-8 sm:p-12 shadow-2xl border-4 border-yellow-400/30">
            {/* Best Value Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-900 px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                BEST VALUE
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-white">
                Annual Membership
              </h3>

              <div className="mb-6">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-5xl sm:text-6xl font-extrabold text-white">
                    ₹18,999
                  </span>
                </div>
                <p className="text-purple-100 mt-2">
                  One-time annual payment
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
                <p className="text-white font-semibold mb-4">
                  Membership includes:
                </p>
                <div className="space-y-3 text-left">
                  {[
                    'Unlimited access to all singing lessons',
                    'All family competition entries',
                    'All community events & outings',
                    'Priority booking for dinner events',
                    'Exclusive member resources & materials'
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-300 flex-shrink-0 mt-0.5" strokeWidth={3} />
                      <span className="text-purple-100">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full bg-white text-purple-600 font-bold py-4 px-8 rounded-full text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform">
                Join Euphonny Now
              </button>

              <p className="text-purple-100 text-sm mt-6">
                30-day money-back guarantee • Cancel anytime
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-4">
            Have questions about membership?
          </p>
          <a
            href="/contact"
            className="text-violet-400 hover:text-violet-300 font-semibold underline underline-offset-4 transition-colors duration-300"
          >
            Contact us for more information
          </a>
        </div>
      </div>
    </div>
  );
};

export default Membership;
