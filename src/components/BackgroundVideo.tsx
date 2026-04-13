import React, { useEffect, useRef } from 'react';

export function BackgroundVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.loop = true;

    const playVideo = async () => {
      try {
        await video.play();
      } catch (err) {
        console.error("Autoplay failed:", err);
        // Sometimes browsers require a slight delay or interaction
        setTimeout(() => {
          video.play().catch(e => console.error("Retry failed:", e));
        }, 1000);
      }
    };

    playVideo();
  }, [src]);

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 w-full h-full object-cover opacity-60"
      muted
      playsInline
      loop
      autoPlay
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
