'use client';

import { use } from 'react';
import { useLightsOutGame } from '@/hooks/useLightsOutGame';
import styles from './GamePage.module.css';
import { Modal } from '@/components/ui/Modal';
import Link from 'next/link';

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
                <p>You completed the puzzle in {moves} moves.</p>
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
