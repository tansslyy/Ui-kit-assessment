import type { Meta, StoryObj } from "@storybook/react";
import { Toast, type ToastProps } from "./Toast";
import { useState } from "react";

const meta = {
  title: "Components/Toast",
  component: Toast,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Toast>;

export default meta;

const ToastDemo = (args: ToastProps) => {
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  const addToast = () => {
    const newToast = {
      ...args,
      id: Date.now().toString(),
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div>
      <button
        onClick={addToast}
        style={{
          padding: "10px 20px",
          background: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Show {args.type} Toast
      </button>

      <div className="toast-container">
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onClose={removeToast} />
        ))}
      </div>
    </div>
  );
};

export const Success: StoryObj<typeof Toast> = {
  render: (args) => <ToastDemo {...args} />,
  args: {
    message: "Operation completed successfully!",
    type: "success",
    duration: 3000,
  },
};

export const Error: StoryObj<typeof Toast> = {
  render: (args) => <ToastDemo {...args} />,
  args: {
    message: "Something went wrong. Please try again.",
    type: "error",
    duration: 5000,
  },
};

export const Warning: StoryObj<typeof Toast> = {
  render: (args) => <ToastDemo {...args} />,
  args: {
    message: "Your account subscription expires soon.",
    type: "warning",
    duration: 4000,
  },
};

export const ManualyCloseOnly: StoryObj<typeof Toast> = {
  render: (args) => <ToastDemo {...args} />,
  args: {
    message: "I will not disappear until you click X.",
    type: "info",
    duration: 0,
  },
};
