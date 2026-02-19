'use client';

import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { City } from '@/app/store/citiesStore';
import { getCurrentWeather, getHourlyToday } from '@/app/lib/queries';

export function useCityWeather(city: City | undefined, canFetch: boolean) {
	const currentQ = useQuery({
		queryKey: ['current', city?.lat, city?.lon],
		queryFn: () => getCurrentWeather(city!.lat, city!.lon),
		enabled: canFetch,
		staleTime: 60_000,
		refetchOnWindowFocus: false,
	});

	const hourlyQ = useQuery({
		queryKey: ['hourly', city?.lat, city?.lon],
		queryFn: () => getHourlyToday(city!.lat, city!.lon),
		enabled: canFetch,
		staleTime: 10 * 60_000,
		refetchOnWindowFocus: false,
	});

	const minMax = useMemo(() => {
		if (!hourlyQ.data?.length) return null;
		const temps = hourlyQ.data.map((p) => p.temp);
		return { min: Math.min(...temps), max: Math.max(...temps) };
	}, [hourlyQ.data]);

	return { currentQ, hourlyQ, minMax };
}
