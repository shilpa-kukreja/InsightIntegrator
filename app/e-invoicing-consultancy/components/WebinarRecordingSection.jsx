"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function WebinarRecordingSection({
  thumbnailSrc = "/youtube/image.png",
  videoUrl = "https://www.youtube.com/embed/svqhWHi_7Rg?si=dv3bRGV933vcQKFa",
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract a YouTube video ID from the embed URL so we can build a reliable
  // fallback thumbnail if the local thumbnail image fails to load.
  const videoId = videoUrl.match(
    /(?:youtube\.com\/embed\/|youtu\.be\/|youtube\.com\/watch\?v=)([A-Za-z0-9_-]{11})/
  )?.[1];

  const fallbackThumb = videoId
    ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
    : thumbnailSrc;

  return (
    <section
      id="webinar"
      aria-labelledby="webinar-heading"
      className="relative overflow-hidden bg-gray-50 py-8 sm:py-12"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">
              <span className="h-[2px] w-4 rounded-full bg-[#4f2e80]" />
              <span>E-Invoicing in the UAE</span>
            </div>

            <h2
              id="webinar-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
            >
              Webinar recording:{" "}
              <span className="text-[#4f2e80]">e-Invoicing in the UAE</span>{" "}
              in simple terms
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Webinar Recording (January 28, 2026): &ldquo;E-Invoicing in the
              UAE Explained — For Businesses and Accountants.&rdquo; Learn who
              is affected by the mandate and which transactions or entities
              qualify for exemptions.
            </p>
          </motion.div>

          {/* Right Column: Framed Video Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[30px] border border-slate-200/70 bg-slate-50/90 p-3 shadow-sm sm:p-5">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
                {isPlaying ? (
                  <iframe
                    src={videoUrl}
                    title="Webinar recording: e-Invoicing in the UAE"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    aria-label="Play webinar recording"
                    className="group relative block h-full w-full cursor-pointer overflow-hidden text-left"
                  >
                    {/* Thumbnail Image with fallback so it never shows pure black */}
                    <img
                      src={thumbnailSrc}
                      alt="Webinar recording: e-Invoicing in the UAE"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.src !== fallbackThumb) {
                          img.src = fallbackThumb;
                        }
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />

                    {/* Subtle Dark Overlay */}
                    <div className="absolute inset-0 bg-black/15 transition-colors duration-200 group-hover:bg-black/25" />

                    {/* Centered Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-20 items-center justify-center rounded-2xl bg-[#1b102c]/85 text-white shadow-xl backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-[#4f2e80]">
                        <Play size={24} className="ml-0.5 fill-white" />
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}