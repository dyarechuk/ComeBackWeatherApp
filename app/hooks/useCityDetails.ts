'use client';

import { useMemo } from 'react';
import { useCitiesStore } from '@/app/store/citiesStore';

export function useCityDetails(cityId: string | undefined) {
	const cities = useCitiesStore((s) => s.cities);
	const hydrated = useCitiesStore((s) => s.hydrated);

	const city = useMemo(
		() => cities.find((c) => c.id === cityId),
		[cities, cityId]
	);

	const canFetch = hydrated && !!city;

	return { hydrated, city, canFetch };
}
