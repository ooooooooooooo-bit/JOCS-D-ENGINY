
import React, { useState, useEffect, useRef } from 'react';
import { LevelData, LevelResult } from '../types';

interface GameViewProps {
  level: LevelData;
  onComplete: (result: LevelResult) => void;
}

const GameView: React.FC<GameViewProps> = ({ level, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [attemptsInCurrent, setAttemptsInCurrent] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<'NONE' | 'CORRECT' | 'WRONG' | 'SKIPPING'>('NONE');
  const inputRef = useRef<HTMLInputElement>(null);

  const currentAnagram = level.anagrams[currentIndex];
  const progress = (currentIndex / level.anagrams.length) * 100;

  useEffect(() => {
    inputRef.current?.focus();
    setUserInput('');
    setAttemptsInCurrent(0);
    setShowHint(false);
    setFeedback('NONE');
  }, [currentIndex]);

  const goToNext = (wasCorrect: boolean) => {
    if (wasCorrect) setCorrectCount(prev => prev + 1);
    
    if (currentIndex < level.anagrams.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onComplete({ 
        correct: wasCorrect ? correctCount + 1 : correctCount, 
        total: level.anagrams.length 
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || feedback !== 'NONE') return;

    const normalizedInput = userInput.trim().toUpperCase();
    const normalizedSolution = currentAnagram.solution.toUpperCase();

    if (normalizedInput === normalizedSolution) {
      setFeedback('CORRECT');
      setTimeout(() => goToNext(true), 1200);
    } else {
      const nextAttempts = attemptsInCurrent + 1;
      setAttemptsInCurrent(nextAttempts);
      
      if (nextAttempts >= 3) {
        setFeedback('SKIPPING');
        setTimeout(() => goToNext(false), 2000);
      } else {
        setFeedback('WRONG');
        setShowHint(true);
        setTimeout(() => setFeedback('NONE'), 1000);
      }
    }
  };

  return (
    <div className={`w-full animate-fade-in ${level.bgColor} rounded-[3rem] p-6 md:p-10 shadow-2xl border border-white/60 relative overflow-hidden`}>
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-2 bg-black/5">
        <div 
          className={`h-full ${level.secondaryColor} transition-all duration-700 ease-out shadow-[0_0_10px_rgba(0,0,0,0.1)]`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex flex-col md:flex-row items-center gap-8 mb-10 pt-4">
        <div className={`relative group w-48 h-48 md:w-60 md:h-60 flex-shrink-0 bg-white/40 backdrop-blur-md rounded-[2.5rem] p-4 shadow-xl border border-white/80 transition-transform duration-500 ${feedback === 'CORRECT' ? 'scale-110' : ''}`}>
          <img 
            src={level.image} 
            alt={level.name} 
            className={`w-full h-full object-contain drop-shadow-2xl transition-all duration-500 ${feedback === 'CORRECT' ? 'animate-bounce' : ''}`}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://cdn-icons-png.flaticon.com/512/3069/3069174.png';
            }}
          />
          <div className="absolute -top-3 -right-3 bg-white px-4 py-1 rounded-2xl shadow-lg border border-gray-100 font-black text-xs tracking-widest text-gray-400">
            {currentIndex + 1} / {level.anagrams.length}
          </div>
        </div>
        
        <div className="flex-grow text-center md:text-left">
          <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-1.5 rounded-full mb-3 shadow-sm border border-white">
            <span className="text-xl leading-none">{level.symbol}</span>
            <span className="text-xs font-black tracking-[0.2em] text-gray-500 uppercase">{level.theme}</span>
          </div>
          <h2 className={`text-3xl md:text-5xl font-black ${level.accentColor} tracking-tight leading-tight drop-shadow-sm`}>
            {level.name}
          </h2>
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white/80 backdrop-blur-md rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden text-center border border-white">
          <div className="mb-10">
            <h4 className="text-[10px] font-black tracking-[0.3em] text-gray-400 uppercase mb-6">Lletres disponibles</h4>
            <div className="flex flex-wrap justify-center gap-2 md:gap-4">
              {currentAnagram.scrambled.split('').map((letter, idx) => (
                <div 
                  key={`${letter}-${idx}`} 
                  className={`w-10 h-10 md:w-14 md:h-14 flex items-center justify-center text-xl md:text-2xl font-black bg-white border-b-4 border-gray-200 rounded-2xl shadow-lg text-gray-700 ${letter === ' ' ? 'invisible w-4' : 'hover:scale-110 hover:-rotate-3'} transition-transform`}
                >
                  {letter}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 max-w-md mx-auto relative z-10">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                autoComplete="off"
                disabled={feedback === 'SKIPPING' || feedback === 'CORRECT'}
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Escriu la paraula..."
                className={`w-full text-center py-5 px-8 text-2xl md:text-3xl font-black rounded-[2rem] border-4 outline-none transition-all uppercase shadow-inner ${
                  feedback === 'CORRECT' ? 'border-green-400 bg-green-50 text-green-700' : 
                  feedback === 'WRONG' ? 'border-red-400 bg-red-50 text-red-700 animate-shake' : 
                  feedback === 'SKIPPING' ? 'border-orange-400 bg-orange-50 text-orange-700' :
                  'border-gray-100 focus:border-blue-400 bg-gray-50/50 focus:bg-white'
                }`}
              />
              {feedback === 'CORRECT' && (
                <div className="absolute -right-4 -top-4 bg-green-500 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg animate-bounce z-20">
                  ✓
                </div>
              )}
            </div>
            
            <button
              type="submit"
              disabled={feedback !== 'NONE'}
              className={`w-full py-5 text-xl font-black text-white rounded-[2rem] shadow-xl transform transition-all active:scale-95 ${level.secondaryColor} hover:brightness-110 hover:shadow-2xl tracking-widest flex items-center justify-center space-x-3`}
            >
              <span>
                {feedback === 'CORRECT' ? 'EXCEL·LENT!' : 
                 feedback === 'SKIPPING' ? 'SALTANT...' :
                 'COMPROVAR'}
              </span>
              {feedback === 'NONE' && <span className="opacity-50">➜</span>}
            </button>

            {feedback === 'SKIPPING' && (
              <p className="text-orange-600 font-bold animate-pulse text-sm">
                Has fallat 3 cops! Passant a la següent paraula...
              </p>
            )}

            <div className="flex justify-center space-x-1 mt-2">
               {[1, 2, 3].map(i => (
                 <div key={i} className={`w-3 h-3 rounded-full border-2 ${attemptsInCurrent >= i ? 'bg-red-500 border-red-600' : 'bg-gray-100 border-gray-200'}`} />
               ))}
            </div>
          </form>

          <div className={`mt-8 overflow-hidden transition-all duration-500 ${showHint ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="p-5 bg-yellow-50/80 backdrop-blur-sm border-2 border-yellow-100 rounded-[2rem] flex items-center justify-center space-x-4">
              <div className="bg-yellow-400 text-white p-2 rounded-xl shadow-sm">💡</div>
              <p className="text-yellow-900 font-bold text-sm md:text-base italic leading-snug">
                "{currentAnagram.hint}"
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>
    </div>
  );
};

export default GameView;
