'use client';

import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { useCitiesStore } from '@/app/store/citiesStore';

export function useCityActions() {
	const router = useRouter();
	const removeCity = useCitiesStore((s) => s.removeCity);

	const removeAndGoHome = (id: string) => {
		removeCity(id);
		toast.success('Місто видалено', { toastId: `city-removed:${id}` });
		router.push('/');
	};

	return { removeAndGoHome };
}
