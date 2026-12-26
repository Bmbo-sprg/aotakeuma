import type { Meta, StoryObj } from "@storybook/react-vite";

import { NiconicoPlayer } from "./NiconicoPlayer";

const meta: Meta<typeof NiconicoPlayer> = {
  title: "Routes/Trichromacy/NiconicoPlayer",
  component: NiconicoPlayer,
};

export default meta;
type Story = StoryObj<typeof NiconicoPlayer>;

export const Default: Story = {
  args: {
    url: "https://www.nicovideo.jp/watch/sm47179904",
    onTimeChange: () => {},
  },
};
