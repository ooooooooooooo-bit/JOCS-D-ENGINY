
import React from 'react';
import { LevelData } from '../types';

interface LevelCardProps {
  level: LevelData;
  onClick: () => void;
  isCompleted: boolean;
}

const LevelCard: React.FC<LevelCardProps> = ({ level, onClick, isCompleted }) => {
  return (
    <div 
      onClick={onClick}
      className={`relative group cursor-pointer overflow-hidden rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl border-4 ${isCompleted ? 'border-yellow-400 shadow-yellow-100' : 'border-transparent bg-white shadow-xl'}`}
    >
      <div className={`h-64 overflow-hidden relative ${level.bgColor} flex items-center justify-center`}>
        <img 
          src={level.image} 
          alt={level.name} 
          className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110 z-10"
        />
        
        {isCompleted && (
          <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold shadow-md z-20 flex items-center">
            <span className="mr-1">✓</span> COMPLETAT
          </div>
        )}
        
        <div className="absolute bottom-4 left-4 z-20">
           <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-xl shadow-sm">
             <h3 className={`text-lg font-black uppercase tracking-tight leading-none ${level.accentColor}`}>{level.name}</h3>
             <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{level.theme}</p>
           </div>
        </div>
      </div>
      
      <div className="p-4 bg-white border-t border-gray-50">
        <button className={`w-full py-3 rounded-xl font-bold transition-all ${level.secondaryColor} text-white hover:brightness-110 shadow-md flex items-center justify-center space-x-2`}>
          <span>{level.symbol}</span>
          <span>{isCompleted ? 'Repetir' : 'Jugar'}</span>
        </button>
      </div>
    </div>
  );
};

export default LevelCard;
