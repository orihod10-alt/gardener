"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const images = [
  {
    src: "https://images.pexels.com/photos/1599452/pexels-photo-1599452.jpeg",
    alt: "גינה ירוקה",
    tall: true,
  },
  {
    src: "https://images.pexels.com/photos/1470092/pexels-photo-1470092.jpeg",
    alt: "שביל גינה",
    tall: false,
  },
  {
    src: "https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg",
    alt: "גינת פרחים",
    tall: false,
  },
  {
    src: "https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg",
    alt: "גינה טרופית",
    tall: false,
  },
  {
    src: "https://images.pexels.com/photos/158028/pexels-photo-158028.jpeg",
    alt: "עיצוב גינה",
    tall: false,
  },
  {
    src: "https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg",
    alt: "גינת אבן",
    tall: true,
  },
];

function GalleryItem({
  image,
  index,
}: {
  image: (typeof images)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        delay: index * 0.06,
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="overflow-hidden"
      style={{ aspectRatio: image.tall ? "3/4" : "4/3" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          filter: hovered ? "saturate(1) scale(1.04)" : "saturate(0.22)",
          transform: hovered ? "scale(1.04)" : "scale(1)",
          transition:
            "filter 0.6s ease, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
    </motion.div>
  );
}

export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      id="gallery"
      className="py-32 md:py-44"
      style={{ background: "oklch(94% 0.012 85)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 text-right"
        >
          <span
            className="inline-block text-xs font-medium tracking-widest uppercase mb-4"
            style={{
              color: "oklch(42% 0.08 145)",
              fontFamily: "var(--font-body)",
            }}
          >
            עבודות נבחרות
          </span>
          <h2
            className="font-display font-black"
            style={{
              fontSize: "clamp(3rem, 7vw, 6rem)",
              color: "oklch(22% 0.04 145)",
              letterSpacing: "-0.025em",
              lineHeight: 0.95,
            }}
          >
            גלריה
          </h2>
        </motion.div>

        {/* Flush grid — no rounded corners, tight gap */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
          {/* Col 1 */}
          <div className="flex flex-col gap-1">
            <GalleryItem image={images[0]} index={0} />
            <GalleryItem image={images[3]} index={3} />
          </div>

          {/* Col 2 */}
          <div className="flex flex-col gap-1">
            <GalleryItem image={images[1]} index={1} />
            <GalleryItem image={images[4]} index={4} />
          </div>

          {/* Col 3 — desktop only */}
          <div className="hidden md:flex flex-col gap-1">
            <GalleryItem image={images[2]} index={2} />
            <GalleryItem image={images[5]} index={5} />
          </div>
        </div>
      </div>
    </section>
  );
}
