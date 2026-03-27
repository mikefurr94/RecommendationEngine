import Anthropic from "@anthropic-ai/sdk";
import type { MediaType, NotionData, Recommendation } from "./types";

const anthropic = new Anthropic();

function buildPrompt(
  category: MediaType,
  recentFavorites: string[],
  notionData: NotionData
): string {
  let existingItems: string;

  switch (category) {
    case "movie":
      existingItems = notionData.movies
        .map(
          (m) =>
            `- "${m.title}" (${m.rating}★) — Tags: ${m.tags.join(", ")} — Director: ${m.director}${m.tldr ? ` — TLDR: ${m.tldr}` : ""}`
        )
        .join("\n");
      break;
    case "tv":
      existingItems = notionData.tv
        .map(
          (m) =>
            `- "${m.title}" (${m.rating}★) — Tags: ${m.tags.join(", ")} — Creator: ${m.director}${m.tldr ? ` — TLDR: ${m.tldr}` : ""}`
        )
        .join("\n");
      break;
    case "book":
      existingItems = notionData.books
        .map(
          (b) =>
            `- "${b.title}" by ${b.author} (${b.rating}★) — Tags: ${b.tags.join(", ")}`
        )
        .join("\n");
      break;
    case "restaurant":
      existingItems = notionData.restaurants
        .map(
          (r) =>
            `- "${r.title}" (${r.rating}★) — Cuisine: ${r.cuisine.join(", ")} — Location: ${r.location}`
        )
        .join("\n");
      break;
  }

  const categoryLabel = {
    movie: "movies",
    tv: "TV shows",
    book: "books",
    restaurant: "restaurants",
  }[category];

  return `You are a recommendation engine. The user has a collection of ${categoryLabel} they've enjoyed. Based on their taste and what they've been into recently, suggest 6 new ${categoryLabel} they haven't listed.

## User's existing ${categoryLabel}:
${existingItems || "No existing items found."}

## What they've been enjoying recently:
${recentFavorites.map((f) => `- ${f}`).join("\n")}

## Instructions:
- Recommend 6 ${categoryLabel} that match their taste profile
- Consider their preferences for genres, style, and themes
- Don't recommend anything already in their collection
- For each recommendation, explain in 1-2 sentences WHY they'd enjoy it based on their specific taste
- Be specific and enthusiastic — make them excited to check these out

Respond with a JSON array only. Each item should have:
${category === "restaurant"
  ? `{ "title": "Restaurant Name", "reason": "Why they'd love it", "cuisine": "Type of food", "location": "City/area if known" }`
  : `{ "title": "Title", "reason": "Why they'd love it", "year": 2024, "genre": "Genre" }`
}`;
}

export async function getRecommendations(
  category: MediaType,
  recentFavorites: string[],
  notionData: NotionData
): Promise<Recommendation[]> {
  const prompt = buildPrompt(category, recentFavorites, notionData);

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2048,
    messages: [{ role: "user", content: prompt }],
  });

  const text = message.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("");

  // Extract JSON array from response
  const jsonMatch = text.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    throw new Error("Failed to parse recommendations from Claude response");
  }

  const parsed = JSON.parse(jsonMatch[0]) as Array<{
    title: string;
    reason: string;
    year?: number;
    genre?: string;
    cuisine?: string;
    location?: string;
  }>;

  return parsed.map((item) => ({
    title: item.title,
    type: category,
    reason: item.reason,
    year: item.year,
    genre: item.genre,
    cuisine: item.cuisine,
    location: item.location,
  }));
}
