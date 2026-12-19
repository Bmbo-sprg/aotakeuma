import { getPerson } from "../../persons";
import type { Album } from "~/types";
import { foreshadowing } from "../musics/foreshadowing";
import { koi_kotoba } from "../musics/koi_kotoba";
import { idol_do } from "../musics/idol_do";
import { midnight_masquerade } from "../musics/midnight_masquerade";
import { zanei } from "../musics/zanei";
import { polaris_step } from "../musics/polaris_step";
import { sunburned_wing } from "../musics/sunburned_wing";
import { syngularity_song } from "../musics/syngularity_song";
import { suiheisen } from "../musics/suiheisen";

export const trichromacy: Album = {
  type: "album",
  id: "trichromacy",
  titlePrefix: "SyngUp! ファンメイドアルバム",
  title: "Trichromacy",
  description: `
スタジオ加速と合成音声ボーカルによる
学マス〈SyngUp!〉ファンメイド音楽アルバム決定盤！
`,
  tags: ["アイドル", "合作参加作品"],
  team: "スタジオ加速",
  credits: [
    {
      ...getPerson("竹馬あお"),
      role: "企画、作詞、作曲、編曲、マスタリング",
    },
    {
      name: "Okgw",
      role: "企画、作詞",
    },
    {
      name: "とだな",
      role: "企画、作詞",
    },
    {
      ...getPerson("kiki"),
      role: "企画、イラスト、デザイン、作詞",
    },
  ],
  releaseDate: new Date("2026-12-29"),
  links: [], // TODO: 通頒を開ける
  jacketImageUrl: "/images/jackets/trichromacy.png",
  tracks: [
    midnight_masquerade,
    foreshadowing,
    zanei,
    koi_kotoba,
    polaris_step,
    idol_do,
    sunburned_wing,
    syngularity_song,
    suiheisen,
  ],
  video: {
    credits: [
      {
        ...getPerson("竹馬あお"),
        role: "映像制作",
      },
      {
        ...getPerson("kiki"),
        role: "イラスト",
      },
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=JpN0AKHT4ns",
    niconicoUrl: "https://www.nicovideo.jp/watch/sm47179904",
    bilibiliUrl: "https://www.bilibili.com/ja/video/BV1yRUezVEx6",
  },
  downloadEnabled: true,
};
