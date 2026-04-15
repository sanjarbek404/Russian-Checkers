import React from 'react';
import { useGameStore } from '../store/useGameStore';
import PieceComponent from './Piece';
import { Piece as PieceType } from '../game/types';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface SquareProps {
  key?: React.Key;
  row: number;
  col: number;
  piece: PieceType | null;
}

export default function Square({ row, col, piece }: SquareProps) {
  const { selectSquare, selectedPos, validMoves, mustJumpFrom } = useGameStore();

  const isDark = (row + col) % 2 === 1;
  const isSelected = selectedPos?.row === row && selectedPos?.col === col;
  const isValidMove = validMoves.some(m => m.to.row === row && m.to.col === col);
  const isMustJump = mustJumpFrom?.row === row && mustJumpFrom?.col === col;

  return (
    <div 
      onClick={() => selectSquare(row, col)}
      className={twMerge(
        clsx(
          "flex-1 relative flex items-center justify-center transition-colors duration-200",
          isDark ? "bg-[#1e293b]" : "bg-[#cbd5e1]",
          isSelected && "bg-blue-900/50 shadow-[inset_0_0_0_2px_rgba(59,130,246,0.8)]",
          isMustJump && !isSelected && "shadow-[inset_0_0_0_2px_rgba(239,68,68,0.8)]",
          isValidMove && "cursor-pointer hover:bg-emerald-900/30"
        )
      )}
    >
      {isValidMove && (
        <div className="absolute w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)] z-10" />
      )}
      {piece && <PieceComponent piece={piece} />}
    </div>
  );
}
