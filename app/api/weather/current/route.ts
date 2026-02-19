import { NextResponse } from 'next/server';

type OWCurrent = {
	weather: Array<{ description: string; icon: string }>;
	main: { temp: number; feels_like: number; humidity: number };
	wind: { speed: number };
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

	const latitudeRaw = searchParams.get('lat');
	const longitudeRaw = searchParams.get('lon');

	const latitude = Number(latitudeRaw);
	const longitude = Number(longitudeRaw);

	const isLatitudeValid = Number.isFinite(latitude);
	const isLongitudeValid = Number.isFinite(longitude);

	if (!isLatitudeValid || !isLongitudeValid) {
		return NextResponse.json(
			{ error: 'lat and lon are required and must be numbers' },
			{ status: 400 }
		);
	}

	const url = new URL('https://api.openweathermap.org/data/2.5/weather');
	url.searchParams.set('lat', String(latitude));
	url.searchParams.set('lon', String(longitude));
	url.searchParams.set('appid', apiKey);
	url.searchParams.set('units', 'metric');
	url.searchParams.set('lang', 'uk');

	const response = await fetch(url.toString(), {
		next: { revalidate: 60 },
	});

	if (!response.ok) {
		const detailsText = await response.text().catch(() => '');

		return NextResponse.json(
			{
				error: 'Current weather request failed',
				status: response.status,
				details: detailsText,
			},
			{ status: response.status }
		);
	}

	const data = (await response.json()) as OWCurrent;
	const firstWeatherItem = data.weather?.[0];

	return NextResponse.json(
		{
			temp: data.main.temp,
			feels_like: data.main.feels_like,
			humidity: data.main.humidity,
			wind_speed: data.wind.speed,
			description: firstWeatherItem?.description ?? '—',
			icon: firstWeatherItem?.icon ?? '',
		},
		{
			headers: {
				'Cache-Control': 's-maxage=60, stale-while-revalidate=300',
			},
		}
	);
};
