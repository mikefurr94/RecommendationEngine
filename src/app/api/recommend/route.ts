import { NextResponse } from "next/server";
import { getRecommendations } from "@/lib/claude";
import { fetchAllNotionData } from "@/lib/notion";
import { searchMovie, searchTV } from "@/lib/tmdb";
import { searchBook } from "@/lib/googleBooks";
import { searchRestaurant } from "@/lib/googlePlaces";
import type { MediaType, Recommendation } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const { recentFavorites, category } = (await request.json()) as {
      recentFavorites: string[];
      category: MediaType;
    };

    if (!recentFavorites?.length || !category) {
      return NextResponse.json(
        { error: "Missing recentFavorites or category" },
        { status: 400 }
      );
    }

    // Fetch Notion data and get Claude recommendations in parallel
    const notionData = await fetchAllNotionData();
    const recommendations = await getRecommendations(
      category,
      recentFavorites,
      notionData
    );

    // Enrich recommendations with posters/covers/photos
    const enriched = await Promise.all(
      recommendations.map(async (rec: Recommendation) => {
        try {
          switch (category) {
            case "movie": {
              const media = await searchMovie(rec.title);
              return {
                ...rec,
                posterUrl: media?.posterUrl ?? null,
                year: media?.year ?? rec.year,
                externalUrl: media?.externalUrl,
              };
            }
            case "tv": {
              const media = await searchTV(rec.title);
              return {
                ...rec,
                posterUrl: media?.posterUrl ?? null,
                year: media?.year ?? rec.year,
                externalUrl: media?.externalUrl,
              };
            }
            case "book": {
              const book = await searchBook(rec.title);
              return {
                ...rec,
                posterUrl: book?.coverUrl ?? null,
                year: book?.year ?? rec.year,
                externalUrl: book?.externalUrl,
              };
            }
            case "restaurant": {
              const place = await searchRestaurant(
                rec.title,
                rec.location
              );
              return {
                ...rec,
                posterUrl: place?.photoUrl ?? null,
                externalUrl: place?.mapsUrl,
                location: place?.address ?? rec.location,
              };
            }
            default:
              return rec;
          }
        } catch {
          return rec; // Return without enrichment if API fails
        }
      })
    );

    return NextResponse.json({ recommendations: enriched });
  } catch (error) {
    console.error("Recommendation error:", error);
    return NextResponse.json(
      { error: "Failed to generate recommendations" },
      { status: 500 }
    );
  }
}
