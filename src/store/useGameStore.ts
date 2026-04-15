import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BoardState, Difficulty, GameMode, Move, Player, Position } from '../game/types';
import { applyMove, checkWinner, createInitialBoard, getValidMoves, hasAvailableJumps } from '../game/logic';
import { getBestMove } from '../game/ai';
import { audio } from '../utils/audio';

interface GameState {
  board: BoardState;
  turn: Player;
  selectedPos: Position | null;
  validMoves: Move[];
  mustJumpFrom: Position | null;
  gameMode: GameMode;
  difficulty: Difficulty;
  winner: Player | 'draw' | null;
  history: { board: BoardState; turn: Player; mustJumpFrom: Position | null }[];
  isAITurn: boolean;
  
  selectSquare: (row: number, col: number) => void;
  makeMove: (move: Move) => void;
  undo: () => void;
  restart: () => void;
  setGameMode: (mode: GameMode) => void;
  setDifficulty: (diff: Difficulty) => void;
  playAITurn: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      board: createInitialBoard(),
      turn: 'red',
      selectedPos: null,
      validMoves: [],
      mustJumpFrom: null,
      gameMode: 'pve',
      difficulty: 'medium',
      winner: null,
      history: [],
      isAITurn: false,

      selectSquare: (row, col) => {
        const { board, turn, selectedPos, validMoves, winner, isAITurn, gameMode } = get();
        if (winner || (isAITurn && gameMode === 'pve')) return;

        const piece = board[row][col];
        
        // If clicking on a valid move destination
        const move = validMoves.find(m => m.to.row === row && m.to.col === col);
        if (move) {
          get().makeMove(move);
          return;
        }

        // If clicking on own piece
        if (piece && piece.player === turn) {
          const mustJumpFrom = get().mustJumpFrom;
          if (mustJumpFrom && (mustJumpFrom.row !== row || mustJumpFrom.col !== col)) {
            // Must continue jumping with the specific piece
            return;
          }
          
          const allValidMoves = getValidMoves(board, turn, mustJumpFrom || undefined);
          const pieceMoves = allValidMoves.filter(m => m.from.row === row && m.from.col === col);
          
          set({ selectedPos: { row, col }, validMoves: pieceMoves });
        } else {
          set({ selectedPos: null, validMoves: [] });
        }
      },

      makeMove: (move) => {
        const { board, turn, history, mustJumpFrom } = get();
        
        const { newBoard, becameKing } = applyMove(board, move);
        
        if (becameKing) {
          audio.playKingSound();
        } else if (move.isJump) {
          audio.playCaptureSound();
        } else {
          audio.playMoveSound();
        }
        
        const newHistory = [...history, { board, turn, mustJumpFrom }];
        
        let nextTurn = turn;
        let nextMustJumpFrom = null;

        // Russian Checkers: Even if becameKing is true, it CAN continue jumping!
        if (move.isJump && hasAvailableJumps(newBoard, move.to)) {
          // Same player continues jumping
          nextMustJumpFrom = move.to;
        } else {
          nextTurn = turn === 'red' ? 'black' : 'red';
        }

        const winner = checkWinner(newBoard, nextTurn);

        set({
          board: newBoard,
          turn: nextTurn,
          selectedPos: null,
          validMoves: [],
          mustJumpFrom: nextMustJumpFrom,
          history: newHistory,
          winner,
          isAITurn: get().gameMode === 'pve' && nextTurn === 'black' && !winner
        });
      },

      undo: () => {
        const { history, gameMode } = get();
        if (history.length === 0) return;
        
        let stepsToUndo = 1;
        if (gameMode === 'pve') {
           // Undo both AI and player turn, or just AI if it's currently AI's turn
           if (history.length >= 2) stepsToUndo = 2;
        }

        const newHistory = history.slice(0, history.length - stepsToUndo);
        const prevState = history[history.length - stepsToUndo];

        if (prevState) {
          set({
            board: prevState.board,
            turn: prevState.turn,
            mustJumpFrom: prevState.mustJumpFrom,
            history: newHistory,
            selectedPos: null,
            validMoves: [],
            winner: null,
            isAITurn: false
          });
        }
      },

      restart: () => {
        set({
          board: createInitialBoard(),
          turn: 'red',
          selectedPos: null,
          validMoves: [],
          mustJumpFrom: null,
          winner: null,
          history: [],
          isAITurn: false
        });
      },

      setGameMode: (mode) => {
        set({ gameMode: mode });
        get().restart();
      },

      setDifficulty: (diff) => {
        set({ difficulty: diff });
      },

      playAITurn: () => {
        const { board, difficulty, mustJumpFrom, winner } = get();
        if (winner) return;

        // Use setTimeout to allow UI to render before heavy computation
        setTimeout(() => {
          const move = getBestMove(board, difficulty, mustJumpFrom || undefined);
          if (move) {
            get().makeMove(move);
          }
        }, 100);
      }
    }),
    {
      name: 'checkers-storage',
    }
  )
);
