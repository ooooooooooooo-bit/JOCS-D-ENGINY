
import React from 'react';
import { AppView } from '../types';

interface GameHubProps {
  onSelectGame: (view: AppView) => void;
}

const GameHub: React.FC<GameHubProps> = ({ onSelectGame }) => {
  const games = [
    { id: 'ANAGRAMES' as AppView, name: 'ANAGRAMES', icon: '🔤', color: 'from-blue-500 to-indigo-600', description: 'Desxifra paraules ocultes.' },
    { id: 'SUDOKUS' as AppView, name: 'SUDOKUS', icon: '🔢', color: 'from-emerald-500 to-teal-600', description: 'Repte numèric i visual.' },
    { id: 'SOPES' as AppView, name: 'SOPES DE LLETRES', icon: '🔍', color: 'from-orange-500 to-amber-600', description: 'Troba les paraules amagades.' },
    { id: 'ALTRES' as AppView, name: 'ALTRES JOCS', icon: '🧩', color: 'from-rose-500 to-pink-600', description: 'Diferències, laberints i més.' },
  ];

  return (
    <div className="animate-fade-in py-10">
      <header className="text-center mb-16">
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-6 tracking-tighter leading-none">
          Jocs d'<span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-rose-500">Enginy</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-500 font-bold max-w-2xl mx-auto">
          L'aventura de l'aprenentatge a través de reptes divertits.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
        {games.map((game) => (
          <button
            key={game.id}
            onClick={() => onSelectGame(game.id)}
            className="group relative overflow-hidden rounded-[3rem] p-1 shadow-xl transition-all hover:scale-105 hover:shadow-2xl active:scale-95"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-90 transition-opacity group-hover:opacity-100`}></div>
            <div className="relative flex items-center bg-white/10 backdrop-blur-sm p-8 h-full rounded-[2.8rem] border border-white/30 text-left">
              <div className="bg-white/95 rounded-[2rem] w-24 h-24 md:w-32 md:h-32 flex items-center justify-center text-5xl md:text-7xl shadow-lg mr-8 transition-transform group-hover:rotate-12 group-hover:scale-110">
                {game.icon}
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl md:text-4xl font-black text-white tracking-tight mb-2 drop-shadow-md">
                  {game.name}
                </h3>
                <p className="text-white/80 font-bold tracking-wide uppercase text-xs md:text-sm">
                  {game.description}
                </p>
              </div>
              <div className="text-white text-4xl opacity-0 group-hover:opacity-50 transition-all -translate-x-4 group-hover:translate-x-0">
                ➜
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-20 text-center">
        <div className="inline-flex flex-wrap justify-center gap-8 items-center px-10 py-6 bg-white rounded-[2.5rem] shadow-xl border border-slate-100">
           <div className="flex items-center space-x-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
             <img src="https://i.ibb.co/GfkLqyGP/ant.png" className="w-10 h-10 object-contain" alt="formiga" />
             <span className="font-black text-xs">EXPLORA</span>
           </div>
           <div className="flex items-center space-x-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
             <img src="https://i.ibb.co/JjHpM5ym/wolf.png" className="w-10 h-10 object-contain" alt="llop" />
             <span className="font-black text-xs">CONQUEREIX</span>
           </div>
           <div className="flex items-center space-x-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
             <img src="https://i.ibb.co/Z6SmVzRq/dragon.png" className="w-10 h-10 object-contain" alt="drac" />
             <span className="font-black text-xs">IMPERA</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default GameHub;
