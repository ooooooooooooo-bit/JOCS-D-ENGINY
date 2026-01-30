
import React, { useState, useCallback } from 'react';
import { AppView, GameState, LevelType, LevelResult } from './types';
import { LEVELS } from './constants';
import Navbar from './components/Navbar';
import GameHub from './components/GameHub';
import GameMenuView from './components/GameMenuView';
import LevelCard from './components/LevelCard';
import GameView from './components/GameView';
import CompletionScreen from './components/CompletionScreen';

const App: React.FC = () => {
  // App-level navigation
  const [currentView, setCurrentView] = useState<AppView>('HUB');
  
  // Anagrams-specific state
  const [anagramGameState, setAnagramGameState] = useState<GameState>('HOME');
  const [currentLevelId, setCurrentLevelId] = useState<LevelType | null>(null);
  const [completedLevels, setCompletedLevels] = useState<LevelType[]>([]);
  const [scores, setScores] = useState<Record<string, LevelResult>>({});

  const startLevel = (levelId: LevelType) => {
    setCurrentLevelId(levelId);
    setAnagramGameState('PLAYING');
  };

  const handleLevelComplete = useCallback((result: LevelResult) => {
    if (currentLevelId) {
      setScores(prev => ({ ...prev, [currentLevelId]: result }));
      setCompletedLevels(prev => Array.from(new Set([...prev, currentLevelId])));
      setAnagramGameState('LEVEL_COMPLETED');
    }
  }, [currentLevelId]);

  const handleReturnHome = () => {
    setCurrentView('HUB');
    setAnagramGameState('HOME');
    setCurrentLevelId(null);
  };

  const handleLevelFinished = () => {
    if (completedLevels.length === Object.keys(LEVELS).length) {
      setAnagramGameState('ALL_FINISHED');
    } else {
      setAnagramGameState('HOME');
    }
  };

  const totalCorrect = Object.values(scores).reduce((acc: number, curr: LevelResult) => acc + curr.correct, 0);
  const totalPossible = Object.values(scores).reduce((acc: number, curr: LevelResult) => acc + curr.total, 0);
  const currentLevelData = currentLevelId ? LEVELS[currentLevelId] : null;

  const renderAnagramGame = () => {
    switch (anagramGameState) {
      case 'HOME':
        return (
          <div className="animate-fade-in">
            <header className="text-center mb-16 mt-8">
              <div className="inline-block px-4 py-1.5 mb-4 bg-blue-100 text-blue-700 rounded-full text-xs font-black tracking-widest uppercase">
                🔤 Joc: Anagrames
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-slate-800 mb-6 tracking-tighter">
                Mestres de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">l'Anagrama</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
                Desxifra els noms ocults i viatja pel món amb els nostres amics!
              </p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {Object.values(LEVELS).map((level) => (
                <LevelCard 
                  key={level.id} 
                  level={level} 
                  onClick={() => startLevel(level.id)}
                  isCompleted={completedLevels.includes(level.id)}
                />
              ))}
            </div>
            <div className="text-center mt-12">
               <button 
                onClick={() => setCurrentView('HUB')}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm tracking-widest flex items-center justify-center space-x-2 mx-auto"
               >
                 <span>🔙</span>
                 <span>TORNAR A L'HUB DE JOCS</span>
               </button>
            </div>
          </div>
        );
      case 'PLAYING':
        return currentLevelData && (
          <GameView 
            level={currentLevelData} 
            onComplete={handleLevelComplete} 
          />
        );
      case 'LEVEL_COMPLETED':
        return currentLevelData && (
          <CompletionScreen 
            level={currentLevelData} 
            result={scores[currentLevelData.id]}
            isFinal={completedLevels.length === Object.keys(LEVELS).length}
            onNext={handleLevelFinished} 
          />
        );
      case 'ALL_FINISHED':
        return (
          <div className="text-center py-16 animate-fade-in bg-white rounded-[4rem] shadow-2xl border-8 border-yellow-100 p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 animate-pulse"></div>
            <div className="relative z-10">
              <div className="text-9xl mb-8 animate-bounce inline-block">🏆</div>
              <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-slate-900">BRUTAL!</h2>
              <div className="bg-yellow-50 inline-block px-8 py-4 rounded-3xl border-4 border-yellow-200 mb-8">
                <p className="text-5xl font-black text-yellow-700">{totalCorrect} / {totalPossible}</p>
                <p className="text-sm font-bold text-yellow-600 uppercase tracking-widest mt-1">Puntuació Total</p>
              </div>
              <p className="text-2xl text-slate-600 mb-12 font-bold max-w-lg mx-auto leading-tight">
                Has desxifrat gairebé tots els anagrames i t'has convertit en un autèntic Mestre de la Paraula.
              </p>
              <div className="flex justify-center gap-6 mb-12">
                {Object.values(LEVELS).map(l => (
                  <img key={l.id} src={l.image} alt={l.name} className="w-20 h-20 md:w-32 md:h-32 object-contain grayscale-0 hover:scale-125 transition-transform" />
                ))}
              </div>
              <button 
                onClick={() => {
                  setCompletedLevels([]);
                  setScores({});
                  setAnagramGameState('HOME');
                }}
                className="px-12 py-6 bg-slate-900 hover:bg-black text-white font-black text-2xl rounded-3xl transition-all transform hover:scale-110 shadow-2xl active:scale-95 flex items-center mx-auto space-x-4"
              >
                <span>🔄</span>
                <span>TORNAR A COMENÇAR</span>
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-500 bg-slate-50">
      <Navbar onHome={handleReturnHome} />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-5xl">
        {currentView === 'HUB' && <GameHub onSelectGame={setCurrentView} />}
        {currentView === 'ANAGRAMES' && renderAnagramGame()}
        {currentView === 'SUDOKUS' && <GameMenuView type="SUDOKUS" onBack={() => setCurrentView('HUB')} />}
        {currentView === 'SOPES' && <GameMenuView type="SOPES" onBack={() => setCurrentView('HUB')} />}
        {currentView === 'ALTRES' && <GameMenuView type="ALTRES" onBack={() => setCurrentView('HUB')} />}
      </main>

      <footer className="py-10 text-center">
        <div className="inline-flex items-center space-x-2 text-slate-400 text-sm font-bold tracking-widest uppercase">
          <span className="w-2 h-2 bg-slate-200 rounded-full"></span>
          <span>Jocs d'Enginy Educatius</span>
          <span className="w-2 h-2 bg-slate-200 rounded-full"></span>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
