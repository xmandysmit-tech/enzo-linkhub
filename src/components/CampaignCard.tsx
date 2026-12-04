"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { campaigns, type Campaign } from "@/lib/config";
import { cn } from "@/lib/cn";
import { TrackedLink } from "@/components/TrackedLink";

export function CampaignCards() {
  return (
    <div className="flex flex-col gap-4">
      {campaigns.map((c) => (
        <CampaignCard key={c.id} campaign={c} />
      ))}
    </div>
  );
}

function CampaignCard({ campaign }: { campaign: Campaign }) {
  const expired = campaign.endsAt ? new Date(campaign.endsAt).getTime() < Date.now() : false;
  if (!campaign.active || expired) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-xl3 shadow-card"
    >
      <div className="pointer-events-none absolute -inset-px rounded-xl3 bg-gradient-to-r from-red via-red/40 to-red animate-pulseglow" />
      <TrackedLink
        href={campaign.url}
        event={{ type: "campaign_click", id: campaign.id, label: campaign.title }}
        className="relative m-[2px] flex flex-col overflow-hidden rounded-[calc(2.25rem-2px)] bg-surface sm:flex-row"
      >
        <div className={cn("relative w-full shrink-0 sm:aspect-auto sm:h-auto sm:min-h-[20rem] sm:w-2/5", campaign.video ? "aspect-square" : "h-32")}>
          {campaign.video ? (
            <LoopingVideo src={campaign.video} poster={campaign.image} />
          ) : (
            <>
              <Image src={campaign.image} alt="" fill sizes="(max-width: 640px) 100vw, 320px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent sm:bg-gradient-to-r" />
            </>
          )}
          {campaign.disclosure && (
            <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-medium text-ink backdrop-blur-md">
              {campaign.disclosure}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col justify-center gap-2 p-4 sm:p-6">
          <h3 className="text-balance text-base font-extrabold leading-snug text-ink">{campaign.title}</h3>
          <p className="text-[13px] leading-relaxed text-ink-soft">{campaign.description}</p>
          <span className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-red px-4 py-2 text-[13px] font-bold text-ink transition-transform group-hover:scale-105">
            {campaign.ctaLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </TrackedLink>
    </motion.div>
  );
}

function LoopingVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  // React zet "muted" niet altijd op tijd, en zonder dat blokkeert mobiel het afspelen.
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}
