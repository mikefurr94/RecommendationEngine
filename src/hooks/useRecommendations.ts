"use client";

import { useState } from "react";
import type { MediaType, Recommendation } from "@/lib/types";

export function useRecommendations() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function getRecommendations(
    recentFavorites: string[],
    category: MediaType
  ) {
    setLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recentFavorites, category }),
      });

      if (!res.ok) throw new Error("Failed to get recommendations");

      const json = await res.json();
      setRecommendations(json.recommendations);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to get recommendations"
      );
    } finally {
      setLoading(false);
    }
  }

  return { recommendations, loading, error, getRecommendations };
}
