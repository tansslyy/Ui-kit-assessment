import { useArgs } from "storybook/internal/preview-api";
import { Input } from "./Input";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Components/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["text", "password", "number", "email"],
    },
    clearable: { control: "boolean" },
    disabled: { control: "boolean" },
    label: { control: "text" },
    error: { control: "text" },
  },
  decorators: [
    (Story, context) => {
      const [{ value }, updateArgs] = useArgs();
      return (
        <Story
          args={{
            ...context.args,
            value: value,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
              updateArgs({ value: e.target.value }),
          }}
        />
      );
    },
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
    value: "",
    type: "text",
  },
};

export const Password: Story = {
  args: {
    label: "Password",
    placeholder: "Enter secure password",
    value: "",
    type: "password",
  },
};

export const Clearable: Story = {
  args: {
    label: "Search",
    placeholder: "Type something to clear...",
    value: "Click x to clear me",
    clearable: true,
  },
};

export const WithError: Story = {
  args: {
    label: "Email",
    value: "invalid-email",
    error: "Please enter a valid email address",
    type: "email",
  },
};
