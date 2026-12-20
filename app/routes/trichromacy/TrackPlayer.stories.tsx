import type { Meta, StoryObj } from "@storybook/react-vite";

import { syngularity } from "../../contents/works/albums/syngularity";
import { trichromacy } from "../../contents/works/albums/trichromacy";
import { TrackPlayer } from "./TrackPlayer";

const meta: Meta<typeof TrackPlayer> = {
  title: "Routes/Trichromacy/TrackPlayer",
  component: TrackPlayer,
};

export default meta;
type Story = StoryObj<typeof TrackPlayer>;

export const Default: Story = {
  args: {
    album: trichromacy,
    originalAlbums: [syngularity],
  },
};
