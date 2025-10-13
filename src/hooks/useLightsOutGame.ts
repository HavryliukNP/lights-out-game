import { useState, useEffect } from 'react';
import { useSettings } from '@/context/SettingsContext';

export const useLightsOutGame = () => {
    const { settings } = useSettings();
    const { boardSize } = settings;
    const [board, setBoard] = useState<boolean[][]>([]);
    const [moves, setMoves] = useState(0);
    const [isWon, setIsWon] = useState(false);

    const createBoard = () => {
        let newBoard = Array.from({ length: boardSize }, () =>
            Array(boardSize).fill(false)
        );

        for (let i = 0; i < Math.floor(boardSize * boardSize / 3); i++) {
            const randomRow = Math.floor(Math.random() * boardSize);
            const randomCol = Math.floor(Math.random() * boardSize);
            newBoard = toggleLights(newBoard, randomRow, randomCol);
        }

        setBoard(newBoard);
        setMoves(0);
        setIsWon(false);
    };

    const toggleLights = (currentBoard: boolean[][], row: number, col: number): boolean[][] => {
        const boardCopy = currentBoard.map(r => [...r]);

        const positionsToToggle = [
            [row, col],
            [row - 1, col],
            [row + 1, col],
            [row, col - 1],
            [row, col + 1],
        ];

        positionsToToggle.forEach(([r, c]) => {
            if (r >= 0 && r < boardSize && c >= 0 && c < boardSize) {
                boardCopy[r][c] = !boardCopy[r][c];
            }
        });

        return boardCopy;
    };

    const handleCellClick = (row: number, col: number) => {
        if (isWon) return;

        const newBoard = toggleLights(board, row, col);
        setBoard(newBoard);
        setMoves(prevMoves => prevMoves + 1);
    };

    useEffect(() => {
        createBoard();
    }, [boardSize]);

    useEffect(() => {
        const hasLightOn = board.some(row => row.some(cell => cell === true));
        if (board.length > 0 && !hasLightOn) {
            setIsWon(true);
        }
    }, [board]);

    return {
        board,
        moves,
        isWon,
        handleCellClick,
        restartGame: createBoard
    };
};
