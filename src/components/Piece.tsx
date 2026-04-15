import React from 'react';
import { motion } from 'framer-motion';
import { Piece as PieceType } from '../game/types';
import { Crown } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface PieceProps {
  piece: PieceType;
}

export default function Piece({ piece }: PieceProps) {
  return (
    <motion.div
      layoutId={piece.id}
      initial={false}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 35,
        mass: 0.8
      }}
      className={twMerge(
        clsx(
          "w-[75%] h-[75%] rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.5)] flex items-center justify-center z-20 relative",
          piece.player === 'red' 
            ? "bg-gradient-to-br from-rose-400 to-rose-700 border-b-[3px] border-rose-900" 
            : "bg-gradient-to-br from-slate-600 to-slate-900 border-b-[3px] border-black"
        )
      )}
    >
      <div className="absolute inset-1 rounded-full border border-white/20" />
      <div className="w-[60%] h-[60%] rounded-full border border-black/20 flex items-center justify-center bg-black/10 shadow-inner">
        {piece.isKing && (
          <Crown className={piece.player === 'red' ? "text-rose-100 drop-shadow-md" : "text-slate-300 drop-shadow-md"} size={18} strokeWidth={2.5} />
        )}
      </div>
    </motion.div>
  );
}
