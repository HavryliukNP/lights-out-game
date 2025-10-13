import Link from 'next/link';
import styles from './page.module.css';

export default function HomePage() {
    return (
        <main className={styles.main}>
            <div style={{ textAlign: 'center' }}>
                <h1>Welcome to Lights Out!</h1>
                <p>Click the button below to start the game.</p>
                <Link href="/game">
                    <button className={styles.button}>Start Game</button>
                </Link>
            </div>
        </main>
    );
}
