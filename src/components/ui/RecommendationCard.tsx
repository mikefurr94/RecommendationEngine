"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Recommendation } from "@/lib/types";

interface RecommendationCardProps {
  recommendation: Recommendation;
  index: number;
  onClick: () => void;
}

export default function RecommendationCard({
  recommendation,
  index,
  onClick,
}: RecommendationCardProps) {
  const { title, posterUrl, year, genre, cuisine, reason } = recommendation;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-colors">
        {/* Poster */}
        <div className="relative aspect-[2/3] bg-gradient-to-br from-white/5 to-white/0 overflow-hidden">
          {posterUrl ? (
            <Image
              src={posterUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-white/20 text-4xl">
              {recommendation.type === "movie"
                ? "🎬"
                : recommendation.type === "tv"
                  ? "📺"
                  : recommendation.type === "book"
                    ? "📚"
                    : "🍽️"}
            </div>
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        {/* Info */}
        <div className="p-4 space-y-2">
          <h3 className="font-semibold text-white text-base leading-tight line-clamp-2">
            {title}
          </h3>

          <div className="flex items-center gap-2 text-xs text-white/40">
            {year && <span>{year}</span>}
            {(genre || cuisine) && (
              <>
                {year && <span>·</span>}
                <span>{genre || cuisine}</span>
              </>
            )}
          </div>

          <p className="text-sm text-white/50 leading-relaxed line-clamp-3">
            {reason}
          </p>
        </div>

        {/* Hover glow */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background:
              "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(139, 92, 246, 0.06), transparent 40%)",
          }}
        />
      </div>
    </motion.div>
  );
}
