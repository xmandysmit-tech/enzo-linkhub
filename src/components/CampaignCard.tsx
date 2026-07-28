"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { campaign } from "@/lib/config";
import { TrackedLink } from "@/components/TrackedLink";

export function CampaignCard() {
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
        event={{ type: "campaign_click", id: "campaign", label: campaign.title }}
        className="relative m-[2px] flex flex-col overflow-hidden rounded-[calc(2.25rem-2px)] bg-surface sm:flex-row"
      >
        <div className="relative h-32 w-full sm:h-auto sm:w-2/5">
          <Image src={campaign.image} alt="" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent sm:bg-gradient-to-r" />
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
