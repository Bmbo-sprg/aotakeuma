import { trichromacy } from "../../works/albums/trichromacy";
import { binarography } from "../../works/albums/binarography";
import type { Exhibition } from "~/types";

export const c109: Exhibition = {
  type: "exhibition",
  id: "c109",
  title: "コミックマーケット109",
  description: `
サークル「スタジオ加速」として出展します。
新譜として、SyngUp! ファンメイドアルバム『Trichromacy』を頒布します。
旧譜『Binarography.』もあります
`,
  tags: ["アイドル"],
  date: new Date("2026-12-29"),
  location: "東京ビッグサイト 西2ホール く-28a",
  links: [], // TODO
  catalog: [binarography, trichromacy],
};
