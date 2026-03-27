import { Client } from "@notionhq/client";
import type { NotionMovie, NotionBook, NotionRestaurant } from "./types";

const notion = new Client({ auth: process.env.NOTION_TOKEN });

/* eslint-disable @typescript-eslint/no-explicit-any */
type AnyProp = any;

function getRating(property: AnyProp): number {
  if (!property || property.type !== "select" || !property.select?.name)
    return 0;
  const stars: string = property.select.name;
  const count = (stars.match(/⭐/g) || []).length;
  return count || parseInt(stars, 10) || 0;
}

function getText(property: AnyProp): string {
  if (!property) return "";
  if (property.type === "rich_text")
    return (
      property.rich_text
        ?.map((t: { plain_text: string }) => t.plain_text)
        .join("") ?? ""
    );
  if (property.type === "title")
    return (
      property.title
        ?.map((t: { plain_text: string }) => t.plain_text)
        .join("") ?? ""
    );
  return "";
}

function getSelect(property: AnyProp): string {
  if (!property) return "";
  if (property.type === "select") return property.select?.name ?? "";
  if (property.type === "status") return property.status?.name ?? "";
  return "";
}

function getMultiSelect(property: AnyProp): string[] {
  if (!property || property.type !== "multi_select") return [];
  return (
    property.multi_select?.map((s: { name: string }) => s.name) ?? []
  );
}

function getDate(property: AnyProp): string | null {
  if (!property || property.type !== "date") return null;
  return property.date?.start ?? null;
}

function getUrl(property: AnyProp): string {
  if (!property) return "";
  if (property.type === "url") return property.url ?? "";
  if (property.type === "rich_text")
    return (
      property.rich_text
        ?.map((t: { plain_text: string }) => t.plain_text)
        .join("") ?? ""
    );
  return "";
}

async function queryDatabase(databaseId: string) {
  // Notion SDK v5 uses dataSources.query instead of databases.query
  const response = await notion.dataSources.query({
    data_source_id: databaseId,
    page_size: 100,
  });
  return response.results;
}

function getProps(page: any): Record<string, AnyProp> {
  return page.properties ?? {};
}

function getTitle(props: Record<string, AnyProp>): string {
  for (const key of ["Name", "Title", "title"]) {
    if (props[key]) {
      const val = getText(props[key]);
      if (val) return val;
    }
  }
  for (const key of Object.keys(props)) {
    if (props[key]?.type === "title") return getText(props[key]);
  }
  return "";
}

export async function fetchMoviesAndTV(): Promise<NotionMovie[]> {
  const databaseId = process.env.NOTION_MOVIES_TV_DB;
  if (!databaseId) throw new Error("NOTION_MOVIES_TV_DB not set");

  const results = await queryDatabase(databaseId);

  return results.map((page: any) => {
    const props = getProps(page);
    const medium = getSelect(props["Medium"]).toLowerCase();
    return {
      id: page.id,
      title: getTitle(props),
      type: (medium === "tv" ? "tv" : "movie") as "movie" | "tv",
      tldr: getText(props["TLDR"]),
      rating: getRating(props["Rating"]),
      tags: getMultiSelect(props["Tags"]),
      director: getText(props["Director / Creator"]),
      dateFinished: getDate(props["Date finished"]),
      medium: getSelect(props["Medium"]),
      platform: getSelect(props["Platform"]),
      status: getSelect(props["Status"]),
    };
  });
}

export async function fetchBooks(): Promise<NotionBook[]> {
  const databaseId = process.env.NOTION_BOOKS_DB;
  if (!databaseId) throw new Error("NOTION_BOOKS_DB not set");

  const results = await queryDatabase(databaseId);

  return results.map((page: any) => {
    const props = getProps(page);
    return {
      id: page.id,
      title: getTitle(props),
      type: "book" as const,
      status: getSelect(props["Status"]),
      rating: getRating(props["Rating"]),
      author: getText(props["Author"]),
      startDate: getDate(props["Start"]),
      finishDate: getDate(props["Finish"]),
      link: getUrl(props["Link"]),
      tags: getMultiSelect(props["Tags"]),
      format: getSelect(props["Format"]),
    };
  });
}

export async function fetchRestaurants(): Promise<NotionRestaurant[]> {
  const databaseId = process.env.NOTION_RESTAURANTS_DB;
  if (!databaseId) throw new Error("NOTION_RESTAURANTS_DB not set");

  const results = await queryDatabase(databaseId);

  return results.map((page: any) => {
    const props = getProps(page);
    return {
      id: page.id,
      title: getTitle(props),
      type: "restaurant" as const,
      cuisine: getMultiSelect(props["Cuisine"]),
      link: getUrl(props["Link"]),
      location: getSelect(props["Location"]),
      rating: getRating(props["Rating"]),
    };
  });
}

export async function fetchAllNotionData() {
  const [moviesAndTV, books, restaurants] = await Promise.all([
    fetchMoviesAndTV(),
    fetchBooks(),
    fetchRestaurants(),
  ]);

  return {
    movies: moviesAndTV.filter((item) => item.type === "movie"),
    tv: moviesAndTV.filter((item) => item.type === "tv"),
    books,
    restaurants,
  };
}
