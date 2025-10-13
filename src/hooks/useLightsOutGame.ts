import { useState, useEffect } from 'react';

const BOARD_SIZE = 5;

export const useLightsOutGame = () => {
    const [board, setBoard] = useState<boolean[][]>([]);
    const [moves, setMoves] = useState(0);
    const [isWon, setIsWon] = useState(false);

    const createBoard = () => {
        let newBoard = Array.from({ length: BOARD_SIZE }, () =>
            Array(BOARD_SIZE).fill(false)
        );

        for (let i = 0; i < Math.floor(BOARD_SIZE * BOARD_SIZE / 3); i++) {
            const randomRow = Math.floor(Math.random() * BOARD_SIZE);
            const randomCol = Math.floor(Math.random() * BOARD_SIZE);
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
            if (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE) {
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
    }, []);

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
