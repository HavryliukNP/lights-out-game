'use client';

import { useGameStore } from '@/store/useGameStore';
import styles from './ResultsPage.module.css';

export default function ResultsPage() {
    const { results } = useGameStore();

    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <h1>Results</h1>
                {results.length === 0 ? (
                    <p>You have no saved results yet. Go play a game!</p>
                ) : (
                    <table className={styles.table}>
                        <thead>
                        <tr>
                            <th>Date</th>
                            <th>Difficulty</th>
                            <th>Moves</th>
                        </tr>
                        </thead>
                        <tbody>
                        {[...results].reverse().map((result) => (
                            <tr key={result.id}>
                                <td>{result.date}</td>
                                <td>{result.boardSize}x{result.boardSize}</td>
                                <td>{result.moves}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>
        </main>
    );
}
