import { useCallback, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link } from "react-router";
import type { Album, Music } from "~/types";
import { NiconicoPlayer, type NiconicoPlayerHandle } from "./NiconicoPlayer";
import { thumbnailUrl, trackInfo } from "./trackInfo";

type TrackPlayerProps = {
  album: Album;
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

const toggleId = (trackId: string) => `lyrics-toggle-${trackId}`;
const panelId = (trackId: string) => `lyrics-${trackId}`;

const CREDIT_ROLES = ["作詞", "作曲", "編曲", "ボーカル"];

const TrackCredits = ({ credits }: Pick<Music, "credits">) => (
  <dl className="space-y-1 pt-4 text-sm">
    {CREDIT_ROLES.map((role) => (
      <div key={role} className="flex gap-4">
        <dt className="w-16 shrink-0 text-orange-200/80">{role}</dt>
        <dd>
          {credits
            .filter((credit) => credit.role.split("、").includes(role))
            .map(({ name }, index, people) => (
              <span key={name} className="inline-block">
                {name}
                {index < people.length - 1 ? "、" : ""}
              </span>
            ))}
        </dd>
      </div>
    ))}
  </dl>
);

type LyricsPanelProps = {
  track: Music;
  onClose: () => void;
};

const LyricsPanel = ({ track, onClose }: LyricsPanelProps) => {
  const [showAll, setShowAll] = useState(false);

  return (
    <div id={panelId(track.id)} className="space-y-3 pt-1 pr-3 pb-4 pl-9">
      {track.lyrics ? (
        <p
          className={[
            "text-sm leading-loose whitespace-pre-line text-orange-100/90",
            showAll ? "" : "line-clamp-4",
          ].join(" ")}
        >
          {track.lyrics.trim()}
        </p>
      ) : null}
      {showAll ? <TrackCredits credits={track.credits} /> : null}
      <div className="flex items-center justify-between gap-4 text-sm text-orange-300">
        {track.lyrics ? (
          <button
            type="button"
            onClick={showAll ? onClose : () => setShowAll(true)}
            className="cursor-pointer py-2 hover:text-white hover:underline"
          >
            {showAll ? "歌詞を閉じる" : "歌詞をすべて見る"}
          </button>
        ) : null}
        <Link
          to={`/works/musics/${track.id}`}
          aria-label={`${track.title}の詳細`}
          className="ml-auto py-2 hover:text-white hover:underline"
        >
          詳細 ›
        </Link>
      </div>
    </div>
  );
};

export const TrackPlayer = ({ album }: TrackPlayerProps) => {
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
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

  const toggleLyrics = (trackId: string, button: HTMLButtonElement) => {
    flushSync(() => setOpenId(openId === trackId ? null : trackId));
    // 上の曲の歌詞が閉じて、押した曲が画面の外にずれるのを防ぐ
    button.scrollIntoView({ block: "nearest" });
  };

  const closeLyrics = (trackId: string) => {
    setOpenId(null);
    document.getElementById(toggleId(trackId))?.focus();
  };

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
          </div>
        ) : null}

        <ol className="divide-y divide-orange-100/15 border-y border-orange-100/15">
          {album.tracks.map((track, index) => {
            const isCurrent = track.id === currentId;
            const isOpen = track.id === openId;
            const info = trackInfo[track.id];
            return (
              <li
                key={track.id}
                className={[
                  "transition-colors",
                  isCurrent ? "bg-orange-100/15" : "hover:bg-orange-100/5",
                ].join(" ")}
              >
                <div className="flex items-center">
                  <button
                    type="button"
                    aria-current={isCurrent ? "true" : undefined}
                    disabled={!info}
                    onClick={() => {
                      if (!info) return;
                      if (!isOpen) setOpenId(null);
                      playFrom(info.startSeconds);
                    }}
                    className="flex min-w-0 flex-1 items-center gap-3 py-2 text-left enabled:cursor-pointer"
                  >
                    <span className="w-6 shrink-0 text-center text-sm text-orange-200/80 tabular-nums max-[359px]:hidden">
                      {isCurrent ? <Sparkle /> : index + 1}
                    </span>
                    <span className="h-12 w-12 shrink-0 overflow-hidden rounded">
                      <img
                        src={
                          info
                            ? thumbnailUrl(info.thumbnail)
                            : album.jacketImageUrl
                        }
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
                          for{" "}
                          {info.characters.map((name, i, names) => (
                            <span key={name} className="inline-block">
                              {name}
                              {i < names.length - 1 ? "・" : ""}
                            </span>
                          ))}
                        </span>
                      ) : null}
                    </span>
                  </button>
                  <button
                    type="button"
                    id={toggleId(track.id)}
                    aria-label={`${track.title}の歌詞`}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? panelId(track.id) : undefined}
                    onClick={(event) => {
                      toggleLyrics(track.id, event.currentTarget);
                    }}
                    className="group flex h-14 shrink-0 cursor-pointer items-center pl-2"
                  >
                    <span className="flex items-center gap-1 rounded-full border border-orange-100/40 px-2.5 py-1 text-sm text-orange-100 group-hover:border-orange-100 group-hover:text-white">
                      歌詞
                      <span
                        aria-hidden="true"
                        className={[
                          "w-3 text-center transition-transform",
                          isOpen ? "rotate-90" : "",
                        ].join(" ")}
                      >
                        ›
                      </span>
                    </span>
                  </button>
                </div>
                {isOpen ? (
                  <LyricsPanel
                    track={track}
                    onClose={() => closeLyrics(track.id)}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
