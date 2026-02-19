'use client';

import Link from 'next/link';
import { HourlyChart } from '@/app/components/HourlyChart';
import { WeatherStatsGrid } from '@/app/components/WeatherStatsGrid';
import { Button } from '@/app/components/ui/Button';
import { useCityDetailsPage } from '@/app/hooks/useCityDetailsPage';

export default function CityDetailsPage() {
	const cityDetailsPageState = useCityDetailsPage();

	if (cityDetailsPageState.view === 'invalid') {
		return <main className="mx-auto max-w-4xl p-4">Некоректний URL.</main>;
	}

	if (cityDetailsPageState.view === 'loading') {
		return (
			<main className="mx-auto max-w-4xl p-4">
				<div className="rounded-2xl border p-4 text-sm text-gray-600">
					Завантаження…
				</div>
			</main>
		);
	}

	if (cityDetailsPageState.view === 'not_found') {
		return (
			<main className="mx-auto max-w-4xl p-4">
				<Link href="/" className="text-sm text-blue-600 hover:underline">
					← Назад
				</Link>

				<div className="mt-4 rounded-2xl border p-4">
					<div className="text-base font-semibold">Місто не знайдено</div>
				</div>
			</main>
		);
	}

	const selectedCity = cityDetailsPageState.city!;
	const currentWeatherData = cityDetailsPageState.currentQ.data;

	return (
		<main className="mx-auto max-w-4xl p-4">
			<div className="mb-4 flex items-center justify-between gap-3">
				<Link href="/" className="text-sm text-blue-600 hover:underline">
					← Назад
				</Link>

				<div className="flex gap-2">
					<Button
						onClick={() => cityDetailsPageState.currentQ.refetch()}
						loading={cityDetailsPageState.currentQ.isFetching}
						disabled={!cityDetailsPageState.canFetch}
					>
						Оновити зараз
					</Button>

					<Button
						variant="danger"
						onClick={() =>
							cityDetailsPageState.removeAndGoHome(selectedCity.id)
						}
					>
						Видалити місто
					</Button>
				</div>
			</div>

			<section className="rounded-2xl border p-4 shadow-sm">
				<div className="flex s items-start justify-between gap-3">
					<div>
						<h1 className="text-xl font-semibold">
							{selectedCity.name}, {selectedCity.country}
						</h1>
						<p className="mt-1 text-sm text-gray-600">
							Координати: {selectedCity.lat.toFixed(4)},{' '}
							{selectedCity.lon.toFixed(4)}
						</p>
					</div>

					{currentWeatherData?.icon ? (
						<div className=" bg-gray-400 rounded-xl">
							<img
								alt={currentWeatherData.description}
								className="h-12 w-12"
								src={`https://openweathermap.org/img/wn/${currentWeatherData.icon}@2x.png`}
							/>
						</div>
					) : null}
				</div>

				<div className="mt-4">
					{cityDetailsPageState.currentQ.isLoading && (
						<div className="text-sm text-gray-600">Завантаження погоди…</div>
					)}

					{cityDetailsPageState.currentQ.isError && (
						<div className="text-sm text-red-600">
							Не вдалося завантажити поточну погоду.
						</div>
					)}

					{currentWeatherData && <WeatherStatsGrid {...currentWeatherData} />}
				</div>
			</section>

			<section className="mt-4 rounded-2xl border p-4 shadow-sm">
				<div className="flex items-center justify-between gap-3">
					<h2 className="text-base font-semibold">Температура протягом дня</h2>

					<Button
						onClick={() => cityDetailsPageState.hourlyQ.refetch()}
						loading={cityDetailsPageState.hourlyQ.isFetching}
						disabled={!cityDetailsPageState.canFetch}
					>
						Оновити графік
					</Button>
				</div>

				<div className="mt-3">
					{cityDetailsPageState.hourlyQ.isLoading && (
						<div className="text-sm text-gray-600">Завантаження прогнозу…</div>
					)}

					{cityDetailsPageState.hourlyQ.isError && (
						<div className="text-sm text-red-600">
							Не вдалося завантажити прогноз.
						</div>
					)}

					{cityDetailsPageState.hourlyQ.data?.length ? (
						<div className="rounded-xl bg-gray-50 p-3">
							{cityDetailsPageState.minMax && (
								<div className="mb-2 flex gap-3 text-sm text-gray-600">
									<span>
										Min: {Math.round(cityDetailsPageState.minMax.min)}°
									</span>
									<span>
										Max: {Math.round(cityDetailsPageState.minMax.max)}°
									</span>
								</div>
							)}

							<HourlyChart points={cityDetailsPageState.hourlyQ.data} />
						</div>
					) : cityDetailsPageState.hourlyQ.data ? (
						<div className="text-sm text-gray-600">
							Немає точок для сьогоднішнього дня.
						</div>
					) : null}
				</div>
			</section>
		</main>
	);
}
