'use client';

import { useMemo } from 'react';
import {
	ResponsiveContainer,
	LineChart,
	Line,
	XAxis,
	YAxis,
	Tooltip,
	CartesianGrid,
} from 'recharts';

import type { HourlyPoint } from '@/app/types/weather';
import { formatHour, formatTemp } from '@/app/lib/formatters';

type HourlyChartProps = {
	points: HourlyPoint[];
};

export const HourlyChart = ({ points }: HourlyChartProps) => {
	const chartData = useMemo(
		() =>
			points.map((point) => ({
				time: formatHour(point.ts),
				temperature: point.temp,
			})),
		[points]
	);
  

	return (
		<div className="h-56 w-full">
			<ResponsiveContainer width="100%" height="100%">
				<LineChart
					data={chartData}
					margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
				>
					<CartesianGrid strokeDasharray="3 3" />

					<XAxis dataKey="time" tickMargin={8} />

					<YAxis
						tickMargin={8}
						tickFormatter={(value) => formatTemp(Number(value))}
						width={40}
						domain={['dataMin - 1', 'dataMax + 1']}
					/>

					<Tooltip
						formatter={(value) => formatTemp(Number(value))}
						labelFormatter={(label) => `Час: ${label}`}
					/>

					<Line
						type="monotone"
						dataKey="temperature"
						strokeWidth={2}
						dot={{ r: 2 }}
						activeDot={{ r: 4 }}
						isAnimationActive={false}
					/>
				</LineChart>
			</ResponsiveContainer>
		</div>
	);
};
