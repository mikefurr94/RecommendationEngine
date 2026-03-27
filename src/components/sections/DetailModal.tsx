"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import type { Recommendation } from "@/lib/types";

interface DetailModalProps {
  recommendation: Recommendation | null;
  onClose: () => void;
}

export default function DetailModal({
  recommendation,
  onClose,
}: DetailModalProps) {
  if (!recommendation) return null;

  const { title, posterUrl, year, genre, cuisine, location, reason, externalUrl, type } =
    recommendation;

  return (
    <AnimatePresence>
      {recommendation && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg md:max-h-[85vh] z-50 overflow-y-auto rounded-3xl bg-zinc-900/95 border border-white/10 shadow-2xl"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              ✕
            </button>

            {/* Poster */}
            <div className="relative aspect-[16/9] bg-gradient-to-br from-violet-900/30 to-indigo-900/30 overflow-hidden rounded-t-3xl">
              {posterUrl ? (
                <Image
                  src={posterUrl}
                  alt={title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-6xl text-white/10">
                  {type === "movie"
                    ? "🎬"
                    : type === "tv"
                      ? "📺"
                      : type === "book"
                        ? "📚"
                        : "🍽️"}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/95 via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="p-6 -mt-8 relative space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-white leading-tight">
                  {title}
                </h2>
                <div className="flex items-center gap-2 mt-1 text-sm text-white/40">
                  {year && <span>{year}</span>}
                  {(genre || cuisine) && (
                    <>
                      {year && <span>·</span>}
                      <span>{genre || cuisine}</span>
                    </>
                  )}
                  {location && (
                    <>
                      <span>·</span>
                      <span>{location}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <p className="text-sm text-violet-300/80 font-medium mb-1">
                  Why you&apos;ll love this
                </p>
                <p className="text-base text-white/70 leading-relaxed">
                  {reason}
                </p>
              </div>

              {externalUrl && (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-sm text-white/70 hover:text-white transition-colors"
                >
                  {type === "restaurant" ? "View on Google Maps" : "View Details"}
                  <span className="text-xs">↗</span>
                </a>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
