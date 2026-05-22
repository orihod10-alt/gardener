"use client";

import { useEffect } from "react";

export function ScrollFix() {
  useEffect(() => {
    const restore = () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
    restore();
    window.addEventListener("load", restore);
    return () => window.removeEventListener("load", restore);
  }, []);

  return null;
}
