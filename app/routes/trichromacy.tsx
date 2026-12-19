import { Link } from "react-router";
import type { Route } from "./+types/trichromacy";
import { BottomNav } from "../components/BottomNav/BottomNav";
import { DownloadSection } from "../components/DownloadSection/DownloadSection";
import { daysUntil } from "../utils/formats";
import { SITE_URL, buildOGMeta } from "../utils/paths";
import { buildXIntentUrl } from "../utils/shareText";
import { getPerson } from "../contents/persons";
import { midnight_masquerade } from "../contents/works/musics/midnight_masquerade";
import { NiconicoIframe } from "../components/NiconicoIframe/NiconicoIframe";
import { trichromacy } from "../contents/works/albums/trichromacy";
import { YoutubeIframe } from "../components/YoutubeIframe/YoutubeIframe";

// 『Trichromacy』特設ページ
// 現状は /works/albums/trichromacy の描画結果の一部を展開した仮ページですわ
// 特設サイトとして自由に作り替えてくださいませ！

const C109_DATE = new Date("2026-12-29");

const ICONS = {
  niconico:
    "M.4787 7.534v12.1279A2.0213 2.0213 0 0 0 2.5 21.6832h2.3888l1.323 2.0948a.4778.4778 0 0 0 .4043.2205.4778.4778 0 0 0 .441-.2205l1.323-2.0948h6.9828l1.323 2.0948a.4778.4778 0 0 0 .441.2205c.1838 0 .3308-.0735.4043-.2205l1.323-2.0948h2.6462a2.0213 2.0213 0 0 0 2.0213-2.0213V7.5339a2.0213 2.0213 0 0 0-2.0213-1.9845h-7.681l4.4468-4.4469L17.1637 0l-5.1452 5.1452L6.8 0 5.6973 1.1025l4.4102 4.4102H2.5367a2.0213 2.0213 0 0 0-2.058 2.058z",
  youtube:
    "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  bilibili:
    "M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.658.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.395.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.498.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c0-.373.129-.689.386-.947.258-.257.574-.386.947-.386zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373Z",
  pixiv:
    "M4.94 0A4.953 4.953 0 0 0 0 4.94v14.12A4.953 4.953 0 0 0 4.94 24h14.12A4.953 4.953 0 0 0 24 19.06c-.014 1.355 0-14.12 0-14.12A4.953 4.953 0 0 0 19.06 0Zm1.783 5.465h.904a.37.37 0 0 1 .31.17l.752 1.17a6.172 6.172 0 0 1 10.01 4.834 6.172 6.172 0 0 1-9.394 5.265v2.016a.37.37 0 0 1-.37.367H6.724a.37.37 0 0 1-.37-.367V5.834a.37.37 0 0 1 .37-.37m5.804 2.951a3.222 3.222 0 1 0-.002 6.443 3.222 3.222 0 0 0 .002-6.443",
  x: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
};

type IconLinkProps = {
  icon: keyof typeof ICONS;
  label: string;
  href: string;
  size?: "sm" | "md";
};

const IconLink = ({ icon, label, href, size = "sm" }: IconLinkProps) => (
  <a
    className={[
      "animate-subtle-in inline-flex items-center justify-center rounded-full border border-slate-300 bg-slate-100 font-medium text-slate-700 hover:text-slate-900",
      size === "sm" ? "h-6 w-6" : "h-8 w-8",
    ].join(" ")}
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    title={label}
  >
    <svg
      viewBox="0 0 24 24"
      className={size === "sm" ? "h-3 w-3" : "h-4 w-4"}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={ICONS[icon]} />
    </svg>
  </a>
);

// リンク集
// getPerson で情報が取れますわ
console.log(getPerson("竹馬あお")); // { name: "竹馬あお", socialLinks: [{ platform: ..., url: "..." }] }
console.log(getPerson("kiki")); // { name: "kiki", socialLinks: [{ platform: ..., url: "..." }] }

const AotakeumaLinks = () => (
  <div className="flex flex-wrap gap-2">
    <IconLink
      icon="niconico"
      label="ニコニコ"
      href="https://www.nicovideo.jp/user/72888400"
    />
    <IconLink
      icon="youtube"
      label="YouTube"
      href="https://www.youtube.com/@aotakeuma"
    />
    <IconLink
      icon="bilibili"
      label="BiliBili"
      href="https://space.bilibili.com/398057918"
    />
    <IconLink icon="x" label="X" href="https://x.com/aotakeuma" />
  </div>
);

const KikiLinks = () => (
  <div className="flex flex-wrap gap-2">
    <IconLink
      icon="pixiv"
      label="pixiv"
      href="https://www.pixiv.net/users/36148342"
    />
    <IconLink icon="x" label="X" href="https://x.com/kiki_3288" />
  </div>
);

// 楽曲情報
// /works/musics/:id に楽曲単体ページがありますわ
// import すれば楽曲の情報が取れますわ
console.log(midnight_masquerade.lyrics); // "ベッドに臥して真夜中0時..."

const TRACKS = [
  { id: "midnight_masquerade", title: "Midnight Masquerade" },
  { id: "foreshadowing", title: "Foreshadowing" },
  { id: "zanei", title: "残影" },
  { id: "koi_kotoba", title: "恋詞フロート" },
  { id: "polaris_step", title: "Polaris Step" },
  { id: "idol_do", title: "燃えよ！偶像道！" },
  { id: "sunburned_wing", title: "Sunburned Wing" },
  { id: "syngularity_song", title: "SyngUlarity!!!" },
  { id: "suiheisen", title: "わたしたちの水平線" },
];

