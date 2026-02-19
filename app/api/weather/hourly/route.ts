import { NextResponse } from "next/server";

type OWForecast = {
  list: Array<{
    dt: number;
    main: { temp: number };
    dt_txt: string;
  }>;
  city: { timezone: number };
};

export const GET = async (request: Request) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing OPENWEATHER_API_KEY" },
      { status: 500 },
    );
  }

  const { searchParams } = new URL(request.url);
  const latitude = Number(searchParams.get("lat"));
  const longitude = Number(searchParams.get("lon"));

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return NextResponse.json(
      { error: "lat and lon are required" },
      { status: 400 },
    );
  }

  const url = new URL("https://api.openweathermap.org/data/2.5/forecast");
  url.searchParams.set("lat", String(latitude));
  url.searchParams.set("lon", String(longitude));
  url.searchParams.set("appid", apiKey);
  url.searchParams.set("units", "metric");
  url.searchParams.set("lang", "uk");

  const response = await fetch(url.toString(), {
    next: { revalidate: 10 * 60 },
  });

  if (!response.ok) {
    const detailsText = await response.text().catch(() => "");
    return NextResponse.json(
      { error: "Forecast request failed", details: detailsText },
      { status: response.status },
    );
  }

  const data = (await response.json()) as OWForecast;

  const points = (data.list ?? [])
    .slice(0, 8) // 8 * 3h = 24h
    .map((item) => ({ ts: item.dt, temp: item.main.temp }));

  return NextResponse.json(points, {
    headers: {
      "Cache-Control": "s-maxage=600, stale-while-revalidate=3600",
    },
  });
};
