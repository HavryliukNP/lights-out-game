import Link from 'next/link';
import styles from './Header.module.css';
import { Lightbulb } from 'lucide-react';

const Header = () => {
    return (
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>
                <Lightbulb size={28} color="#fdd835" />
                <h1>Lights Out</h1>
            </Link>
            <nav className={styles.nav}>
                <Link href="/">Settings</Link>
                <Link href="/results">Results</Link>
            </nav>
        </header>
    );
};

export default Header;
