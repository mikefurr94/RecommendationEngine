const PLACES_BASE = "https://places.googleapis.com/v1";

export interface PlaceResult {
  name: string;
  address: string;
  rating: number | null;
  priceLevel: string;
  photoUrl: string | null;
  mapsUrl: string;
  cuisine: string;
}

export async function searchRestaurant(
  query: string,
  location?: string
): Promise<PlaceResult | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return null;

  const searchQuery = location ? `${query} restaurant ${location}` : `${query} restaurant`;

  const res = await fetch(`${PLACES_BASE}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask":
        "places.displayName,places.formattedAddress,places.rating,places.priceLevel,places.photos,places.googleMapsUri,places.primaryType",
    },
    body: JSON.stringify({ textQuery: searchQuery, maxResultCount: 1 }),
  });

  if (!res.ok) return null;

  const data = await res.json();
  const place = data.places?.[0];
  if (!place) return null;

  let photoUrl: string | null = null;
  if (place.photos?.[0]?.name) {
    photoUrl = `${PLACES_BASE}/${place.photos[0].name}/media?maxHeightPx=400&maxWidthPx=400&key=${apiKey}`;
  }

  const priceLevels: Record<string, string> = {
    PRICE_LEVEL_FREE: "Free",
    PRICE_LEVEL_INEXPENSIVE: "$",
    PRICE_LEVEL_MODERATE: "$$",
    PRICE_LEVEL_EXPENSIVE: "$$$",
    PRICE_LEVEL_VERY_EXPENSIVE: "$$$$",
  };

  return {
    name: place.displayName?.text ?? query,
    address: place.formattedAddress ?? "",
    rating: place.rating ?? null,
    priceLevel: priceLevels[place.priceLevel] ?? "",
    photoUrl,
    mapsUrl: place.googleMapsUri ?? "",
    cuisine: place.primaryType ?? "",
  };
}
