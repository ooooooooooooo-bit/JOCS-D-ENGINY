
import React from 'react';

interface NavbarProps {
  onHome: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onHome }) => {
  return (
    <nav className="bg-white border-b border-gray-100 py-4 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <button 
          onClick={onHome}
          className="flex items-center space-x-3 group"
        >
          <span className="text-3xl group-hover:rotate-12 group-hover:scale-125 transition-all">🧠</span>
          <span className="font-black text-slate-900 tracking-tighter text-xl md:text-2xl">Jocs d'Enginy</span>
        </button>
        <div className="flex items-center space-x-4">
          <span className="text-[10px] font-black text-slate-400 border border-slate-200 px-3 py-1 rounded-full uppercase tracking-widest hidden md:inline">Català</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
