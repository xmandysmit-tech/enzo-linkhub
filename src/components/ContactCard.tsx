"use client";

import { Mail, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { contact } from "@/lib/config";
import { TrackedLink } from "@/components/TrackedLink";

export function ContactCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45 }}
    >
      <TrackedLink
        href={`mailto:${contact.email}`}
        event={{ type: "link_click", id: "contact", label: "Zakelijk contact" }}
        className="group flex items-center gap-4 rounded-xl2 border border-line bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-red/40 hover:shadow-card-hover"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red/15 text-red">
          <Mail className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold text-ink">{contact.label}</span>
          <span className="block text-sm text-ink-soft">{contact.email}</span>
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-faint transition-colors group-hover:text-red" />
      </TrackedLink>
    </motion.div>
  );
}
