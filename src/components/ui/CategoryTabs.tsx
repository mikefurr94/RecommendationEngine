"use client";

import { motion } from "framer-motion";
import type { MediaType } from "@/lib/types";

const categories: { key: MediaType; label: string; emoji: string }[] = [
  { key: "movie", label: "Movies", emoji: "🎬" },
  { key: "tv", label: "TV Shows", emoji: "📺" },
  { key: "book", label: "Books", emoji: "📚" },
  { key: "restaurant", label: "Restaurants", emoji: "🍽️" },
];

interface CategoryTabsProps {
  selected: MediaType;
  onSelect: (category: MediaType) => void;
}

export default function CategoryTabs({ selected, onSelect }: CategoryTabsProps) {
  return (
    <div className="flex gap-2 p-1 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
      {categories.map((cat) => (
        <button
          key={cat.key}
          onClick={() => onSelect(cat.key)}
          className="relative px-5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer"
          style={{ color: selected === cat.key ? "#fff" : "rgba(255,255,255,0.5)" }}
        >
          {selected === cat.key && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 rounded-xl bg-white/15 backdrop-blur-md"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">
            {cat.emoji} {cat.label}
          </span>
        </button>
      ))}
    </div>
  );
}
