export const makeSlug = (value: string) => {
	return value
		.trim()
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '');
};

export const makeCityId = (
	nameEn: string,
	country: string,
	lat: number,
	lon: number
) => {
	return `${makeSlug(nameEn)}_${country.toLowerCase()}_${lat.toFixed(4)}_${lon.toFixed(4)}`;
};
