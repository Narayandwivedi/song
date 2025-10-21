import React from 'react';

const songs = [
  { title: 'Chura Liya Hai Tumne Jo Dil Ko', artist: 'Mohammed Rafi', image: '/chura liya hai.webp' },
  { title: 'Tere Bina Zindagi Se', artist: 'Kishore Kumar', image: '/tere bina zindagi se.webp' },
  { title: 'Kya Hua Tera Wada', artist: 'Mohammed Rafi', image: '/kya hua.webp' },
  { title: 'Mere Sapno Ki Rani', artist: 'Kishore Kumar', image: '/mere sapno ki rani.webp' },
  { title: 'Gulabi Aankhen', artist: 'Mohammed Rafi', image: '/Gulabi_Aankhen.jpg' },
  { title: 'Pal Pal Dil Ke Paas', artist: 'Kishore Kumar', image: '/Pal_Pal_Dil_Ke_Paas.jpg' },
  { title: 'Likhe Jo Khat Tujhe', artist: 'Mohammed Rafi', image: '/Likhe_Jo_Khat_Tujhe.jpg' },
  { title: 'O Saathi Re Tere Bina', artist: 'Kishore Kumar', image: '/O_Saathi_Re_Tere_Bina.jpg' },
  { title: 'Badan Pe Sitare Lapete Huye', artist: 'Mohammed Rafi', image: '/Badan_Pe_Sitare_Lapete_Huye.jpg' },
  { title: 'Yeh Sham Mastani', artist: 'Kishore Kumar', image: '/Yeh_Sham_Mastani.jpg' },
];

const SongList = () => {
  return (
    <div className="bg-gradient-to-b from-gray-900 to-slate-900 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-white text-center mb-4">Choose Your Audition Song</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {songs.map((song, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-lg overflow-hidden hover:shadow-violet-500/20 hover:scale-[1.01] transition-all duration-300 border border-gray-700/50 flex items-center p-3">
              <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-md">
                <img src={song.image} alt={song.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 ml-3 flex flex-col justify-between min-w-0">
                <div>
                  <h3 className="text-sm font-semibold text-white line-clamp-2 mb-0.5">{song.title}</h3>
                  <p className="text-gray-400 text-xs mb-2">{song.artist}</p>
                </div>
                <button className="px-3 py-1.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold rounded-full hover:from-violet-700 hover:to-fuchsia-700 transition-all duration-300 shadow-md hover:shadow-violet-500/50 text-xs w-full">
                  Select
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SongList;