import React, { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';
import Square from './Square';

export default function Board() {
  const { board, isAITurn, playAITurn, gameMode, turn } = useGameStore();

  useEffect(() => {
    if (isAITurn && gameMode === 'pve' && turn === 'black') {
      playAITurn();
    }
  }, [isAITurn, gameMode, turn, playAITurn]);

  return (
    <div className="relative w-full aspect-square bg-slate-900 rounded-xl overflow-hidden flex flex-col border border-slate-700/50">
      {board.map((row, rowIndex) => (
        <div key={`row-${rowIndex}`} className="flex flex-1">
          {row.map((piece, colIndex) => (
             <Square 
               key={`square-${rowIndex}-${colIndex}`} 
               row={rowIndex} 
               col={colIndex} 
               piece={piece} 
             />
          ))}
        </div>
      ))}
    </div>
  );
}
