'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useGameStore } from '@/store/useGameStore';
import { getUserId } from '@/utils/userId';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

type FormInputs = { boardSize: number; };

export default function HomePage() {
    const { boardSize, setBoardSize } = useGameStore();

    const [userId, setUserId] = useState<string>('');
    const router = useRouter();

    useEffect(() => { setUserId(getUserId()); }, []);

    const { register, handleSubmit } = useForm<FormInputs>({
        values: { boardSize },
    });

    const onSubmit: SubmitHandler<FormInputs> = (data) => {
        setBoardSize(Number(data.boardSize));
        if (userId) {
            router.push(`/play/${userId}`);
        }
    };

    if (!userId) {
        return (
            <main className={styles.main}>
                <div className={styles.container}><h1>Loading User Session...</h1></div>
            </main>
        );
    }

    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <h1>Game Settings</h1>
                <form onSubmit={handleSubmit(onSubmit)} className={styles.settingsForm}>
                    <label htmlFor="boardSize">Difficulty (Board Size):</label>
                    <select id="boardSize" {...register('boardSize')} className={styles.select}>
                        <option value="3">Easy (3x3)</option>
                        <option value="5">Medium (5x5)</option>
                        <option value="7">Hard (7x7)</option>
                    </select>
                    <button type="submit" className="button-global">Play</button>
                </form>
                <p style={{ marginTop: '20px' }}>
                    or <Link href={`/play/${userId}`} className={styles.continueLink}>Continue with current settings ({boardSize}x{boardSize})</Link>
                </p>
            </div>
        </main>
    );
}
