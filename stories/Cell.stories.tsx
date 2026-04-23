import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import styles from "../src/app/play/[userId]/GamePage.module.css";

/**
 * Cell — базова клітинка ігрового поля Lights Out.
 *
 * Клітинка може бути у двох станах:
 * - **Увімкнена (on)** — світла, яскрава
 * - **Вимкнена (off)** — темна
 *
 * При кліку викликає `onClick`, передаючи координати назовні.
 */
interface CellProps {
  /** Чи ввімкнена лампочка */
  isOn: boolean;
  /** Розмір клітинки в пікселях */
  size?: number;
  /** Колір увімкненого стану */
  onColor?: string;
  /** Колір вимкненого стану */
  offColor?: string;
  /** Чи заблокована (не реагує на кліки) */
  disabled?: boolean;
  /** Обробник кліку */
  onClick?: () => void;
}

const Cell = ({ isOn, size = 64, onColor = "#fdd835", offColor = "#2a2a42", disabled = false, onClick }: CellProps) => {
  return (
    <div
      onClick={disabled ? undefined : onClick}
      style={{
        width: size,
        height: size,
        borderRadius: 8,
        background: isOn ? onColor : offColor,
        border: `2px solid ${isOn ? onColor : "#3a3a5c"}`,
        boxShadow: isOn ? `0 0 18px ${onColor}88` : "none",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.2s ease",
        opacity: disabled ? 0.5 : 1,
      }}
      role="button"
      aria-pressed={isOn}
      aria-label={isOn ? "Light on" : "Light off"}
    />
  );
};

const meta: Meta<typeof Cell> = {
  title: "Game/Cell",
  component: Cell,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Базова клітинка ігрового поля. Підтримує два стани — увімкнена/вимкнена — та конфігурацію кольорів і розміру.",
      },
    },
  },
  argTypes: {
    isOn: {
      control: "boolean",
      description: "Стан лампочки",
      table: { defaultValue: { summary: "false" } },
    },
    size: {
      control: { type: "range", min: 32, max: 120, step: 8 },
      description: "Розмір клітинки (px)",
      table: { defaultValue: { summary: "64" } },
    },
    onColor: {
      control: "color",
      description: "Колір увімкненого стану",
      table: { defaultValue: { summary: "#fdd835" } },
    },
    offColor: {
      control: "color",
      description: "Колір вимкненого стану",
      table: { defaultValue: { summary: "#2a2a42" } },
    },
    disabled: {
      control: "boolean",
      description: "Блокує взаємодію",
      table: { defaultValue: { summary: "false" } },
    },
    onClick: { action: "clicked" },
  },
  args: { onClick: fn() },
};

export default meta;
type Story = StoryObj<typeof Cell>;

/** Вимкнена клітинка — стан за замовчуванням */
export const Off: Story = {
  args: {
    isOn: false,
    size: 64,
  },
};

/** Увімкнена клітинка із жовтим свіченням */
export const On: Story = {
  args: {
    isOn: true,
    size: 64,
  },
};

/** Велика клітинка увімкненого стану */
export const Large: Story = {
  args: {
    isOn: true,
    size: 100,
  },
};

/** Заблокована клітинка — не реагує на кліки (стан перемоги) */
export const Disabled: Story = {
  args: {
    isOn: false,
    disabled: true,
    size: 64,
  },
};

/** Кастомний колір — синя лампочка */
export const CustomColor: Story = {
  args: {
    isOn: true,
    size: 64,
    onColor: "#42a5f5",
    offColor: "#0d2137",
  },
};
