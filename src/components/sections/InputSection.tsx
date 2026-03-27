"use client";

import { motion } from "framer-motion";
import CategoryTabs from "@/components/ui/CategoryTabs";
import SearchInput from "@/components/ui/SearchInput";
import DragDropZone from "@/components/ui/DragDropZone";
import type { MediaType, NotionItem } from "@/lib/types";

interface InputSectionProps {
  category: MediaType;
  onCategoryChange: (category: MediaType) => void;
  selectedItems: string[];
  onAddItem: (title: string) => void;
  onRemoveItem: (title: string) => void;
  notionItems: NotionItem[];
  onSubmit: () => void;
  isLoading: boolean;
}

export default function InputSection({
  category,
  onCategoryChange,
  selectedItems,
  onAddItem,
  onRemoveItem,
  notionItems,
  onSubmit,
  isLoading,
}: InputSectionProps) {
  // Filter notion items to current category
  const filteredItems = notionItems.filter((item) => {
    if (category === "movie") return item.type === "movie";
    if (category === "tv") return item.type === "tv";
    if (category === "book") return item.type === "book";
    if (category === "restaurant") return item.type === "restaurant";
    return false;
  });

  const categoryLabels: Record<MediaType, string> = {
    movie: "movies",
    tv: "TV shows",
    book: "books",
    restaurant: "restaurants",
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20">
      <div className="w-full max-w-2xl mx-auto px-6 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-3"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            What have you been into lately?
          </h2>
          <p className="text-white/40 text-base">
            Add a few {categoryLabels[category]} you&apos;ve enjoyed recently
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          <CategoryTabs selected={category} onSelect={onCategoryChange} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-4"
        >
          <SearchInput
            items={filteredItems}
            onSelect={(title) => {
              if (!selectedItems.includes(title)) onAddItem(title);
            }}
            placeholder={`Search your ${categoryLabels[category]} or type a new title...`}
          />

          <DragDropZone
            selectedItems={selectedItems}
            onRemove={onRemoveItem}
            onDrop={(title) => {
              if (!selectedItems.includes(title)) onAddItem(title);
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onSubmit}
            disabled={selectedItems.length === 0 || isLoading}
            className="px-10 py-4 rounded-full font-semibold text-base transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-30 bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-500/25"
          >
            {isLoading
              ? "Finding recommendations..."
              : `Get Recommendations (${selectedItems.length})`}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
