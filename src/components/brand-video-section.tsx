import { useEffect, useRef } from "react";

const BRAND_VIDEO_SRC =
  "/assets/aistudio/Arun_Interiors_brand_animation_p__20261022175319_gwr_video_mvp_948ffb17.mp4";
const BRAND_VIDEO_POSTER = "/assets/aistudio/arun-interiors-brand-video-poster.jpg";
const LOOP_PAUSE_MS = 10_000;

export function BrandVideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const loopTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    videoElement.muted = true;
    const playPromise = videoElement.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Ignore browser autoplay policy rejection if any
      });
    }

    return () => {
      if (loopTimeoutRef.current !== null) {
        window.clearTimeout(loopTimeoutRef.current);
        loopTimeoutRef.current = null;
      }
    };
  }, []);

  function handleVideoEnded() {
    if (loopTimeoutRef.current !== null) {
      window.clearTimeout(loopTimeoutRef.current);
    }

    loopTimeoutRef.current = window.setTimeout(() => {
      const videoElement = videoRef.current;
      if (!videoElement) return;
      videoElement.currentTime = 0;
      const playPromise = videoElement.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignore browser autoplay policy rejection if any
        });
      }
    }, LOOP_PAUSE_MS);
  }

  return (
    <section
      aria-label="Arun Interiors Brand Video"
      className="border-b border-[#D9CDBE] bg-[#000000] py-8 sm:py-12"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#332A24]">
          <video
            ref={videoRef}
            className="h-full w-full object-contain"
            poster={BRAND_VIDEO_POSTER}
            preload="auto"
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnded}
            title="Arun Interiors — Interior Designing and Execution Brand Animation"
            aria-label="Arun Interiors brand animation showcasing architectural floorplan to interior living space execution"
          >
            <source src={BRAND_VIDEO_SRC} type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
