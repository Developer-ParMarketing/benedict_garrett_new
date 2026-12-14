"use client";
import { useEffect } from "react";

const players = new WeakMap(); // iframe element -> YT.Player

export default function SinglePlayback() {
  useEffect(() => {
    let cancelled = false;
    const video = document.querySelector(".screen video");

    const ytPlayers = () =>
      [...document.querySelectorAll("iframe.youtube-player")]
        .map((el) => players.get(el))
        .filter(Boolean);

    const pauseAllExcept = (current) => {
      ytPlayers().forEach((p) => {
        if (p === current) return;
        const state = p.getPlayerState?.();
        if (state === 1 || state === 3) p.pauseVideo(); // playing or buffering
      });
      if (video && current !== video && !video.paused) video.pause();
    };

    const init = () => {
      if (cancelled) return;
      document.querySelectorAll("iframe.youtube-player").forEach((el) => {
        if (players.has(el)) return;
        players.set(
          el,
          new window.YT.Player(el, {
            events: {
              onStateChange: (e) => {
                if (e.data === window.YT.PlayerState.PLAYING)
                  pauseAllExcept(e.target);
              },
            },
          }),
        );
      });
    };

    if (window.YT?.Player) {
      init();
    } else {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        init();
      };
      if (
        !document.querySelector(
          'script[src="https://www.youtube.com/iframe_api"]',
        )
      ) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(script);
      }
    }

    const onVideoPlay = () => pauseAllExcept(video);
    video?.addEventListener("play", onVideoPlay);

    return () => {
      cancelled = true;
      video?.removeEventListener("play", onVideoPlay);
    };
  }, []);

  return null;
}
