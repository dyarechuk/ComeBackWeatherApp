'use client';

type WeatherStatsGridProps = {
	temp: number;
	feels_like: number;
	humidity: number;
	wind_speed: number;
	description: string;
};

type StatCardProps = {
	label: string;
	value: string;
};

const StatCard = ({ label, value }: StatCardProps) => {
	return (
		<div className="rounded-xl bg-gray-50 p-3">
			<div className="text-xs text-gray-500">{label}</div>
			<div className="text-2xl font-semibold">{value}</div>
		</div>
	);
};

export const WeatherStatsGrid = ({
	temp,
	feels_like,
	humidity,
	wind_speed,
	description,
}: WeatherStatsGridProps) => {
	const stats: StatCardProps[] = [
		{ label: 'Температура', value: `${Math.round(temp)}°` },
		{ label: 'Відчувається', value: `${Math.round(feels_like)}°` },
		{ label: 'Вологість', value: `${Math.round(humidity)}%` },
		{ label: 'Вітер', value: `${Math.round(wind_speed)} м/с` },
	];

	return (
		<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
			{stats.map((stat) => (
				<StatCard key={stat.label} label={stat.label} value={stat.value} />
			))}

			<div className="col-span-2 sm:col-span-4 rounded-xl bg-gray-50 p-3">
				<div className="text-xs text-gray-500">Опис</div>
				<div className="text-base font-medium capitalize">{description}</div>
			</div>
		</div>
	);
};
