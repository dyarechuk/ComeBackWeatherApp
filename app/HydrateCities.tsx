'use client';

import { useEffect } from 'react';
import { useCitiesStore } from './store/citiesStore';

export const HydrateCities = () => {
	const hydrate = useCitiesStore((state) => state.hydrate);

	useEffect(() => {
		hydrate();
	}, [hydrate]);

	return null;
};
