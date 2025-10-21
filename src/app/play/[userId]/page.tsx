'use client';

import { use, useEffect } from 'react';
import Link from 'next/link';

import { useLightsOutGame } from '@/hooks/useLightsOutGame';
import { useGameStore } from '@/store/useGameStore';
import { Modal } from '@/components/ui/Modal';
import styles from './GamePage.module.css';

const Cell = ({ isOn, onClick }: { isOn: boolean; onClick: () => void }) => {
    return (
        <div
            onClick={onClick}
            className={`${styles.cell} ${isOn ? styles.cellOn : ''}`}
        />
    );
};

export default function GamePage({ params }: { params: Promise<{ userId: string }> }) {
    const { userId } = use(params);

    const { board, moves, isWon, handleCellClick, restartGame } = useLightsOutGame();

    const { boardSize, addResult } = useGameStore();

    useEffect(() => {
        if (isWon) {
            addResult({ boardSize, moves });
        }
    }, [isWon, addResult, boardSize, moves]);

    return (
        <main className={styles.main}>
            <h1>Lights Out</h1>
            <div className={styles.gameInfo}>
                <span>Moves: {moves}</span>
            </div>

            <div className={styles.board}>
                {board.map((row, rowIndex) => (
                    <div key={rowIndex} className={styles.boardRow}>
                        {row.map((cellIsOn, colIndex) => (
                            <Cell
                                key={`${rowIndex}-${colIndex}`}
                                isOn={cellIsOn}
                                onClick={() => handleCellClick(rowIndex, colIndex)}
                            />
                        ))}
                    </div>
                ))}
            </div>

            <Modal isOpen={isWon}>
                <h2>You Won!</h2>
                <p>You completed the {boardSize}x{boardSize} puzzle in {moves} moves.</p>
                <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                    <button onClick={restartGame} className="button-global">
                        Restart Level
                    </button>
                    <Link href="/">
                        <button className="button-global">Change Settings</button>
                    </Link>
                </div>
            </Modal>

        </main>
    );
}

