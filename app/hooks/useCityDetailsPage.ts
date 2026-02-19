'use client';

import { useParams } from 'next/navigation';
import { useCityDetails } from './useCityDetails';
import { useCityWeather } from './useCityWeather';
import { useCityActions } from './useCityActions';

export function useCityDetailsPage() {
	const params = useParams<{ id: string }>();
	const cityId = params?.id;

	const { hydrated, city, canFetch } = useCityDetails(cityId);
	const { currentQ, hourlyQ, minMax } = useCityWeather(city, canFetch);
	const { removeAndGoHome } = useCityActions();

	const view = !cityId
		? 'invalid'
		: !hydrated
			? 'loading'
			: !city
				? 'not_found'
				: 'ready';

	return {
		view,
		cityId,
		hydrated,
		city,
		canFetch,
		currentQ,
		hourlyQ,
		minMax,
		removeAndGoHome,
	} as const;
}
