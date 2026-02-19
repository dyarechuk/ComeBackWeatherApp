'use client';

import Link from 'next/link';
import type { City } from '@/app/store/citiesStore';
import { useCityCard } from '@/app/hooks/useCityCard';
import { Button } from '@/app/components/ui/Button';

type CityCardProps = {
	city: City;
};

export const CityCard = ({ city }: CityCardProps) => {
	const { currentWeatherQuery, refreshNow, remove } = useCityCard(city);

	const stopLinkNavigation = (event: React.MouseEvent) => {
		event.preventDefault();
		event.stopPropagation();
	};

	const currentWeather = currentWeatherQuery.data;

	return (
		<div className="rounded-2xl border p-4 shadow-sm">
			<Link href={`/city/${city.id}`} className="block">
				<div className="flex items-start justify-between gap-3">
					<div>
						<div className="text-base font-semibold">
							{city.name}, {city.country}
						</div>

						{currentWeatherQuery.isLoading && (
							<div className="mt-2 text-sm text-gray-500">Завантаження…</div>
						)}

						{currentWeatherQuery.isError && (
							<div className="mt-2 text-sm text-red-600">
								Помилка завантаження
							</div>
						)}

						{currentWeather && (
							<div className="mt-2">
								<div className="text-3xl font-semibold">
									{Math.round(currentWeather.temp)}°
								</div>

								<div className="text-sm text-gray-600">
									Відчувається як {Math.round(currentWeather.feels_like)}° •{' '}
									{currentWeather.description}
								</div>
							</div>
						)}
					</div>

					{currentWeather?.icon ? (
						<div className=" bg-gray-400 rounded-xl">
							<img
								alt={currentWeather.description}
								className="h-10 w-10"
								src={`https://openweathermap.org/img/wn/${currentWeather.icon}@2x.png`}
							/>
						</div>
					) : null}
				</div>
			</Link>

			<div className="mt-4 flex gap-2">
				<Button
					type="button"
					onClick={(event) => {
						stopLinkNavigation(event);
						refreshNow();
					}}
					loading={currentWeatherQuery.isFetching}
				>
					Оновити зараз
				</Button>

				<Button
					type="button"
					variant="danger"
					onClick={(event) => {
						stopLinkNavigation(event);
						remove();
					}}
				>
					Видалити
				</Button>
			</div>
		</div>
	);
};
