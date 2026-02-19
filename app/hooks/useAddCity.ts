'use client';

import { useCallback, useState } from 'react';
import { toast } from 'react-toastify';
import { useCitiesStore } from '@/app/store/citiesStore';
import { makeCityId } from '@/app/lib/cityId';

export type GeoItem = {
	name: string;
	name_en: string;
	country: string;
	lat: number;
	lon: number;
	state?: string;
};

export const useAddCity = () => {
	const addCity = useCitiesStore((state) => state.addCity);

	const [query, setQuery] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);

	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const submit = useCallback(async () => {
		const trimmedQuery = query.trim();
		if (!trimmedQuery) return { ok: false as const };

		setIsSubmitting(true);
		setErrorMessage(null);

		try {
			const response = await fetch(
				`/api/geocode?query=${encodeURIComponent(trimmedQuery)}`
			);

			if (!response.ok) throw new Error('geocode failed');

			const items = (await response.json()) as GeoItem[];

			if (!items.length) {
				setErrorMessage(null);
				toast.error('Місто не знайдено', {
					toastId: `city-not-found:${trimmedQuery}`,
				});
				return { ok: false as const };
			}

			const bestMatch = items[0];

			const city = {
				id: makeCityId(
					bestMatch.name_en,
					bestMatch.country,
					bestMatch.lat,
					bestMatch.lon
				),
				name: bestMatch.name,
				country: bestMatch.country,
				lat: bestMatch.lat,
				lon: bestMatch.lon,
			};

			const wasAdded = addCity(city);

			if (wasAdded) {
				toast.success('Місто додано', { toastId: `city-added:${city.id}` });
			} else {
				toast.info('Місто вже додано', { toastId: `city-exists:${city.id}` });
			}

			setQuery('');
			return { ok: true as const };
		} catch {
			setErrorMessage(null);
			toast.error('Не вдалося додати місто', { toastId: 'city-add-failed' });
			return { ok: false as const };
		} finally {
			setIsSubmitting(false);
		}
	}, [addCity, query]);

	return {
		query,
		setQuery,
		isSubmitting,
		errorMessage,
		submit,
	};
};
