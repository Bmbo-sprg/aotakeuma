import type { ReactNode } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/trichromacy";
import { BottomNav } from "../components/BottomNav/BottomNav";
import { DownloadSection } from "../components/DownloadSection/DownloadSection";
import { daysUntil } from "../utils/formats";
import { SITE_URL, buildOGMeta } from "../utils/paths";
import { buildXIntentUrl } from "../utils/shareText";
import { aboutItems } from "./trichromacy/aboutItems";
import { TrackPlayer } from "./trichromacy/TrackPlayer";
import { thumbnailUrl } from "./trichromacy/trackInfo";
import { binarography } from "../contents/works/albums/binarography";
import { syngularity } from "../contents/works/albums/syngularity";
import { trichromacy } from "../contents/works/albums/trichromacy";

const C109_DATE = new Date("2026-12-29");

const PAST_ALBUMS = [
  {
    album: binarography,
    description: "〈まだ無い〉ユニットの曲集",
    extras: "小説・表紙を替えられるイラストカード付き",
  },
  {
    album: syngularity,
    description: "〈SyngUp!〉の曲集",
    extras: "小説付き",
  },
];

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
};

const IconLink = ({ icon, label, href }: IconLinkProps) => (
  <a
    className="animate-subtle-in inline-flex h-8 w-8 items-center justify-center rounded-full border border-orange-100/30 font-medium text-orange-100 hover:text-white"
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    title={label}
  >
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={ICONS[icon]} />
    </svg>
  </a>
);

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

type BoothInfoProps = {
  label: string;
  children: ReactNode;
};

const BoothInfo = ({ label, children }: BoothInfoProps) => (
  <div className="flex gap-5 py-3">
    <dt className="shrink-0 text-orange-200/80">{label}</dt>
    <dd className="font-medium">{children}</dd>
  </div>
);

type CreditRowProps = {
  name: string;
  role: string;
  children?: ReactNode;
};

const CreditRow = ({ name, role, children }: CreditRowProps) => (
  <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
    <div>
      <p className="font-medium">{name}</p>
      <p className="text-sm text-orange-200/80">{role}</p>
    </div>
    {children}
  </li>
);

// 共有の DownloadSection は半透明の白なので、下に明るい色を敷く
const Download = () => (
  <div className="rounded-lg bg-orange-50">
    <DownloadSection productId="trichromacy" />
  </div>
);

const SHARE_TEXT = `🎈 竹馬あお Website でアルバムを発見した！

🎶 Trichromacy

ニコニコ: https://www.nicovideo.jp/watch/sm47179904
YouTube: https://www.youtube.com/watch?v=JpN0AKHT4ns
bilibili: https://www.bilibili.com/ja/video/BV1yRUezVEx6
Website: ${SITE_URL}/trichromacy`;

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

// SSR と Hydration で現在時刻を一致させるため、loader で渡す
export function loader() {
  return { now: new Date() };
}

