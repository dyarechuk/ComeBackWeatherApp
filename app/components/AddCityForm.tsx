'use client';

import { useCallback } from 'react';
import { useAddCity } from '@/app/hooks/useAddCity';
import { Button } from '@/app/components/ui/Button';

export const AddCityForm = () => {
	const { query, setQuery, isSubmitting, errorMessage, submit } = useAddCity();

	const onSubmit = useCallback(
		async (event: React.FormEvent) => {
			event.preventDefault();
			await submit();
		},
		[submit]
	);

	return (
		<form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row">
			<input
				value={query}
				onChange={(event) => setQuery(event.target.value)}
				placeholder="Напр. Kyiv"
				className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-black/10"
			/>

			<Button
				type="submit"
				variant="default"
				loading={isSubmitting}
				disabled={!query.trim()}
				className="sm:w-auto"
			>
				Додати
			</Button>
		</form>
	);
};
