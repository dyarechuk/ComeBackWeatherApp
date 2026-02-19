'use client';

import { useCallback } from 'react';
import { toast } from 'react-toastify';
import { useQuery } from '@tanstack/react-query';
import type { City } from '@/app/store/citiesStore';
import { useCitiesStore } from '@/app/store/citiesStore';
import { getCurrentWeather } from '@/app/lib/queries';

export const useCityCard = (city: City) => {
	const removeCity = useCitiesStore((state) => state.removeCity);

	const currentWeatherQuery = useQuery({
		queryKey: ['current', city.lat, city.lon],
		queryFn: () => getCurrentWeather(city.lat, city.lon),
		staleTime: 60_000,
		refetchOnWindowFocus: false,
	});

	const refreshNow = useCallback(() => {
		void currentWeatherQuery.refetch();
	}, [currentWeatherQuery]);

	const remove = useCallback(() => {
		removeCity(city.id);
		toast.success('Місто видалено', { toastId: `city-removed:${city.id}` });
	}, [removeCity, city.id]);

	return {
		currentWeatherQuery,
		refreshNow,
		remove,
	};
};
