"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile, socials } from "@/lib/config";
import { SocialIcon } from "@/components/SocialIcon";
import { TrackedLink } from "@/components/TrackedLink";

export function Hero({ latestVideoId }: { latestVideoId: string | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const translateY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  // Handmatig vastgepinde video (config) wint altijd van de automatische nieuwste vlog.
  const videoId = profile.pinnedVideoId ?? latestVideoId;

  // YouTube pauzeert autoplay-video's soms zelf (bv. buiten beeld tijdens scrollen).
  // Forceer daarom continu doorspelen via de player-postMessage-API.
  useEffect(() => {
    if (!videoId) return;
    const post = (func: string) => {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args: [] }),
        "https://www.youtube-nocookie.com"
      );
    };
    const interval = setInterval(() => post("playVideo"), 1500);
    return () => clearInterval(interval);
  }, [videoId]);

  return (
    <div ref={ref} className="relative h-[50vh] min-h-[380px] w-full overflow-hidden md:h-[72vh]">
      <motion.div style={{ scale, y: translateY }} className="absolute inset-0">
        {videoId ? (
          <iframe
            ref={iframeRef}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3&disablekb=1&showinfo=0&enablejsapi=1`}
            title="Video van Enzo Knol"
            allow="autoplay; encrypted-media"
            aria-hidden
          />
        ) : profile.heroVideo ? (
          <video
            className="h-full w-full object-cover"
            src={profile.heroVideo}
            poster={profile.heroImage}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <Image
            src={profile.heroImage}
            alt={profile.name}
            fill
            priority
            className="object-cover object-top"
            sizes="100vw"
          />
        )}
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/25 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-transparent" />
      {/* Effen strook onderaan als vangnet tegen naad-artefacten waar de video de content-sheet raakt */}
      <div className="absolute inset-x-0 bottom-0 h-12 bg-bg" />

      {videoId && !profile.pinnedVideoId && (
        <span className="absolute left-5 top-6 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-ink backdrop-blur-md md:left-8 md:top-8">
          <span className="h-1.5 w-1.5 rounded-full bg-red animate-pulseglow" />
          Nieuwste video
        </span>
      )}

      {/* Merkembleem — statisch */}
      <div className="absolute right-5 top-6 h-12 w-12 md:right-8 md:top-8 md:h-14 md:w-14">
        <Image
          src="/images/kp-logo-red.png"
          alt=""
          fill
          className="object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
          aria-hidden
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-5 px-6 pb-10 text-center">
        <h1 className="text-balance font-sans text-[2.75rem] font-black uppercase leading-[0.92] tracking-tight text-ink drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] md:text-6xl">
          {profile.name}
        </h1>
        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <TrackedLink
              key={s.id}
              href={s.url}
              ariaLabel={s.label}
              event={{ type: "link_click", id: s.id, label: s.label }}
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface/80 text-ink backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-red/60 hover:bg-red/15 hover:shadow-glow active:translate-y-0"
            >
              <SocialIcon icon={s.icon} className="h-[19px] w-[19px] transition-colors group-hover:text-red" />
            </TrackedLink>
          ))}
        </div>
      </div>
    </div>
  );
}
