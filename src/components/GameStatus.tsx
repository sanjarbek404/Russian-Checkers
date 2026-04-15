import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { Trophy } from 'lucide-react';

export default function GameStatus() {
  const { turn, winner, gameMode, isAITurn } = useGameStore();

  if (winner) {
    return (
      <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl font-bold text-lg shadow-lg w-full max-w-md justify-center backdrop-blur-sm">
        <Trophy className="text-yellow-400" />
        {winner === 'draw' ? "It's a Draw!" : `${winner === 'red' ? 'Red' : 'Black'} Wins!`}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between w-full max-w-md p-4 bg-slate-800/50 border border-slate-700/50 rounded-2xl shadow-lg backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className={`w-4 h-4 rounded-full shadow-inner ${turn === 'red' ? 'bg-gradient-to-br from-rose-400 to-rose-600' : 'bg-gradient-to-br from-slate-500 to-slate-800'}`} />
        <span className="font-semibold text-slate-200 capitalize tracking-wide">
          {turn}'s Turn
        </span>
      </div>
      
      {gameMode === 'pve' && (
        <div className="text-sm font-medium text-slate-400 bg-slate-900/50 px-3 py-1 rounded-full">
          {isAITurn ? 'AI is thinking...' : 'Your move'}
        </div>
      )}
    </div>
  );
}
