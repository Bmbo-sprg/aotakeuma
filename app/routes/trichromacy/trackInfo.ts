type TrackInfo = {
  startSeconds: number;
  characters: string[];
};

// 曲の id → 試聴動画での開始秒数と、曲を捧げたキャラクター・ユニット
export const trackInfo: Record<string, TrackInfo> = {
  midnight_masquerade: { startSeconds: 9, characters: ["賀陽燐羽"] },
  foreshadowing: { startSeconds: 26, characters: ["賀陽燐羽", "花海咲季"] },
  zanei: { startSeconds: 38, characters: ["賀陽燐羽"] },
  koi_kotoba: { startSeconds: 50, characters: ["秦谷美鈴", "藤田ことね"] },
  polaris_step: { startSeconds: 66, characters: ["秦谷美鈴"] },
  idol_do: { startSeconds: 80, characters: ["月村手毬", "倉本千奈"] },
  sunburned_wing: { startSeconds: 92, characters: ["月村手毬"] },
  syngularity_song: { startSeconds: 109, characters: ["SyngUp!"] },
  suiheisen: { startSeconds: 129, characters: ["SyngUp!"] },
};
