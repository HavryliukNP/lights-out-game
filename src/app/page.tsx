'use client';

import Link from 'next/link';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useSettings } from '@/context/SettingsContext';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

type FormInputs = {
    boardSize: number;
};

export default function HomePage() {
    const { settings, saveSettings } = useSettings();
    const router = useRouter();

    const { register, handleSubmit } = useForm<FormInputs>({
        defaultValues: {
            boardSize: settings.boardSize,
        },
    });

    const onSubmit: SubmitHandler<FormInputs> = (data) => {
        saveSettings({ boardSize: Number(data.boardSize) });
        router.push('/game');
    };

    return (
        <main className={styles.main}>
            <div style={{ textAlign: 'center' }}>
                <h1>Game Settings</h1>
                <form onSubmit={handleSubmit(onSubmit)} className={styles.settingsForm}>
                    <label htmlFor="boardSize">Difficulty (Board Size):</label>
                    <select id="boardSize" {...register('boardSize')} className={styles.select}>
                        <option value="3">Easy (3x3)</option>
                        <option value="5">Medium (5x5)</option>
                        <option value="7">Hard (7x7)</option>
                    </select>
                    <button type="submit" className={styles.button}>Play</button>
                </form>

                <p style={{ marginTop: '20px' }}>
                    or <Link href="/game" className={styles.continueLink}>Continue with current settings ({settings.boardSize}x{settings.boardSize})</Link>
                </p>
            </div>
        </main>
    );
}
