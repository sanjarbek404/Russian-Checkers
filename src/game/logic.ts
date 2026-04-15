import { BoardState, Move, Piece, Player, Position } from './types';

export const BOARD_SIZE = 8;

export function createInitialBoard(): BoardState {
  const board: BoardState = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null));
  
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if ((row + col) % 2 === 1) {
        if (row < 3) {
          board[row][col] = { id: `black-${row}-${col}`, player: 'black', isKing: false };
        } else if (row > 4) {
          board[row][col] = { id: `red-${row}-${col}`, player: 'red', isKing: false };
        }
      }
    }
  }
  
  return board;
}

export function isValidPosition(row: number, col: number): boolean {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

export function getValidMoves(board: BoardState, player: Player, mustJumpFrom?: Position): Move[] {
  let moves: Move[] = [];
  let hasJumps = false;

  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      const piece = board[row][col];
      if (!piece || piece.player !== player) continue;
      if (mustJumpFrom && (mustJumpFrom.row !== row || mustJumpFrom.col !== col)) continue;

      const pieceMoves = getPieceMoves(board, { row, col });
      for (const move of pieceMoves) {
        if (move.isJump) {
          if (!hasJumps) {
            moves = []; // Clear non-jumps
            hasJumps = true;
          }
          moves.push(move);
        } else if (!hasJumps) {
          moves.push(move);
        }
      }
    }
  }

  return moves;
}

export function getPieceMoves(board: BoardState, pos: Position): Move[] {
  const piece = board[pos.row][pos.col];
  if (!piece) return [];

  const moves: Move[] = [];
  const directions = [];

  if (piece.player === 'red' || piece.isKing) {
    directions.push({ dr: -1, dc: -1 }, { dr: -1, dc: 1 });
  }
  if (piece.player === 'black' || piece.isKing) {
    directions.push({ dr: 1, dc: -1 }, { dr: 1, dc: 1 });
  }

  let hasJumps = false;

  for (const { dr, dc } of directions) {
    // Check normal move
    const r1 = pos.row + dr;
    const c1 = pos.col + dc;
    
    if (isValidPosition(r1, c1)) {
      if (board[r1][c1] === null && !hasJumps) {
        moves.push({ from: pos, to: { row: r1, col: c1 }, isJump: false });
      } else if (board[r1][c1]?.player !== piece.player) {
        // Check jump
        const r2 = r1 + dr;
        const c2 = c1 + dc;
        if (isValidPosition(r2, c2) && board[r2][c2] === null) {
          if (!hasJumps) {
            moves.length = 0; // Clear non-jumps
            hasJumps = true;
          }
          moves.push({
            from: pos,
            to: { row: r2, col: c2 },
            isJump: true,
            capturedPiece: { row: r1, col: c1 }
          });
        }
      }
    }
  }

  return moves;
}

export function applyMove(board: BoardState, move: Move): { newBoard: BoardState, becameKing: boolean } {
  const newBoard = board.map(row => [...row]);
  const piece = newBoard[move.from.row][move.from.col]!;
  
  newBoard[move.from.row][move.from.col] = null;
  newBoard[move.to.row][move.to.col] = piece;

  if (move.isJump && move.capturedPiece) {
    newBoard[move.capturedPiece.row][move.capturedPiece.col] = null;
  }

  let becameKing = false;
  if (!piece.isKing) {
    if ((piece.player === 'red' && move.to.row === 0) || 
        (piece.player === 'black' && move.to.row === BOARD_SIZE - 1)) {
      piece.isKing = true;
      becameKing = true;
    }
  }

  return { newBoard, becameKing };
}

export function hasAvailableJumps(board: BoardState, pos: Position): boolean {
  const moves = getPieceMoves(board, pos);
  return moves.some(m => m.isJump);
}

export function checkWinner(board: BoardState, currentPlayer: Player): Player | 'draw' | null {
  const moves = getValidMoves(board, currentPlayer);
  if (moves.length === 0) {
    return currentPlayer === 'red' ? 'black' : 'red';
  }
  
  let redCount = 0;
  let blackCount = 0;
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (board[r][c]?.player === 'red') redCount++;
      if (board[r][c]?.player === 'black') blackCount++;
    }
  }
  
  if (redCount === 0) return 'black';
  if (blackCount === 0) return 'red';
  
  return null;
}
