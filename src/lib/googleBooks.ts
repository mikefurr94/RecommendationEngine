const BOOKS_BASE = "https://www.googleapis.com/books/v1";

interface VolumeInfo {
  title: string;
  authors?: string[];
  publishedDate?: string;
  description?: string;
  imageLinks?: {
    thumbnail?: string;
    smallThumbnail?: string;
  };
  infoLink?: string;
}

export interface BookResult {
  title: string;
  author: string;
  coverUrl: string | null;
  year: number | null;
  description: string;
  externalUrl: string;
}

export async function searchBook(title: string, author?: string): Promise<BookResult | null> {
  const apiKey = process.env.GOOGLE_BOOKS_API_KEY;
  if (!apiKey) return null;

  let query = title;
  if (author) query += `+inauthor:${author}`;

  const res = await fetch(
    `${BOOKS_BASE}/volumes?q=${encodeURIComponent(query)}&key=${apiKey}&maxResults=1`
  );
  if (!res.ok) return null;

  const data = await res.json();
  const item = data.items?.[0];
  if (!item) return null;

  const info: VolumeInfo = item.volumeInfo;
  // Google Books thumbnails use http — upgrade to https
  const coverUrl = info.imageLinks?.thumbnail?.replace("http://", "https://") ?? null;

  return {
    title: info.title ?? title,
    author: info.authors?.join(", ") ?? "",
    coverUrl,
    year: info.publishedDate
      ? parseInt(info.publishedDate.slice(0, 4), 10)
      : null,
    description: info.description ?? "",
    externalUrl: info.infoLink ?? `https://books.google.com/books?q=${encodeURIComponent(title)}`,
  };
}
