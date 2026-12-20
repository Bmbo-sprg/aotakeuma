import { useCallback, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import type { Album, Music } from "~/types";
import { NiconicoPlayer, type NiconicoPlayerHandle } from "./NiconicoPlayer";
import { trackInfo } from "./trackInfo";

type TrackPlayerProps = {
  album: Album;
  // ジャケットのない曲は、ここから収録アルバムを探してそのジャケットを使う
  originalAlbums?: Album[];
  children?: ReactNode;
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

export const TrackPlayer = ({
  album,
  originalAlbums = [],
  children,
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
        <div className="flex items-baseline gap-3">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Listen
          </h2>
          <span className="text-sm font-medium text-slate-500">
            試聴・全{album.tracks.length}曲
          </span>
        </div>
        <p className="text-sm text-slate-600">
          曲を押すと、その曲から再生します
        </p>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[3fr_2fr] lg:grid-rows-[auto_1fr] lg:gap-y-4">
        {niconicoUrl ? (
          <div ref={containerRef} className="min-w-0 scroll-mt-4 space-y-2">
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-900">
              <NiconicoPlayer
                ref={playerRef}
                url={niconicoUrl}
                height="100%"
                onTimeChange={handleTimeChange}
              />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="min-w-0 font-semibold text-slate-900">
                {currentTrack ? currentTrack.title : album.title}
              </p>
              {currentTrack ? (
                <button
                  type="button"
                  onClick={() => playFrom(0)}
                  className="shrink-0 cursor-pointer text-xs font-medium text-slate-600 hover:text-slate-900 hover:underline"
                >
                  最初から再生
                </button>
              ) : null}
            </div>
            {currentTrack ? (
              <p className="text-sm text-slate-600">
                <Link
                  to={`/works/musics/${currentTrack.id}`}
                  className="font-medium hover:text-slate-900 hover:underline"
                >
                  {currentTrack.lyrics ? "歌詞・詳細を見る ›" : "詳細を見る ›"}
                </Link>
              </p>
            ) : null}
          </div>
        ) : null}

        <ol className="grid min-w-0 gap-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {album.tracks.map((track, index) => {
            const isCurrent = track.id === currentId;
            const info = trackInfo[track.id];
            return (
              <li
                key={track.id}
                className={[
                  "flex items-center gap-2 rounded-md transition-colors",
                  isCurrent ? "bg-slate-200" : "hover:bg-slate-100",
                ].join(" ")}
              >
                <button
                  type="button"
                  aria-current={isCurrent ? "true" : undefined}
                  disabled={!info}
                  onClick={() => info && playFrom(info.startSeconds)}
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-md p-1 text-left enabled:cursor-pointer"
                >
                  <span className="w-5 shrink-0 text-right text-xs text-slate-500 tabular-nums">
                    {index + 1}.
                  </span>
                  <span className="h-12 w-12 shrink-0 overflow-hidden rounded">
                    <img
                      src={getThumbnailUrl(track, album, originalAlbums)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base font-semibold text-slate-900">
                      {track.title}
                    </span>
                    {info ? (
                      <span className="block text-xs text-slate-500">
                        for {info.characters.join("・")}
                      </span>
                    ) : null}
                  </span>
                </button>
                <Link
                  to={`/works/musics/${track.id}`}
                  aria-label={`${track.title}の詳細`}
                  className="flex h-14 w-10 shrink-0 items-center justify-center text-xl text-slate-500 hover:text-slate-900"
                >
                  ›
                </Link>
              </li>
            );
          })}
        </ol>

        {children ? <div>{children}</div> : null}
      </div>
    </section>
  );
};
