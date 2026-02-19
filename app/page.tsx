'use client';

import { AddCityForm } from '@/app/components/AddCityForm';
import { CityCard } from '@/app/components/CityCard';
import { useHomePage } from '@/app/hooks/useHomePage';

export default function HomePage() {
	const { cities, hydrated, hasCities } = useHomePage();

	return (
		<main className="mx-auto max-w-4xl p-4">
			<div className="mb-4 flex items-center justify-between gap-3">
				<h1 className="text-xl font-semibold">Погода в містах</h1>
			</div>

			<AddCityForm />

			{!hydrated ? (
				<div className="mt-4 rounded-2xl border p-4 text-sm text-gray-600">
					Завантаження…
				</div>
			) : hasCities ? (
				<div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
					{cities.map((city) => (
						<CityCard key={city.id} city={city} />
					))}
				</div>
			) : (
				<p className="mt-6 text-sm text-gray-500">
					Додай перше місто, щоб побачити погоду.
				</p>
			)}
		</main>
	);
}
