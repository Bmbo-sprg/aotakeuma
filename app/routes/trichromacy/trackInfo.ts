type TrackInfo = {
  startSeconds: number;
  characters: string[];
  thumbnail: string;
};

// 曲の id → 試聴動画での開始秒数、曲を捧げたキャラクター・ユニット、
// サムネイル（public/images/trichromacy/thumbnails/ のファイル名）
export const trackInfo: Record<string, TrackInfo> = {
  midnight_masquerade: {
    startSeconds: 9,
    characters: ["賀陽燐羽"],
    thumbnail: "midnight_masquerade",
  },
  foreshadowing: {
    startSeconds: 26,
    characters: ["賀陽燐羽", "花海咲季"],
    thumbnail: "foreshadowing",
  },
  zanei: {
    startSeconds: 38,
    characters: ["賀陽燐羽"],
    thumbnail: "syngularity",
  },
  koi_kotoba: {
    startSeconds: 50,
    characters: ["秦谷美鈴", "藤田ことね"],
    thumbnail: "koi_kotoba",
  },
  polaris_step: {
    startSeconds: 66,
    characters: ["秦谷美鈴"],
    thumbnail: "syngularity",
  },
  idol_do: {
    startSeconds: 80,
    characters: ["月村手毬", "倉本千奈"],
    thumbnail: "idol_do",
  },
  sunburned_wing: {
    startSeconds: 92,
    characters: ["月村手毬"],
    thumbnail: "syngularity",
  },
  syngularity_song: {
    startSeconds: 109,
    characters: ["SyngUp!"],
    thumbnail: "syngularity",
  },
  suiheisen: {
    startSeconds: 129,
    characters: ["SyngUp!"],
    thumbnail: "suiheisen",
  },
};

export const thumbnailUrl = (name: string) =>
  `/images/trichromacy/thumbnails/${name}.webp`;
