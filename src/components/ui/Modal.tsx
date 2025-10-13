'use client';

import { ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './Modal.module.css';

interface ModalProps {
    isOpen: boolean;
    children: ReactNode;
}

export const Modal = ({ isOpen, children }: ModalProps) => {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient || !isOpen) {
        return null;
    }

    return createPortal(
        <div className={styles.overlay}>
            <div className={styles.modalContent}>
                {children}
            </div>
        </div>,
        document.body
    );
};
