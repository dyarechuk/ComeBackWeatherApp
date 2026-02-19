'use client';

import { useMemo } from 'react';
import { useCitiesStore } from '@/app/store/citiesStore';

export const useHomePage = () => {
	const cities = useCitiesStore((state) => state.cities);
	const hydrated = useCitiesStore((state) => state.hydrated);

	const hasCities = cities.length > 0;

	const sortedCities = useMemo(() => {
		return cities;
	}, [cities]);

	return {
		cities: sortedCities,
		hydrated,
		hasCities,
	};
};
