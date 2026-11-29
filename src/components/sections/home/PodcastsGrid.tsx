"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import type { HomePodcasts } from "@/types/content/home";

type PodcastsGridProps = {
  items: HomePodcasts["items"];
  playBtnSrc: string;
};

export function PodcastsGrid({ items, playBtnSrc }: PodcastsGridProps) {
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});

  const pauseAll = useCallback((exceptId?: string) => {
    for (const [id, audio] of Object.entries(audioRefs.current)) {
      if (!audio || id === exceptId) continue;
      audio.pause();
    }
    if (!exceptId) {
      setActiveAudioId(null);
    }
  }, []);

  const handlePlayClick = (itemId: string) => {
    if (activeAudioId === itemId) {
      pauseAll();
      return;
    }
    pauseAll(itemId);
    setActiveAudioId(itemId);
    const audio = audioRefs.current[itemId];
    void audio?.play();
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-12 justify-center gap-0">
      {items.map((item) => {
        const showPlayer = activeAudioId === item.id;

        return (
          <div
            key={item.id}
            className="col-span-12 mb-4 sm:col-span-10 md:col-span-6 md:mb-0 2xl:col-span-6"
          >
            <div className="podcast-episode flex h-full flex-col px-3 lg:px-2 2xl:px-4">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width ?? 383}
                height={item.image.height ?? 214}
                className="img-fluid block h-auto w-full"
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 383px"
                loading="lazy"
              />
              <div className="podcast-card card mx-auto flex w-full flex-col">
                <div>
                  {item.category ? (
                    <span className="text-sm font-medium uppercase text-brand">
                      {item.category}
                    </span>
                  ) : null}
                  <h3 className="text-title-6 mb-4 mt-3 font-semibold">
                    <Link
                      href={item.href}
                      className="line-clamp-2 text-ink no-underline hover:text-brand"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <span className="podcast-bottom-line" aria-hidden />
                  {item.body ? (
                    <p className="text-desc mb-0 line-clamp-3">{item.body}</p>
                  ) : null}
                </div>
                <div className="podcast-play-row mt-4 flex pt-2">
                  {!showPlayer && item.audioSrc ? (
                    <button
                      type="button"
                      className="cursor-pointer self-start border-0 bg-transparent p-0"
                      onClick={() => handlePlayClick(item.id)}
                      aria-label={`Play ${item.title}`}
                    >
                      <Image
                        src={playBtnSrc}
                        alt=""
                        width={50}
                        height={50}
                        aria-hidden
                      />
                    </button>
                  ) : null}
                  {showPlayer && item.audioSrc ? (
                    <audio
                      ref={(el) => {
                        audioRefs.current[item.id] = el;
                      }}
                      className="w-full"
                      controls
                      preload="none"
                      onPlay={() => {
                        pauseAll(item.id);
                        setActiveAudioId(item.id);
                      }}
                      onPause={() => {
                        if (activeAudioId === item.id) {
                          setActiveAudioId(null);
                        }
                      }}
                    >
                      <source src={item.audioSrc} type="audio/mpeg" />
                    </audio>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}