export function TrichromacyView({ now }: { now: Date }) {
  // C109 から21日間はダウンロード欄をページ上部に出す
  const daysFromC109 = daysUntil(now, C109_DATE);
  const isC109Recent = 0 <= daysFromC109 && daysFromC109 <= 21;
  const isC109Over = daysFromC109 > 0;

  return (
    <div className="min-h-svh bg-[#241312] text-orange-50">
      <main>
        <section className="relative h-90 w-full overflow-hidden">
          <img
            src={thumbnailUrl("trichromacy")}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-105 object-cover blur-sm opacity-60"
          />
          <img
            src="/images/trichromacy/jacket.webp"
            alt="Trichromacyのジャケット"
            className="relative h-full w-full object-contain"
          />
          <div className="absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-[#241312] to-transparent" />
        </section>

        <div className="mx-auto max-w-2xl space-y-14 px-6 pt-6 pb-28">
          <section className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold">Trichromacy</h1>
              <p className="mt-2">
                学マス〈SyngUp!〉の
                <span className="inline-block">二次創作アルバム</span>
              </p>
              <p className="text-sm text-orange-200/80">
                スタジオ加速 / 合成音声ボーカル・全{trichromacy.tracks.length}曲
              </p>
            </div>

            {isC109Over ? null : (
              <dl className="divide-y divide-orange-100/15 border-y border-orange-100/15">
                <BoothInfo label="日時">C109　12月29日（火）</BoothInfo>
                <BoothInfo label="場所">
                  東京ビッグサイト{" "}
                  <span className="inline-block">西2ホール く-28a</span>
                </BoothInfo>
                <BoothInfo label="価格">1,000円</BoothInfo>
                <BoothInfo label="内容">CD・歌詞カード・データ</BoothInfo>
              </dl>
            )}
          </section>

          <TrackPlayer album={trichromacy} />

          <section className="space-y-3">
            <h2 className="flex items-baseline gap-3 text-3xl font-bold">
              About
              <span className="text-sm font-medium text-orange-200/80">
                この作品について
              </span>
            </h2>
            <dl className="divide-y divide-orange-100/15 border-y border-orange-100/15">
              {aboutItems.map(({ title, body }) => (
                <div key={title} className="space-y-1 py-4">
                  <dt className="font-medium">{title}</dt>
                  <dd className="text-sm whitespace-pre-line text-orange-100/90">
                    {body}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {isC109Over ? null : (
            <section className="space-y-3">
              <h2 className="flex items-baseline gap-3 text-3xl font-bold">
                Also available
                <span className="text-sm font-medium text-orange-200/80">
                  旧譜
                </span>
              </h2>
              <ul className="divide-y divide-orange-100/15 border-y border-orange-100/15">
                {PAST_ALBUMS.map(({ album, description, extras }) => (
                  <li key={album.id}>
                    <Link
                      to={`/works/albums/${album.id}`}
                      className="flex items-center gap-4 py-3"
                    >
                      <img
                        src={thumbnailUrl(album.id)}
                        alt=""
                        loading="lazy"
                        className="h-20 w-20 shrink-0 rounded object-cover"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{album.title}</span>
                        <span className="block text-sm text-orange-200/80">
                          {description}・全{album.tracks.length}曲
                        </span>
                        <span className="block text-sm">{extras}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 px-2 text-xl text-orange-200/80"
                      >
                        ›
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-orange-200/80">
                当日、同じスペースで頒布予定です
              </p>
            </section>
          )}

          {isC109Recent ? <Download /> : null}

          <section className="space-y-3">
            <h2 className="flex items-baseline gap-3 text-3xl font-bold">
              Credits
              <span className="text-sm font-medium text-orange-200/80">
                クレジット
              </span>
            </h2>
            <ul className="divide-y divide-orange-100/15 border-y border-orange-100/15">
              <CreditRow
                name="竹馬あお"
                role="企画、作詞、作曲、編曲、マスタリング"
              >
                <AotakeumaLinks />
              </CreditRow>
              <CreditRow name="Okgw" role="企画、作詞" />
              <CreditRow name="とだな" role="企画、作詞" />
              <CreditRow name="kiki" role="企画、イラスト、デザイン、作詞">
                <KikiLinks />
              </CreditRow>
            </ul>
            <a
              href={buildXIntentUrl(SHARE_TEXT)}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block rounded-full border border-orange-100/40 px-5 py-2 text-sm font-medium"
            >
              Xに共有
            </a>
          </section>

          {isC109Recent ? null : <Download />}

          <p className="text-sm text-orange-200/80">
            ファンによる非公式の二次創作作品です。
            <span className="inline-block">公式とは一切関係ありません。</span>
          </p>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

export default function TrichromacyRoute({ loaderData }: Route.ComponentProps) {
  return <TrichromacyView now={loaderData.now} />;
}
