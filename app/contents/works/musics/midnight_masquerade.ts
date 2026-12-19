import type { Music } from "~/types";
import { getPerson } from "../../persons";

export const midnight_masquerade: Music = {
  type: "music",
  id: "midnight_masquerade",
  title: "Midnight Masquerade",
  description: `
学園アイドルマスター「SyngUp!」賀陽燐羽へのファンメイドソングです。
変拍子マスロック
`,
  tags: ["アイドル", "バンドサウンド"],
  team: "スタジオ加速",
  credits: [
    {
      ...getPerson("竹馬あお"),
      role: "作詞、作曲、編曲",
    },
    {
      name: "とだな",
      role: "作詞",
    },
    {
      name: "Okgw",
      role: "作詞",
    },
    {
      name: "kiki",
      role: "作詞",
    },
    {
      name: "夢ノ結唱 ROSE",
      role: "ボーカル",
    },
  ],
  releaseDate: new Date("2026-12-21"),
  jacketImageUrl: "/images/jackets/midnight_masquerade.png",
  // video: TODO
  lyrics: `
ベッドに臥して真夜中0時
椅子にかけたままのスカート
締めきらないカーテンの隙間
月の光が眩しくって嫌になっちゃう

画面の中の私
お上手で面白いくらい
でも、でも
こんなにも満たされないままだ

Midnight Masquerade お好みの仮面で
ただ無重力な世界の中踊る
Under the Spotlight 誰にでもなれるから
ねえ 浮かされた熱 消えない残影を
もう一度教えてよ

音量を絞ったスピーカー
引き出しから出したあのCD
レースのカーテンで纏ったドレス
私だけを照らすためのスポットライト

どんな姿にだってなれるから
本音も嘘も私でしょう？
まだ掴めない夢の形も
きっと演じてみせるから

Midnight Serenade 自由な素顔で

止めないで 熱、揺らぎ 忘れないように
もっと無重力な世界の中踊る
Everything's Gonna Be Alright 忘れられないの
ねえ 反射した窓のなかの私に
もう一度アンコールを

夜が明ける
`,
};
