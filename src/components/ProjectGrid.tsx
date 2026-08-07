"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type ProjectCard } from "@/lib/config";
import { TrackedLink } from "@/components/TrackedLink";
import { cn } from "@/lib/cn";

const sizeClasses: Record<ProjectCard["size"], string> = {
  lg: "col-span-2 aspect-[16/10] sm:aspect-[21/9]",
  md: "col-span-2 aspect-[16/9] sm:col-span-1 sm:aspect-[4/5]",
  sm: "col-span-1 aspect-[4/5]",
};

export function ProjectGrid() {
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
      {projects.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: i * 0.05 }}
          className={sizeClasses[p.size]}
        >
          <TrackedLink
            href={p.url}
            event={{ type: "link_click", id: p.id, label: p.label }}
            className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-xl2 bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
          >
            {p.image && (
              <>
                <Image
                  src={p.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  sizes="(max-width: 640px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              </>
            )}
            {!p.image && (
              <div className="absolute inset-0 bg-gradient-to-br from-red-deep via-surface to-surface-2" />
            )}

            <div className="relative flex items-end justify-between gap-2 p-4">
              <div>
                <div
                  className={cn(
                    "font-extrabold leading-tight text-ink",
                    p.size === "sm" ? "text-sm" : "text-lg"
                  )}
                >
                  {p.label}
                </div>
                {p.sublabel && p.size !== "sm" && (
                  <div className={cn("mt-0.5 text-xs text-ink-soft", p.italicSublabel && "italic")}>
                    {p.sublabel}
                  </div>
                )}
              </div>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink/10 text-ink backdrop-blur transition-colors group-hover:bg-red group-hover:text-ink">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </TrackedLink>
        </motion.div>
      ))}
    </div>
  );
}
