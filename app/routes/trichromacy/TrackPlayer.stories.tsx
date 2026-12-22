import type { Meta, StoryObj } from "@storybook/react-vite";

import { syngularity } from "../../contents/works/albums/syngularity";
import { trichromacy } from "../../contents/works/albums/trichromacy";
import { TrackPlayer } from "./TrackPlayer";

const meta: Meta<typeof TrackPlayer> = {
  title: "Routes/Trichromacy/TrackPlayer",
  component: TrackPlayer,
  decorators: [
    (Story) => (
      <div className="bg-[#241312] p-6 text-orange-50">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TrackPlayer>;

export const Default: Story = {
  args: {
    album: trichromacy,
    originalAlbums: [syngularity],
  },
};
