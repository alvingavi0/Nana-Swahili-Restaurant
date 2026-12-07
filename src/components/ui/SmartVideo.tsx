"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, Pause } from "lucide-react";

interface SmartVideoProps {
  mp4Src: string;
  webmSrc?: string | null;
  posterSrc: string;
  posterBlurDataURL?: string;
  alt: string;
  title?: string;
  ambientLoop?: boolean;
  controls?: boolean;
  priorityPoster?: boolean;
  aspectClass?: string;
  className?: string;
  sizes?: string;
}

export function SmartVideo({
  mp4Src,
  webmSrc,
  posterSrc,
  posterBlurDataURL,
  alt,
  title,
  ambientLoop = true,
  controls = false,
  priorityPoster = false,
  aspectClass = "aspect-[9/16]",
  className = "",
  sizes = "(max-width: 1024px) 100vw, 42vw",
}: SmartVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowAutoVideo, setAllowAutoVideo] = useState(false);
  const [userRequestedPlay, setUserRequestedPlay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [inView, setInView] = useState(priorityPoster);

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navConn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const saveData = Boolean(
      navConn?.saveData ||
        navConn?.effectiveType === "slow-2g" ||
        navConn?.effectiveType === "2g"
    );

    if (ambientLoop && !reducedMotion && !saveData) {
      setAllowAutoVideo(true);
    }
  }, [ambientLoop]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        const vid = videoRef.current;
        if (!vid) return;
        if (visible && (allowAutoVideo || userRequestedPlay)) {
          vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        } else if (!visible && !vid.paused) {
          vid.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [allowAutoVideo, userRequestedPlay]);

  const shouldRenderVideo = allowAutoVideo || userRequestedPlay;

  const togglePlayback = () => {
    if (!shouldRenderVideo) {
      setUserRequestedPlay(true);
      return;
    }
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#14090C] ${aspectClass} ${className}`}
    >
      {/* Always render crisp poster underneath to guarantee zero CLS & fast LCP */}
      <Image
        src={posterSrc}
        alt={alt}
        fill
        priority={priorityPoster}
        sizes={sizes}
        placeholder={posterBlurDataURL ? "blur" : "empty"}
        blurDataURL={posterBlurDataURL}
        className="object-cover"
      />

      {shouldRenderVideo && (inView || userRequestedPlay) && (
        <video
          ref={videoRef}
          aria-label={title || alt}
          poster={posterSrc}
          muted={ambientLoop && !controls}
          loop={ambientLoop}
          playsInline
          autoPlay={allowAutoVideo || userRequestedPlay}
          controls={controls}
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="relative z-10 h-full w-full object-cover"
        >
          {webmSrc && <source src={webmSrc} type="video/webm" />}
          <source src={mp4Src} type="video/mp4" />
        </video>
      )}

      {!controls && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={
            shouldRenderVideo && isPlaying
              ? `Pause video: ${title || alt}`
              : `Play video: ${title || alt}`
          }
          className="absolute bottom-3 right-3 z-20 inline-flex h-10 items-center gap-1.5 rounded-full bg-black/70 px-3 text-xs font-semibold text-[#FAF5EB] backdrop-blur-sm border border-[#EAB32E]/40 transition hover:bg-black/90"
        >
          {shouldRenderVideo && isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5 text-[#EAB32E]" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 text-[#EAB32E]" aria-hidden="true" />
              <span>Play Reel</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
