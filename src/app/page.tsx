"use client";

import { useState, useRef } from "react";
import HeroSection from "@/components/sections/HeroSection";
import InputSection from "@/components/sections/InputSection";
import ResultsSection from "@/components/sections/ResultsSection";
import DetailModal from "@/components/sections/DetailModal";
import LoadingOrb from "@/components/ui/LoadingOrb";
import { useNotionData } from "@/hooks/useNotionData";
import { useRecommendations } from "@/hooks/useRecommendations";
import type { MediaType, NotionItem } from "@/lib/types";

export default function Home() {
  const [category, setCategory] = useState<MediaType>("movie");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [selectedRecIndex, setSelectedRecIndex] = useState<number | null>(null);

  const inputRef = useRef<HTMLDivElement>(null);

  const { data: notionData, loading: notionLoading } = useNotionData();
  const {
    recommendations,
    loading: recLoading,
    getRecommendations,
  } = useRecommendations();

  // Combine all notion items for search
  const allNotionItems: NotionItem[] = notionData
    ? [
        ...notionData.movies,
        ...notionData.tv,
        ...notionData.books,
        ...notionData.restaurants,
      ]
    : [];

  function handleStart() {
    inputRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  function handleCategoryChange(newCategory: MediaType) {
    setCategory(newCategory);
    setSelectedItems([]);
  }

  function handleSubmit() {
    if (selectedItems.length === 0) return;
    getRecommendations(selectedItems, category);
  }

  return (
    <main className="relative bg-black min-h-screen">
      <HeroSection onStart={handleStart} />

      <div ref={inputRef}>
        <InputSection
          category={category}
          onCategoryChange={handleCategoryChange}
          selectedItems={selectedItems}
          onAddItem={(title) =>
            setSelectedItems((prev) => [...prev, title])
          }
          onRemoveItem={(title) =>
            setSelectedItems((prev) => prev.filter((t) => t !== title))
          }
          notionItems={allNotionItems}
          onSubmit={handleSubmit}
          isLoading={recLoading}
        />
      </div>

      {/* Loading state */}
      {recLoading && (
        <section className="py-10">
          <LoadingOrb />
        </section>
      )}

      {/* Results */}
      {recommendations.length > 0 && !recLoading && (
        <ResultsSection
          recommendations={recommendations}
          onSelectRecommendation={setSelectedRecIndex}
        />
      )}

      {/* Notion loading indicator */}
      {notionLoading && (
        <div className="fixed bottom-6 right-6 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full text-xs text-white/40 border border-white/10">
          Loading your library...
        </div>
      )}

      {/* Detail modal */}
      <DetailModal
        recommendation={
          selectedRecIndex !== null ? recommendations[selectedRecIndex] : null
        }
        onClose={() => setSelectedRecIndex(null)}
      />
    </main>
  );
}
