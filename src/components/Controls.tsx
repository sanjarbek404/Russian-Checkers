import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { RotateCcw, Undo2, User, Bot } from 'lucide-react';

export default function Controls() {
  const { 
    gameMode, setGameMode, 
    difficulty, setDifficulty, 
    undo, restart, 
    history, winner 
  } = useGameStore();

  return (
    <div className="flex flex-col gap-5 w-full max-w-md bg-slate-800/50 border border-slate-700/50 p-5 rounded-2xl shadow-lg backdrop-blur-sm">
      <div className="flex justify-between items-center">
        <div className="flex bg-slate-900/80 rounded-xl p-1 border border-slate-700/50">
          <button
            onClick={() => setGameMode('pve')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              gameMode === 'pve' ? 'bg-blue-500/20 text-blue-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Bot size={18} /> 1P
          </button>
          <button
            onClick={() => setGameMode('pvp')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              gameMode === 'pvp' ? 'bg-blue-500/20 text-blue-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <User size={18} /> 2P
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={undo}
            disabled={history.length === 0 || !!winner}
            className="p-2.5 rounded-xl bg-slate-700/50 text-slate-300 disabled:opacity-30 hover:bg-slate-600 transition-all border border-slate-600/50 hover:border-slate-500"
            title="Undo Move"
          >
            <Undo2 size={20} />
          </button>
          <button
            onClick={restart}
            className="p-2.5 rounded-xl bg-slate-700/50 text-slate-300 hover:bg-slate-600 transition-all border border-slate-600/50 hover:border-slate-500"
            title="Restart Game"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      {gameMode === 'pve' && (
        <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
          <span className="text-sm font-medium text-slate-400">AI Difficulty</span>
          <div className="flex gap-2">
            {(['easy', 'medium', 'hard'] as const).map((diff) => (
              <button
                key={diff}
                onClick={() => setDifficulty(diff)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  difficulty === diff 
                    ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]' 
                    : 'bg-slate-900/80 text-slate-400 hover:bg-slate-700 border border-slate-700/50'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
