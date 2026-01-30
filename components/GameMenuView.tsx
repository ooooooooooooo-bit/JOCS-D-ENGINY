
import React from 'react';
import { SUDOKU_RESOURCES, SOPA_RESOURCES } from '../constants';
import { LevelType, ResourceLevel, ExternalLink } from '../types';

interface GameMenuViewProps {
  type: 'SUDOKUS' | 'SOPES' | 'ALTRES';
  onBack: () => void;
}

const GameMenuView: React.FC<GameMenuViewProps> = ({ type, onBack }) => {
  const getResources = (): ResourceLevel[] => {
    if (type === 'SUDOKUS') return SUDOKU_RESOURCES;
    if (type === 'SOPES') return SOPA_RESOURCES;
    return [
      { id: LevelType.FORMIGA, name: 'FORMIGA EXPLORADORA', symbol: '🐜', theme: 'Catalunya', links: [{ title: 'Buscar les diferències' }, { title: 'Laberints' }] },
      { id: LevelType.LLOP, name: 'LLOP CONQUERIDOR', symbol: '🐺', theme: 'Europa', links: [{ title: 'Jocs futurs' }] },
      { id: LevelType.DRAC, name: 'DRAC EMPERADOR', symbol: '🐲', theme: 'Món', links: [] }
    ];
  };

  const resources = getResources();

  const renderLinks = (links: ExternalLink[]) => {
    if (links.length === 0) return <p className="text-slate-400 italic text-sm mt-4">Properament més continguts...</p>;

    return (
      <div className="space-y-4 mt-6">
        {links.map((link, idx) => (
          <div key={idx} className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <h4 className="font-black text-slate-800 text-lg mb-3 tracking-tight">{link.title}</h4>
            <div className="flex flex-wrap gap-3">
              {link.digital && (
                <a 
                  href={link.digital} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black tracking-widest uppercase transition-all shadow-lg active:scale-95 flex items-center space-x-2"
                >
                  <span>🎮</span>
                  <span>Jugar Digital</span>
                </a>
              )}
              {link.imprimible && (
                <a 
                  href={link.imprimible} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black tracking-widest uppercase transition-all shadow-lg active:scale-95 flex items-center space-x-2"
                >
                  <span>🖨️</span>
                  <span>Descarregar PDF</span>
                </a>
              )}
              {link.url && (
                <a 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-black tracking-widest uppercase transition-all shadow-lg active:scale-95 flex items-center space-x-2"
                >
                  <span>🚀</span>
                  <span>Obrir Joc</span>
                </a>
              )}
              {!link.digital && !link.imprimible && !link.url && (
                <span className="px-5 py-2.5 bg-slate-100 text-slate-400 rounded-xl text-xs font-black tracking-widest uppercase cursor-default">
                  ⌛ Properament
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const getThemeColor = (id: LevelType) => {
    switch (id) {
      case LevelType.FORMIGA: return 'bg-emerald-50 border-emerald-100 text-emerald-700';
      case LevelType.LLOP: return 'bg-indigo-50 border-indigo-100 text-indigo-700';
      case LevelType.DRAC: return 'bg-rose-50 border-rose-100 text-rose-700';
      default: return 'bg-slate-50 border-slate-100 text-slate-700';
    }
  };

  return (
    <div className="animate-fade-in py-8">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center space-x-2 font-black text-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest text-xs"
      >
        <span>🔙</span>
        <span>TORNAR A L'HUB</span>
      </button>

      <header className="mb-12">
        <div className="inline-block px-4 py-1.5 mb-4 bg-slate-900 text-white rounded-full text-xs font-black tracking-widest uppercase">
          {type === 'SUDOKUS' ? '🔢 Joc: Sudokus' : type === 'SOPES' ? '🔍 Joc: Sopes de Lletres' : '🧩 Joc: Altres'}
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-tight">
          Selecciona el teu <span className="text-indigo-600">Nivell</span>
        </h2>
      </header>

      <div className="space-y-12">
        {resources.map((res) => (
          <section key={res.id} className={`${getThemeColor(res.id)} rounded-[3rem] p-8 md:p-12 border-4 shadow-xl relative overflow-hidden`}>
            {/* Background Icon */}
            <div className="absolute -top-10 -right-10 text-[10rem] opacity-5 pointer-events-none">
              {res.symbol}
            </div>

            <div className="flex items-center space-x-6 mb-8 relative z-10">
              <div className="bg-white rounded-3xl w-20 h-20 md:w-24 md:h-24 flex items-center justify-center text-4xl md:text-5xl shadow-lg">
                {res.symbol}
              </div>
              <div>
                <h3 className="text-2xl md:text-4xl font-black tracking-tight">{res.name}</h3>
                <p className="font-bold uppercase tracking-widest text-xs md:text-sm opacity-60">— {res.theme}</p>
              </div>
            </div>

            <div className="relative z-10">
              {renderLinks(res.links)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default GameMenuView;
