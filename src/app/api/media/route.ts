import { NextResponse } from "next/server";
import { searchMovie, searchTV } from "@/lib/tmdb";
import { searchBook } from "@/lib/googleBooks";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title");
  const type = searchParams.get("type") as "movie" | "tv" | "book" | null;

  if (!title || !type) {
    return NextResponse.json(
      { error: "Missing title or type parameter" },
      { status: 400 }
    );
  }

  try {
    let result;
    switch (type) {
      case "movie":
        result = await searchMovie(title);
        break;
      case "tv":
        result = await searchTV(title);
        break;
      case "book":
        result = await searchBook(title);
        break;
      default:
        return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    if (!result) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Media search error:", error);
    return NextResponse.json(
      { error: "Failed to search media" },
      { status: 500 }
    );
  }
}
