export type Player = 'red' | 'black';

export interface Piece {
  id: string;
  player: Player;
  isKing: boolean;
}

export type BoardState = (Piece | null)[][];

export interface Position {
  row: number;
  col: number;
}

export interface Move {
  from: Position;
  to: Position;
  isJump: boolean;
  capturedPiece?: Position;
  // If a jump leads to another jump, we might need to represent a sequence,
  // but for simplicity, we can process one jump at a time and force the player to continue jumping.
}

export type GameMode = 'pvp' | 'pve';
export type Difficulty = 'easy' | 'medium' | 'hard';
