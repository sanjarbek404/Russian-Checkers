import React from 'react';
import Board from './components/Board';
import Controls from './components/Controls';
import GameStatus from './components/GameStatus';
import ReloadPrompt from './components/ReloadPrompt';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] flex flex-col items-center py-8 px-4 font-sans text-slate-200">
      <div className="w-full max-w-md flex flex-col items-center gap-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 tracking-tight drop-shadow-sm">
            Russian Checkers
          </h1>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Master the Flying Kings</p>
        </div>
        
        <GameStatus />
        
        <div className="w-full p-1 rounded-2xl bg-gradient-to-b from-slate-700 to-slate-900 shadow-2xl shadow-black/50">
          <Board />
        </div>
        
        <Controls />
      </div>
      <ReloadPrompt />
    </div>
  );
}
