'use client';

import { useState, useEffect } from 'react';
import styles from './CookieBanner.module.css';

const CONSENT_KEY = 'lights_out_cookie_consent';

type ConsentState = {
  necessary: true;       // always true, cannot be disabled
  functional: boolean;   // game results, settings
};

type BannerView = 'banner' | 'settings' | 'hidden';

export const CookieBanner = () => {
  const [view, setView] = useState<BannerView>('hidden');
  const [functional, setFunctional] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) {
      setView('banner');
    }
  }, []);

  const saveConsent = (consent: ConsentState) => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
    setView('hidden');
  };

  const acceptAll = () => {
    saveConsent({ necessary: true, functional: true });
  };

  const acceptNecessary = () => {
    saveConsent({ necessary: true, functional: false });
  };

  const saveCustom = () => {
    saveConsent({ necessary: true, functional });
  };

  if (view === 'hidden') return null;

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Cookie consent">
      <div className={styles.banner}>
        {view === 'banner' && (
          <>
            <div className={styles.content}>
              <h2 className={styles.title}>🍪 Ми використовуємо cookie</h2>
              <p className={styles.description}>
                Цей сайт використовує localStorage для зберігання ваших налаштувань гри
                та анонімного ID гравця. Ми не збираємо персональні дані та не передаємо
                інформацію третім особам. Деталі —{' '}
                <a href="/privacy-policy" className={styles.link}>Політика конфіденційності</a>.
              </p>
              <p className={styles.gdprNote}>
                Відповідно до GDPR (EU 2016/679) ви маєте право обрати, які дані зберігати.
              </p>
            </div>

            <div className={styles.actions}>
              <button
                className={`${styles.btn} ${styles.btnSecondary}`}
                onClick={acceptNecessary}
              >
                Лише необхідні
              </button>
              <button
                className={`${styles.btn} ${styles.btnOutline}`}
                onClick={() => setView('settings')}
              >
                Налаштувати
              </button>
              <button
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={acceptAll}
              >
                Прийняти всі
              </button>
            </div>
          </>
        )}

        {view === 'settings' && (
          <>
            <div className={styles.content}>
              <h2 className={styles.title}>⚙️ Налаштування cookie</h2>

              <div className={styles.cookieGroup}>
                <div className={styles.cookieRow}>
                  <div className={styles.cookieInfo}>
                    <strong>Необхідні</strong>
                    <span className={styles.cookieDesc}>
                      Анонімний UUID гравця — потрібен для роботи гри
                    </span>
                  </div>
                  <div className={styles.toggleWrapper}>
                    <input
                      type="checkbox"
                      checked={true}
                      disabled
                      className={styles.toggle}
                      id="necessary"
                    />
                    <label htmlFor="necessary" className={styles.toggleLabel}>
                      <span className={styles.toggleSlider} />
                    </label>
                  </div>
                </div>

                <div className={styles.cookieRow}>
                  <div className={styles.cookieInfo}>
                    <strong>Функціональні</strong>
                    <span className={styles.cookieDesc}>
                      Налаштування гри, розмір поля, результати ігор
                    </span>
                  </div>
                  <div className={styles.toggleWrapper}>
                    <input
                      type="checkbox"
                      checked={functional}
                      onChange={(e) => setFunctional(e.target.checked)}
                      className={styles.toggle}
                      id="functional"
                    />
                    <label htmlFor="functional" className={styles.toggleLabel}>
                      <span className={styles.toggleSlider} />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.actions}>
              <button
                className={`${styles.btn} ${styles.btnSecondary}`}
                onClick={() => setView('banner')}
              >
                ← Назад
              </button>
              <button
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={saveCustom}
              >
                Зберегти вибір
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
