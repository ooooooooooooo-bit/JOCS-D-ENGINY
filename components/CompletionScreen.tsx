
import React from 'react';
import { LevelData, LevelResult } from '../types';

interface CompletionScreenProps {
  level: LevelData;
  result: LevelResult;
  isFinal: boolean;
  onNext: () => void;
}

const CompletionScreen: React.FC<CompletionScreenProps> = ({ level, result, isFinal, onNext }) => {
  return (
    <div className={`text-center py-12 animate-fade-in ${level.bgColor} rounded-[4rem] p-10 border-4 border-white shadow-xl`}>
      <div className="relative inline-block mb-10">
        <div className={`absolute inset-0 ${level.secondaryColor} rounded-full blur-3xl opacity-20 animate-pulse`} />
        <div className="w-56 h-56 md:w-72 md:h-72 bg-white rounded-full border-8 border-white shadow-2xl relative z-10 mx-auto flex items-center justify-center overflow-hidden">
          <img 
            src={level.image} 
            alt={level.name} 
            className="w-4/5 h-4/5 object-contain"
          />
        </div>
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 text-7xl drop-shadow-lg">
           🏆
        </div>
      </div>
      
      <h2 className={`text-4xl md:text-6xl font-black mb-4 ${level.accentColor} tracking-tighter`}>
        REPTE SUPERAT!
      </h2>
      
      <div className="bg-white/60 backdrop-blur shadow-sm border border-white/80 rounded-2xl p-4 inline-block mb-8">
        <p className="text-3xl font-black text-slate-800">{result.correct} / {result.total}</p>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Paraules encertades</p>
      </div>

      <p className="text-lg md:text-2xl text-gray-700 mb-12 font-bold max-w-md mx-auto leading-tight">
        Has completat el nivell <span className="underline decoration-4 underline-offset-4 decoration-yellow-400">{level.name}</span> amb èxit!
      </p>

      <button 
        onClick={onNext}
        className="px-12 py-6 bg-gray-900 text-white font-black text-xl rounded-2xl shadow-2xl hover:scale-110 hover:-rotate-1 transition-all active:scale-95 group"
      >
        <span className="flex items-center space-x-3">
          <span>{isFinal ? 'VEURE EL PREMI FINAL' : 'CONTINUAR EL VIATGE'}</span>
          <span className="group-hover:translate-x-2 transition-transform">➜</span>
        </span>
      </button>
    </div>
  );
};

export default CompletionScreen;
