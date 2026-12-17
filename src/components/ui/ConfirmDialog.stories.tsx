import type { Meta, StoryObj } from "@storybook/react";
import { ConfirmDialog } from "./ConfirmDialog";

const meta: Meta<typeof ConfirmDialog> = {
  title: "UI/ConfirmDialog",
  component: ConfirmDialog,
};
export default meta;

export const Open: StoryObj<typeof ConfirmDialog> = {
  args: {
    open: true,
    title: "Удалить элемент?",
    message: "Элемент «Либерти» будет удалён без возможности восстановления.",
    onConfirm: () => {},
    onCancel: () => {},
  },
};

export const Closed: StoryObj<typeof ConfirmDialog> = {
  args: {
    open: false,
    title: "Удалить элемент?",
    message: "Элемент «Либерти» будет удалён без возможности восстановления.",
    onConfirm: () => {},
    onCancel: () => {},
  },
};
