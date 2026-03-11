import { NextRequest, NextResponse } from "next/server";

// West Rushville, OH approximate center coordinates
const WEST_RUSHVILLE_LNG = -82.4338;
const WEST_RUSHVILLE_LAT = 39.8395;

// Bounding box around Fairfield County / West Rushville area (~15 mile radius)
const BBOX = "-82.65,39.70,-82.20,39.97";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");

  if (!query || query.trim().length < 2) {
    return NextResponse.json({ suggestions: [] });
  }

  const token = process.env.MAPBOX_ACCESS_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: "Address lookup is not configured" },
      { status: 503 }
    );
  }

  const encoded = encodeURIComponent(query.trim());
  const url =
    `https://api.mapbox.com/geocoding/v5/mapbox.places/${encoded}.json` +
    `?access_token=${token}` +
    `&types=address` +
    `&country=US` +
    `&proximity=${WEST_RUSHVILLE_LNG},${WEST_RUSHVILLE_LAT}` +
    `&bbox=${BBOX}` +
    `&limit=5`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      return NextResponse.json(
        { error: "Address lookup failed" },
        { status: 502 }
      );
    }

    const data = await res.json();
    const suggestions = (data.features ?? []).map(
      (f: {
        place_name: string;
        id: string;
        context?: Array<{ id: string; text: string; short_code?: string }>;
      }) => {
        const context: Array<{
          id: string;
          text: string;
          short_code?: string;
        }> = f.context ?? [];
        const postcode =
          context.find((c) => c.id.startsWith("postcode"))?.text ?? "";
        const city =
          context.find((c) => c.id.startsWith("place"))?.text ?? "";
        const region =
          context.find((c) => c.id.startsWith("region"))?.short_code ?? "";

        // Accept both "West Rushville" and "Rushville" — Google/Mapbox lists
        // some WR addresses under just "Rushville". Zip 43347 is the safest anchor.
        const inServiceArea =
          postcode === "43347" ||
          (city.toLowerCase().includes("rushville") &&
            region.toUpperCase() === "US-OH");

        return {
          place_name: f.place_name,
          id: f.id,
          inServiceArea,
        };
      }
    );

    return NextResponse.json({ suggestions });
  } catch {
    return NextResponse.json(
      { error: "Address lookup failed" },
      { status: 502 }
    );
  }
}
