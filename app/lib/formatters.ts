export const formatHour = (timestampSeconds: number) => {
	return new Date(timestampSeconds * 1000).toLocaleTimeString('uk-UA', {
		hour: '2-digit',
		minute: '2-digit',
	});
};

export const formatTemp = (value: number) => {
	return `${Math.round(value)}°`;
};
