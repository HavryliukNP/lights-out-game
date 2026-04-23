import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";

/**
 * Modal — комплексний компонент модального вікна.
 *
 * Використовується для відображення результату гри після перемоги.
 * Рендериться через `createPortal` у `document.body`.
 *
 * Підтримує:
 * - Відображення статистики (розмір поля, кількість ходів)
 * - Кнопки дій (рестарт, зміна налаштувань)
 * - Оверлей із затемненням фону
 */
interface ModalDemoProps {
  /** Чи відображати модальне вікно */
  isOpen: boolean;
  /** Розмір поля (для відображення в результаті) */
  boardSize?: number;
  /** Кількість ходів */
  moves?: number;
  /** Тип вмісту модального вікна */
  variant?: "win" | "info" | "confirm";
  /** Обробник кнопки "Рестарт" */
  onRestart?: () => void;
  /** Обробник кнопки "Закрити" */
  onClose?: () => void;
}

const modalOverlayStyle: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.75)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalContentStyle: React.CSSProperties = {
  background: "#1e1e2e",
  border: "1px solid #3a3a5c",
  borderRadius: 16,
  padding: "32px 40px",
  maxWidth: 400,
  width: "90%",
  textAlign: "center",
  color: "#e0e0f0",
  boxShadow: "0 8px 48px rgba(0,0,0,0.6)",
};

const btnStyle: React.CSSProperties = {
  padding: "10px 22px",
  borderRadius: 8,
  border: "none",
  fontWeight: 600,
  cursor: "pointer",
  fontSize: "0.9rem",
};

const ModalDemo = ({ isOpen, boardSize = 5, moves = 12, variant = "win", onRestart, onClose }: ModalDemoProps) => {
  if (!isOpen) {
    return (
      <div style={{ color: "#7878a0", fontStyle: "italic", textAlign: "center" }}>
        Модальне вікно приховане. Увімкніть isOpen у Controls.
      </div>
    );
  }

  const renderContent = () => {
    switch (variant) {
      case "win":
        return (
          <>
            <div style={{ fontSize: "3rem", marginBottom: 8 }}>🎉</div>
            <h2 style={{ margin: "0 0 8px", color: "#fdd835" }}>You Won!</h2>
            <p style={{ color: "#b0b0c8", margin: "0 0 20px" }}>
              You completed the <strong>{boardSize}×{boardSize}</strong> puzzle in{" "}
              <strong style={{ color: "#fdd835" }}>{moves}</strong> moves.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button style={{ ...btnStyle, background: "#fdd835", color: "#1a1a2e" }} onClick={onRestart}>
                🔄 Restart
              </button>
              <button style={{ ...btnStyle, background: "#2e2e4e", color: "#b0b0c8", border: "1px solid #3a3a5c" }} onClick={onClose}>
                ⚙️ Settings
              </button>
            </div>
          </>
        );
      case "info":
        return (
          <>
            <div style={{ fontSize: "2.5rem", marginBottom: 8 }}>💡</div>
            <h2 style={{ margin: "0 0 8px", color: "#fdd835" }}>How to Play</h2>
            <p style={{ color: "#b0b0c8", margin: "0 0 20px", lineHeight: 1.6 }}>
              Click any light to toggle it and its 4 adjacent neighbors. Goal: turn all lights off!
            </p>
            <button style={{ ...btnStyle, background: "#fdd835", color: "#1a1a2e" }} onClick={onClose}>
              Got it!
            </button>
          </>
        );
      case "confirm":
        return (
          <>
            <div style={{ fontSize: "2.5rem", marginBottom: 8 }}>⚠️</div>
            <h2 style={{ margin: "0 0 8px", color: "#ff7043" }}>Restart Game?</h2>
            <p style={{ color: "#b0b0c8", margin: "0 0 20px" }}>
              Your current progress ({moves} moves) will be lost.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button style={{ ...btnStyle, background: "#ff7043", color: "white" }} onClick={onRestart}>
                Yes, restart
              </button>
              <button style={{ ...btnStyle, background: "#2e2e4e", color: "#b0b0c8", border: "1px solid #3a3a5c" }} onClick={onClose}>
                Cancel
              </button>
            </div>
          </>
        );
    }
  };

  return (
    <div style={modalOverlayStyle}>
      <div style={modalContentStyle}>
        {renderContent()}
      </div>
    </div>
  );
};

const meta: Meta<typeof ModalDemo> = {
  title: "Game/Modal",
  component: ModalDemo,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Комплексний компонент модального вікна. Підтримує 3 варіанти: перемога (win), інформаційний (info) та підтвердження дії (confirm). У реальному проєкті рендериться через React Portal.",
      },
    },
  },
  argTypes: {
    isOpen: {
      control: "boolean",
      description: "Показати / приховати модальне вікно",
    },
    boardSize: {
      control: { type: "select", options: [3, 5, 7] },
      description: "Розмір ігрового поля",
    },
    moves: {
      control: { type: "number", min: 1, max: 999 },
      description: "Кількість ходів гравця",
    },
    variant: {
      control: { type: "radio", options: ["win", "info", "confirm"] },
      description: "Тип модального вікна",
    },
    onRestart: { action: "restart clicked" },
    onClose: { action: "close clicked" },
  },
  args: {
    onRestart: fn(),
    onClose: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof ModalDemo>;

/** Вікно перемоги — відображається після завершення гри */
export const WinModal: Story = {
  args: {
    isOpen: true,
    boardSize: 5,
    moves: 12,
    variant: "win",
  },
};

/** Вікно перемоги для складного рівня (7×7) */
export const WinModalHard: Story = {
  args: {
    isOpen: true,
    boardSize: 7,
    moves: 34,
    variant: "win",
  },
};

/** Інформаційне вікно — пояснення правил гри */
export const InfoModal: Story = {
  args: {
    isOpen: true,
    variant: "info",
  },
};

/** Вікно підтвердження рестарту */
export const ConfirmModal: Story = {
  args: {
    isOpen: true,
    moves: 8,
    variant: "confirm",
  },
};

/** Прихований стан — модальне вікно не відображається */
export const Hidden: Story = {
  args: {
    isOpen: false,
    variant: "win",
  },
};
