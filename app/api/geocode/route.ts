import { NextResponse } from 'next/server';

type GeoItem = {
	name: string;
	local_names?: Record<string, string>;
	lat: number;
	lon: number;
	country: string;
	state?: string;
};

export const GET = async (request: Request) => {
	const apiKey = process.env.OPENWEATHER_API_KEY;

	if (!apiKey) {
		return NextResponse.json(
			{ error: 'Missing OPENWEATHER_API_KEY' },
			{ status: 500 }
		);
	}

	const { searchParams } = new URL(request.url);

	const rawQuery = searchParams.get('query')?.trim();
	const rawLimit = Number(searchParams.get('limit') ?? '5');

	if (!rawQuery) {
		return NextResponse.json({ error: 'query is required' }, { status: 400 });
	}

	const limit = Math.min(Math.max(rawLimit, 1), 10);

	const url = new URL('https://api.openweathermap.org/geo/1.0/direct');
	url.searchParams.set('q', rawQuery);
	url.searchParams.set('limit', String(limit));
	url.searchParams.set('appid', apiKey);

	const response = await fetch(url.toString(), {
		next: { revalidate: 60 * 60 },
	});

	if (!response.ok) {
		return NextResponse.json(
			{ error: 'Geocode request failed' },
			{ status: response.status }
		);
	}

	const data = (await response.json()) as GeoItem[];

	const normalized = data.map((item) => ({
		name: item.local_names?.uk || item.name,
		name_en: item.local_names?.en || item.name,
		country: item.country,
		state: item.state,
		lat: item.lat,
		lon: item.lon,
	}));

	return NextResponse.json(normalized, {
		headers: {
			'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400',
		},
	});
};
