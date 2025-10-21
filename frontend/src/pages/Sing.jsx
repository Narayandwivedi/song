import React from 'react';

const songs = [
  { title: 'Chura Liya Hai Tumne Jo Dil Ko', artist: 'Mohammed Rafi' },
  { title: 'Tere Bina Zindagi Se', artist: 'Kishore Kumar' },
  { title: 'Kya Hua Tera Wada', artist: 'Mohammed Rafi' },
  { title: 'Mere Sapno Ki Rani', artist: 'Kishore Kumar' },
  { title: 'Gulabi Aankhen', artist: 'Mohammed Rafi' },
  { title: 'Pal Pal Dil Ke Paas', artist: 'Kishore Kumar' },
  { title: 'Likhe Jo Khat Tujhe', artist: 'Mohammed Rafi' },
  { title: 'O Saathi Re Tere Bina', artist: 'Kishore Kumar' },
  { title: 'Badan Pe Sitare Lapete Huye', artist: 'Mohammed Rafi' },
  { title: 'Yeh Sham Mastani', artist: 'Kishore Kumar' },
];

const Sing = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center text-white">Competition Registration</h1>
        <form className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
            <input type="text" id="name" name="name" className="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter your name" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
            <input type="email" id="email" name="email" className="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter your email" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-300">Phone Number</label>
            <input type="tel" id="phone" name="phone" className="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Enter your phone number" />
          </div>
          <div>
            <label htmlFor="song" className="block text-sm font-medium text-gray-300">Choose Your Song</label>
            <select id="song" name="song" className="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option value="" disabled selected>Select a song</option>
              {songs.map((song, index) => (
                <option key={index} value={song.title}>{song.title} - {song.artist}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="w-full px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-pink-500/50 hover:scale-105 transform">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Sing;