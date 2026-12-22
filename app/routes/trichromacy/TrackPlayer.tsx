import { useCallback, useRef, useState } from "react";
import { Link } from "react-router";
import type { Album, Music } from "~/types";
import { NiconicoPlayer, type NiconicoPlayerHandle } from "./NiconicoPlayer";
import { trackInfo } from "./trackInfo";

type TrackPlayerProps = {
  album: Album;
  // ジャケットのない曲は、ここから収録アルバムを探してそのジャケットを使う
  originalAlbums?: Album[];
};

const getThumbnailUrl = (
  track: Music,
  album: Album,
  originalAlbums: Album[]
) => {
  const originalAlbum = originalAlbums.find(({ tracks }) =>
    tracks.some(({ id }) => id === track.id)
  );
  return (
    track.jacketImageUrl ??
    originalAlbum?.jacketImageUrl ??
    album.jacketImageUrl
  );
};

// ジャケットのロゴにある星
const Sparkle = () => (
  <svg
    viewBox="0 0 24 24"
    className="mx-auto h-4 w-4 text-orange-300"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0Z" />
  </svg>
);

export const TrackPlayer = ({
  album,
  originalAlbums = [],
}: TrackPlayerProps) => {
  const [currentId, setCurrentId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<NiconicoPlayerHandle>(null);

  const niconicoUrl = album.video?.niconicoUrl;
  const currentTrack = album.tracks.find((track) => track.id === currentId);

  const handleTimeChange = useCallback(
    (seconds: number) => {
      const track = album.tracks
        .filter(
          ({ id }) => (trackInfo[id]?.startSeconds ?? Infinity) <= seconds
        )
        .at(-1);
      setCurrentId(track?.id ?? null);
    },
    [album.tracks]
  );

  const playFrom = (seconds: number) => {
    playerRef.current?.playFrom(seconds);
    containerRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  return (
    <section className="space-y-3">
      <div className="space-y-1">
        <h2 className="flex items-baseline gap-3 text-3xl font-bold">
          Listen
          <span className="text-sm font-medium text-orange-200/80">試聴</span>
        </h2>
        <p className="text-sm text-orange-200/80">
          曲を押すと、その曲から再生します
        </p>
      </div>
      <div className="space-y-6">
        {niconicoUrl ? (
          <div ref={containerRef} className="min-w-0 scroll-mt-4 space-y-2">
            <div className="aspect-video w-full overflow-hidden rounded-md bg-black">
              <NiconicoPlayer
                ref={playerRef}
                url={niconicoUrl}
                height="100%"
                onTimeChange={handleTimeChange}
              />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="min-w-0 font-medium">
                {currentTrack ? currentTrack.title : album.title}
              </p>
              {currentTrack ? (
                <button
                  type="button"
                  onClick={() => playFrom(0)}
                  className="shrink-0 cursor-pointer text-sm text-orange-200/80 hover:text-white hover:underline"
                >
                  最初から再生
                </button>
              ) : null}
            </div>
            {currentTrack ? (
              <p className="text-sm text-orange-200/80">
                <Link
                  to={`/works/musics/${currentTrack.id}`}
                  className="hover:text-white hover:underline"
                >
                  {currentTrack.lyrics ? "歌詞・詳細を見る ›" : "詳細を見る ›"}
                </Link>
              </p>
            ) : null}
          </div>
        ) : null}

        <ol className="divide-y divide-orange-100/15 border-y border-orange-100/15">
          {album.tracks.map((track, index) => {
            const isCurrent = track.id === currentId;
            const info = trackInfo[track.id];
            return (
              <li
                key={track.id}
                className={[
                  "flex items-center transition-colors",
                  isCurrent ? "bg-orange-100/15" : "hover:bg-orange-100/5",
                ].join(" ")}
              >
                <button
                  type="button"
                  aria-current={isCurrent ? "true" : undefined}
                  disabled={!info}
                  onClick={() => info && playFrom(info.startSeconds)}
                  className="flex min-w-0 flex-1 items-center gap-3 py-2 text-left enabled:cursor-pointer"
                >
                  <span className="w-6 shrink-0 text-center text-sm text-orange-200/80 tabular-nums">
                    {isCurrent ? <Sparkle /> : index + 1}
                  </span>
                  <span className="h-12 w-12 shrink-0 overflow-hidden rounded">
                    <img
                      src={getThumbnailUrl(track, album, originalAlbums)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium leading-snug">
                      {track.title}
                    </span>
                    {info ? (
                      <span className="block text-sm text-orange-200/80">
                        for {info.characters.join("・")}
                      </span>
                    ) : null}
                  </span>
                </button>
                <Link
                  to={`/works/musics/${track.id}`}
                  aria-label={`${track.title}の詳細`}
                  className="flex h-14 w-10 shrink-0 items-center justify-center text-xl text-orange-200/80 hover:text-white"
                >
                  ›
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
