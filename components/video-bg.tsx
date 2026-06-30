"use client";

import { useEffect, useRef } from "react";

export function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Smooth frame sync loop inside requestAnimationFrame
    let rafId: number;
    const updateVideoFrame = () => {
      const video = videoRef.current;
      const container = document.querySelector(".scroll-content");

      // Only seek if the video is not currently busy decoding the previous frame request
      if (video && !video.seeking && video.duration && !isNaN(video.duration) && container) {
        const progress = container.scrollTop / (container.scrollHeight - container.clientHeight);
        const targetTime = progress * video.duration;

        // Only update if the scroll difference warrants a frame update
        if (Math.abs(video.currentTime - targetTime) > 0.02) {
          try {
            video.currentTime = targetTime;
          } catch (e) {
            // ignore
          }
        }
      }
      rafId = requestAnimationFrame(updateVideoFrame);
    };

    rafId = requestAnimationFrame(updateVideoFrame);

    const handleLoadedMetadata = () => {
      try {
        const video = videoRef.current;
        if (video) {
          video.currentTime = 0;
          // Force a play/pause sequence to initialize the hardware decoder on iOS/mobile
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => {
                video.pause();
              })
              .catch(() => {
                // Ignore autoplay policies blocks
              });
          }
        }
      } catch (e) {
        // ignore
      }
    };

    const video = videoRef.current;
    if (video) {
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
      if (video.readyState >= 1) {
        handleLoadedMetadata();
      }
    }

    return () => {
      if (video) {
        video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      }
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 select-none overflow-hidden">
      {/* Centered HTML5 Video Background */}
      <video
        ref={videoRef}
        src="/hero2.mp4"
        preload="auto"
        muted
        playsInline
        autoPlay
        loop
        poster="/bg-rocket.png"
        className="w-full h-full object-cover object-center scale-[1.01]"
        style={{
          WebkitMaskImage: "radial-gradient(circle, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 80%)",
          maskImage: "radial-gradient(circle, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 80%)",
        }}
      />
      {/* Inward gradient overlays for blending into EdgeStack dark theme */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0a09]/95 via-transparent to-[#0c0a09]/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a09]/50 via-transparent to-[#0c0a09]/50" />
      <div className="absolute inset-0 bg-[#0c0a09]/10 mix-blend-multiply" />
      <div className="absolute bottom-0 inset-x-0 h-[300px] bg-gradient-to-t from-[#c2410c]/40 via-[#f97316]/10 to-transparent pointer-events-none blur-[80px] opacity-70" />
    </div>
  );
}
