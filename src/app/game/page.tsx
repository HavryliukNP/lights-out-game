'use client';

import { useLightsOutGame } from '@/hooks/useLightsOutGame';
import styles from '../page.module.css';

const Cell = ({ isOn, onClick }: { isOn: boolean; onClick: () => void }) => {
    return (
        <div
            onClick={onClick}
            className={`${styles.cell} ${isOn ? styles.cellOn : ''}`}
        />
    );
};


export default function GamePage() {
    const { board, moves, isWon, handleCellClick, restartGame } = useLightsOutGame();

    return (
        <main className={styles.main}>
            <h1>Lights Out</h1>
            <div className={styles.gameInfo}>
                <span>Moves: {moves}</span>
            </div>

            {isWon ? (
                <div className={styles.winMessage}>
                    <h2>You Won!</h2>
                    <button onClick={restartGame} className={styles.button} style={{marginTop: '20px'}}>Restart</button>
                </div>
            ) : (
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
            )}
            {!isWon && <button onClick={restartGame} style={{marginTop: '20px'}}>Restart</button>}
        </main>
    );
}
