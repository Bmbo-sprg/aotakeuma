import { useEffect, useImperativeHandle, useRef, type Ref } from "react";

const EMBED_ORIGIN = "https://embed.nicovideo.jp";
const PLAYER_ID = "1";

export type NiconicoPlayerHandle = {
  playFrom: (seconds: number) => void;
};

type NiconicoPlayerProps = {
  ref?: Ref<NiconicoPlayerHandle>;
  onTimeChange: (seconds: number) => void;
  url: string;
  width?: number | string;
  height?: number | string;
};

const urlToEmbed = (url: string) => {
  const match = url.match(/https?:\/\/www\.nicovideo\.jp\/watch\/([^&]+)/);
  if (!match) {
    return null;
  }
  const [, id] = match;
  return `${EMBED_ORIGIN}/watch/${id}?jsapi=1&playerId=${PLAYER_ID}&persistence=1&oldScript=1&referer=&from=0&allowProgrammaticFullScreen=1`;
};

// NiconicoIframe に、再生位置の指定と取得を加えたもの
// See: https://embed.nicovideo.jp/watch/sm9/script
export const NiconicoPlayer = ({
  url,
  width,
  height,
  ref,
  onTimeChange,
}: NiconicoPlayerProps) => {
  const embedUrl = urlToEmbed(url);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const exitFullScreenRef = useRef<(() => void) | null>(null);
  const hasStartedRef = useRef(false);
  const pendingSecondsRef = useRef<number | null>(null);

  const send = (eventName: "play" | "seek", data?: { time: number }) => {
    iframeRef.current?.contentWindow?.postMessage(
      { eventName, data, playerId: PLAYER_ID, sourceConnectorType: 1 },
      EMBED_ORIGIN
    );
  };

  useImperativeHandle(ref, () => ({
    playFrom: (seconds) => {
      if (hasStartedRef.current) {
        send("seek", { time: seconds * 1000 });
      } else {
        // 再生が始まるまでシークは無視される
        pendingSecondsRef.current = seconds;
      }
      send("play");
    },
  }));

  useEffect(() => {
    const onPlayerMessage = (event: MessageEvent) => {
      if (
        event.origin !== EMBED_ORIGIN ||
        event.source !== iframeRef.current?.contentWindow
      ) {
        return;
      }
      const { eventName, data } = event.data;
      if (eventName === "loadComplete") {
        // 読み込み前の play は無視されるので送り直す
        if (pendingSecondsRef.current !== null) send("play");
      } else if (eventName === "playerMetadataChange") {
        // playerStatusChange は動き出す前に届くので、再生位置で判断する
        if (data.currentTime > 0) hasStartedRef.current = true;
        if (hasStartedRef.current && pendingSecondsRef.current !== null) {
          send("seek", { time: pendingSecondsRef.current * 1000 });
          pendingSecondsRef.current = null;
          return;
        }
        onTimeChange(data.currentTime / 1000);
      }
    };

    window.addEventListener("message", onPlayerMessage);
    return () => window.removeEventListener("message", onPlayerMessage);
  }, [onTimeChange]);

  const programmaticFullScreen = (iframe: HTMLIFrameElement) => {
    const stylesToModify = [
      "width",
      "height",
      "top",
      "left",
      "position",
      "z-index",
      "max-width",
      "transform",
      "-webkit-transform",
      "transform-origin",
      "-webkit-transform-origin",
    ] as const;
    const originalStyles = stylesToModify.reduce(
      (acc, style) => {
        acc[style] = {
          value: iframe.style.getPropertyValue(style),
          priority: iframe.style.getPropertyPriority(style),
        };
        return acc;
      },
      {} as Record<
        (typeof stylesToModify)[number],
        { value: string; priority: string }
      >
    );
    let timer: ReturnType<typeof setTimeout>;
    let ended = false;
    const initialScrollX = window.scrollX;
    const initialScrollY = window.scrollY;
    let wasLandscape: boolean | null = null;

    const pollingResize = () => {
      if (ended) {
        return;
      }
      const isLandscape = window.innerWidth >= window.innerHeight;
      const windowWidth = `${isLandscape ? window.innerWidth : window.innerHeight}px`;
      const windowHeight = `${isLandscape ? window.innerHeight : window.innerWidth}px`;

      if (
        iframe.style.width !== windowWidth ||
        iframe.style.height !== windowHeight
      ) {
        iframe.style.setProperty("width", windowWidth, "important");
        iframe.style.setProperty("height", windowHeight, "important");
        window.scrollTo(0, 0);
      }

      if (isLandscape !== wasLandscape) {
        wasLandscape = isLandscape;
        if (isLandscape) {
          iframe.style.setProperty("transform", "none", "important");
          iframe.style.setProperty("-webkit-transform", "none", "important");
          iframe.style.setProperty("left", "0", "important");
        } else {
          iframe.style.setProperty("transform", "rotate(90deg)", "important");
          iframe.style.setProperty(
            "-webkit-transform",
            "rotate(90deg)",
            "important"
          );
          iframe.style.setProperty("left", "100%", "important");
        }
      }

      timer = setTimeout(startPollingResize, 200);
    };

    const startPollingResize = () => {
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(pollingResize);
      } else {
        pollingResize();
      }
    };

    startPollingResize();

    iframe.style.setProperty("top", "0", "important");
    iframe.style.setProperty("position", "fixed", "important");
    iframe.style.setProperty("z-index", "2147483647", "important");
    iframe.style.setProperty("max-width", "none", "important");
    iframe.style.setProperty("transform-origin", "0% 0%", "important");
    iframe.style.setProperty("-webkit-transform-origin", "0% 0%", "important");

    return () => {
      stylesToModify.forEach((style) => {
        const originalStyle = originalStyles[style];
        iframe.style.removeProperty(style);
        iframe.style.setProperty(
          style,
          originalStyle.value,
          originalStyle.priority
        );
      });
      clearTimeout(timer);
      ended = true;
      window.scrollTo(initialScrollX, initialScrollY);
    };
  };

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    if (
      window.getComputedStyle(iframe).getPropertyValue("max-width") === "none"
    ) {
      iframe.style.maxWidth = "100%";
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onMessage = (event: MessageEvent<any>) => {
      if (
        !iframeRef.current ||
        event.source !== iframeRef.current.contentWindow
      ) {
        return;
      }
      if (event.data.eventName === "enterProgrammaticFullScreen") {
        exitFullScreenRef.current ||= programmaticFullScreen(iframeRef.current);
      } else if (event.data.eventName === "exitProgrammaticFullScreen") {
        exitFullScreenRef.current?.();
        exitFullScreenRef.current = null;
      }
    };

    window.addEventListener("message", onMessage);

    return () => {
      window.removeEventListener("message", onMessage);
      exitFullScreenRef.current?.();
      exitFullScreenRef.current = null;
    };
  }, []);

  if (!embedUrl) {
    return null;
  }

  return (
    <iframe
      style={{ borderRadius: "12px" }}
      ref={iframeRef}
      src={embedUrl}
      width={width || "100%"}
      height={height || "400"}
      allowFullScreen
      allow="autoplay"
    />
  );
};
