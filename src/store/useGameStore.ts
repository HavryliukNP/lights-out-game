import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

export interface GameResult {
    id: string;
    date: string;
    boardSize: number;
    moves: number;
}

interface GameState {
    boardSize: number;
    results: GameResult[];
    setBoardSize: (size: number) => void;
    addResult: (result: Omit<GameResult, 'id' | 'date'>) => void;
}

export const useGameStore = create<GameState>()(
    persist(
        (set) => ({
            boardSize: 5,
            results: [],

            setBoardSize: (size) => set({ boardSize: size }),

            addResult: (newResult) =>
                set((state) => ({
                    results: [
                        ...state.results,
                        {
                            ...newResult,
                            id: uuidv4(),
                            date: new Date().toLocaleString(),
                        },
                    ],
                })),
        }),
        {
            name: 'game-storage',
        }
    )
);
