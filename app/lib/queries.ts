import { HourlyPoint } from '../types/weather';
import { apiGet } from './api';

export type CurrentWeather = {
	temp: number;
	feels_like: number;
	description: string;
	icon: string;
	humidity: number;
	wind_speed: number;
};

const buildUrl = (base: string, params: Record<string, string | number>) => {
	const search = new URLSearchParams(
		Object.entries(params).map(([k, v]) => [k, String(v)])
	);

	return `${base}?${search.toString()}`;
};

export const getCurrentWeather = (lat: number, lon: number) =>
	apiGet<CurrentWeather>(buildUrl('/api/weather/current', { lat, lon }));

export const getHourlyToday = (lat: number, lon: number) =>
	apiGet<HourlyPoint[]>(buildUrl('/api/weather/hourly', { lat, lon }));
