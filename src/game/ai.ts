import { applyMove, checkWinner, getValidMoves, hasAvailableJumps } from './logic';
import { BoardState, Move, Player } from './types';

function evaluateBoard(board: BoardState): number {
  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (piece) {
        let value = piece.isKing ? 5 : 1; // Kings are very valuable in Russian Checkers
        // Add slight positional advantage for center control
        if (r >= 3 && r <= 4 && c >= 3 && c <= 4) value += 0.2;
        // Add slight advantage for back row (harder to king)
        if (!piece.isKing) {
           if (piece.player === 'red' && r === 7) value += 0.1;
           if (piece.player === 'black' && r === 0) value += 0.1;
        }
        
        if (piece.player === 'black') {
          score += value;
        } else {
          score -= value;
        }
      }
    }
  }
  return score;
}

function minimax(
  board: BoardState,
  depth: number,
  alpha: number,
  beta: number,
  isMaximizing: boolean,
  currentPlayer: Player,
  mustJumpFrom?: {row: number, col: number}
): { score: number; move?: Move } {
  const winner = checkWinner(board, currentPlayer);
  if (winner === 'black') return { score: 1000 + depth };
  if (winner === 'red') return { score: -1000 - depth };
  if (depth === 0) return { score: evaluateBoard(board) };

  const moves = getValidMoves(board, currentPlayer, mustJumpFrom);
  if (moves.length === 0) {
    return { score: isMaximizing ? -1000 : 1000 };
  }

  let bestMove: Move | undefined = moves[0];

  if (isMaximizing) {
    let maxEval = -Infinity;
    for (const move of moves) {
      const { newBoard, becameKing } = applyMove(board, move);
      
      let evalScore;
      if (move.isJump && hasAvailableJumps(newBoard, move.to)) {
        // Multi-jump: same player's turn
        evalScore = minimax(newBoard, depth - 1, alpha, beta, true, 'black', move.to).score;
      } else {
        evalScore = minimax(newBoard, depth - 1, alpha, beta, false, 'red').score;
      }

      if (evalScore > maxEval) {
        maxEval = evalScore;
        bestMove = move;
      }
      alpha = Math.max(alpha, evalScore);
      if (beta <= alpha) break;
    }
    return { score: maxEval, move: bestMove };
  } else {
    let minEval = Infinity;
    for (const move of moves) {
      const { newBoard, becameKing } = applyMove(board, move);
      
      let evalScore;
      if (move.isJump && hasAvailableJumps(newBoard, move.to)) {
         // Multi-jump: same player's turn
         evalScore = minimax(newBoard, depth - 1, alpha, beta, false, 'red', move.to).score;
      } else {
         evalScore = minimax(newBoard, depth - 1, alpha, beta, true, 'black').score;
      }

      if (evalScore < minEval) {
        minEval = evalScore;
        bestMove = move;
      }
      beta = Math.min(beta, evalScore);
      if (beta <= alpha) break;
    }
    return { score: minEval, move: bestMove };
  }
}

export function getBestMove(board: BoardState, difficulty: 'easy' | 'medium' | 'hard', mustJumpFrom?: {row: number, col: number}): Move | undefined {
  let depth = 1;
  if (difficulty === 'medium') depth = 3;
  if (difficulty === 'hard') depth = 4; // Reduced from 5 due to flying kings branching factor

  if (difficulty === 'easy') {
    const moves = getValidMoves(board, 'black', mustJumpFrom);
    if (moves.length > 0) {
       return moves[Math.floor(Math.random() * moves.length)];
    }
    return undefined;
  }

  const result = minimax(board, depth, -Infinity, Infinity, true, 'black', mustJumpFrom);
  return result.move;
}
