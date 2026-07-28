"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export function PageViewTracker() {
  useEffect(() => {
    track({ type: "page_view", id: "home" });
  }, []);
  return null;
}
