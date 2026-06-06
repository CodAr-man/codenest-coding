import { useEffect, useRef } from 'react';
import Hls from 'hls.js';

const HLS_SRC =
  'https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8';

export const HeroVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls({ enableWorker: false });
      hls.loadSource(HLS_SRC);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
      return () => hls.destroy();
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Safari native HLS
      video.src = HLS_SRC;
      video.play().catch(() => {});
    }
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      {/* Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.6 }}
        muted
        loop
        playsInline
        autoPlay
      />

      {/* Left-side dark gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, #070b0a 0%, transparent 60%)',
        }}
      />

      {/* Bottom-up gradient for readability */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, #070b0a 0%, transparent 55%)',
        }}
      />

      {/* Top dark vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(7,11,10,0.6) 0%, transparent 30%)',
        }}
      />

      {/* Vertical grid lines (desktop only) */}
      <div className="absolute inset-0 hidden md:block pointer-events-none">
        {[25, 50, 75].map((pos) => (
          <div
            key={pos}
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: `${pos}%`,
              background: 'rgba(255,255,255,0.07)',
            }}
          />
        ))}
      </div>

      {/* Central glow ellipse */}
      <svg
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        width="900"
        height="200"
        viewBox="0 0 900 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="glow-blur">
            <feGaussianBlur stdDeviation="25" />
          </filter>
        </defs>
        <ellipse
          cx="450"
          cy="60"
          rx="420"
          ry="60"
          fill="url(#glow-gradient)"
          filter="url(#glow-blur)"
        />
        <defs>
          <radialGradient id="glow-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0d8c6b" stopOpacity="0.7" />
            <stop offset="60%" stopColor="#0a5c4a" stopOpacity="0.3" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};