// シェア用テキスト
// あくまでそのまま移植してきたものですので、使ったり改変したり使わなかったりしてくださいまし
const SHARE_TEXT = `🎈 竹馬あお Website でアルバムを発見した！

🎶 Trichromacy

ニコニコ: https://www.nicovideo.jp/watch/sm47179904
YouTube: https://www.youtube.com/watch?v=JpN0AKHT4ns
bilibili: https://www.bilibili.com/ja/video/BV1yRUezVEx6
Website: ${SITE_URL}/trichromacy`;

// React Router SSR 用のメタ情報
// <meta> や OGP を出すのに使ってますわ
export function meta() {
  return buildOGMeta({
    title: ["Trichromacy", "アルバム"],
    description: `
スタジオ加速と合成音声ボーカルによる
学マス〈SyngUp!〉ファンメイド音楽アルバム決定盤！
`,
    path: "/trichromacy",
    imagePath: "/images/jackets/trichromacy.png",
  });
}

// React Router SSR 用のローダー
// now や乱数 seed など、SSR と Hydration で一致させるためにここに入れますわ
export function loader() {
  return { now: new Date() };
}

// 本体
// Tailwind CSS を使ったページ本体ですわ
export function TrichromacyView({ now }: { now: Date }) {
  // C109 から21日間はダウンロード欄をページ上部に出しますわ
  const daysFromC109 = daysUntil(now, C109_DATE);
  const isC109Recent = 0 <= daysFromC109 && daysFromC109 <= 21;

  return (
    <>
      <main>
        <section className="h-90 w-full drop-shadow-md">
          <div className="relative h-full w-full overflow-hidden">
            <img
              src="/images/jackets/trichromacy.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-105 object-cover blur-sm opacity-80"
            />
            <div className="relative z-10 flex h-full w-full items-center justify-center">
              {/* ジャケット画像が public にありますわ */}
              <img
                src="/images/jackets/trichromacy.png"
                alt="Trichromacyのジャケット"
                className="h-full w-full drop-shadow-2xl object-contain"
              />
            </div>
          </div>
        </section>

        <div className="space-y-8 px-6 py-8 lg:max-w-4xl lg:mx-auto">
          <section>
            <p className="text-sm font-medium text-slate-500 -mb-1">
              SyngUp! ファンメイドアルバム
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold text-slate-900">
                Trichromacy
              </h1>
            </div>
            <p className="flex flex-wrap items-center text-sm font-medium text-slate-500 gap-2">
              <span>2026/12/29</span>
              <span>by スタジオ加速</span>
            </p>
          </section>

          {/* DownloadSection には複雑なロジックがいろいろありますわ
              スタイルが合わないようでしたらメタモルフォーゼしちゃってくださいまし
              動作確認は PR を投げてくださったときに先生が確認してくださいますわ */}
          {isC109Recent ? <DownloadSection productId="trichromacy" /> : null}

          <section>
            <p className="text-slate-700">
              スタジオ加速と合成音声ボーカルによる
              <br />
              学マス〈SyngUp!〉ファンメイド音楽アルバム決定盤！
            </p>
          </section>

          <a
            href={buildXIntentUrl(SHARE_TEXT)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-slate-300 bg-white/80 px-3 py-1 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
          >
            Xに共有
          </a>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-slate-900">クレジット</h2>
            <div className="grid gap-3 lg:grid-cols-2">
              <div className="card">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-md font-semibold text-slate-900">
                    竹馬あお
                  </p>
                  <AotakeumaLinks />
                </div>
                <p className="text-xs text-slate-500">
                  企画、作詞、作曲、編曲、マスタリング
                </p>
              </div>
              <div className="card">
                <p className="text-md font-semibold text-slate-900">Okgw</p>
                <p className="text-xs text-slate-500">企画、作詞</p>
              </div>
              <div className="card">
                <p className="text-md font-semibold text-slate-900">とだな</p>
                <p className="text-xs text-slate-500">企画、作詞</p>
              </div>
              <div className="card">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-md font-semibold text-slate-900">kiki</p>
                  <KikiLinks />
                </div>
                <p className="text-xs text-slate-500">
                  企画、イラスト、デザイン、作詞
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-slate-900">収録楽曲</h2>
            <ul className="grid gap-2">
              {TRACKS.map((track, index) => (
                <li key={track.id}>
                  <Link
                    to={`/works/musics/${track.id}`}
                    className="group rounded-md transition-colors hover:bg-slate-50"
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-6 py-1 text-right text-xs text-slate-400 tabular-nums">
                        {index + 1}.
                      </span>
                      <div>
                        <p className="text-base font-semibold text-slate-900 group-hover:underline">
                          {track.title}
                        </p>
                        <p className="text-xs text-slate-500">スタジオ加速</p>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900">動画</h2>

            {/* NiconicoIframe, YoutubeIframe という便利コンポーネントも使えますわ */}
            {trichromacy.video?.niconicoUrl && (
              <NiconicoIframe url={trichromacy.video.niconicoUrl} />
            )}
            {trichromacy.video?.youtubeUrl && (
              <YoutubeIframe url={trichromacy.video.youtubeUrl} />
            )}
          </section>

          {isC109Recent ? null : <DownloadSection productId="trichromacy" />}
        </div>
      </main>

      {/* 可能ならば先生のサイトナビゲーションだけは残しておいてほしいですわ */}
      <BottomNav />
    </>
  );
}

export default function TrichromacyRoute({ loaderData }: Route.ComponentProps) {
  return <TrichromacyView now={loaderData.now} />;
}
