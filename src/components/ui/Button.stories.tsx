import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
  argTypes: {
    variant: { control: "select", options: ["primary", "ghost"] },
    size: { control: "select", options: ["sm", "md"] },
  },
};
export default meta;

export const Primary: StoryObj<typeof Button> = {
  args: { children: "Кнопка", variant: "primary" },
};

export const Ghost: StoryObj<typeof Button> = {
  args: { children: "Кнопка", variant: "ghost" },
};

export const Small: StoryObj<typeof Button> = {
  args: { children: "Маленькая", size: "sm" },
};

export const Disabled: StoryObj<typeof Button> = {
  args: { children: "Недоступна", disabled: true },
};
