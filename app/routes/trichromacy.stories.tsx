import type { Meta, StoryObj } from "@storybook/react-vite";

import { TrichromacyView } from "./trichromacy";

const meta: Meta<typeof TrichromacyView> = {
  title: "Routes/Trichromacy",
  component: TrichromacyView,
};

export default meta;
type Story = StoryObj<typeof TrichromacyView>;

export const Default: Story = {
  args: {
    now: new Date(),
  },
};

export const DownloadTopAfterC109: Story = {
  name: "C109 から21日以内",
  args: {
    now: new Date("2026-12-31"),
  },
};
