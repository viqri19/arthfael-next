"use client";

import { useEffect } from "react";
import { initMotion } from "@/lib/motion";

/** Inisialisasi mesin animasi (GSAP/ScrollTrigger) sekali saat halaman mount. */
export function MotionInit() {
  useEffect(() => {
    initMotion();
  }, []);
  return null;
}
